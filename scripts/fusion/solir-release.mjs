import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

const releasesUrl = "https://github.com/skymythos/Solir/releases";
const architectures = ["arm64", "x86_64"];

function uploadedAsset(release, name) {
  const url = `${releasesUrl}/download/${encodeURIComponent(release.tag_name)}/${encodeURIComponent(name)}`;
  return release.assets.find(asset =>
    asset.name === name && asset.state === "uploaded" && Number.isSafeInteger(asset.size) &&
    asset.size > 0 && asset.browser_download_url === url,
  );
}

export function selectSolirRelease(releases) {
  const published = releases.filter(release =>
    release.draft === false && typeof release.prerelease === "boolean" &&
    Number.isFinite(Date.parse(release.published_at)) && Array.isArray(release.assets) &&
    typeof release.tag_name === "string" && /^[a-zA-Z0-9][\w.+-]*$/.test(release.tag_name),
  );
  published.sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));

  for (const release of published) {
    const tag = release.tag_name;
    const version = tag.replace(/^v/, "");
    const installers = [];
    for (const arch of architectures) {
      const asset = uploadedAsset(release, `Solir-${version}-${arch}.dmg`);
      if (asset) installers.push({ arch, size: asset.size, url: asset.browser_download_url });
    }
    if (installers.length !== architectures.length) continue;
    return {
      tag,
      prerelease: release.prerelease,
      notesUrl: `${releasesUrl}/tag/${encodeURIComponent(tag)}`,
      installers,
      checksumUrl: uploadedAsset(release, "SHA256SUMS.txt")?.browser_download_url ?? null,
    };
  }
  throw new Error("未找到已上传 Apple Silicon 和 Intel 安装包的 Solir 公开版本");
}

export async function deploymentManifest(pages, env) {
  const manifest = selectSolirRelease(pages.flat());
  if (env.GITHUB_SHA) manifest.siteCommit = env.GITHUB_SHA;
  if (env.GITHUB_EVENT_NAME !== "schedule") return manifest;

  const response = await fetch(`https://skymythos.ai/solir-release.json?run=${env.GITHUB_RUN_ID}`, {
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 404) return manifest;
  if (!response.ok) throw new Error(`读取线上 Solir 版本失败，HTTP ${response.status}`);
  return isDeepStrictEqual(await response.json(), manifest) ? null : manifest;
}

if (import.meta.main) {
  const pages = JSON.parse(readFileSync(0, "utf8"));
  const manifest = await deploymentManifest(pages, process.env);
  if (manifest) console.log(JSON.stringify(manifest));
  else console.error("线上官网提交和 Solir 下载清单均未变化，跳过构建。");
}
