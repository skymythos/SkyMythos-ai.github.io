import assert from "node:assert/strict";
import test from "node:test";
import { deploymentManifest, selectSolirRelease } from "./solir-release.mjs";

const releasesUrl = "https://github.com/skymythos/Solir/releases";

function release(tag, publishedAt, overrides = {}) {
  const version = tag.replace(/^v/, "");
  const assets = ["arm64", "x86_64"].map((arch) => {
    const name = `Solir-${version}-${arch}.dmg`;
    return {
      name,
      size: arch === "arm64" ? 123 : 456,
      state: "uploaded",
      browser_download_url: `${releasesUrl}/download/${tag}/${name}`,
    };
  });
  return {
    tag_name: tag,
    published_at: publishedAt,
    draft: false,
    prerelease: false,
    html_url: `${releasesUrl}/tag/${tag}`,
    assets,
    ...overrides,
  };
}

test("selects the most recently published complete release, including prereleases", () => {
  const latest = release("nightly-20300202", "2030-02-02T00:00:00Z", { prerelease: true });
  const checksumUrl = `${releasesUrl}/download/${latest.tag_name}/SHA256SUMS.txt`;
  latest.assets.push({ name: "SHA256SUMS.txt", size: 80, state: "uploaded", browser_download_url: checksumUrl });
  const result = selectSolirRelease([release("v2.0.0", "2030-01-01T00:00:00Z"), latest]);
  assert.deepEqual(result, {
    tag: latest.tag_name,
    prerelease: true,
    notesUrl: latest.html_url,
    installers: latest.assets.slice(0, 2).map((asset, index) => ({
      arch: index === 0 ? "arm64" : "x86_64",
      size: asset.size,
      url: asset.browser_download_url,
    })),
    checksumUrl,
  });
});

test("skips invalid releases and falls back to an older complete release", () => {
  const valid = release("v2.0.0", "2030-01-01T00:00:00Z");
  const invalid = () => release("v3.0.0", "2030-02-01T00:00:00Z");
  const missing = invalid();
  missing.assets.pop();
  const pending = invalid();
  pending.assets[0].state = "starter";
  const empty = invalid();
  empty.assets[1].size = 0;
  const foreign = invalid();
  foreign.assets[0].browser_download_url = "https://example.com/file.dmg";
  const mixed = invalid();
  mixed.assets[1] = valid.assets[1];
  for (const candidate of [missing, pending, empty, foreign, mixed, { ...invalid(), draft: true }, { ...invalid(), published_at: null }]) {
    const result = selectSolirRelease([candidate, valid]);
    assert.equal(result.tag, valid.tag_name);
    assert.equal(result.checksumUrl, null);
    assert.throws(() => selectSolirRelease([candidate]));
  }
});

test("rejects an empty release list", () => {
  assert.throws(() => selectSolirRelease([]));
});

function publishedRelease(id, tag, date, prerelease = false) {
  const result = release(tag, date, { id, prerelease });
  result.assets.push({
    name: "SHA256SUMS.txt",
    size: 193,
    state: "uploaded",
    browser_download_url: `${releasesUrl}/download/${tag}/SHA256SUMS.txt`,
  });
  return result;
}

const notification = { SOLIR_RELEASE_ID: "2", GITHUB_SHA: "abc123", GITHUB_RUN_ID: "123" };

test("release notifications wait for both installers and the same release's checksum", async t => {
  const old = publishedRelease(1, "v3.0.0", "2030-01-01T00:00:00Z");
  const latest = publishedRelease(2, "v3.1.0-rc.1", "2030-02-01T00:00:00Z", true);
  const request = t.mock.method(globalThis, "fetch", async () => new Response(null, { status: 404 }));
  await assert.rejects(deploymentManifest([[old]], { ...notification, SOLIR_RELEASE_ID: "bad" }));
  await assert.rejects(deploymentManifest([[old]], notification));
  latest.assets[1].state = "starter";
  await assert.rejects(deploymentManifest([[old, latest]], notification));
  latest.assets[1].state = "uploaded";
  latest.assets[2].state = "starter";
  await assert.rejects(deploymentManifest([[old, latest]], notification));
  assert.equal(request.mock.callCount(), 0);
  latest.assets[2].state = "uploaded";
  assert.equal((await deploymentManifest([[old, latest]], notification)).tag, latest.tag_name);
  const pending = publishedRelease(3, "v3.1.0", "2030-03-01T00:00:00Z");
  pending.assets[2].state = "starter";
  assert.equal((await deploymentManifest([[pending, latest]], notification)).tag, latest.tag_name);
  pending.assets[2].state = "uploaded";
  assert.equal((await deploymentManifest([[pending, latest]], notification)).tag, pending.tag_name);
});

test("late or duplicate notifications use the newest complete release and skip unchanged deployments", async t => {
  const old = publishedRelease(1, "v3.1.0-rc.1", "2030-01-01T00:00:00Z", true);
  const latest = publishedRelease(2, "v3.1.0", "2030-02-02T00:00:00Z");
  const pages = [[old], [latest]];
  const live = { ...selectSolirRelease([latest]), siteCommit: notification.GITHUB_SHA };
  const request = t.mock.method(globalThis, "fetch", async () => Response.json(live));
  assert.equal(await deploymentManifest(pages, notification), null);
  assert.equal(await deploymentManifest(pages, { ...notification, SOLIR_RELEASE_ID: "1" }), null);
  assert.equal((await deploymentManifest(pages, { ...notification, GITHUB_SHA: "def456" })).siteCommit, "def456");
  latest.assets[0].size++;
  assert.equal((await deploymentManifest(pages, notification)).installers[0].size, latest.assets[0].size);
  request.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  await assert.rejects(deploymentManifest(pages, notification), /503/);
  for (const event of ["push", "workflow_dispatch"]) {
    assert.equal((await deploymentManifest(pages, { GITHUB_EVENT_NAME: event, SOLIR_RELEASE_ID: "" })).tag, latest.tag_name);
  }
});
