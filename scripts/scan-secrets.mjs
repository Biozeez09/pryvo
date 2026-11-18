import { spawnSync } from "node:child_process";

function notInstalled() {
  console.log("gitleaks is not installed locally.");
  console.log("Windows, free: winget install gitleaks");
  console.log("macOS, free: brew install gitleaks");
  console.log("Linux, free: https://github.com/gitleaks/gitleaks/releases");
  console.log("The CI secret scan runs the pinned gitleaks CLI on every pull request.");
}

const probe = spawnSync(process.platform === "win32" ? "where gitleaks" : "which gitleaks", {
  shell: true,
  stdio: "ignore",
});

if (probe.status !== 0) {
  notInstalled();
  process.exit(0);
}

const command = process.platform === "win32" ? "gitleaks detect" : "gitleaks";
const args = process.platform === "win32" ? [] : ["detect"];
const shared = ["--source", ".", "--redact", "--no-banner", "--exit-code", "1"];

const result = spawnSync(command, [...args, ...shared], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  console.error(`scan:secrets failed: ${result.error.message}`);
  process.exit(1);
}

if (result.status !== 0) {
  console.error("scan:secrets failed. Review the findings above.");
  process.exit(result.status ?? 1);
}

console.log("scan:secrets passed.");
