# 比格多栋游乐场 🎡🐶

一套纯静态、移动端友好的比格犬主题休闲小游戏合集，托管于 GitHub Pages，支持微信单手操作、本机 `localStorage` 自动存档与真实比格犬 `wer` 叫音效。

## 🎮 在线游玩

- **游乐场总大厅**：https://charon131.github.io/dodong-watermelon/hub.html
- **合成比格多栋（合成大西瓜）**：https://charon131.github.io/dodong-watermelon/
- **狗了个狗（叠层三消）**：https://charon131.github.io/dodong-watermelon/sheep.html
- **抓多栋（物理三消）**：https://charon131.github.io/dodong-watermelon/catch.html
- **比格多栋 2048**：https://charon131.github.io/dodong-watermelon/2048.html
- **狂奔比格（无尽跑酷）**：https://charon131.github.io/dodong-watermelon/run.html

## 📁 项目结构

```text
.
├── hub.html                 # 游乐场大厅入口
├── index.html               # 合成比格多栋
├── sheep.html               # 狗了个狗
├── catch.html               # 抓多栋
├── 2048.html                # 比格多栋 2048
├── run.html                 # 狂奔比格
└── assets/
    ├── vendor/
    │   └── matter.min.js    # Matter.js 0.20.0 (MIT)
    ├── js/
    │   ├── dodong-kit.js    # 共享 Web Audio 音效引擎与大厅素材配置
    │   ├── pack-watermelon.js
    │   ├── pack-sheep.js
    │   ├── pack-catch.js
    │   ├── pack-2048.js
    │   └── pack-run.js
    ├── audio/               # 真实比格犬音效样本 (MP3)
    └── images/              # 各游戏独立静态图片素材 (WebP)
        ├── hub/
        ├── watermelon/
        ├── sheep/
        ├── catch/
        ├── 2048/
        └── run/
```

## 🧾 致谢

- 物理引擎：[Matter.js](https://brm.io/matter-js/) (MIT License)
- 比格犬原声样本：n_audioman (CC BY 4.0) & Jace (CC0) via Freesound.org
