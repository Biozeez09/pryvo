import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import sharp from "sharp";

const navy = [11, 31, 58];
const headline = [255, 255, 255];
const accent = [16, 185, 129];
const bodyMix = 0.85;

const videos = [
  {
    name: "desktop",
    file: "public/videos/hero-desktop.mp4",
    orientation: "horizontal",
    regions: {
      headline: { x0: 0.04, x1: 0.44, y0: 0.36, y1: 0.52 },
      body: { x0: 0.04, x1: 0.38, y0: 0.52, y1: 0.62 },
    },
  },
  {
    name: "tablet",
    file: "public/videos/hero-tablet.mp4",
    orientation: "horizontal",
    regions: {
      headline: { x0: 0.02, x1: 0.58, y0: 0.3, y1: 0.48 },
      body: { x0: 0.02, x1: 0.52, y0: 0.5, y1: 0.6 },
    },
  },
  {
    name: "portrait",
    file: "public/videos/hero-portrait.mp4",
    orientation: "vertical",
    regions: {
      headline: { x0: 0.04, x1: 0.96, y0: 0.26, y1: 0.5 },
      body: { x0: 0.04, x1: 0.9, y0: 0.5, y1: 0.62 },
    },
  },
];

const horizontalStops = [
  [0, 0.88],
  [0.3, 0.78],
  [0.62, 0.68],
  [1, 0.62],
];

const verticalStops = [
  [0, 0.88],
  [0.58, 0.82],
  [1, 0.72],
];

const pageHorizontalStops = [
  [0, 0.88],
  [0.45, 0.82],
  [1, 0.68],
];

const pageVerticalStops = [
  [0, 0.24],
  [0.55, 0.08],
  [1, 0.42],
];

const pageViewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];

const pageRegions = {
  headline: { x0: 0.04, x1: 0.62, y0: 0.24, y1: 0.54 },
  intro: { x0: 0.04, x1: 0.56, y0: 0.52, y1: 0.72 },
};

function overlayAlpha(t, stops) {
  const clamped = Math.min(1, Math.max(0, t));

  for (let index = 0; index < stops.length - 1; index += 1) {
    const [startT, startA] = stops[index];
    const [endT, endA] = stops[index + 1];

    if (clamped >= startT && clamped <= endT) {
      const ratio = (clamped - startT) / (endT - startT);
      return startA + (endA - startA) * ratio;
    }
  }

  return stops[stops.length - 1][1];
}

