// Render checks out the pinned private submodule using its GitHub connection.
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const assetRoot = path.resolve(__dirname, "..", "private-assets");
const checkout = path.join(assetRoot, "lymington-package");
const source = path.join(checkout, "r7");
const manifest = path.join(checkout, "RELEASE.json");
const target = path.join(assetRoot, "lymington-r7");

if (process.argv.includes("--if-configured") && !process.env.RENDER && !fs.existsSync(manifest)) {
  process.exit(0);
}
if (!fs.existsSync(manifest)) {
  throw new Error("The private Lymington release is missing. Check the Render GitHub app's access to the package repository.");
}
const release = JSON.parse(fs.readFileSync(manifest, "utf8"));
if (release.release !== "r7" || release.fileCount !== 114 || release.files?.length !== release.fileCount) {
  throw new Error("Expected the complete Lymington r7 release manifest.");
}

const staging = fs.mkdtempSync(path.join(assetRoot, "staging-"));
try {
  const paths = new Set();
  let totalBytes = 0;
  for (const entry of release.files) {
    const input = path.resolve(source, entry.path);
    if (!input.startsWith(source + path.sep) || paths.has(input) || !/^[a-f0-9]{64}$/.test(entry.sha256)) {
      throw new Error("Invalid Lymington release manifest entry.");
    }
    paths.add(input);
    const bytes = fs.readFileSync(input);
    if (bytes.length !== entry.bytes || crypto.createHash("sha256").update(bytes).digest("hex") !== entry.sha256) {
      throw new Error("The Lymington package failed its integrity check.");
    }
    totalBytes += bytes.length;
    const output = path.join(staging, path.relative(source, input));
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, bytes);
  }
  if (totalBytes !== release.totalBytes) throw new Error("Incomplete Lymington package.");
  fs.rmSync(target, { recursive: true, force: true });
  fs.renameSync(staging, target);
  console.log(`Verified Lymington r7: ${paths.size} files, ${totalBytes} bytes.`);
} finally {
  fs.rmSync(staging, { recursive: true, force: true });
}
