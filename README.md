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

## 更新网页版

站点由 GitHub Pages 从 main 分支根目录发布。更新根目录的单文件 HTML 后，用 Node.js 和支持 libwebp 的 FFmpeg 运行 `node publish.cjs`。检查三个游戏目录下生成的页面及资源，再一同提交并推送。首页关卡数、下载大小和二维码为静态内容，变动时请同步更新。