function channelLuminance(value) {
  const channel = value / 255;
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance([r, g, b]) {
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

function contrast(a, b) {
  const first = luminance(a);
  const second = luminance(b);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function composite(video, overlay, alpha) {
  return [
    Math.round(video[0] * (1 - alpha) + overlay[0] * alpha),
    Math.round(video[1] * (1 - alpha) + overlay[1] * alpha),
    Math.round(video[2] * (1 - alpha) + overlay[2] * alpha),
  ];
}

function bodyColor(background) {
  return [
    Math.round(255 * bodyMix + background[0] * (1 - bodyMix)),
    Math.round(255 * bodyMix + background[1] * (1 - bodyMix)),
    Math.round(255 * bodyMix + background[2] * (1 - bodyMix)),
  ];
}

function pageOverlayAlpha(x, y) {
  const horizontal = overlayAlpha(x, pageHorizontalStops);
  const vertical = overlayAlpha(y, pageVerticalStops);
  return 1 - (1 - horizontal) * (1 - vertical);
}

function screenPosition(info, viewport, x, y) {
  const imageAspect = info.width / info.height;
  const viewportAspect = viewport.width / viewport.height;

  if (imageAspect > viewportAspect) {
    const visibleWidth = info.height * viewportAspect;
    const xOffset = (info.width - visibleWidth) / 2;
    return { x: (x - xOffset) / visibleWidth, y: y / info.height };
  }

  const visibleHeight = info.width / viewportAspect;
  const yOffset = (info.height - visibleHeight) / 2;
  return { x: x / info.width, y: (y - yOffset) / visibleHeight };
}

function coverPixels(info, viewport, region) {
  const imageAspect = info.width / info.height;
  const viewportAspect = viewport.width / viewport.height;

  if (imageAspect > viewportAspect) {
    const visibleWidth = info.height * viewportAspect;
    const xOffset = (info.width - visibleWidth) / 2;
    return {
      x0: Math.floor(xOffset + region.x0 * visibleWidth),
      x1: Math.floor(xOffset + region.x1 * visibleWidth),
      y0: Math.floor(region.y0 * info.height),
      y1: Math.floor(region.y1 * info.height),
    };
  }

  const visibleHeight = info.width / viewportAspect;
  const yOffset = (info.height - visibleHeight) / 2;
  return {
    x0: Math.floor(region.x0 * info.width),
    x1: Math.floor(region.x1 * info.width),
    y0: Math.floor(yOffset + region.y0 * visibleHeight),
    y1: Math.floor(yOffset + region.y1 * visibleHeight),
  };
}

const tempRoot = path.join(os.tmpdir(), `pryvo-contrast-${Date.now()}`);
fs.mkdirSync(tempRoot, { recursive: true });

const results = [];

for (const video of videos) {
  if (!fs.existsSync(video.file)) {
    throw new Error(`Missing ${video.file}. Run npm run media:optimize first.`);
  }

  const framePattern = path.join(tempRoot, `${video.name}-%03d.png`);
  execFileSync(
    "ffmpeg",
    ["-y", "-loglevel", "error", "-i", video.file, "-vf", "fps=2", framePattern],
    { stdio: "inherit" },
  );

  const frames = fs
    .readdirSync(tempRoot)
    .filter((file) => file.startsWith(`${video.name}-`) && file.endsWith(".png"))
    .sort();

  const stops = video.orientation === "vertical" ? verticalStops : horizontalStops;
  const worst = {
    headline: { ratio: Number.POSITIVE_INFINITY, frame: "", position: null },
    accent: { ratio: Number.POSITIVE_INFINITY, frame: "", position: null },
    body: { ratio: Number.POSITIVE_INFINITY, frame: "", position: null },
  };

  for (const frame of frames) {
    const image = sharp(path.join(tempRoot, frame)).removeAlpha();
    const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });

    for (const [regionName, region] of Object.entries(video.regions)) {
      const xStart = Math.floor(region.x0 * info.width);
      const xEnd = Math.floor(region.x1 * info.width);
      const yStart = Math.floor(region.y0 * info.height);
      const yEnd = Math.floor(region.y1 * info.height);

      for (let y = yStart; y < yEnd; y += 4) {
        for (let x = xStart; x < xEnd; x += 4) {
          const offset = (y * info.width + x) * info.channels;
          const pixel = [data[offset], data[offset + 1], data[offset + 2]];
          const position = video.orientation === "vertical" ? y / info.height : x / info.width;
          const alpha = overlayAlpha(position, stops);
          const background = composite(pixel, navy, alpha);
          const headlineRatio = contrast(headline, background);
          const accentRatio = contrast(accent, background);
          const ratio =
            regionName === "headline" ? headlineRatio : contrast(bodyColor(background), background);

          if (headlineRatio < worst.headline.ratio) {
            worst.headline = {
              ratio: headlineRatio,
              frame,
              position: Number(position.toFixed(3)),
              alpha: Number(alpha.toFixed(3)),
            };
          }

          if (accentRatio < worst.accent.ratio) {
            worst.accent = {
              ratio: accentRatio,
              frame,
              position: Number(position.toFixed(3)),
              alpha: Number(alpha.toFixed(3)),
            };
          }

          if (ratio < worst[regionName === "headline" ? "headline" : "body"].ratio) {
            worst[regionName === "headline" ? "headline" : "body"] = {
              ratio,
              frame,
              position: Number(position.toFixed(3)),
              alpha: Number(alpha.toFixed(3)),
            };
          }
        }
      }
    }
  }

  results.push({
    name: video.name,
    frames: frames.length,
    headline: { ...worst.headline, ratio: Number(worst.headline.ratio.toFixed(2)) },
    accent: { ...worst.accent, ratio: Number(worst.accent.ratio.toFixed(2)) },
    body: { ...worst.body, ratio: Number(worst.body.ratio.toFixed(2)) },
  });
}

const mediaGenerated = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "src", "config", "media.generated.json"), "utf8"),
);
const pageHeroResults = [];

