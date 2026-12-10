/*
 * Retrieves the static Lymington r7 package from its private GitHub repository
 * at build time. The resulting files are intentionally ignored by this public
 * host repository and are only served through the /lymington entitlement.
 */
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const repository = String(process.env.LYMINGTON_PACKAGE_REPOSITORY || "").trim();
const ref = String(process.env.LYMINGTON_PACKAGE_REF || "release/r7").trim();
const token = String(process.env.LYMINGTON_PACKAGE_GITHUB_TOKEN || "").trim();
const target = path.join(root, "private-assets", "lymington-r7");

if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) {
  throw new Error("LYMINGTON_PACKAGE_REPOSITORY must use owner/repository format.");
}
if (!/^[A-Za-z0-9_.\/-]+$/.test(ref)) {
  throw new Error("LYMINGTON_PACKAGE_REF contains unsupported characters.");
}
if (!token) {
  throw new Error("LYMINGTON_PACKAGE_GITHUB_TOKEN is not set.");
}

const checkout = fs.mkdtempSync(path.join(os.tmpdir(), "lymington-r7-"));
try {
  // Keep the token out of command arguments and out of the checked-out remote URL.
  const basicAuth = Buffer.from(`x-access-token:${token}`).toString("base64");
  const clone = spawnSync("git", [
    "clone", "--depth", "1", "--branch", ref,
    `https://github.com/${repository}.git`, checkout
  ], {
    encoding: "utf8",
    env: {
      ...process.env,
      GIT_CONFIG_COUNT: "1",
      GIT_CONFIG_KEY_0: "http.https://github.com/.extraheader",
      GIT_CONFIG_VALUE_0: `AUTHORIZATION: basic ${basicAuth}`
    }
  });
  if (clone.status !== 0) {
    throw new Error("Could not retrieve the private Lymington package from GitHub.");
  }

  const releasePath = path.join(checkout, "RELEASE.json");
  const sourcePath = path.join(checkout, "r7");
  if (!fs.existsSync(releasePath) || !fs.existsSync(sourcePath)) {
    throw new Error("Private package release is missing RELEASE.json or the r7 directory.");
  }
  const release = JSON.parse(fs.readFileSync(releasePath, "utf8"));
  if (release.release !== "r7" || !Array.isArray(release.files) || release.files.length === 0) {
    throw new Error("Private package release manifest is not an r7 manifest.");
  }
  for (const entry of release.files) {
    const relativePath = String(entry.path || "");
    const expectedHash = String(entry.sha256 || "").toLowerCase();
    const candidate = path.resolve(sourcePath, relativePath);
    if (!candidate.startsWith(`${sourcePath}${path.sep}`) || !/^[a-f0-9]{64}$/.test(expectedHash)) {
      throw new Error("Private package release manifest contains an invalid file entry.");
    }
    if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
      throw new Error("Private package release is incomplete.");
    }
    const actualHash = crypto.createHash("sha256").update(fs.readFileSync(candidate)).digest("hex");
    if (actualHash !== expectedHash) {
      throw new Error("Private package release did not pass its integrity check.");
    }
  }

  fs.rmSync(target, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.cpSync(sourcePath, target, { recursive: true });
  console.log(`Prepared verified Lymington ${release.release} package (${release.files.length} files).`);
} finally {
  fs.rmSync(checkout, { recursive: true, force: true });
}
