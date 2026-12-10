import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const tempDirectory = mkdtempSync(path.join(tmpdir(), "fsm-lymington-access-test-"));
const lymingtonDirectory = path.join(tempDirectory, "lymington");
const accessUsersPath = path.join(tempDirectory, "access-users.json");
const invitationsPath = path.join(tempDirectory, "invitations.json");
const port = 40000 + Math.floor(Math.random() * 1000);
const baseUrl = `http://127.0.0.1:${port}`;

mkdirSync(path.join(lymingtonDirectory, "assets"), { recursive: true });
mkdirSync(path.join(lymingtonDirectory, "data"), { recursive: true });
writeFileSync(path.join(lymingtonDirectory, "overview.html"), "<h1>Lymington overview</h1>");
writeFileSync(path.join(lymingtonDirectory, "assets", "original-drawing.pdf"), "drawing");
writeFileSync(path.join(lymingtonDirectory, "assets", "context-photo.webp"), "image");
writeFileSync(path.join(lymingtonDirectory, "data", "paired-grid.gz"), "grid");

const server = spawn(process.execPath, ["server.js"], {
  cwd: fileURLToPath(root),
  env: {
    ...process.env,
    PORT: String(port),
    ADMIN_USERNAME: "local-admin",
    ADMIN_PASSWORD: "test-only-admin-password",
    ACCESS_USERS_PATH: accessUsersPath,
    INVITATIONS_PATH: invitationsPath,
    LYMINGTON_ASSETS_PATH: lymingtonDirectory
  },
  stdio: ["ignore", "pipe", "pipe"]
});

let output = "";
server.stdout.on("data", (chunk) => { output += chunk.toString(); });
server.stderr.on("data", (chunk) => { output += chunk.toString(); });

function cookieFrom(response) {
  return String(response.headers.get("set-cookie") || "").split(";")[0];
}

async function request(url, options = {}) {
  return fetch(`${baseUrl}${url}`, { redirect: "manual", ...options });
}

async function waitForServer() {
  const deadline = Date.now() + 8000;
  let lastStatus = "no response";
  let lastError = "";
  while (Date.now() < deadline) {
    try {
      const response = await request("/login");
      lastStatus = String(response.status);
      if (response.status === 200) return;
    } catch (error) {
      // Server is still starting.
      lastError = `${error.message}${error.cause?.message ? ` (${error.cause.message})` : ""}`;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(`Test server did not start (last status: ${lastStatus}; last error: ${lastError}): ${output}`);
}

async function login(username, password) {
  const response = await request("/api/site-auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  return { response, body: await response.json(), cookie: cookieFrom(response) };
}

try {
  await waitForServer();

  for (const protectedUrl of [
    "/lymington/overview.html",
    "/lymington/assets/original-drawing.pdf",
    "/lymington/assets/context-photo.webp",
    "/lymington/data/paired-grid.gz"
  ]) {
    const response = await request(protectedUrl);
    assert.equal(response.status, 302, `${protectedUrl} should require a sign-in`);
    assert.equal(response.headers.get("location"), `/login?next=${encodeURIComponent(protectedUrl)}`);
  }

  const admin = await login("local-admin", "test-only-admin-password");
  assert.equal(admin.response.status, 200);
  assert.equal(admin.body.redirectTo, "/lymington/overview.html");

  const createViewer = await request("/api/access-users", {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: admin.cookie },
    body: JSON.stringify({
      username: "ryan-test",
      password: "ryan-test-password",
      label: "Ryan test",
      scopes: ["lymington"],
      active: true
    })
  });
  assert.equal(createViewer.status, 200);

  const createUnrelated = await request("/api/access-users", {
    method: "POST",
    headers: { "Content-Type": "application/json", Cookie: admin.cookie },
    body: JSON.stringify({
      username: "unrelated-test",
      password: "unrelated-test-password",
      label: "Unrelated test",
      active: true
    })
  });
  assert.equal(createUnrelated.status, 200);

  const viewer = await login("ryan-test", "ryan-test-password");
  assert.equal(viewer.response.status, 200);
  assert.equal(viewer.body.redirectTo, "/lymington/overview.html");
  assert.deepEqual(viewer.body.user.scopes, ["lymington"]);

  for (const protectedUrl of [
    "/lymington/overview.html",
    "/lymington/assets/original-drawing.pdf",
    "/lymington/assets/context-photo.webp",
    "/lymington/data/paired-grid.gz"
  ]) {
    const response = await request(protectedUrl, { headers: { Cookie: viewer.cookie } });
    assert.equal(response.status, 200, `${protectedUrl} should be readable to the Lymington viewer`);
  }
  const hiddenPackage = await request("/private-assets/lymington-r7/overview.html", { headers: { Cookie: viewer.cookie } });
  assert.equal(hiddenPackage.status, 403);
  const otherDemo = await request("/", { headers: { Cookie: viewer.cookie } });
  assert.equal(otherDemo.status, 403);

  const unrelated = await login("unrelated-test", "unrelated-test-password");
  assert.equal(unrelated.response.status, 200);
  assert.equal(unrelated.body.redirectTo, "/");
  const denied = await request("/lymington/overview.html", { headers: { Cookie: unrelated.cookie } });
  assert.equal(denied.status, 403);
  assert.match(await denied.text(), /does not have access/i);

  const privateCheckout = await request("/private-assets/lymington-package/RELEASE.json", { headers: { Cookie: unrelated.cookie } });
  assert.equal(privateCheckout.status, 404);

  const existingDemo = await request("/", { headers: { Cookie: unrelated.cookie } });
  assert.equal(existingDemo.status, 200);

  const logout = await request("/api/site-auth/logout", { method: "POST", headers: { Cookie: viewer.cookie } });
  assert.equal(logout.status, 200);
  const freshAfterLogout = await request("/lymington/overview.html", { headers: { Cookie: viewer.cookie } });
  assert.equal(freshAfterLogout.status, 302);

  const storedUsers = JSON.parse(readFileSync(accessUsersPath, "utf8"));
  assert.deepEqual(storedUsers.users.find((user) => user.username === "ryan-test").scopes, ["lymington"]);
} finally {
  server.kill();
  rmSync(tempDirectory, { recursive: true, force: true });
}
