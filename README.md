# 科学探险站

**[打开游戏首页](https://yuty2009.github.io/edu-game/)**，或用手机扫描下方二维码。无需安装和登录。

<img src="qr.png" alt="科学探险站首页二维码" width="205">

| 游戏 | 适用年级 | 离线单文件 |
| --- | --- | --- |
| [物理奇航 · 92 关](https://yuty2009.github.io/edu-game/physics/) | 八、九年级 | [下载物理奇航](https://github.com/yuty2009/edu-game/raw/refs/heads/main/物理奇航-单文件版.html) |
| [化学奇境 · 47 关](https://yuty2009.github.io/edu-game/chemistry/) | 九年级 | [下载化学奇境](https://github.com/yuty2009/edu-game/raw/refs/heads/main/化学奇境-单文件版.html) |
| [生命奇旅 · 72 关](https://yuty2009.github.io/edu-game/biology/) | 七、八年级 | [下载生命奇旅](https://github.com/yuty2009/edu-game/raw/refs/heads/main/生命奇旅-单文件版.html) |

- 学生可以直接开始冒险，也可以按教材选关。老师可以在游戏地图右上角进入课堂模式。
- 进度保存在当前浏览器中。换设备、换浏览器或切换到离线版前，请先在游戏日志中导出存档，再到新环境导入。
- 教室网络不稳定时，提前下载离线单文件，用电脑浏览器打开。

## 进度与复习

同一关的两道错题可分开练习。重新作答时一次答对即可移出错题，重练不会改变主线续玩位置。主线全部满星后可从游戏日志查看并打印通关证书。请在对应学科中导入存档，物理版兼容原先没有学科标签的旧存档。

## 更新网页版

站点由 GitHub Pages 从 main 分支根目录发布。更新根目录的单文件 HTML 后，用 Node.js 和支持 libwebp 的 FFmpeg 运行 `node publish.cjs`。检查三个游戏目录下生成的页面及资源，再一同提交并推送。首页关卡数、下载大小和二维码为静态内容，变动时请同步更新。

## 检查通关流程

开发环境需已安装 Node.js、Playwright 和 Chrome。在仓库根目录执行 `node playthrough.cjs`。脚本使用临时浏览器上下文，从仓库内的网页加载三款游戏，检查全部 211 关的控件、选项、判分、续玩、证书和部分屏幕尺寸。脚本依据游戏给出的模型条件和答案运行，可发现流程或显示异常，知识点和答案仍需人工审核。
