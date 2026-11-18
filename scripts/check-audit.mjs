import { spawnSync } from "node:child_process";

const acceptedAdvisories = [
  {
    id: "GHSA-fc5q-39xc-vjpf",
    url: "https://github.com/advisories/GHSA-fc5q-39xc-vjpf",
    severity: "high",
    expires: "2026-12-18",
    reason:
      "No patched picomatch release exists. Upstream fix pull request 194 is still open. Recheck this exception after the expiry date.",
  },
];

function fail(message) {
  console.error(`check:audit failed: ${message}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const result = spawnSync("npm audit --json", {
  shell: true,
  encoding: "utf8",
  maxBuffer: 32 * 1024 * 1024,
});

const output = (result.stdout ?? "").trim();

if (!output) {
  fail("npm audit did not return JSON. Check the network connection and try again.");
}

let report;

try {
  report = JSON.parse(output);
} catch {
  fail("npm audit returned output that is not valid JSON.");
}

const advisories = new Map();

for (const [packageName, vulnerability] of Object.entries(report.vulnerabilities ?? {})) {
  for (const via of vulnerability.via ?? []) {
    if (typeof via !== "object") continue;

    const urlId = via.url?.split("/").pop();
    const id = urlId?.startsWith("GHSA-") ? urlId : (urlId ?? via.source ?? via.title);

    if (!id) continue;

    const existing = advisories.get(id);

    if (existing) {
      existing.packages.add(packageName);
      continue;
    }

    advisories.set(id, {
      id,
      url: via.url ?? "",
      title: via.title ?? id,
      severity: vulnerability.severity,
      packages: new Set([packageName]),
    });
  }
}

const blocking = [];
const accepted = [];

for (const advisory of advisories.values()) {
  if (advisory.severity !== "high" && advisory.severity !== "critical") continue;

  const exception = acceptedAdvisories.find(
    (item) => item.id === advisory.id && item.severity === advisory.severity,
  );

  if (!exception) {
    blocking.push(advisory);
    continue;
  }

  if (today > exception.expires) {
    blocking.push({ ...advisory, expired: exception.expires });
    continue;
  }

  accepted.push({ ...advisory, expires: exception.expires, reason: exception.reason });
}

if (blocking.length > 0) {
  const lines = blocking.map((advisory) => {
    const packages = Array.from(advisory.packages).join(", ");
    if (advisory.expired) {
      return `  ${advisory.id} expired on ${advisory.expired}: ${advisory.title} (${packages})`;
    }
    return `  ${advisory.id} [${advisory.severity}]: ${advisory.title} (${packages})${advisory.url ? `\n    ${advisory.url}` : ""}`;
  });

  fail(`unaccepted high or critical advisories:\n${lines.join("\n")}`);
}

if (accepted.length > 0) {
  for (const advisory of accepted) {
    console.log(
      `check:audit accepted ${advisory.id} until ${advisory.expires}: ${advisory.title}. ${advisory.reason}`,
    );
  }
}

const counts = report.metadata?.vulnerabilities ?? {};
console.log(
  `check:audit passed: ${accepted.length} accepted high advisory, no unaccepted high or critical advisories. Total: ${counts.total ?? 0} (critical ${counts.critical ?? 0}, high ${counts.high ?? 0}, moderate ${counts.moderate ?? 0}, low ${counts.low ?? 0}).`,
);
