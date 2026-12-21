# Tank Battle（坦克大战）

经典坦克大战：操控坦克闯关，重温童年街机。基于 [small-canvas-game-engine](https://github.com/listen80/small-canvas-game-engine) 自研 Canvas 2D 引擎。

## 预览

<https://listen80.github.io/tank_battle/>

## 目录结构

```
tank_battle/
├── index.html          # 入口页面（importmap 指向引擎）
├── index.js            # 游戏入口
├── js/
│   ├── Data/           # 尺寸/资源清单/地图数据
│   ├── Com/            # 坦克/玩家/敌方/砖块组件
│   └── Scene/          # 标题/加载/地图/关卡/结算场景
├── images/             # 坦克/地形/爆炸贴图（GIF）
├── audio/              # 开火/爆炸/开场音效
├── package.json
├── vite.config.js      # 前缀别名 + Engine 外部化 + 构建期替换 importmap
└── tools/copy-assets.mjs
```

## 本地开发

```bash
# 1. 先在引擎仓库启动 dev 服务（localhost:5173）
cd ../small-canvas-game-engine && npm install && npm run dev

# 2. 另开终端启动本游戏
cd ../tank_battle && npm install && npm run dev
```

开发环境 `Engine` 经 importmap 指向 `http://localhost:5173/src/index.js`；`Data/ Com/ Scene/` 前缀由 Vite 别名在构建期解析；线上由构建产物 importmap 指向引擎 Pages 单文件 `engine.js`。

## 构建部署

```bash
npm run build   # 产物输出到 docs/，图片/音频随构建脚本拷贝；Engine 保持外部化
```

仓库开启 GitHub Pages（master 分支 `/docs`），即 `https://listen80.github.io/<repo>/`。

## 操作

- 触屏虚拟方向键 / 键盘方向键移动坦克，发射炮弹击碎敌方坦克，保卫基地。
