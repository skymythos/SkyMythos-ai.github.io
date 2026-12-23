import { createHash } from "node:crypto";
import { glob, readFile } from "node:fs/promises";
import path from "node:path";

const directories = {
  harness: ["docs", "solutions", "whitepaper", "product", "home/harness"],
  solir: ["home/solir"],
  lyra: ["home/lyra", "lyra-whitepaper"],
};

export async function screenshotAssets(assets, product) {
  const files = [];
  for (const directory of directories[product]) {
    const matches = await Array.fromAsync(glob(`${directory}/**/*.{png,webp}`, { cwd: assets }));
    if (!matches.length) throw new Error(`未找到 ${product} 截图目录中的图片 ${directory}`);
    files.push(...matches);
  }
  const hash = createHash("sha256");
  for (const file of files.sort()) {
    hash.update(file.split(path.sep).join("/")).update(await readFile(path.join(assets, file)));
  }
  const version = hash.digest("hex").slice(0, 16);
  return { files, version, root: `/sites/fusion/${product}/${version}` };
}
