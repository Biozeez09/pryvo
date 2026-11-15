import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outImages = path.join(root, "out", "images");
const originals = [
  "pryvo-logo-header.png",
  "pryvo-logo-footer.png",
  "pryvo-logistics-favicon.png",
];

if (!fs.existsSync(outImages)) {
  process.exit(0);
}

let removed = 0;

for (const name of originals) {
  const file = path.join(outImages, name);
  if (fs.existsSync(file)) {
    fs.rmSync(file, { force: true });
    removed += 1;
  }
}

if (removed > 0) {
  console.log(
    `postbuild removed ${removed} oversized brand original(s) from out/images. ` +
      "Optimised derivatives stay in out/images/brand.",
  );
}
