import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const heroSourceDir = path.join(root, "media-source", "hero");
const advertSourceDir = path.join(root, "media-source", "advert");
const videoDir = path.join(root, "public", "videos");
const imageDir = path.join(root, "public", "images");
const heroManifestPath = path.join(root, "src", "config", "media.generated.json");

const config = {
  maxDuration: 12,
  frameRate: 24,
  desktop: { width: 1920, height: 1080 },
  tablet: { width: 1280, height: 720 },
  portrait: { width: 540, height: 960 },
  legacyMobileScale: 0.8,
  defaultFocusX: 0.5,
  defaultLoopFade: 1,
  posterTime: 2,
  targets: {
    desktopVideo: 4 * 1024 * 1024,
    tabletVideo: 2 * 1024 * 1024,
    portraitVideo: 1 * 1024 * 1024,
    desktopPoster: 200 * 1024,
    portraitPoster: 150 * 1024,
    advertVideo: {
      full: 6 * 1024 * 1024,
      medium: 3.5 * 1024 * 1024,
      small: Math.round(2.2 * 1024 * 1024),
    },
    advertPoster: 300 * 1024,
  },
  overlay: {
    color: "#0B1F3A",
    strong: 0.88,
    soft: 0.62,
  },
};

const sourceExtensions = new Set([".mp4", ".mov", ".m4v", ".webm", ".mkv", ".avi"]);

function log(message) {
  console.log(message);
}

function warn(message) {
  console.warn(message);
}

function fail(message) {
  console.error(`media:optimize ${message}`);
  process.exit(1);
}

function printInstallHelp() {
  console.error("");
  console.error("ffmpeg is required but was not found on this machine.");
  console.error("");
  console.error("Windows:");
  console.error("  winget install Gyan.FFmpeg");
  console.error("  Close and reopen the terminal after installing.");
  console.error("  Confirm with: ffmpeg -version");
  console.error("");
  console.error("macOS:");
  console.error("  brew install ffmpeg");
  console.error("");
  console.error("Ubuntu or Debian:");
  console.error("  sudo apt update");
  console.error("  sudo apt install ffmpeg");
  console.error("");
  console.error("The original file in media-source is never modified.");
}

function hasFfmpeg() {
  const result = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  return !result.error && result.status === 0;
}

function hasFfprobe() {
  const result = spawnSync("ffprobe", ["-version"], { stdio: "ignore" });
  return !result.error && result.status === 0;
}

function roundEven(value) {
  return Math.max(2, Math.round(value / 2) * 2);
}

function fitWithin(sourceWidth, sourceHeight, maxWidth, maxHeight) {
  const scale = Math.min(1, maxWidth / sourceWidth, maxHeight / sourceHeight);

  return {
    width: roundEven(sourceWidth * scale),
    height: roundEven(sourceHeight * scale),
  };
}

