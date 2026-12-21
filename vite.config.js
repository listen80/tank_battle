import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));

// 线上引擎产物（引擎仓库 GitHub Pages）
const ENGINE_PROD = "https://listen80.github.io/small-canvas-game-engine/engine.js";

// 构建时把开发用 importmap（localhost 引擎）替换为线上引擎产物地址
function rewriteEngineImportmap() {
  return {
    name: "rewrite-engine-importmap",
    transformIndexHtml(html) {
      const map = `
  <script type="importmap">
    {
      "imports": {
        "Engine": "${ENGINE_PROD}"
      }
    }
  </script>`;
      return html.replace(/<script type="importmap">[\s\S]*?<\/script>\s*/, map);
    },
  };
}

export default defineConfig({
  base: "./",
  resolve: {
    // 源码内 Data/ Com/ Scene/ 前缀别名映射到本地目录（构建期解析打包）
    alias: [
      { find: /^Data\//, replacement: join(root, "js", "Data") + "/" },
      { find: /^Com\//, replacement: join(root, "js", "Com") + "/" },
      { find: /^Scene\//, replacement: join(root, "js", "Scene") + "/" },
    ],
  },
  plugins: [rewriteEngineImportmap()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
    rollupOptions: {
      // Engine 外部化，运行时由 importmap 提供
      external: ["Engine"],
    },
  },
});
