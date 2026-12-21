// 构建后把运行时按字符串路径加载的图片/音频原样拷贝到 docs/
// （这些资源不经过 import，Vite 不会自动收集，故在此保留目录结构）
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const outDir = join(root, "docs");

for (const dir of ["images", "audio"]) {
  const src = join(root, dir);
  if (!existsSync(src)) continue;
  const dest = join(outDir, dir);
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
  console.log(`copied ${dir}/ -> docs/${dir}/`);
}