function formatBytes(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function fileSize(file) {
  return fs.statSync(file).size;
}

function readArgument(name) {
  const prefix = `--${name}=`;
  return process.argv.find((item) => item.startsWith(prefix))?.slice(prefix.length);
}

function readTarget() {
  const value = readArgument("target") ?? "hero";

  if (value !== "hero" && value !== "advert") {
    fail(`unknown target ${value}. Use --target=hero or --target=advert.`);
  }

  return value;
}

function readFocusX() {
  const raw = readArgument("focus") ?? process.env.HERO_PORTRAIT_FOCUS ?? "0.5";
  const value = Number(raw);

  if (!Number.isFinite(value) || value < 0 || value > 1) {
    fail(`portrait focus must be a number from 0 to 1. Received: ${raw}`);
  }

  return value;
}

function readLoopFade() {
  const raw = readArgument("loop-fade") ?? "1";
  const value = Number(raw);

  if (!Number.isFinite(value) || value < 0) {
    fail(`loop fade must be a number of seconds, 0 to disable. Received: ${raw}`);
  }

  return value;
}

function runFfmpeg(args, description) {
  log(`Encoding ${description}`);
  const result = spawnSync("ffmpeg", args, { stdio: "inherit" });

  if (result.error) {
    warn(`could not start ffmpeg for ${description}: ${result.error.message}`);
    return false;
  }

  if (result.status !== 0) {
    warn(`ffmpeg failed while encoding ${description}.`);
    return false;
  }

  return true;
}

function baseCodecArgs({ codec, quality, maxRate, bufSize, profile }) {
  if (codec === "libx264") {
    return [
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      String(quality),
      "-maxrate",
      maxRate,
      "-bufsize",
      bufSize,
      "-profile:v",
      profile ?? "high",
      "-movflags",
      "+faststart",
    ];
  }

  return [
    "-c:v",
    "libvpx-vp9",
    "-crf",
    String(quality),
    "-b:v",
    maxRate,
    "-maxrate",
    maxRate,
    "-bufsize",
    bufSize,
    "-row-mt",
    "1",
    "-deadline",
    "good",
    "-cpu-used",
    "2",
  ];
}

function plainVideoArgs({ input, output, duration, filter, codec, quality, maxRate, bufSize, profile }) {
  return [
    "-hide_banner",
    "-loglevel",
    "warning",
    "-stats",
    "-y",
    "-i",
    input,
    "-t",
    String(duration),
    "-map",
    "0:v:0",
    "-an",
    "-sn",
    "-dn",
    "-map_metadata",
    "-1",
    "-pix_fmt",
    "yuv420p",
    "-vf",
    filter,
    ...baseCodecArgs({ codec, quality, maxRate, bufSize, profile }),
    output,
  ];
}

function loopVideoArgs({
  input,
  output,
  clipDuration,
  loopFade,
  filter,
  codec,
  quality,
  maxRate,
  bufSize,
  profile,
}) {
  const fade = loopFade;
  const outputDuration = clipDuration - fade;

  /* Three independent reads avoid the large buffering that a single split input
     causes when the crossfade branch runs slower than the rest branch. */
  const complex = [
    `[0:v]${filter},setsar=1,setpts=PTS-STARTPTS[head]`,
    `[1:v]${filter},setsar=1,setpts=PTS-STARTPTS[tail]`,
    `[2:v]${filter},setsar=1,setpts=PTS-STARTPTS[rest]`,
    `[tail][head]xfade=transition=fade:duration=${fade}:offset=0[x]`,
    `[x][rest]concat=n=2:v=1:a=0[out]`,
  ].join(";");

  return {
    args: [
      "-hide_banner",
      "-loglevel",
      "warning",
      "-stats",
      "-y",
      "-ss",
      "0",
      "-t",
      String(fade),
      "-i",
      input,
      "-ss",
      String(clipDuration - fade),
      "-t",
      String(fade),
      "-i",
      input,
      "-ss",
      String(fade),
      "-t",
      String(clipDuration - fade * 2),
      "-i",
      input,
      "-t",
      String(outputDuration),
      "-filter_complex",
      complex,
      "-map",
      "[out]",
      "-an",
      "-sn",
      "-dn",
      "-map_metadata",
      "-1",
      "-pix_fmt",
      "yuv420p",
      ...baseCodecArgs({ codec, quality, maxRate, bufSize, profile }),
      output,
    ],
    outputDuration,
  };
}

function encodeVideo(options) {
  const { duration, loopFade, filter, description } = options;

  if (loopFade > 0 && loopFade < duration / 2) {
    const loop = loopVideoArgs({ ...options, clipDuration: duration, loopFade });
    if (runFfmpeg(loop.args, `${description} with ${loopFade}s loop fade`)) {
      return loop.outputDuration;
    }

    warn(`Loop fade failed for ${description}. Falling back to a plain loop.`);
  }

  const args = plainVideoArgs({ ...options, duration, filter });
  if (!runFfmpeg(args, `${description} with a plain loop`)) {
    fail(`could not encode ${description}.`);
  }

  return duration;
}

function encodePoster({ input, output, time, filter, quality }) {
  return [
    "-hide_banner",
    "-loglevel",
    "warning",
    "-stats",
    "-y",
    "-i",
    input,
    "-ss",
    String(time),
    "-frames:v",
    "1",
    "-map",
    "0:v:0",
    "-map_metadata",
    "-1",
    "-vf",
    filter,
    "-c:v",
    "libwebp",
    "-quality",
    String(quality),
    "-compression_level",
    "6",
    output,
  ];
}

function probeVideo(file) {
  const probe = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height,r_frame_rate,avg_frame_rate:format=duration",
      "-of",
      "json",
      file,
    ],
    { encoding: "utf8" },
  );

  if (probe.error || probe.status !== 0) {
    fail(`could not read ${path.basename(file)} with ffprobe.`);
  }

  const metadata = JSON.parse(probe.stdout);
  const stream = metadata.streams?.[0];

  if (!stream?.width || !stream?.height) {
    fail(`${path.basename(file)} does not contain a readable video stream.`);
  }

  return {
    width: Number(stream.width),
    height: Number(stream.height),
    duration: Number(metadata.format?.duration ?? 0),
    frameRate: stream.avg_frame_rate ?? stream.r_frame_rate ?? "unknown",
  };
}

