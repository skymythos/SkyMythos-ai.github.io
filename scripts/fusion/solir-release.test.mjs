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

test("only skips scheduled builds with the same downloads and site commit", async t => {
  const old = release("v3.1.0-rc.1", "2030-01-01T00:00:00Z", { prerelease: true });
  const latest = release("v3.1.0", "2030-02-02T00:00:00Z");
  const pages = [[old], [latest]];
  const env = { GITHUB_EVENT_NAME: "schedule", GITHUB_SHA: "abc123", GITHUB_RUN_ID: "123" };
  const live = { ...selectSolirRelease([latest]), siteCommit: env.GITHUB_SHA };
  const request = t.mock.method(globalThis, "fetch", async () => Response.json(live));
  assert.equal(await deploymentManifest(pages, env), null);
  assert.equal((await deploymentManifest(pages, { ...env, GITHUB_SHA: "def456" })).siteCommit, "def456");
  latest.assets[1].state = "starter";
  assert.equal((await deploymentManifest(pages, env)).tag, old.tag_name);
  latest.assets[1].state = "uploaded";
  latest.assets[0].size++;
  assert.equal((await deploymentManifest(pages, env)).installers[0].size, latest.assets[0].size);
  request.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  await assert.rejects(deploymentManifest(pages, env), /503/);
  for (const event of ["push", "workflow_dispatch"]) {
    assert.equal((await deploymentManifest(pages, { ...env, GITHUB_EVENT_NAME: event })).tag, latest.tag_name);
  }
});
