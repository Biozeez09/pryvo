import fs from "node:fs";
import path from "node:path";

import sharp from "sharp";

const root = process.cwd();
const publicImages = path.join(root, "public", "images");
const archiveDir = path.join(root, "media-source", "images");
const manifestPath = path.join(root, "src", "config", "media.generated.json");
const reportPath = path.join(root, "docs", "page-hero-images.json");

const jobs = [
  {
    file: "every-empty-seat.jpg",
    use: "home.emptySeats",
    page: null,
  },
  {
    file: "the-whole-journey.jpg",
    use: "home.appCustomer",
    page: null,
  },
  {
    file: "how-work-bg1.jpg",
    use: "pageHeroes.howItWorks.1",
    page: "howItWorks",
  },
  {
    file: "how-work-bg2.jpg",
    use: "pageHeroes.howItWorks.2",
    page: "howItWorks",
  },
  {
    file: "how-work-bg3.jpg",
    use: "pageHeroes.howItWorks.3",
    page: "howItWorks",
  },
  {
    file: "safety-and-trust-bg1.jpg",
    use: "pageHeroes.safety.1",
    page: "safety",
  },
  {
    file: "safety-and-trust-bg2.jpg",
    use: "pageHeroes.safety.2",
    page: "safety",
  },
  {
    file: "safety-and-trust-bg3.jpg",
    use: "pageHeroes.safety.3",
    page: "safety",
  },
  {
    file: "about-bg1.jpg",
    use: "pageHeroes.about.1",
    page: "about",
  },
  {
    file: "about-bg2.jpg",
    use: "pageHeroes.about.2",
    page: "about",
  },
];

function metadataLabels(metadata) {
  const labels = [];
  if (metadata.exif) labels.push("EXIF");
  if (metadata.iptc) labels.push("IPTC");
  if (metadata.xmp) labels.push("XMP");
  if (metadata.orientation && metadata.orientation !== 1) {
    labels.push(`orientation ${metadata.orientation}`);
  }
  if (metadata.icc) labels.push("ICC");
  return labels;
}

async function encode(input, width, quality) {
  return sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: false, kernel: sharp.kernel.lanczos3 })
    .jpeg({ quality, progressive: true, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();
}

async function chooseBuffer(input, width, minBytes, maxBytes, startQuality) {
  let quality = startQuality;
  let output = await encode(input, width, quality);

  while (output.length < minBytes && quality < 96) {
    quality += 2;
    output = await encode(input, width, quality);
  }

  while (output.length > maxBytes && quality > 40) {
    quality -= 3;
    output = await encode(input, width, quality);
  }

  return { output, quality };
}

async function main() {
  fs.mkdirSync(archiveDir, { recursive: true });
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  manifest.pageHeroes = {
    howItWorks: [],
    safety: [],
    about: [],
    faq: [],
    contact: [],
    privacy: [],
    terms: [],
  };

  const report = {
    generatedAt: new Date().toISOString(),
    generator: "scripts/optimize-page-images.mjs",
    policy: {
      fullWidthMax: 1920,
      compactWidth: 960,
      fullTargetBytes: [150_000, 450_000],
      compactTargetBytesMax: 250_000,
      progressiveJpeg: true,
      metadataStripped: true,
    },
    images: [],
  };

  for (const job of jobs) {
    const sourcePath = path.join(publicImages, job.file);
    const archivePath = path.join(archiveDir, job.file);
    const compactName = job.file.replace(/\.jpg$/, "-960.jpg");
    const compactPath = path.join(publicImages, compactName);

    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Missing ${path.relative(root, sourcePath)}.`);
    }

    if (!fs.existsSync(archivePath)) {
      fs.copyFileSync(sourcePath, archivePath);
    }

    const beforeBytes = fs.statSync(archivePath).size;
    const beforeMetadata = await sharp(archivePath).metadata();
    const foundMetadata = metadataLabels(beforeMetadata);
    const fullWidth = Math.min(beforeMetadata.width, 1920);

    const full = await chooseBuffer(
      archivePath,
      fullWidth,
      150_000,
      450_000,
      beforeBytes > 1_000_000 ? 86 : 90,
    );
    fs.writeFileSync(sourcePath, full.output);

    const compact = await chooseBuffer(archivePath, 960, 1, 250_000, 78);
    fs.writeFileSync(compactPath, compact.output);

    const afterMetadata = await sharp(sourcePath).metadata();
    const compactMetadata = await sharp(compactPath).metadata();
    const afterBytes = fs.statSync(sourcePath).size;
    const compactBytes = fs.statSync(compactPath).size;

    if (afterBytes >= 1_000_000) {
      throw new Error(`${job.file} is still ${afterBytes} bytes.`);
    }
    if (compactBytes >= 250_000) {
      throw new Error(`${compactName} is still ${compactBytes} bytes.`);
    }
    if (metadataLabels(afterMetadata).length > 0 || metadataLabels(compactMetadata).length > 0) {
      throw new Error(`Metadata remained in ${job.file}.`);
    }

    const row = {
      file: job.file,
      use: job.use,
      sourceDimensions: `${beforeMetadata.width}x${beforeMetadata.height}`,
      sourceBytes: beforeBytes,
      metadataFound: foundMetadata,
      fullDimensions: `${afterMetadata.width}x${afterMetadata.height}`,
      fullBytes: afterBytes,
      fullQuality: full.quality,
      compactFile: compactName,
      compactDimensions: `${compactMetadata.width}x${compactMetadata.height}`,
      compactBytes,
      compactQuality: compact.quality,
    };
    report.images.push(row);

    if (job.file === "every-empty-seat.jpg") {
      manifest.suppliedImages.emptySeats = {
        src: "/images/every-empty-seat.jpg",
        width: afterMetadata.width,
        height: afterMetadata.height,
        bytes: afterBytes,
        format: "JPEG",
      };
    }

    if (job.file === "the-whole-journey.jpg") {
      manifest.suppliedImages.wholeJourney = {
        src: "/images/the-whole-journey.jpg",
        width: afterMetadata.width,
        height: afterMetadata.height,
        bytes: afterBytes,
        format: "JPEG",
      };
    }

    if (job.page) {
      manifest.pageHeroes[job.page].push({
        src: `/images/${job.file}`,
        compactSrc: `/images/${compactName}`,
        width: afterMetadata.width,
        height: afterMetadata.height,
        compactWidth: compactMetadata.width,
        compactHeight: compactMetadata.height,
        bytes: afterBytes,
        compactBytes,
      });
    }

    console.log(
      `${job.file}: ${beforeBytes} B ${beforeMetadata.width}x${beforeMetadata.height} to ` +
        `${afterBytes} B ${afterMetadata.width}x${afterMetadata.height}, ` +
        `metadata ${foundMetadata.length > 0 ? foundMetadata.join(", ") : "none"}, ` +
        `${compactName} ${compactBytes} B ${compactMetadata.width}x${compactMetadata.height}`,
    );
  }

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  fs.writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");
  console.log(`Updated ${path.relative(root, manifestPath)}.`);
  console.log(`Wrote ${path.relative(root, reportPath)}.`);
}

main().catch((error) => {
  console.error(`optimize-page-images failed: ${error.message}`);
  process.exit(1);
});