function probeAudio(file) {
  const probe = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "a:0",
      "-show_entries",
      "stream=codec_name",
      "-of",
      "json",
      file,
    ],
    { encoding: "utf8" },
  );

  if (probe.error || probe.status !== 0) {
    return { present: false, codec: "none" };
  }

  const stream = JSON.parse(probe.stdout).streams?.[0];

  return {
    present: Boolean(stream?.codec_name),
    codec: stream?.codec_name ?? "none",
  };
}

function listSources(directory) {
  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs
    .readdirSync(directory)
    .filter((name) => sourceExtensions.has(path.extname(name).toLowerCase()))
    .sort();
}

function findNamedSource(directory, baseName, label) {
  if (!fs.existsSync(directory)) {
    fail(`${label} source folder not found at ${path.relative(root, directory)}.`);
  }

  const matches = listSources(directory).filter(
    (name) => path.basename(name, path.extname(name)).toLowerCase() === baseName,
  );

  if (matches.length === 0) {
    fail(
      `no ${baseName}.* file found in ${path.relative(root, directory)}. ` +
        `The ${label} source must be named ${baseName} with a supported video extension.`,
    );
  }

  if (matches.length > 1) {
    fail(
      `more than one ${baseName}.* file found in ${path.relative(root, directory)}: ` +
        `${matches.join(", ")}. Keep one source file per slot.`,
    );
  }

  return { sourceFile: matches[0], sourcePath: path.join(directory, matches[0]) };
}

function warnStrayMotionSource(directory) {
  const strays = listSources(directory).filter(
    (name) => path.basename(name, path.extname(name)).toLowerCase() === "motion-source",
  );

  if (strays.length > 0) {
    warn(
      `Ignoring ${strays.join(", ")} in ${path.relative(root, directory)}. ` +
        "motion-source.* is reserved for the advert in media-source/advert/ and is never used as the hero.",
    );
  }
}

function readManifest() {
  if (!fs.existsSync(heroManifestPath)) {
    return {};
  }

  try {
    return JSON.parse(fs.readFileSync(heroManifestPath, "utf8"));
  } catch {
    warn(`Could not parse ${path.relative(root, heroManifestPath)}. A fresh manifest will be written.`);
    return {};
  }
}

