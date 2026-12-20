# 时空奇旅 · Chrono Atlas

[**在线开始探索**](https://yuty2009.github.io/play-to-learn/chrono-atlas/)　·　[历史长河](https://yuty2009.github.io/play-to-learn/chrono-atlas/history/)　·　[地理探险](https://yuty2009.github.io/play-to-learn/chrono-atlas/geography/)

[返回学游记 · 全部游戏](https://yuty2009.github.io/play-to-learn/)

- [科学探险站 · 物理、化学、生物](https://yuty2009.github.io/play-to-learn/science-isles/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/science-isles)
- [数学王国 · 小学、初中数学](https://yuty2009.github.io/play-to-learn/math-kingdom/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/math-kingdom)
- [英语快线 · 小学、初中英语](https://yuty2009.github.io/play-to-learn/english-express/) · [项目源码](https://github.com/yuty2009/play-to-learn/tree/main/english-express)

学游记的历史与地理子项目。玩家根据线索在地图上寻找地点，串起一段历史或一组地理现象，最后用找到的证据回答问题。首页先展示“驼铃越过河西”，时间轴的任一关都可直接进入。

当前内容是初中阶段的主题选编，包含 64 关、187 次地点判断、64 道推理题和 34 组中外对照。还没有按教材版次逐节核对覆盖范围。

| 路线 | 关数 | 可直接进入的课堂示例 |
| --- | ---: | --- |
| 中国历史 | 16 | [河西走廊与丝路](https://yuty2009.github.io/play-to-learn/chrono-atlas/#ch-6)、[隋朝运河](https://yuty2009.github.io/play-to-learn/chrono-atlas/#ch-9) |
| 世界历史 | 16 | [尼罗河谷](https://yuty2009.github.io/play-to-learn/chrono-atlas/#wh-1)、[环球航行](https://yuty2009.github.io/play-to-learn/chrono-atlas/#wh-10) |
| 中国地理 | 16 | [黄河与泥沙](https://yuty2009.github.io/play-to-learn/chrono-atlas/#cg-4)、[珠江口](https://yuty2009.github.io/play-to-learn/chrono-atlas/#cg-11) |
| 世界地理 | 16 | [安第斯山雨影](https://yuty2009.github.io/play-to-learn/chrono-atlas/#wg-5)、[巴拿马运河](https://yuty2009.github.io/play-to-learn/chrono-atlas/#wg-16) |

## 学生玩法

1. 切换中国和世界、历史和地理，或按地名、年代、标题打开关卡。可在底部横向滚动选关，历史按时期编排，地理按专题编排。时间轴间距不代表年代间隔。
2. 按线索点选地名。首次个人挑战时填写昵称。选错会得到方向提示，使用“给我提示”可直接标出目标。点已抵达的地点可查阅经纬度、部分地名的古今关系和相关关卡。
3. 到齐各站后阅读材料，答对推理题即可通关。完成得一星，定位全对且未使用提示加一星，推理首次答对再加一星。最高成绩保留。错误或使用提示会进入“待复习”，重新满星通关后移出。
4. 右上角星星打开个人旅程。分享仅在点击后调用系统分享或复制成绩，可关闭昵称。线上分享附带当前关卡链接，不会发送浏览器存档。

## 一节读图课

以“商队和船队怎样选补给点”为例。

- 打开中国历史第 6 关，进入课堂模式，隐去地名。让学生在图上辨认山地、盆地和走廊，说出判断依据。
- 按“下一站”逐一显示地点，也可自动演示或使用翻页器。Page Down 向前推进，Page Up 返回上一站。展开讨论答案前先收集学生的推断。
- 点击“中外对照”，将丝路商旅与环球航行放在一起。两图独立缩放，分别标明年代。让学生讨论哪些条件可以从地形直接观察，哪些还需要风向、水源、港口等材料。
- 从对照图进入世界历史第 10 关。观察太平洋如何跨越地图左右边缘。用“全景”和“回到关卡视野”切换观察范围。
- 退出课堂后回到原来的个人关卡。演示不计星、不写错题，不要求注册昵称。

## 选题与讲解

关卡、提示、干扰项、解析和中外对照都以读图、年代顺序和可核对的史料为依据。历史课可以涉及战争、条约或社会变迁，交代时间、地点、当事人和可查证的结果。涉及不同解释时，说明材料能支持哪些结论，不要求学生认同某种政治立场，也不以立场作为计分条件。

地理任务优先使用地貌、水系、气候、聚落和交通线索。地名用于定位，代表点和教学连线不用于判定政治归属。新增内容时同步检查学生题目、教师讲解、对照题和地点说明。

## 地图与内容依据

底图采用 [Natural Earth II 1:50m](https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-2/) 的 NE2_50M_SR_W 地形与水体，先显示 2048 × 1024 的轻量底图，再在后台加载 8192 × 4096 的高清图。[主要河流](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-rivers-lake-centerlines/)按显示尺度筛选并转为本地折线。参见 [Natural Earth 使用说明](https://www.naturalearthdata.com/about/terms-of-use/)。浏览器无需外部地图服务或密钥。

地图使用经纬度等距圆柱投影，高纬度会变形。区域用代表点定位。古城位置、区域点位、路线转折和地名变迁说明均为教学示意。古代事件叠加在现代地形上。河流、行军、事件和并列比较题使用编号点，其他题中的虚线表示学习顺序，不能据此量取实际里程或推断历史疆界。

参考 [江山时序](https://github.com/DeanChensj/jiangshan-map) 中的时序导航、地点查阅、轨迹回放和地图定位问答。独立编写地图绘制、判题和课程内容，未引入该项目代码、截图、历史政区数据或受限的 CHGIS 图层。

备课可查阅 [义务教育课程方案及课程标准（2022 年版）](https://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html)。下列材料可辅助核对部分主题。

| 主题 | 延伸阅读 |
| --- | --- |
| 丝路、运河与水利 | 联合国教科文组织的[长安—天山廊道](https://whc.unesco.org/en/list/1442/)、[大运河](https://whc.unesco.org/en/list/1443/)和[青城山与都江堰](https://whc.unesco.org/en/list/1001/) |
| 跨区域文化交流 | [那烂陀遗址](https://whc.unesco.org/en/list/1502/) |
| 1666 年伦敦大火与受灾街区图 | [伦敦博物馆馆藏与介绍](https://www.londonmuseum.org.uk/collections/london-stories/great-fire-of-london/) |
| 联合国宪章的签署与生效 | [联合国宪章](https://www.un.org/en/about-us/un-charter) |
| 降水与山脉 | [雨影](https://education.nationalgeographic.org/resource/rain-shadow/)与[南美洲自然地理](https://education.nationalgeographic.org/resource/south-america-physical-geography/) |

## 开发与验证

开发时可在本学科目录运行 `node preview.cjs`，预览服务仅监听本机。子项目使用静态网页，历史与地理入口共用一个引擎。

- `places.js` 保存地点代表坐标，`data.js` 定义路线、关卡字段与示意折点。四个关卡文件使用 ch、wh、cg、wg 登记，编号是固定存档标识。当前每科第 0–15 号为中国，第 16–31 号为世界。扩容前须先改用稳定编号并迁移旧存档。
- `pairs.js` 保存中外对照和部分地名关系。新增关卡时需检查两地的时间尺度、空间尺度和证据边界。每题答案数组第一项为正确答案，运行时打乱选项。
- `map.js` 负责绘图、定位、交互与地名避让。地图、题目和插图都在本地。`game.js` 管理进度、课堂隔离和分享。
- 同源共用 `play-to-learn.player.v1`。两科使用 `chrono-atlas.history.v1` 和 `chrono-atlas.geography.v1`，总入口用 `chrono-atlas.last.v1` 恢复上次关卡。数据仅保存在当前浏览器。
- 安装 Playwright 和 Chrome 后，在本学科目录运行 `node check.cjs`。测试在隔离的浏览器环境中全程点击通关，并验证错题、成绩分享文本、存档恢复、对照题、演示与五种窗口尺寸。自动化使用题库答案检查流程，不能代替教师的史实和地理内容校对。