for (const [pageKey, slides] of Object.entries(mediaGenerated.pageHeroes)) {
  for (const [slideIndex, slide] of slides.entries()) {
    const file = path.join(process.cwd(), "public", slide.src.replace(/^\//, ""));

    if (!fs.existsSync(file)) {
      throw new Error(`Missing page hero ${slide.src}.`);
    }

    for (const viewport of pageViewports) {
      const image = sharp(file).removeAlpha();
      const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
      const worst = {
        headline: { ratio: Number.POSITIVE_INFINITY, position: null },
        intro: { ratio: Number.POSITIVE_INFINITY, position: null },
      };

      for (const [regionName, region] of Object.entries(pageRegions)) {
        const pixels = coverPixels(info, viewport, region);

        for (let y = pixels.y0; y < pixels.y1; y += 3) {
          for (let x = pixels.x0; x < pixels.x1; x += 3) {
            const offset = (y * info.width + x) * info.channels;
            const pixel = [data[offset], data[offset + 1], data[offset + 2]];
            const { x: screenX, y: screenY } = screenPosition(info, viewport, x, y);
            const alpha = pageOverlayAlpha(
              Math.min(1, Math.max(0, screenX)),
              Math.min(1, Math.max(0, screenY)),
            );
            const background = composite(pixel, navy, alpha);
            const ratio =
              regionName === "headline"
                ? contrast(headline, background)
                : contrast(bodyColor(background), background);

            if (ratio < worst[regionName].ratio) {
              worst[regionName] = {
                ratio,
                position: { x: Number(screenX.toFixed(3)), y: Number(screenY.toFixed(3)) },
                alpha: Number(alpha.toFixed(3)),
              };
            }
          }
        }
      }

      pageHeroResults.push({
        page: pageKey,
        slide: slideIndex + 1,
        src: slide.src,
        viewport: viewport.name,
        headline: {
          ...worst.headline,
          ratio: Number(worst.headline.ratio.toFixed(2)),
        },
        intro: {
          ...worst.intro,
          ratio: Number(worst.intro.ratio.toFixed(2)),
        },
      });
    }
  }
}

fs.rmSync(tempRoot, { recursive: true, force: true });

const evidencePath = path.join(process.cwd(), "docs", "hero-contrast.json");
fs.writeFileSync(
  evidencePath,
  `${JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      note: "Worst sampled frame contrast for the hero headline, accent words and body copy.",
      results,
      pageHeroes: {
        note: "Worst sampled contrast for each Stage 3B hero slide at desktop and mobile with the navy overlay applied.",
        results: pageHeroResults,
      },
    },
    null,
    2,
  )}\n`,
  "utf8",
);

let failed = false;

for (const result of results) {
  console.log(
    `${result.name}: ${result.frames} frames, headline worst ${result.headline.ratio}:1 ` +
      `at ${result.headline.position} (overlay ${result.headline.alpha}), ` +
      `accent worst ${result.accent.ratio}:1 at ${result.accent.position}, ` +
      `body worst ${result.body.ratio}:1 at ${result.body.position} (overlay ${result.body.alpha})`,
  );

  if (result.headline.ratio < 3) {
    failed = true;
    console.error(`${result.name} headline contrast is below 3:1.`);
  }

  if (result.accent.ratio < 3) {
    failed = true;
    console.error(`${result.name} hero accent word contrast is below 3:1.`);
  }

  if (result.body.ratio < 4.5) {
    failed = true;
    console.error(`${result.name} body contrast is below 4.5:1.`);
  }
}

for (const result of pageHeroResults) {
  console.log(
    `${result.page} slide ${result.slide} ${result.viewport}: headline worst ${result.headline.ratio}:1, intro worst ${result.intro.ratio}:1 at ${JSON.stringify(result.intro.position)} (overlay ${result.intro.alpha})`,
  );

  if (result.headline.ratio < 3) {
    failed = true;
    console.error(`${result.page} slide ${result.slide} ${result.viewport} headline is below 3:1.`);
  }

  if (result.intro.ratio < 4.5) {
    failed = true;
    console.error(`${result.page} slide ${result.slide} ${result.viewport} intro is below 4.5:1.`);
  }
}

console.log(`Evidence written to ${path.relative(process.cwd(), evidencePath)}.`);
console.log(JSON.stringify(results, null, 2));

if (failed) {
  process.exit(1);
}