function runHero() {
  const focusX = readFocusX();
  const requestedLoopFade = readLoopFade();
  warnStrayMotionSource(heroSourceDir);
  const { sourceFile, sourcePath } = findNamedSource(heroSourceDir, "hero-source", "hero");
  const probe = probeVideo(sourcePath);
  const clipDuration = probe.duration > 0 ? Math.min(probe.duration, config.maxDuration) : config.maxDuration;
  const loopFade =
    requestedLoopFade > 0 && requestedLoopFade < clipDuration / 2 ? requestedLoopFade : 0;
  const posterTime = loopFade > 0 ? Math.max(0.1, clipDuration - loopFade / 2) : Math.min(config.posterTime, Math.max(0.1, probe.duration / 2));
  const highResolutionSource = probe.height >= config.desktop.height;

  fs.mkdirSync(videoDir, { recursive: true });
  fs.mkdirSync(imageDir, { recursive: true });
  fs.mkdirSync(path.dirname(heroManifestPath), { recursive: true });

  const outputPaths = {
    desktopMp4: path.join(videoDir, "hero-desktop.mp4"),
    desktopWebm: path.join(videoDir, "hero-desktop.webm"),
    tabletMp4: path.join(videoDir, "hero-tablet.mp4"),
    tabletWebm: path.join(videoDir, "hero-tablet.webm"),
    portraitMp4: path.join(videoDir, "hero-portrait.mp4"),
    portraitWebm: path.join(videoDir, "hero-portrait.webm"),
    desktopPoster: path.join(imageDir, "hero-poster.webp"),
    portraitPoster: path.join(imageDir, "hero-poster-portrait.webp"),
  };

  let desktopSize;
  let tabletSize;
  let portraitSize;
  let desktopFilter;
  let tabletFilter;
  let portraitFilter;

  if (highResolutionSource) {
    desktopSize = fitWithin(probe.width, probe.height, config.desktop.width, config.desktop.height);
    tabletSize = fitWithin(probe.width, probe.height, config.tablet.width, config.tablet.height);

    const cropWidth = roundEven((probe.height * 9) / 16);
    const maxCropX = Math.max(0, probe.width - cropWidth);
    const cropX = Math.min(maxCropX, Math.max(0, Math.round(maxCropX * focusX)));

    portraitSize = { ...config.portrait };
    desktopFilter = `fps=${config.frameRate},scale=${desktopSize.width}:${desktopSize.height}:flags=lanczos`;
    tabletFilter = `fps=${config.frameRate},scale=${tabletSize.width}:${tabletSize.height}:flags=lanczos`;
    portraitFilter =
      `fps=${config.frameRate},crop=${cropWidth}:${probe.height}:${cropX}:0,` +
      `scale=${portraitSize.width}:${portraitSize.height}:flags=lanczos`;

    log("");
    log(`Source:   ${path.relative(root, sourcePath)}`);
    log(`Input:    ${probe.width}x${probe.height}, ${probe.duration.toFixed(2)} seconds, ${probe.frameRate} fps`);
    log(`Trim:     ${clipDuration.toFixed(2)} seconds at ${config.frameRate} fps`);
    log(`Loop:     ${loopFade > 0 ? `${loopFade.toFixed(2)}s crossfade, ${(clipDuration - loopFade).toFixed(2)}s output` : "plain loop"}`);
    log(`Desktop:  ${desktopSize.width}x${desktopSize.height}`);
    log(`Tablet:   ${tabletSize.width}x${tabletSize.height}`);
    log(
      `Portrait: ${portraitSize.width}x${portraitSize.height} ` +
        `(9:16 crop ${cropWidth}x${probe.height} at x=${cropX}, focus ${focusX})`,
    );
    log(`Overlay:  ${config.overlay.color} ${config.overlay.strong} to ${config.overlay.soft}`);
    log("");
  } else {
    desktopSize = fitWithin(probe.width, probe.height, config.desktop.width, config.desktop.height);
    tabletSize = fitWithin(probe.width, probe.height, config.tablet.width, config.tablet.height);
    portraitSize = fitWithin(
      probe.width,
      probe.height,
      Math.min(1280, probe.width * config.legacyMobileScale),
      Math.min(720, probe.height * config.legacyMobileScale),
    );
    desktopFilter = `fps=${config.frameRate},scale=${desktopSize.width}:${desktopSize.height}:flags=lanczos`;
    tabletFilter = `fps=${config.frameRate},scale=${tabletSize.width}:${tabletSize.height}:flags=lanczos`;
    portraitFilter = `fps=${config.frameRate},scale=${portraitSize.width}:${portraitSize.height}:flags=lanczos`;

    log("");
    log(`Source:   ${path.relative(root, sourcePath)}`);
    log(`Input:    ${probe.width}x${probe.height}, ${probe.duration.toFixed(2)} seconds, ${probe.frameRate} fps`);
    log(`Trim:     ${clipDuration.toFixed(2)} seconds at ${config.frameRate} fps`);
    log(`Loop:     ${loopFade > 0 ? `${loopFade.toFixed(2)}s crossfade` : "plain loop"}`);
    log(`Desktop:  ${desktopSize.width}x${desktopSize.height}`);
    log(`Tablet:   ${tabletSize.width}x${tabletSize.height}`);
    log(`Mobile:   ${portraitSize.width}x${portraitSize.height}`);
    log("");
    log(
      `Note: the source is ${probe.height}p, below 1080p. The script keeps the available resolution and ` +
        "never upscales a source clip.",
    );
    log("");
  }

  const outputDuration = encodeVideo({
    input: sourcePath,
    output: outputPaths.desktopMp4,
    duration: clipDuration,
    loopFade,
    filter: desktopFilter,
    codec: "libx264",
    quality: 23,
    maxRate: "2600k",
    bufSize: "5200k",
    profile: "high",
    description: "desktop MP4",
  });

  encodeVideo({
    input: sourcePath,
    output: outputPaths.desktopWebm,
    duration: clipDuration,
    loopFade,
    filter: desktopFilter,
    codec: "libvpx-vp9",
    quality: 33,
    maxRate: "2300k",
    bufSize: "4600k",
    description: "desktop WebM",
  });

  encodeVideo({
    input: sourcePath,
    output: outputPaths.tabletMp4,
    duration: clipDuration,
    loopFade,
    filter: tabletFilter,
    codec: "libx264",
    quality: 25,
    maxRate: "1200k",
    bufSize: "2400k",
    profile: "main",
    description: "tablet MP4",
  });

  encodeVideo({
    input: sourcePath,
    output: outputPaths.tabletWebm,
    duration: clipDuration,
    loopFade,
    filter: tabletFilter,
    codec: "libvpx-vp9",
    quality: 35,
    maxRate: "1000k",
    bufSize: "2000k",
    description: "tablet WebM",
  });

  encodeVideo({
    input: sourcePath,
    output: outputPaths.portraitMp4,
    duration: clipDuration,
    loopFade,
    filter: portraitFilter,
    codec: "libx264",
    quality: 27,
    maxRate: "640k",
    bufSize: "1280k",
    profile: "main",
    description: highResolutionSource ? "portrait MP4" : "mobile MP4",
  });

  encodeVideo({
    input: sourcePath,
    output: outputPaths.portraitWebm,
    duration: clipDuration,
    loopFade,
    filter: portraitFilter,
    codec: "libvpx-vp9",
    quality: 35,
    maxRate: "560k",
    bufSize: "1120k",
    description: highResolutionSource ? "portrait WebM" : "mobile WebM",
  });

  runFfmpeg(
    encodePoster({
      input: sourcePath,
      output: outputPaths.desktopPoster,
      time: posterTime,
      filter: `scale=${desktopSize.width}:${desktopSize.height}:flags=lanczos`,
      quality: 80,
    }),
    "desktop poster",
  );

  runFfmpeg(
    encodePoster({
      input: sourcePath,
      output: outputPaths.portraitPoster,
      time: posterTime,
      filter: portraitFilter.replace(`fps=${config.frameRate},`, ""),
      quality: 78,
    }),
    highResolutionSource ? "portrait poster" : "mobile poster",
  );

  const existingManifest = readManifest();
  const manifest = {
    ...existingManifest,
    generatedAt: new Date().toISOString(),
    generator: "scripts/optimize-hero-media.mjs",
    source: {
      file: sourceFile,
      width: probe.width,
      height: probe.height,
      durationSeconds: Number(probe.duration.toFixed(3)),
      frameRate: probe.frameRate,
    },
    output: {
      loopFadeSeconds: loopFade,
      durationSeconds: Number(outputDuration.toFixed(3)),
    },
    overlay: config.overlay,
    hero: {
      focusX,
      highResolutionSource,
      desktop: {
        width: desktopSize.width,
        height: desktopSize.height,
        mp4: {
          src: "/videos/hero-desktop.mp4",
          bytes: fileSize(outputPaths.desktopMp4),
        },
        webm: {
          src: "/videos/hero-desktop.webm",
          bytes: fileSize(outputPaths.desktopWebm),
        },
      },
      tablet: {
        width: tabletSize.width,
        height: tabletSize.height,
        mp4: {
          src: "/videos/hero-tablet.mp4",
          bytes: fileSize(outputPaths.tabletMp4),
        },
        webm: {
          src: "/videos/hero-tablet.webm",
          bytes: fileSize(outputPaths.tabletWebm),
        },
      },
      portrait: {
        width: portraitSize.width,
        height: portraitSize.height,
        mp4: {
          src: "/videos/hero-portrait.mp4",
          bytes: fileSize(outputPaths.portraitMp4),
        },
        webm: {
          src: "/videos/hero-portrait.webm",
          bytes: fileSize(outputPaths.portraitWebm),
        },
      },
      posters: {
        desktop: {
          src: "/images/hero-poster.webp",
          width: desktopSize.width,
          height: desktopSize.height,
          bytes: fileSize(outputPaths.desktopPoster),
        },
        portrait: {
          src: "/images/hero-poster-portrait.webp",
          width: portraitSize.width,
          height: portraitSize.height,
          bytes: fileSize(outputPaths.portraitPoster),
        },
      },
    },
  };

  fs.writeFileSync(heroManifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  for (const legacy of [
    path.join(videoDir, "hero-mobile.mp4"),
    path.join(videoDir, "hero-mobile.webm"),
    path.join(imageDir, "hero-poster-mobile.webp"),
  ]) {
    if (fs.existsSync(legacy)) {
      fs.rmSync(legacy, { force: true });
    }
  }

  const rows = [
    ["Desktop MP4", outputPaths.desktopMp4, config.targets.desktopVideo],
    ["Desktop WebM", outputPaths.desktopWebm, config.targets.desktopVideo],
    ["Tablet MP4", outputPaths.tabletMp4, config.targets.tabletVideo],
    ["Tablet WebM", outputPaths.tabletWebm, config.targets.tabletVideo],
    ["Portrait MP4", outputPaths.portraitMp4, config.targets.portraitVideo],
    ["Portrait WebM", outputPaths.portraitWebm, config.targets.portraitVideo],
    ["Desktop poster", outputPaths.desktopPoster, config.targets.desktopPoster],
    ["Portrait poster", outputPaths.portraitPoster, config.targets.portraitPoster],
  ];

  log("");
  log("Output summary");
  log("");

  let overTarget = false;

  for (const [label, file, target] of rows) {
    const size = fileSize(file);
    const over = size > target;
    overTarget = overTarget || over;
    const status = over ? "over target" : "ok";
    log(
      `${label.padEnd(16)} ${formatBytes(size).padStart(9)}  target ${formatBytes(target).padStart(9)}  ${status}`,
    );
  }

  log("");
  log(`Manifest: ${path.relative(root, heroManifestPath)}`);
  log("Posters use a frame near the loop start, saved as WebP.");
  log("Audio is removed. The original file in media-source is unchanged.");
  log("Files written to public/videos and public/images.");
  log(
    "The generated manifest is the source of truth for dimensions and file sizes in src/config/media.ts.",
  );

  if (overTarget) {
    log("");
    log("Some files are above the size target. Check the source clip or lower the bitrate caps.");
  }
}

function runAdvert() {
  const { sourceFile, sourcePath } = findNamedSource(advertSourceDir, "motion-source", "advert");
  const probe = probeVideo(sourcePath);
  const audio = probeAudio(sourcePath);
  const duration = probe.duration > 0 ? probe.duration : 30;

  fs.mkdirSync(videoDir, { recursive: true });
  fs.mkdirSync(imageDir, { recursive: true });

  const sizes = {
    full: fitWithin(probe.width, probe.height, 1920, 1080),
    medium: fitWithin(probe.width, probe.height, 1280, 720),
    small: fitWithin(probe.width, probe.height, 960, 540),
  };

  const outputs = {
    fullMp4: path.join(videoDir, "advert-1080.mp4"),
    fullWebm: path.join(videoDir, "advert-1080.webm"),
    mediumMp4: path.join(videoDir, "advert-720.mp4"),
    mediumWebm: path.join(videoDir, "advert-720.webm"),
    smallMp4: path.join(videoDir, "advert-540.mp4"),
    smallWebm: path.join(videoDir, "advert-540.webm"),
    poster: path.join(imageDir, "advert-poster.webp"),
  };

  const audioKbps = audio.present ? 96 : 0;

  function bitrateForTarget(bytes) {
    const totalKbps = (bytes * 8) / duration / 1000;
    return Math.max(220, Math.floor(totalKbps * 0.86 - audioKbps));
  }

  log("");
  log(`Source:   ${path.relative(root, sourcePath)}`);
  log(`Input:    ${probe.width}x${probe.height}, ${duration.toFixed(2)} seconds, ${probe.frameRate} fps`);
  log(`Audio:    ${audio.present ? audio.codec : "none"}`);
  log(
    `Tiers:    1080p ${sizes.full.width}x${sizes.full.height}, 720p ${sizes.medium.width}x${sizes.medium.height}, 540p ${sizes.small.width}x${sizes.small.height}`,
  );
  log("");

  function advertArgs({ input, output, width, height, codec, targetBytes }) {
    const videoKbps = bitrateForTarget(targetBytes);
    const args = [
      "-hide_banner",
      "-loglevel",
      "warning",
      "-stats",
      "-y",
      "-i",
      input,
      "-map",
      "0:v:0",
      ...(audio.present ? ["-map", "0:a:0"] : []),
      "-vf",
      `scale=${width}:${height}:flags=lanczos,setsar=1`,
      "-pix_fmt",
      "yuv420p",
    ];

    if (codec === "libx264") {
      args.push(
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "23",
        "-maxrate",
        `${videoKbps}k`,
        "-bufsize",
        `${videoKbps * 2}k`,
        "-profile:v",
        "high",
        "-movflags",
        "+faststart",
      );

      if (audio.present) {
        args.push("-c:a", "aac", "-b:a", "96k");
      }
    } else {
      args.push(
        "-c:v",
        "libvpx-vp9",
        "-crf",
        "34",
        "-b:v",
        `${videoKbps}k`,
        "-maxrate",
        `${videoKbps}k`,
        "-bufsize",
        `${videoKbps * 2}k`,
        "-row-mt",
        "1",
        "-deadline",
        "good",
        "-cpu-used",
        "2",
      );

      if (audio.present) {
        args.push("-c:a", "libopus", "-b:a", "80k");
      }
    }

    args.push("-sn", "-dn", "-map_metadata", "-1", output);
    return args;
  }

  const tiers = [
    {
      label: "1080",
      size: sizes.full,
      mp4: outputs.fullMp4,
      webm: outputs.fullWebm,
      target: config.targets.advertVideo.full,
    },
    {
      label: "720",
      size: sizes.medium,
      mp4: outputs.mediumMp4,
      webm: outputs.mediumWebm,
      target: config.targets.advertVideo.medium,
    },
    {
      label: "540",
      size: sizes.small,
      mp4: outputs.smallMp4,
      webm: outputs.smallWebm,
      target: config.targets.advertVideo.small,
    },
  ];

  for (const tier of tiers) {
    runFfmpeg(
      advertArgs({
        input: sourcePath,
        output: tier.mp4,
        ...tier.size,
        codec: "libx264",
        targetBytes: tier.target,
      }),
      `advert ${tier.label} MP4`,
    );
    runFfmpeg(
      advertArgs({
        input: sourcePath,
        output: tier.webm,
        ...tier.size,
        codec: "libvpx-vp9",
        targetBytes: tier.target,
      }),
      `advert ${tier.label} WebM`,
    );
  }

  runFfmpeg(
    encodePoster({
      input: sourcePath,
      output: outputs.poster,
      time: Math.min(2, duration / 2),
      filter: `scale=${sizes.full.width}:${sizes.full.height}:flags=lanczos`,
      quality: 82,
    }),
    "advert poster",
  );

  const manifest = {
    ...readManifest(),
    generatedAt: new Date().toISOString(),
    generator: "scripts/optimize-hero-media.mjs",
    advert: {
      sourceFile,
      width: probe.width,
      height: probe.height,
      durationSeconds: Number(duration.toFixed(3)),
      frameRate: probe.frameRate,
      audio: {
        present: audio.present,
        codec: audio.codec,
      },
      full: {
        width: sizes.full.width,
        height: sizes.full.height,
        mp4: {
          src: "/videos/advert-1080.mp4",
          bytes: fileSize(outputs.fullMp4),
        },
        webm: {
          src: "/videos/advert-1080.webm",
          bytes: fileSize(outputs.fullWebm),
        },
      },
      medium: {
        width: sizes.medium.width,
        height: sizes.medium.height,
        mp4: {
          src: "/videos/advert-720.mp4",
          bytes: fileSize(outputs.mediumMp4),
        },
        webm: {
          src: "/videos/advert-720.webm",
          bytes: fileSize(outputs.mediumWebm),
        },
      },
      small: {
        width: sizes.small.width,
        height: sizes.small.height,
        mp4: {
          src: "/videos/advert-540.mp4",
          bytes: fileSize(outputs.smallMp4),
        },
        webm: {
          src: "/videos/advert-540.webm",
          bytes: fileSize(outputs.smallWebm),
        },
      },
      targetsBytes: {
        full: config.targets.advertVideo.full,
        medium: config.targets.advertVideo.medium,
        small: config.targets.advertVideo.small,
      },
      poster: {
        src: "/images/advert-poster.webp",
        width: sizes.full.width,
        height: sizes.full.height,
        bytes: fileSize(outputs.poster),
      },
    },
  };

  fs.writeFileSync(heroManifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

  let overLimit = false;

  log("");
  log("Advert output summary");
  log("");

  for (const tier of tiers) {
    for (const [file, format] of [
      [tier.mp4, "MP4"],
      [tier.webm, "WebM"],
    ]) {
      const size = fileSize(file);
      const over = size > tier.target;
      overLimit = overLimit || over;
      log(
        `${`${tier.label} ${format}`.padEnd(12)} ${`${tier.size.width}x${tier.size.height}`.padEnd(11)} ${formatBytes(size).padStart(9)}  target ${formatBytes(tier.target).padStart(9)}  ${over ? "over target" : "ok"}`,
      );
    }
  }

  const posterSize = fileSize(outputs.poster);
  overLimit = overLimit || posterSize > config.targets.advertPoster;
  log(
    `${"Poster".padEnd(12)} ${`${sizes.full.width}x${sizes.full.height}`.padEnd(11)} ${formatBytes(posterSize).padStart(9)}  target ${formatBytes(config.targets.advertPoster).padStart(9)}`,
  );

  log("");
  log(`Duration: ${duration.toFixed(2)} seconds`);
  log(`Audio:    ${audio.present ? audio.codec : "none"}`);
  log(`Manifest: ${path.relative(root, heroManifestPath)}`);
  log("Keep captions in public/captions as advert.en.vtt, advert.ha.vtt and advert.ar.vtt.");
  log("The original file in media-source is unchanged.");

  if (overLimit) {
    warn("One or more advert files are above the 6 MB, 3.5 MB or 2.2 MB tier target.");
  }
}

if (!hasFfmpeg()) {
  printInstallHelp();
  fail("ffmpeg is missing.");
}

if (!hasFfprobe()) {
  printInstallHelp();
  fail("ffprobe is missing. It is normally installed together with ffmpeg.");
}

if (readTarget() === "advert") {
  runAdvert();
} else {
  runHero();
}
