# 学游记 · Play to Learn

[在线打开学游记](https://yuty2009.github.io/play-to-learn/) · 在游戏中学习。选择学科即可开始，手机和电脑都能玩。

[教师用逐关清单与审校记录](教学审校/README.md) · 含参考答案、易错点和复验方法。

## 科学奇屿 · Science Isles

[在线进入科学探险站](https://yuty2009.github.io/play-to-learn/science-isles/)　·　[物理奇航](https://yuty2009.github.io/play-to-learn/science-isles/physics/)　·　[化学奇境](https://yuty2009.github.io/play-to-learn/science-isles/chemistry/)　·　[生命奇旅](https://yuty2009.github.io/play-to-learn/science-isles/biology/)

## 时空奇旅 · Chrono Atlas

[在线进入时空奇旅](https://yuty2009.github.io/play-to-learn/chrono-atlas/) · [历史长河](https://yuty2009.github.io/play-to-learn/chrono-atlas/history/) · [地理探险](https://yuty2009.github.io/play-to-learn/chrono-atlas/geography/) · [项目设计与关卡](https://github.com/yuty2009/play-to-learn/tree/main/chrono-atlas#readme)

历史长河与地理探险各 32 关，均含中国和世界两个部分。

## 数学王国 · Math Kingdom

[在线进入数学王国](https://yuty2009.github.io/play-to-learn/math-kingdom/) · [小学数学](https://yuty2009.github.io/play-to-learn/math-kingdom/primary/) · [初中数学](https://yuty2009.github.io/play-to-learn/math-kingdom/junior/) · [玩法与设计](https://github.com/yuty2009/play-to-learn/tree/main/math-kingdom#readme)

小学 36 关、初中 18 关，支持动画实验、强化练习和课堂演示。

## 英语快线 · English Express

[在线进入英语快线](https://yuty2009.github.io/play-to-learn/english-express/) · [小学英语](https://yuty2009.github.io/play-to-learn/english-express/primary/) · [初中英语](https://yuty2009.github.io/play-to-learn/english-express/junior/) · [玩法与课堂说明](https://github.com/yuty2009/play-to-learn/tree/main/english-express#readme)

小学 36 站，初中 18 站。另有[课本同步](english-express/教材对照.md)，含人教新版小学三至六年级、初中七至九年级及沪教八上，共 101 个单元，每个单元有换题自测和情境挑战。支持听力、跟读、词卡、拼写、对话、阅读和间隔复习。

## 工作区

终端工作目录为本仓库根目录。运行 `node preview.cjs` 后访问 [本机预览](http://127.0.0.1:4173/)。预览服务只监听本机。

- `index.html`、`home.css` 和 `home.js` 负责首页、导航和进度展示。
- `projects.js` 登记子项目和已开放的游戏。
- `science-isles/`、`chrono-atlas/`、`math-kingdom/` 和 `english-express/` 分别保存科学、史地、数学和英语游戏。源码、素材和测试随主仓库一起维护。

## 如何增加学科

在根目录创建新学科目录，并在 `projects.js` 添加项目名称、目录和游戏清单。每个项目和游戏目录提供 `index.html`，游戏目录还需提供 `cover.webp` 和 `guide.webp`。也可以设置 art 为 svg 来使用同名矢量图。同一个项目可以包含多款游戏。

同一浏览器、同一来源使用 `play-to-learn.player.v1` 保存玩家资料（`id`、`name`、`showName`）。各游戏使用独立存档键，星数来自 `stars` 中每关的 0 至 3 星。首页仅读取数据。当前版本没有进度服务器，本机预览与 GitHub Pages 的浏览器数据互相独立。

## 测试

安装 Playwright 和 Chrome 的开发环境可运行 `node check.cjs`，验证学科入口和探险护照。运行 `node math-kingdom/check.cjs --hub` 检查数学王国。运行 `node english-express/check.cjs --hub` 检查英语快线。运行 `node chrono-atlas/check.cjs --hub` 检查时空奇旅全部关卡。科学子项目的全部关卡测试见 [科学项目说明](science-isles/README.md)。

## 更新网站

在仓库根目录提交改动并推送至 `main`，GitHub Pages 从该分支根目录发布整站。修改科学游戏源码后，先运行 `node science-isles/publish.cjs` 更新三个游戏页面。分享时请使用上面的在线链接，原独立站网址已迁移到 `/play-to-learn/` 下。
