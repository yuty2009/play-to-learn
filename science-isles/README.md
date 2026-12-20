# Science Isles · 科学探险站

「学游记 · Play to Learn」的科学子项目，包含物理奇航、化学奇境和生命奇旅，可独立运行。

**[在线开始游戏](https://yuty2009.github.io/play-to-learn/science-isles/)**

[返回学游记 · 全部游戏](https://yuty2009.github.io/play-to-learn/)

- [时空奇旅 · 历史、地理](https://yuty2009.github.io/play-to-learn/chrono-atlas/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/chrono-atlas)
- [数学王国 · 小学、初中数学](https://yuty2009.github.io/play-to-learn/math-kingdom/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/math-kingdom)
- [英语快线 · 小学、初中英语](https://yuty2009.github.io/play-to-learn/english-express/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/english-express)

用手机扫描下方二维码，或在电脑、平板上点击学科名称即可开玩。无需安装和登录。

<img src="qr.png" alt="科学探险站首页二维码" width="205">

## 选择学科，在线闯关

| 游戏 | 适用年级 | 使用说明 |
| --- | --- | --- |
| [物理奇航 · 92 关](https://yuty2009.github.io/play-to-learn/science-isles/physics/) | 八、九年级 | [使用说明](physics/使用说明.md) |
| [化学奇境 · 47 关](https://yuty2009.github.io/play-to-learn/science-isles/chemistry/) | 九年级 | [使用说明](chemistry/使用说明.md) |
| [生命奇旅 · 72 关](https://yuty2009.github.io/play-to-learn/science-isles/biology/) | 七、八年级 | [使用说明](biology/使用说明.md) |

- 学生可以直接开始冒险，也可以按教材选关。老师可以在游戏地图右上角进入课堂模式。
- 进度保存在当前浏览器中。换设备、换浏览器或清除网站数据前，请先在游戏日志中导出存档，再到新环境导入。

## 探险护照

首次进入任一学科时，填写 1 至 10 个字的昵称，也可以点“换一个”随机生成。请使用代号，避免填写真实姓名。到游戏日志查看玩家 ID 或修改昵称，改名不会重置进度。共用同一浏览器配置的玩家会共用一份资料和存档，公用电脑请使用独立浏览器配置。

同一浏览器、同一网站下的三科共用学游记探险护照（`play-to-learn.player.v1`），昵称和随机 ID 保存在本机，各科进度分别存储。换浏览器或清除网站数据后会生成新的 ID。玩家 ID 仅作本机标识，无法用于登录或恢复进度。导出的学科存档不包含玩家资料。

## 和同学一起玩

在首页点“分享项目”可扫码或复制游戏大厅链接。点 Star 会前往 GitHub 仓库，可在那里登录并点亮 Star。

点游戏地图上的星数可以切换项目分享和成绩分享。过关后、日志和满星证书中也可分享成绩。可以复制链接、保存带二维码的 PNG 成绩卡，支持系统分享的设备还能直接选择应用发送。好友扫码即可查看成绩并在线挑战。

分享成绩默认带上昵称，取消勾选后新生成的链接、二维码和图片只展示该科的星数和满星关数。已发出的旧链接或图片不会随改名更新。打开链接后可和本机进度对照，不会导入存档。任何拿到链接的人都能查看和转发。昵称和数字均可手动修改，适合同学互相鼓励，请勿用作正式评分。

## 进度与复习

同一关的两道错题可分开练习。重新作答时一次答对即可移出错题，重练不会改变主线续玩位置。主线全部满星后可从游戏日志查看并打印通关证书。请在对应学科中导入存档，物理版兼容原先没有学科标签的旧存档。

## 更新网页版

在 `science-isles` 根目录工作。学科源码、素材和测试分别放在 `physics/`、`chemistry/`、`biology/`。各科的 `source.html` 指定脚本和样式的加载顺序。修改源文件后，运行 `node publish.cjs` 检查关卡、生成教材对照表并更新各科 `index.html`。也可用 `node publish.cjs physics` 只更新物理。

替换 PNG 原图后，安装支持 libwebp 的 FFmpeg，运行 `node publish.cjs --images` 更新 WebP。日常修改题目、脚本和样式只需要 Node.js。将源文件和生成的页面一起提交，GitHub Pages 从 main 分支根目录发布。

如需在自己的服务器签发 UUID，可启动 `node server/player-id.mjs`，将同源 POST /science-isles/player-id 反向代理到 http://127.0.0.1:8791/science-isles/player-id，并在生成网页版时设置环境变量 `EDU_PLAYER_IDS=server`。接口不接收昵称或进度，不建库。接口不可用时改由本机生成。默认发布不启用此接口。

## 检查通关流程

开发环境需已安装 Node.js、Playwright 和 Chrome。在 `science-isles/` 目录执行 `node playthrough.cjs`。脚本使用临时浏览器上下文，从仓库内的网页加载三款游戏，检查全部 211 关的控件、选项、判分、续玩、证书和部分屏幕尺寸。脚本依据游戏给出的模型条件和答案运行，可发现流程或显示异常，知识点和答案仍需人工审核。
