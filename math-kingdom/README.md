# 数学王国 · Math Kingdom

[在线进入数学王国](https://yuty2009.github.io/play-to-learn/math-kingdom/) · [小学数学](https://yuty2009.github.io/play-to-learn/math-kingdom/primary/) · [初中数学](https://yuty2009.github.io/play-to-learn/math-kingdom/junior/)

手机和电脑均可直接在线游玩。学生可以按年级闯关，也可以在「找关卡」中直接搜索知识点。老师可以从地图进入「课堂模式」，免填昵称。

[返回学游记 · 全部游戏](https://yuty2009.github.io/play-to-learn/)

- [科学探险站 · 物理、化学、生物](https://yuty2009.github.io/play-to-learn/science-isles/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/science-isles)
- [时空奇旅 · 历史、地理](https://yuty2009.github.io/play-to-learn/chrono-atlas/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/chrono-atlas)
- [英语快线 · 小学、初中英语](https://yuty2009.github.io/play-to-learn/english-express/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/english-express)

## 先猜，再动手

- [围出最大的花园](https://yuty2009.github.io/play-to-learn/math-kingdom/#level-13)　选「动手挑战」。用 20 米篱笆围一个长方形花园，先猜哪种围法面积最大。把一条边从 1 米调到 9 米，记录另一边和方格数。找出长和宽互换后面积相同的两种摆法，再解释为什么过了 5 米，面积反而减小。
- [三角帆拼船](https://yuty2009.github.io/play-to-learn/math-kingdom/#level-28)　播放到第二块帆移动时暂停。让学生指出底和垂直的高。拼完后，请他们解释为什么求一块帆的面积要除以 2。切换到应用题，用面积和底反推高。
- [抛物线喷泉](https://yuty2009.github.io/play-to-learn/math-kingdom/#level-50)　选「动手挑战」。先固定 k，左右移动顶点，寻找两个等高端点的对称轴。再调 k，让水流同时经过喷口 (0, 0) 和水槽 (6, 0)。用方程验证 h = 3、k = 9，并区分最高点的位置和高度。

演示时可以拖动图形或时间条，也可以用 PageUp、PageDown 逐步观察。先请学生讲思路，再点「看讲解」。课堂模式可换题、切换基础题与应用题，演示过程不计入个人成绩。

## 个人练习

1. 先看动画，再挑战三道题。前两题选择，第三题填数，注意题目所求的量和单位。手机可以用 ± 切换正负号。
2. 完成得一星，全程答对加一星，不使用提示再加一星。重玩保留最高星级。11 项动手挑战另计宝石。
3. 答错或使用提示，该知识点会进入「强化练习 → 待复习」，保留最近一道需要订正的题。先订正原题，再独立连对三道变式题。订正本身不计入连对次数。也可以从「重难点」主动选题。
4. 卡住时点「回顾基础」，看完可以返回当前题，也可以转去练基础。点右上角星星查看成绩，分享时可选择是否附上昵称。

## 九个年级的精选关卡

每个年级六关。年级划分用于组织游戏，学校采用的教材和授课次序可能不同。当前版本聚焦部分关键概念，尚未覆盖教材全部章节。

| 年级 | 地图 | 本组主题 |
| --- | --- | --- |
| 一 | 晨露森林 | 凑十、破十、数位、求相差数、找规律、认识整时 |
| 二 | 齿轮小镇 | 乘法、平均分、有余数的除法、长度单位、经过时间、乘加 |
| 三 | 稻穗山谷 | 周长、面积、分数初步、同分母加法、倍、小数与钱币 |
| 四 | 星光工坊 | 乘法分配律、小数点移动、角度、三角形内角和、平均数、行程 |
| 五 | 奇巧港湾 | 简易方程、等值分数、平行四边形与三角形及梯形面积、长方体体积 |
| 六 | 圆月群岛 | 分数乘整数、按比分配、百分数、圆周长、圆面积、圆柱体积 |
| 七 | 天平要塞 | 有理数、同类项、一元一次方程、不等式、二元一次方程组、平行线 |
| 八 | 镜湖学院 | 轴对称、完全平方、勾股定理、一次函数、分式方程、中位数 |
| 九 | 星轨王城 | 一元二次方程、二次函数、反比例函数、相似三角形、锐角三角函数、概率 |

## 存档与维护

昵称沿用学游记的 `play-to-learn.player.v1`。星级、待复习题、强化进度和宝石分别存放在 `math-kingdom.primary.v1` 和 `math-kingdom.junior.v1`，上次关卡记录在 `math-kingdom.last.v1`。数据保存在当前浏览器的同一站点内。刷新会回到地图，清除站点数据会删除存档。共用设备建议老师先切换课堂模式。

- `courses.js` 定义关卡、先修关系、出题器和应用变式。关卡编号用于链接与存档，修改顺序时要同步处理已有存档。
- `visuals.js` 按题目参数和时间进度绘制 SVG。`workshops.js` 定义动手任务的控件范围、反馈和达成条件。
- `game.js` 管理地图、课堂与个人模式、练习和存档。`style.css` 和两个阶段目录中的 SVG 负责外观。
- 在本学科目录运行 `node verify.cjs` 检查生成题、图形数值和动手任务可解性。在可用 Playwright 和 Chrome 的环境运行 `node check.cjs` 自动完成两阶段挑战，检查触屏操作、强化练习和课堂演示。

设计时参考了本地 `cn-math-taxonomy-main` 的知识依赖、`manim` 的分步演示、`hegy` 的几何约束和 `wrong-notebook-main` 的复习状态设计。题目、插图和交互在本项目中独立实现，运行时无需加载这些项目。
