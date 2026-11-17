import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const cssPath = path.join(root, "src", "app", "globals.css");
const heroEvidencePath = path.join(root, "docs", "hero-contrast.json");

const css = fs.readFileSync(cssPath, "utf8");

function channelLuminance(value) {
  const channel = value / 255;
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const value = hex.replace("#", "");
  const full =
    value.length === 3
      ? value
          .split("")
          .map((part) => `${part}${part}`)
          .join("")
      : value;
  const [r, g, b] = [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16));
  return 0.2126 * channelLuminance(r) + 0.7152 * channelLuminance(g) + 0.0722 * channelLuminance(b);
}

function contrast(foreground, background) {
  const first = luminance(foreground);
  const second = luminance(background);
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
}

function toHex(value) {
  return `#${value
    .replace("#", "")
    .split("")
    .map((part) => (value.length === 4 ? `${part}${part}` : part))
    .join("")}`;
}

function mix(foreground, background, alpha) {
  const parse = (hex) =>
    [0, 2, 4].map((offset) => parseInt(toHex(hex).slice(1 + offset, 3 + offset), 16));
  const fg = parse(foreground);
  const bg = parse(background);
  const result = fg.map((channel, index) => Math.round(channel * alpha + bg[index] * (1 - alpha)));
  return `#${result.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

const requiredTokens = [
  "--pryvo-primary-hover: #1d4ed8;",
  "--pryvo-accent-hover: #34d399;",
  "--pryvo-bg: #071427;",
  "--pryvo-bg-alt: #0a1d3a;",
  "--pryvo-surface: #0f2547;",
  "--pryvo-raised: #15305a;",
  "--pryvo-border: #23406b;",
  "--pryvo-text: #f4f7fb;",
  "--pryvo-muted: #a9b6c9;",
  "--pryvo-link: #60a5fa;",
  "--pryvo-success: #10b981;",
  "--pryvo-danger: #f87171;",
  "--pryvo-footer-bg: #050f1f;",
  "--pryvo-footer-heading: #10b981;",
  "--pryvo-surface-film: #fcfeff;",
  "--pryvo-inner-highlight: rgba(255, 255, 255, 0.06);",
];

let failed = false;

for (const token of requiredTokens) {
  if (!css.toLowerCase().includes(token.toLowerCase())) {
    failed = true;
    console.error(`Missing required token: ${token}`);
  }
}

const pairs = [];
const normal = 4.5;
const largeOrUi = 3;

function add(group, label, foreground, background, minimum = normal) {
  pairs.push({ group, label, foreground, background, minimum });
}

const light = {
  bg: "#ffffff",
  bgAlt: "#f6f8fb",
  surface: "#f6f8fb",
  raised: "#eef2f7",
  text: "#0b1f3a",
  muted: "#5b6b82",
  link: "#2563eb",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  accent: "#10b981",
  accentHover: "#34d399",
  onPrimary: "#ffffff",
  onAccent: "#0b1f3a",
  focus: "#2563eb",
  success: "#047857",
  danger: "#dc2626",
  footerBg: "#0b1f3a",
  footerText: "#f4f7fb",
  footerMuted: "#a9b6c9",
  footerHeading: "#10b981",
  heroNavy: "#0b1f3a",
  onDark: "#ffffff",
  onDarkMuted: mix("#ffffff", "#0b1f3a", 0.7),
  outlineHoverBg: mix("#2563eb", "#ffffff", 0.08),
};

add("light page", "Body text on background", light.text, light.bg);
add("light page", "Muted text on background", light.muted, light.bg);
add("light page", "Body text on alt background", light.text, light.bgAlt);
add("light page", "Muted text on alt background", light.muted, light.bgAlt);
add("light page", "Body text on surface", light.text, light.surface);
add("light page", "Muted text on surface", light.muted, light.surface);
add("light page", "Body text on raised", light.text, light.raised);
add("light page", "Muted text on raised", light.muted, light.raised);
add("light page", "Link on background", light.link, light.bg);
add("light page", "Link on alt background", light.link, light.bgAlt);
add("light page", "Success text on background", light.success, light.bg);
add("light page", "Error text on background", light.danger, light.bg);
add("light page", "Focus ring on background", light.focus, light.bg, largeOrUi);
add("light page", "Focus ring on alt background", light.focus, light.bgAlt, largeOrUi);
add("light page", "Focus ring on surface", light.focus, light.surface, largeOrUi);
add("light page", "Outline border on alt background", light.text, light.bgAlt, largeOrUi);
add("light page", "Outline border on surface", light.text, light.surface, largeOrUi);
add("light cta", "CTA heading", light.onDark, light.heroNavy, largeOrUi);
add("light cta", "CTA body", light.onDark, light.heroNavy);
add("light cta", "CTA note", light.onDarkMuted, light.heroNavy);

add("buttons", "Primary label", light.onPrimary, light.primary);
add("buttons", "Primary hover label", light.onPrimary, light.primaryHover);
add("buttons", "Accent label", light.onAccent, light.accent);
add("buttons", "Accent hover label", light.onAccent, light.accentHover);
add("buttons", "Outline label", light.text, light.bg);
add("buttons", "Outline hover label", light.primaryHover, light.outlineHoverBg);
add("buttons", "Outline hover border", light.primaryHover, light.outlineHoverBg, largeOrUi);
add("buttons", "Text button label", light.link, light.bg);
add("buttons", "Text button hover label", light.primaryHover, light.bg);

add("header", "Light nav default", light.text, light.bg);
add("header", "Light nav hover", light.link, light.bg);
add("header", "Over hero nav default", light.onPrimary, light.heroNavy);
add("header", "Over hero nav hover", light.accent, light.heroNavy);
add("header", "Over hero focus", light.accent, light.heroNavy, largeOrUi);

add("footer", "Footer body", light.footerText, light.footerBg);
add("footer", "Footer muted", light.footerMuted, light.footerBg);
add("footer", "Footer heading", light.footerHeading, light.footerBg);
add("footer", "Footer link hover", light.footerText, light.footerBg);
add("footer", "Footer underline", light.footerHeading, light.footerBg, largeOrUi);

const film = {
  bg: "#fcfeff",
  text: "#0b1f3a",
  muted: "#5b6b82",
  link: "#2563eb",
  focus: "#2563eb",
};

add("film", "Film body", film.text, film.bg);
add("film", "Film muted", film.muted, film.bg);
add("film", "Film link", film.link, film.bg);
add("film", "Film focus", film.focus, film.bg, largeOrUi);

const dark = {
  bg: "#071427",
  bgAlt: "#0a1d3a",
  surface: "#0f2547",
  raised: "#15305a",
  text: "#f4f7fb",
  muted: "#a9b6c9",
  link: "#60a5fa",
  primary: "#2563eb",
  primaryHover: "#1d4ed8",
  accent: "#10b981",
  accentHover: "#34d399",
  onPrimary: "#ffffff",
  onAccent: "#0b1f3a",
  focus: "#60a5fa",
  success: "#10b981",
  danger: "#f87171",
  footerBg: "#050f1f",
  headerBg: "#0b1f3a",
  onDark: "#ffffff",
  onDarkMuted: mix("#ffffff", "#0b1f3a", 0.7),
  outlineHoverBg: mix("#60a5fa", "#071427", 0.12),
};

add("dark page", "Body text on background", dark.text, dark.bg);
add("dark page", "Muted text on background", dark.muted, dark.bg);
add("dark page", "Body text on alt background", dark.text, dark.bgAlt);
add("dark page", "Muted text on alt background", dark.muted, dark.bgAlt);
add("dark page", "Body text on surface", dark.text, dark.surface);
add("dark page", "Muted text on surface", dark.muted, dark.surface);
add("dark page", "Body text on raised", dark.text, dark.raised);
add("dark page", "Muted text on raised", dark.muted, dark.raised);
add("dark page", "Link on background", dark.link, dark.bg);
add("dark page", "Link on alt background", dark.link, dark.bgAlt);
add("dark page", "Link on surface", dark.link, dark.surface);
add("dark page", "Success text on background", dark.success, dark.bg);
add("dark page", "Error text on background", dark.danger, dark.bg);
add("dark page", "Focus ring on background", dark.focus, dark.bg, largeOrUi);
add("dark page", "Focus ring on surface", dark.focus, dark.surface, largeOrUi);
add("dark page", "Outline border on alt background", dark.text, dark.bgAlt, largeOrUi);
add("dark page", "Outline border on surface", dark.text, dark.surface, largeOrUi);
add("dark cta", "CTA heading", dark.onDark, dark.headerBg, largeOrUi);
add("dark cta", "CTA body", dark.onDark, dark.headerBg);
add("dark cta", "CTA note", dark.onDarkMuted, dark.headerBg);

add("dark buttons", "Primary label", dark.onPrimary, dark.primary);
add("dark buttons", "Primary hover label", dark.onPrimary, dark.primaryHover);
add("dark buttons", "Accent label", dark.onAccent, dark.accent);
add("dark buttons", "Accent hover label", dark.onAccent, dark.accentHover);
add("dark buttons", "Outline label", dark.text, dark.bg);
add("dark buttons", "Outline hover label", dark.link, dark.outlineHoverBg);
add("dark buttons", "Outline hover border", dark.link, dark.outlineHoverBg, largeOrUi);
add("dark buttons", "Text button label", dark.link, dark.bg);
add("dark buttons", "Text button hover label", dark.link, dark.bg);

add("dark header", "Dark nav default", dark.text, dark.headerBg);
add("dark header", "Dark nav hover", dark.link, dark.headerBg);

add("dark footer", "Footer body", dark.text, dark.footerBg);
add("dark footer", "Footer muted", dark.muted, dark.footerBg);
add("dark footer", "Footer heading", dark.accent, dark.footerBg);
add("dark footer", "Footer link hover", dark.text, dark.footerBg);
add("dark footer", "Footer underline", dark.accent, dark.footerBg, largeOrUi);

const results = pairs.map((pair) => ({
  ...pair,
  ratio: Number(contrast(pair.foreground, pair.background).toFixed(2)),
}));

for (const result of results) {
  const passed = result.ratio >= result.minimum;
  if (!passed) {
    failed = true;
  }

  console.log(
    `${passed ? "PASS" : "FAIL"} ${result.ratio.toFixed(2)}:1 ` +
      `(min ${result.minimum}) ${result.group}: ${result.label}`,
  );
}

if (!fs.existsSync(heroEvidencePath)) {
  failed = true;
  console.error(
    `Missing ${path.relative(root, heroEvidencePath)}. Run npm run contrast:hero to refresh hero accent evidence.`,
  );
} else {
  const evidence = JSON.parse(fs.readFileSync(heroEvidencePath, "utf8"));
  const resultsWithAccent = evidence.results ?? [];

  for (const tier of ["desktop", "tablet", "portrait"]) {
    const tierResult = resultsWithAccent.find((item) => item.name === tier);

    if (!tierResult?.accent?.ratio) {
      failed = true;
      console.error(`Hero accent evidence is missing the ${tier} tier.`);
      continue;
    }

    const passed = tierResult.accent.ratio >= largeOrUi;
    if (!passed) {
      failed = true;
    }

    console.log(
      `${passed ? "PASS" : "FAIL"} ${tierResult.accent.ratio.toFixed(2)}:1 ` +
        `(min ${largeOrUi}) hero: accent word, ${tier} tier`,
    );
  }
}

if (failed) {
  console.error("Contrast check failed.");
  process.exit(1);
}

console.log(`Contrast check passed for ${results.length} token pairs plus hero accent evidence.`);
