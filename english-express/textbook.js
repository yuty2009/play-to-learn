'use strict'
// Each row is an original practice set. Stable keys use book + unit (including the three starter units).
const textbookUnits=(()=>{
 const units=[]
 let term,seq
 const rows=`#3上
交朋友|hello你好 friend朋友 name名字 smile微笑|介绍自己|I [am/is/are] Mia.|我是米娅。|用 I 说自己时，后面跟 am。
不同的家庭|mum妈妈 dad爸爸 sister姐妹 brother兄弟|介绍家人|This [is/are/am] my dad.|这是我爸爸。|向别人介绍一位家人，用 This is。
动物朋友|cat猫 dog狗 bird鸟 fish鱼|询问是什么|What [is/am/are] this?|这是什么？|this 指眼前的一个事物，和 is 搭配。
身边的植物|tree树 flower花 grass草 water水|表达喜好|I [like/likes/liking] flowers.|我喜欢花。|说我喜欢什么，用 I like 加喜欢的事物。
缤纷的颜色|red红色 green绿色 blue蓝色 yellow黄色|描述颜色|The leaf [is/am/are] green.|这片叶子是绿色的。|一片叶子是单数，用 is 加颜色。
有用的数字|one一 two二 three三 five五|数物品|I see three [cats/cat/cat's].|我看见三只猫。|three 是三，多只猫要用 cats。
#3下
认识新朋友|meet认识 new新的 class班级 teacher老师|礼貌问候|Nice to [meet/meets/meeting] you!|很高兴认识你！|打招呼用 Nice to meet you，to 后接动词原形。
言语和行动|please请 sorry对不起 help帮助 share分享|礼貌请求|Please [help/helps/helping] me.|请帮帮我。|用 Please 提出请求，后面直接说动作。
学习工具和感官|pencil铅笔 ruler尺子 eye眼睛 ear耳朵|感官与动作|I listen with my [ears/eyes/hands].|我用耳朵听。|listen 是听，with 在这里表示用什么。
健康食物|milk牛奶 egg鸡蛋 fruit水果 rice米饭|a 和 an|I want [an/a/two] egg.|我想要一个鸡蛋。|egg 以元音音素开头，一个鸡蛋说 an egg。
旧物新用|old旧的 box盒子 toy玩具 bag包|表达拥有|I [have/has/having] an old box.|我有一个旧盒子。|主语是 I，表达拥有用 have。
生活中的数字|ten十 twelve十二 age年龄 year年|询问年龄|How [old/many/much] are you?|你几岁了？|问年龄用 How old，问有几个用 How many。
#4上
家务小帮手|clean打扫 wash清洗 dish盘子 floor地板|能力表达|I can [wash/washes/washing] the dishes.|我会洗盘子。|can 后面用动词原形，即使主语换成 she 也一样。
我的朋友|tall高的 short矮的 quiet安静的 kind友善的|外貌描写|My friend [has/have/having] short hair.|我的朋友留着短发。|一个朋友用 has，描述头发可说 has short hair。
居住的地方|home家 room房间 kitchen厨房 bedroom卧室|询问位置|[Where/Who/When] is the kitchen?|厨房在哪里？|对地点提问用 Where，对人提问用 Who。
社区帮手|doctor医生 driver司机 farmer农民 job职业|介绍职业|My aunt is [a/an/two] doctor.|我姑姑是医生。|单数职业名词前常用 a 或 an。doctor 以辅音音素开头。
天气和我们|sunny晴朗的 rainy下雨的 windy有风的 cloudy多云的|描述天气|It is [windy/wind/winds] today.|今天有风。|描述天气用 It is 加形容词，wind 是名词，windy 是形容词。
四季的变化|spring春天 summer夏天 autumn秋天 winter冬天|季节介词|We swim [in/on/at] summer.|我们夏天游泳。|季节前一般用 in，具体某一天用 on。
#4下
班级公约|rule规则 listen听 speak说话 hand手|否定祈使句|Don't [run/runs/running] in class.|上课时不要跑。|提醒别人不要做某事，用 Don't 加动词原形。
家庭公约|bed床 early早的 read阅读 tidy整理|征求许可|Can I [read/reads/reading] here?|我可以在这里看书吗？|Can I 后接原形，用来询问自己能不能做某事。
上学时间|clock钟 time时间 breakfast早餐 school学校|整点报时|It's seven [o'clock/hours/minutes].|现在七点整。|报整点用数字加 o'clock，hours 表示时长。
去购物|buy购买 price价格 cheap便宜的 yuan元|询问价钱|How [much/many/old] is the hat?|这顶帽子多少钱？|问价格用 How much，问物品数量用 How many。
农场伙伴|cow奶牛 sheep绵羊 horse马 chicken鸡|复数指示词|These [are/is/am] sheep.|这些是绵羊。|these 指多个，配 are。sheep 单复数同形。
从农场到餐桌|seed种子 grow种植 pick采摘 vegetable蔬菜|动作顺序|First we [plant/plants/planting] the seeds.|首先我们播种。|first 标出第一步。一般现在时中，we 后用动词原形。
#5上
各有特点的朋友|clever聪明的 funny有趣的 shy害羞的 polite有礼貌的|询问性格|What [is/are/am] your friend like?|你的朋友是什么样的人？|询问一个人的特点可用 What is ... like，问喜好则用 What does ... like。
我的心情|happy快乐的 sad难过的 angry生气的 afraid害怕的|描述感受|I feel [happy/happily/happiness] today.|我今天很开心。|feel 表示感觉时，后面接形容词说明状态。
学习与玩耍|work工作 play玩耍 often经常 weekend周末|频率副词|She often [plays/play/playing] chess.|她经常下国际象棋。|often 表示经常，主语 she 要用 plays。
健康习惯|habit习惯 exercise锻炼 sleep睡觉 brush刷|提出建议|You should [brush/brushes/brushing] your teeth.|你应该刷牙。|should 表示建议，后面接动词原形。
我们吃的食物|bread面包 soup汤 noodle面条 beef牛肉|不可数名词|May I have some [bread/breads/a bread]?|可以给我一些面包吗？|bread 表示面包这种食物时不可数，some 后直接用 bread。
大自然与我们|river河流 mountain山 forest森林 lake湖泊|表示存在|There [is/are/am] a lake nearby.|附近有一个湖。|a lake 是单数，表示某处有一个湖用 There is。
#5下
遵守规则|follow遵守 cross穿过 wait等待 light信号灯|规则与义务|We must [wait/waits/waiting] here.|我们必须在这里等。|must 表示必须，后面用动词原形。
我们的社区|park公园 library图书馆 hospital医院 street街道|地点关系|The park is next [to/at/on] the library.|公园紧挨着图书馆。|next to 是固定搭配，表示紧挨着。
四季生活|season季节 warm暖和的 cool凉爽的 snow雪|选择疑问词|[Which/Who/Where] season do you like best?|你最喜欢哪个季节？|从几个季节中选一个，用 Which 加名词。
我的家乡|town城镇 village村庄 bridge桥 road道路|复数与存在|There [are/is/am] two bridges here.|这里有两座桥。|two bridges 是复数，前面搭配 There are。
外出旅行|train火车 plane飞机 bus公共汽车 ticket票|交通方式|We travel by [train/a train/the train].|我们坐火车旅行。|by 表示交通方式时，后面的交通工具一般不加冠词。
旅行计划|trip旅行 plan计划 visit参观 tomorrow明天|将来计划|We are going to [visit/visits/visiting] Beijing.|我们打算游览北京。|be going to 表示打算，to 后接动词原形。
#6上
奇妙的地方|place地方 museum博物馆 map地图 famous著名的|地点提问|[Where/When/Who] is the museum? — Near the lake.|博物馆在哪里？在湖边。|回答是地点 near the lake，应用 Where 提问。
欢聚时刻|party聚会 invite邀请 together一起 bring带来|发出邀请|Would you like to [come/coming/comes]?|你愿意来吗？|Would you like to 后接动词原形，用来邀请对方。
健康生活|healthy健康的 rest休息 sport运动 strong强壮的|运动频率|How [often/soon/many] do you run? — Twice a week.|你多久跑一次？每周两次。|Twice a week 回答频率。问频率用 How often。
管理零用钱|money钱 save节省 spend花费 pocket口袋|花费表达|I spend ten yuan [on/at/for] books.|我买书花了十元。|spend 加钱数再加 on，后面说明钱花在什么上。
探索太空|space太空 moon月球 earth地球 star星星|形容词比较级|The moon is [smaller/small/smallest] than Earth.|月球比地球小。|than 表示两者比较，small 加 er。
能源与自然|energy能源 light灯 turn转动 reuse再利用|动词短语|Please turn [off/away/into] the lights before leaving.|离开前请关灯。|turn off the lights 是关灯，turn on the lights 是开灯。
#6下
快乐相聚|team团队 join加入 game游戏 win获胜|过去时|Our team [won/wins/winning] yesterday.|我们队昨天获胜了。|yesterday 表示过去，win 的过去式是 won。
我们的传统|festival节日 lantern灯笼 tradition传统 celebrate庆祝|节日活动|We usually [eat/eats/eating] mooncakes at this festival.|这个节日我们通常吃月饼。|usually 表示习惯性动作，主语 we 后用 eat。
过去与现在|before以前 now现在 change变化 different不同的|今昔对比|There [was/is/were] a farm here ten years ago.|十年前这里有一个农场。|ago 指过去，a farm 是单数，所以用 was。
伟大的发明|invent发明 wheel轮子 machine机器 useful有用的|过去时疑问句|Who did you [ask/asked/asking] about the invention?|关于这项发明，你问了谁？|did 已表示过去，后面的动作 ask 保持原形。
#7上
见面问候|greet问候 everyone每个人 spell拼写 bell铃|预备 · 问候|How [are/is/am] you today?|你今天好吗？|问候对方用 How are you，主语 you 和 are 搭配。
整理物品|eraser橡皮 bottle瓶子 key钥匙 need需要|预备 · 方位|My keys [are/is/am] under the chair.|我的钥匙在椅子下面。|keys 是复数，搭配 are。under 表示在下方。
欢迎来农场|yard院子 goose鹅 carrot胡萝卜 count数数|预备 · 指示代词|What are [those/that/this] over there?|远处那些是什么？|are 提醒我们要选复数，over there 指远处。
你和我|country国家 hobby爱好 classmate同班同学 mistake错误|be 动词疑问句|[Is/Are/Am] your new classmate from Japan?|你的新同学来自日本吗？|一个新同学是第三人称单数，把 is 放到句首提问。
我们是一家人|member成员 son儿子 funny有趣的 together一起|名词所有格|This is my [sister's/sister/sisters] bike.|这是我姐姐的自行车。|一个姐姐的东西，用单数名词 sister 加 's 表示所属。
我的校园|building楼房 office办公室 field场地 hall大厅|存在句|There [are/is/has] two halls in our school.|我们学校有两个大厅。|表示某地有某物用 there be，two halls 对应 are。
喜欢的学科|biology生物学 history历史 reason理由 useful有用的|并列连词|Maths is difficult [but/or/so] interesting.|数学很难却很有趣。|难和有趣在这里形成转折，but 把两种特点连在一起。
有趣的社团|club社团 join加入 drum鼓 paint绘画|情态动词 can|Can your brother [play/plays/playing] chess?|你的哥哥会下国际象棋吗？|can 提前构成一般疑问句，主语后仍用动词原形。
一天的生活|usually通常 shower淋浴 brush刷 tooth牙齿|一般现在时|Lily usually [gets/get/getting] up at six.|莉莉通常六点起床。|usually 表示日常习惯，Lily 是第三人称单数。
生日快乐|celebrate庆祝 surprise惊喜 price价格 balloon气球|序数词与日期|My birthday is on June [third/three/thirteen].|我的生日是六月三日。|本题练习用序数词读日期。六月三日读作 June third。
#7下
动物朋友|panda熊猫 friendly友好的 wild野生的 protect保护|询问原因|[Why/Where/Who] do you like pandas? — Because they are cute.|你为什么喜欢熊猫？因为它们可爱。|Because 给出原因，用 Why 询问。
规则与秩序|rule规则 arrive到达 late迟到的 uniform制服|否定祈使句|Don't [arrive/arrives/arriving] late for class.|上课不要迟到。|Don't 后接动词原形，arrive late for 表示做某事迟到。
保持活力|fit健康的 exercise锻炼 twice两次 habit习惯|频率问答|How [often/soon/long] do you swim? — Every Friday.|你多久游一次泳？每周五。|Every Friday 表示频率。How long 问时长，How soon 问还要多久。
吃得合理|watermelon西瓜 sugar糖 bowl碗 meal一餐|可数与不可数|How [much/many/few] sugar do we need?|我们需要多少糖？|sugar 表示糖的总量时不可数，问量用 How much。
此时此刻|ride骑行 dance跳舞 now现在 practise练习|现在进行时|Look! The boys [are dancing/is dancing/dances].|看！男孩们正在跳舞。|Look 提示动作正在发生，复数主语配 are 加动词的 ing 形式。
阴晴雨雪|weather天气 rainy下雨的 dry干燥的 windy有风的|询问天气|[What/How/When] is the weather like today?|今天天气怎么样？|有 like 时用 What is the weather like，也可以说 How is the weather。
难忘的一天|museum博物馆 yesterday昨天 guide导游 trip旅行|一般过去时|We [visited/visit/visiting] the museum last Sunday.|上周日我们参观了博物馆。|last Sunday 表示已过去的时间，visit 加 ed。
从前的故事|story故事 forest森林 once曾经 find找到|不规则过去式|Yesterday a fox [found/finds/finding] a key.|昨天一只狐狸找到了一把钥匙。|过去的动作要用过去式，find 变为 found。
#8上
假期见闻|holiday假期 island岛屿 special特别的 beach海滩|复合不定代词|Did you see [anything special/special anything/anything specially]?|你看到什么特别的东西了吗？|形容词修饰 anything 时放在后面，疑问句中常用 anything。
温暖的家|chore家务 sweep打扫 rubbish垃圾 kitchen厨房|礼貌请求|Could you please [sweep/to sweep/swept] the floor?|请你扫一下地好吗？|Could you please 后接原形，could 在这里表示礼貌请求。
相同与不同|similar相似的 outgoing外向的 both两者都 better更好|比较级|My sister is [more outgoing/most outgoing/outgoing] than me.|我姐姐比我外向。|than 表示两者比较，outgoing 前加 more。
神奇的动植物|plant植物 large大的 forest森林 world世界|最高级|This is the [tallest/taller/tall] tree of all.|这是所有树中最高的一棵。|of all 给出了多者范围，要用最高级，tall 加 est。
美味的一餐|pour倒入 mix混合 salt盐 spoon勺子|数量与量词|How many [spoonfuls/spoonful/spoon] of salt do we need?|我们需要几勺盐？|salt 在这里不可数。一勺是 a spoonful，问几勺用 How many spoonfuls of salt。
为自己做计划|future未来 goal目标 improve提高 plan计划|be going to|He [is going to/are going to/going to] learn French.|他打算学法语。|be going to 里的 be 要随主语变化，he 对应 is。
明天的世界|robot机器人 machine机器 perhaps也许 prediction预测|一般将来时|Robots will [help/helps/helped] us in the future.|将来机器人会帮助我们。|will 后用动词原形，in the future 是将来时间。
学会沟通|communicate交流 advice建议 explain解释 trust信任|条件状语从句|If she [calls/will call/call] me, I will listen.|如果她给我打电话，我会倾听。|if 引导真实条件，主句用 will 表将来，从句用一般现在时。
#8上沪
查百科找事实|dinosaur恐龙 talented有才能的 artist艺术家 editor编辑|some 和 any|There aren't [any/some/no] pictures here.|这里一张图片也没有。|普通否定句中表示“一些”用 any。注意前面已有否定词 aren't。
奇妙的数字|challenge挑战 prize奖品 promise承诺 silver银|基数词与序数词|Mia finished [third/three/thirteen] in the race.|米娅在赛跑中得了第三名。|说名次用序数词，第三是 third，数量三是 three。
数字生活|laptop笔记本电脑 screen屏幕 digital数字的 software软件|形容词比较级与最高级|Of the three laptops, this is the [lightest/lighter/light] one.|三台笔记本电脑中，这台最轻。|比较三台，选其中最轻的一台，用最高级。
发明改变生活|wheel车轮 wing机翼 petrol汽油 metal金属|同级比较|This wheel is as [heavy/heavier/heaviest] as that one.|这个轮子和那个一样重。|两个 as 之间用形容词原级。
交流之旅|exchange交流 nervous紧张的 grateful感激的 homesick想家的|现在完成时与时间段|I have been here [for/since/at] two weeks.|我来这里已经两周了。|two weeks 是持续的一段时间，用 for。since 后接起点。
故事里的智慧|soldier士兵 captain首领 victory胜利 enemy敌人|现在完成时与一般过去时|I [finished/have finished/finishing] the story yesterday.|我昨天读完了这个故事。|yesterday 是已结束的过去时间，用一般过去时。finish 的过去式是 finished。
记忆的秘诀|repeat重复 link联系 list清单 image图像|unless 与 if ... not|Unless you [review/will review/reviewed] it, you may forget it.|如果不复习，你可能会忘掉它。|unless 在这里相当于 if ... not，条件从句用一般现在时。
宠物与我们|hold抱着 awake醒着的 flat公寓 choice选择|副词修饰动作|Leo closed the door [quietly/quiet/quieter] to let the cat sleep.|为了让猫睡觉，利奥轻轻地关了门。|要说关门的动作怎样做，用副词 quietly。
#8下
放松时光|relax放松 hobby爱好 music音乐 painting绘画|动词不定式|I hope [to learn/learning/learned] to paint.|我希望学画画。|hope to do 表示希望做某事，不能说 hope doing。
保持健康|rest休息 hurt疼痛 doctor医生 ourselves我们自己|反身代词|We should take care of [ourselves/our/us] when travelling alone.|独自旅行时我们应该照顾好自己。|照顾的对象就是主语 we 本身，用 ourselves。
成长的脚步|grow成长 nervous紧张的 brave勇敢的 change变化|过去的习惯|I used to [be/being/was] afraid of dogs.|我以前怕狗。|used to do 表示过去常常，be used to doing 表示习惯于做某事。
自然奇观|deep深的 desert沙漠 huge巨大的 ocean海洋|同级比较|This lake is as [deep/deeper/deepest] as that one.|这个湖和那个湖一样深。|as 和 as 之间用形容词原级。
大自然的脾气|storm暴风雨 wind风 suddenly突然 thunder雷声|过去进行时|We [were reading/are reading/was reading] when the storm began.|暴风雨开始时，我们正在读书。|began 是过去的时刻，正在进行的动作使用 were reading。
跨文化交流|custom习俗 guest客人 polite有礼貌的 greet问候|宾语补足语|She asked me [to wait/waiting/waited] outside.|她让我在外面等。|ask somebody to do 表示请某人做某事。
好书相伴|novel小说 page页 adventure冒险 author作者|现在完成时|I have already [read/reading/reads] this novel.|我已经读过这本小说了。|have 后接过去分词。read 的过去分词拼写不变，读音与 red 相同。
带来改变|volunteer志愿者 collect收集 community社区 service服务|完成时与时间段|We have helped here [for/since/during] three years.|我们在这里帮忙三年了。|for 加一段时间，since 加起点。three years 是一段时间。
#9上
变化中的世界|change变化 technology科技 modern现代的 progress进步|完成时与时间点|My town has changed a lot [since/for/until] 2020.|从 2020 年以来我的家乡变化很大。|has changed 表示变化延续到现在，since 后接具体起点。
榜样的力量|inspire激励 hero英雄 courage勇气 admire钦佩|定语从句指人|I admire people [who/which/where] help others.|我钦佩帮助他人的人。|先行词 people 指人，关系词在从句中作主语，用 who。
聪明地学习|method方法 review复习 improve提升 mistake错误|方式介词 by|I learn words by [making/make/to make] cards.|我通过制作卡片学习单词。|by 表示通过某种方式，是介词，后面用动词的 ing 形式。
我们的记忆|memory记忆 forget忘记 remember记得 remind提醒|宾语从句语序|Can you remember [where we met/where did we meet/where do we meet]?|你还记得我们在哪里见过面吗？|外层是问句，where 引出的宾语从句仍按主语加谓语排列。
点子的力量|idea想法 invent发明 design设计 tool工具|一般过去时被动语态|This tool [was invented/invented/is inventing] by a student last year.|这个工具是去年由一名学生发明的。|tool 是动作的承受者，last year 指过去，用 was 加过去分词。
地球之外|planet行星 space太空 explore探索 astronaut航天员|含情态动词的被动语态|The moon can [be seen/see/be seeing] from here.|从这里可以看到月球。|月球是被看到的，情态动词 can 后接 be 加过去分词。
感受节奏|rhythm节奏 drum鼓 concert音乐会 perform表演|定语从句指物|This is the song [which/who/where] won the prize.|这就是获奖的那首歌。|先行词 song 指物，关系词在从句中作主语，可用 which。
比赛之外|coach教练 effort努力 match比赛 teamwork团队合作|让步状语从句|[Although/Because/Unless] we lost, we still felt proud.|虽然输了，我们仍然感到自豪。|still 提示前后转折，Although 引出让步，不再加 but。
#9下
一起庆祝|celebrate庆祝 festival节日 prepare准备 decoration装饰品|并列复合句|We made cards, [and/or/unless] they put up lights.|我们制作卡片，他们布置彩灯。|两个动作并列发生，用 and 连接两个完整的分句。
回望过去|ancient古老的 object物品 history历史 century世纪|情态动词表推测|It [can't/must/should] be ancient. I made it yesterday.|它不可能是古物。我昨天才做的。|有明确证据排除可能时用 can't，must 表示肯定推测。
艺术之美|artist艺术家 painting画作 gallery美术馆 create创作|不定式表目的|I visited the gallery [to study/study/studied] colour.|我参观美术馆是为了研究色彩。|说明去美术馆的目的，用 to 加动词原形。
减少浪费与再利用|reduce减少 reuse再利用 recycle回收 waste废弃物|一般现在时被动语态|These bottles [are recycled/recycle/is recycled] every week.|这些瓶子每周都被回收。|bottles 是复数且是被回收的对象，every week 表示常规动作。
新的开始|graduate毕业 journey旅程 dream梦想 choice选择|时间状语从句|I will call you when I [arrive/will arrive/arrived].|我到达时会给你打电话。|when 引导将来的时间状语从句，主句用 will，从句用一般现在时。`
 for(const row of rows.split('\n')){
  if(row.startsWith('#')){term=row.slice(1);seq=term==='7上'?-3:0;continue}
  const [title,lexicon,skill,template,zh,why]=row.split('|')
  const part=seq<0?'S'+(seq+4):'U'+(seq+1)
  seq++
  const words=lexicon.split(' ').map(pair=>{
   const [,en,cn]=pair.match(/^([a-z]+)(.+)$/)
   return {en,cn}
  })
  const gap=/\[([^\]]+)\]/,choices=template.match(gap)[1].split('/')
  const sentence=template.replace(gap,choices[0])
  units.push({term,part,id:term+part,title,words,skill,choices,zh,why,sentence,question:template.replace(gap,'____')})
 }
 return units
})()


// Fresh contexts for the end-of-book review. Each row follows the corresponding unit.
const termChecks=(()=>{
 const result={}
 let term,i
 const data=`#3上
My name [is/are/am] Ben.|主语 my name 是单数，搭配 is。对比 I am Ben. 和 My name is Ben.
要把妹妹介绍给新同学，你说哪句？|This is my sister./This is my father./This is my mother.|sister 可以指姐姐或妹妹。
哪一个词和 cat 的开头发音一样？|cup/city/dog|cat 和 cup 开头都是 /k/，city 的 c 读 /s/。
We [like/likes/liking] trees.|we 是我们，后面用动词原形 like。
Red and yellow [are/is/am] colours.|red 和 yellow 是两种颜色，用 are。
I have one pen and two [bags/bag/bag's].|two 后面是两个包，bag 要加 s。
#3下
对方说 Nice to meet you. 你怎样表达“我也很高兴”？|Nice to meet you, too./I'm sorry./See you tomorrow.|too 放在末尾，表示我也一样。
Please [share/shares/sharing] the toys.|提出请求时用 Please 加动词原形。share 是分享。
I see the stars with my [eyes/ears/feet].|see 是看见，看星星用眼睛 eyes。
I have [a/an/three] banana.|banana 以辅音音素 /b/ 开头，单数前用 a。
We [have/has/having] some old toys.|We 表示我们，搭配 have。
选一个合适的问句。— I'm nine years old.|How old are you?/How many books?/What's your name?|nine years old 是九岁，问年龄要用 How old。
#4上
My brother can [clean/cleans/cleaning] the room.|brother 虽然是单数，但 can 已经在前面，clean 用原形。
My two friends [have/has/having] long hair.|two friends 是复数，表达拥有用 have。
[Where/When/Who] is Mum? — In the kitchen.|In the kitchen 回答位置，问的是在哪里。
My uncle is [an/a/three] artist.|artist 以元音音素开头，一个艺术家用 an artist。
It is [cloudy/cloud/clouds] outside.|is 后要描述天气状态，用形容词 cloudy。
We fly kites [in/on/at] spring.|spring 表示春季，前面一般用 in。
#4下
[Don't/Doesn't/Isn't] talk in the library.|发出不要说话的指令，用 Don't talk。
May I [use/using/uses] your pen?|May I 用来征求同意，后面跟动词原形。
钟面上分针指 12，时针指 8。现在几点整？|It's eight o'clock./It's twelve o'clock./It's half past eight.|分针指 12 是整点，看时针读出八点。
How [much/many/long] are these socks? — Ten yuan.|回答用元，问的是价格。复数物品也用 How much 问价。
Those are three [sheep/sheeps/sheep's].|sheep 单复数同形，三只羊也用 sheep。
First wash the apples. [Then/Yesterday/Last week] cut them.|first 和 then 分别表示先后两个步骤。
#5上
选一个询问性格的问题。— He is very kind.|What is he like?/What does he like?/How old is he?|What is he like 问人的特点，What does he like 问喜好。
看到她的表情，想说“她看起来很伤心”。She looks [sad/sadly/sadness] today.|looks 表示看起来，后接形容词 sad。
Tom usually [watches/watch/watching] TV after dinner.|Tom 作主语，表示习惯时 watch 加 es。
We should [sleep/sleeps/slept] well.|should 后面接动词原形 sleep。
I need two [pieces/piece/breads] of bread.|bread 不可数，可以用 piece 来数，两片要把 piece 变成复数。
There [are/is/has] three trees by the lake.|three trees 是复数，存在句用 are。
#5下
You must not [cross/crosses/crossing] the road now.|must not 表示禁止，后接动词原形。
The bank is between the shop [and/or/to] the school.|between A and B 表示在两者之间。
[Which/Who/When] colour do you prefer, red or blue?|给出两种颜色让你选择，Which colour 问哪种颜色。
[Is/Are/Do] there a river in your village?|a river 是单数，There is 提问时把 Is 移到句首。
We go to the park [on/by/in] foot.|步行是 on foot，和 by bus 的介词不同。
My sister [is/are/am] going to visit a farm.|主语是一个人 my sister，be going to 中用 is。
#6上
How can I get to the park? 选出指路的答句。|Turn left at the bank./It opens at ten./I like the park.|问怎样到达，回答要给路线。turn left 表示左转。
Would you like [to join/joining/joins] us?|邀请别人加入时，用 would like to join。
I exercise three times [a/an/on] week.|three times a week 表示一周三次。
This notebook [costs/spends/buys] ten yuan.|物品作主语表示价值用 cost，单数 notebook 后加 s。
Mars is [larger/large/largest] than the moon.|than 提示两者比较。large 已经有 e，只加 r。
Please turn off the fan. 代词替换 the fan 后怎么说？|Turn it off./Turn off it./Turn it on.|turn off 接代词要放在中间。on 表示打开。
#6下
We [played/play/playing] a game last night.|last night 是过去的时间，play 加 ed。
My sister usually [celebrates/celebrating/celebrate] this festival at home.|my sister 是第三人称单数，usually 表示习惯，用 celebrates。
There [were/was/are] two bridges here years ago.|years ago 是过去的时间，two bridges 是复数，用 were。
When did they [invent/invented/inventing] this machine?|did 已表示过去，invent 保持原形。
#7上
Lucy 说 Good morning, Jack! 你是 Jack，怎样回应？|Good morning, Lucy!/Good night, Lucy!/Goodbye, Lucy!|对方在早晨问候，回应 Good morning。
Where [is/are/am] my water bottle?|一个水瓶是单数，疑问词后用 is。
Look at the two [geese/goose/gooses] by the pond.|goose 的复数形式是 geese，不能直接加 s。
[Are/Is/Am] you both in Class Two?|you 后用 are，变问句时放到 you 前。
This is our [parents'/parent's/parents] room. It belongs to both of them.|两位家长共有的房间，复数 parents 已有 s，在词尾加撇号。
Is there a gym here? — Yes, [there is/it does/there are].|Is there 提问一个场所是否存在，用 Yes, there is 简答。
用后半句说明原因。I like art [because/but/or] I love drawing.|后半句说明喜欢美术的原因，用 because。
Nina can sing, but she [can't/doesn't can/isn't] dance.|表示没有某项能力用 can't 加动词原形。
What time [does/do/is] he leave home every day?|一般现在时的行为动词疑问句，he 要借助 does。
Our sports day is [on/in/at] May 12th.|具体某一天前用 on，仅指月份用 in。
#7下
[Where/When/Why] do these pandas live? — In China.|In China 说的是地点，选 Where。
You [mustn't/don't have to/needn't] run here. It's against the rules.|违反规定是禁止，mustn't 表示不允许。另两个选项表示不必。
How [long/often/soon] do you run each time? — For twenty minutes.|For twenty minutes 指持续时间，问多久用 How long。
How [many/much/little] apples are in the basket?|apples 是可数名词复数，问个数用 How many。
Listen! Someone [is singing/are singing/sing] outside.|不定代词 someone 作主语看作单数，正在唱用 is singing。
[How/What/Which] is the weather in spring?|句尾没有 like，How is the weather 直接询问天气。
We didn't [take/took/taking] any photos yesterday.|didn't 带有过去时标记，后接原形 take。
The boy [went/go/goes] home an hour ago.|ago 表示过去。go 的过去式是 went。
#8上
There was [nothing interesting/interesting nothing/nothing interested] on TV last night.|形容词放在 nothing 后面，节目令人感兴趣用 interesting。
Could you please not [make/to make/making] so much noise?|委婉地请求对方别做某事，用 Could you please not 加原形。
Lin runs [faster/fast/fastest] than I do.|两个人相比用副词比较级 faster。
Of the three animals, this one is [the heaviest/heavier/heavy].|三者中最重，用最高级，heavy 变 y 为 i 再加 est。
We need two [cups/cup/waters] of water.|water 不可数，但容器 cup 可数。two 后用 cups。
What are they going to [study/studying/studied] next year?|be going to 表示计划，to 后面接动词原形。
There [will be/will have/will is] more parks here in ten years.|表示将来某处会有某物，用 There will be。
Unless it [rains/will rain/rain], we will play outside.|unless 表示除非，引导真实条件时用一般现在时表将来。
#8上沪
Everyone left. [Nobody/Anybody/Somebody] is here now.|第一句说明所有人都离开了，因此现在没有人在这里。
Five teams joined. We were number [two/second/twenty] on the list, just after number one.|number 后用基数词表示编号。排在一号后面的是二号。
This screen is [larger/largest/large] than mine.|than 提示两者比较，large 的比较级是 larger。
The new design is [better/best/good] than the old one.|good 的比较级是不规则形式 better。
We have lived here [since/for/in] last May.|last May 是起点，现在完成时搭配 since 表示从那时持续到现在。
I [have never seen/never saw/will never see] this play in my life so far.|so far 表示到目前为止，谈截至现在的经历用现在完成时。
If you [do not/did not/will not] write it down, you may forget it tomorrow.|相当于 Unless you write it down。条件从句用一般现在时。
The puppy ran [faster/fastest/more fast] than the old dog.|修饰 ran 的 fast 比较级是 faster。
#8下
We decided [to rest/resting/rested] for a while.|decide to do 表示决定做某事。
The boy made the kite [himself/herself/itself].|男孩亲自制作，强调主语 the boy 本人用 himself。
She is used to [walking/walk/walked] to school now.|be used to 表示习惯于，其中 to 是介词，后接 walking。
This river is much [longer/long/longest] than that one.|much 可以修饰比较级，than 提示两者比较。
I [was sleeping/were sleeping/am sleeping] at ten last night.|过去具体时刻正在进行的动作，主语 I 配 was。
Our host told us [not to wear/to not wearing/not wear] shoes inside.|tell somebody not to do 表示告诉某人不要做某事。
Have you [finished/finish/finishing] the story yet?|Have 提前提问，主语后用过去分词 finished。
She has lived here [since/for/in] last summer.|last summer 是一个起点，前面用 since。
#9上
My father used to [ride/rode/riding] a bike to work.|used to 加动词原形表示过去的习惯。
The teacher [who/which/where] helped me has moved away.|teacher 指人，关系词在从句中作主语，可以用 who。
He improved his listening by [watching/watch/watched] films.|by 是介词，接 watching 表达改善听力的方法。
Please tell me [what he said/what did he say/what does he say] yesterday.|宾语从句用陈述语序。过去的动作由 said 表示。
These bridges [were built/was built/built] in 1998.|桥是被建造的，主语是复数，过去时用 were built。
The photos must [be sent/send/be sending] back to Earth.|照片是被传回的，must 后用 be 加过去分词 sent。
I like music [that/who/where] makes me smile.|music 指物，关系词作从句主语，用 that。
[Although/So/But] the match was hard, we never gave up.|前半句让步，后半句说明仍然坚持，用 Although。
#9下
I wanted to go, [but/because/unless] I had no ticket.|想去却没有票，两个分句构成转折关系。
根据名字作肯定推测。It [must/can't/mustn't] be Mia's bag. Her name is on it.|根据名字作肯定推测用 must，mustn't 是禁止。
She got up early [to draw/draw/drew] the sunrise.|早起是为了画日出，目的用 to draw 表示。
Paper [is made/are made/makes] from wood.|纸是被制成的材料，paper 是不可数名词，用 is made。
I will write to you as soon as I [get/will get/got] home.|as soon as 表示一……就……，主句为将来时，从句用一般现在时。`
 for(const line of data.split('\n')){
  if(line.startsWith('#')){term=line.slice(1);i=0;continue}
  const u=textbookUnits.filter(x=>x.term===term)[i++]
  const bits=line.split('|')
  const prompt=bits[0],gap=/\[([^\]]+)\]/
  const choices=(bits.length===3?bits[1]:prompt.match(gap)[1]).split('/')
  result[u.id]={question:prompt.replace(gap,'____'),choices,why:bits.at(-1)}
 }
 return result
})()

// A short context for every book unit, with an independent correction record.
const sceneChecks=Object.fromEntries(`3上U1|Hello! My name is Sam. What's your name?|你叫乐乐，怎样接话？|I'm Lele./I'm Sam./Bye, Lele!|Sam 已经介绍了自己，your name 问的是你的名字。
3上U2|This is my brother, Ben.|照片里的 Ben 是说话人的谁？|兄弟/爸爸/姐妹|brother 指哥哥或弟弟，单凭这个词看不出谁年长。
3上U3|It can swim. It has no legs.|哪张动物卡符合两条线索？|fish/dog/cat|会游泳还不够，no legs 表示没有腿。
3上U4|I like trees. Mum likes flowers.|妈妈喜欢什么？|花/树/草|先找到 Mum，再看她喜欢的 flowers。
3上U5|A blue bird is in a green tree.|小鸟该涂哪种颜色？|蓝色/绿色/黄色|blue 修饰 bird，green 修饰 tree。
3上U6|I see two cats and one dog.|图里共有几只动物？|Three./Two./One.|两只猫加一只狗，一共 three。
3下U1|Hi! I'm your new teacher, Miss Li.|开学第一次见面，选一句问候。|Nice to meet you, Miss Li./Good night, Dad./See you, Mum.|new teacher 是新老师，第一次见面可以说 Nice to meet you.
3下U2|May I have a pencil, please?|你愿意借铅笔，递过去时说什么？|Here you are./I'm sorry. I have no pencil./No, thanks.|Here you are. 在递东西时表示“给你”。
3下U3|Close your eyes. Listen to the birds.|完成第二条指令主要用什么？|ears/eyes/hands|第一步是闭眼。listen 表示听，要用耳朵。
3下U4|An egg and some milk, please.|客人的早餐是哪一份？|鸡蛋和牛奶/鸡蛋和米饭/水果和牛奶|an egg 是一个鸡蛋，some milk 是一些牛奶。
3下U5|I have an old bag. Now it is a toy bed.|什么变成了玩具床？|An old bag./An old box./An old toy.|第二句的 it 指前面的旧包。
3下U6|I am ten. My sister is twelve.|想知道妹妹或姐姐几岁，直接问她哪句？|How old are you?/How many sisters?/How are you?|How old 问年龄，How are you 问近况。
4上U1|I can wash the dishes. Dad can clean the floor.|谁会洗盘子？|说话人/爸爸/妈妈|找 wash the dishes，前面的 I 指说话人。
4上U2|Jo is tall and quiet. Pat is short and funny.|谁又高又安静？|Jo./Pat./Both.|两个特点都要符合。quiet 是安静的，funny 是有趣的。
4上U3|My book is in the bedroom. My bag is in the kitchen.|找书包该去哪儿？|The kitchen./The bedroom./The garden.|bag 才是书包，第二句告诉你在厨房。
4上U4|My aunt works on a farm. She grows rice.|哪张职业卡最合适？|A farmer./A driver./A doctor.|grows rice 是种水稻，选 farmer。
4上U5|It was rainy. Now it is sunny but windy.|哪句描述现在？|It is sunny and windy./It is rainy now./There is no wind.|Now 后的两个词都要看，晴天也可以有风。
4上U6|The leaves turn yellow in autumn. Snow comes in winter.|按这段话，树叶在哪个季节变黄？|In autumn./In winter./In spring.|把 turn yellow 和同一句里的 in autumn 连起来。
4下U1|Raise your hand. Don't shout.|课堂上想发言时先做什么？|举手/大喊/跑出去|Raise your hand 是举手，Don't 后面是不要做的事。
4下U2|It is bedtime. May I read for ten minutes?|孩子在请求什么？|再读十分钟/再睡十分钟/整理床铺|May I 是在征求同意，read 才是想做的动作。
4下U3|It's seven o'clock. School starts at eight.|现在离上课还有多久？|One hour./Seven hours./Eight hours.|七点到八点相差一小时。o'clock 报时，hour 表示时长。
4下U4|The red pen is six yuan. The blue one is four yuan.|想买便宜的一支，怎么说？|The blue one, please./The red one, please./Both, please.|blue one 指蓝色的笔，四元比六元便宜。
4下U5|These are cows. Those are sheep.|指远处的动物该怎么说？|Those are sheep./These are sheep./Those are cows.|these 指近处，those 指远处。sheep 的复数仍写 sheep。
4下U6|First plant the seeds. Then water them. Finally pick the beans.|播种后紧接着做什么？|Water the seeds./Pick the beans./Plant the seeds.|Then 引出下一步，这里的 water 是动词“浇水”。
5上U1|What is your new classmate like?|哪句在介绍性格？|She is kind./She likes chess./She is in Class Two.|问性格可用 What is ... like，问爱好才用 What does ... like。
5上U2|I lost my favourite toy. I feel sad.|哪句话最能安慰同伴？|Let's look for it together./Happy birthday!/Enjoy your new toy!|lost 表示弄丢了，主动帮忙寻找符合这个情境。
5上U3|I often play chess on Saturdays. I never play on Sundays.|周末哪天约他下棋更合适？|Saturday./Sunday./Both days.|often 是经常，never 是从不。注意两个时间各对应哪个词。
5上U4|I sleep well, but I often forget to brush my teeth.|哪条建议针对他提到的问题？|You should brush your teeth./You should buy a bed./You should sleep longer.|but 后才是困扰，forget to brush 表示忘记刷牙。
5上U5|I'd like two pieces of bread and a bowl of soup.|订单里有多少面包？|Two pieces./Two bowls./One piece.|pieces of bread 是面包的份数，a bowl of 是汤的量。
5上U6|There is a lake behind the forest. There are two boats on it.|两条船在哪里？|On the lake./In the forest./On a mountain.|it 回指那一个湖，on it 表示在湖面上。
5下U1|The sign says we must wait here until the light turns green.|灯还是红色，按标志应该怎么做？|Wait here./Cross now./Run across.|must wait 表示必须等，until 引出等到什么时候。
5下U2|The library is between the park and the hospital.|地图上从左到右哪种排法符合描述？|公园、图书馆、医院/图书馆、医院、公园/公园、医院、图书馆|between A and B 表示在两者之间，图书馆要在中间。
5下U3|I like snow, but I like warm spring days best.|说话人最喜欢哪个季节？|Spring./Winter./Autumn.|喜欢雪是第一条信息，best 才标出最喜欢的季节。
5下U4|There are two bridges in my town and one in my village.|只数镇上的桥，有几座？|Two./One./Three.|in my town 限定范围，不能把村里的桥也加上。
5下U5|We go to the station by bus and then take a train.|到车站用哪种交通方式？|By bus./By train./On foot.|to the station 说的是第一段，then 后面才换乘火车。
5下U6|I'm going to visit the museum tomorrow. Today I'm making a map.|哪项是明天的计划？|Visit the museum./Make a map./Buy a ticket.|be going to 和 tomorrow 指向计划，Today 引出现在的事。
6上U1|Go past the museum. Turn right at the bridge.|问路的人应该在哪里转弯？|At the bridge./At the museum./Before the museum.|go past 是经过，at the bridge 才说明转弯位置。
6上U2|Would you like to come to my party on Friday?|你愿意参加，怎样回应邀请？|I'd love to./Sorry, I'm busy./No, thank you.|三句都能接邀请，只有 I'd love to. 表示乐意参加。
6上U3|I run every Monday and Friday. I swim on Sunday.|How often do I run?|Twice a week./Once a week./Three times a week.|只统计跑步，一周两次。周日的活动是游泳。
6上U4|I had twenty yuan. I spent eight on a book and saved the rest.|How much did I save?|Twelve yuan./Eight yuan./Twenty yuan.|spent 是花掉的钱，saved the rest 是把剩下的 12 元存起来。
6上U5|Earth is larger than the moon but smaller than the sun.|Which is the smallest of the three?|The moon./Earth./The sun.|地球比月球大，比太阳小，按从小到大排为月球、地球、太阳。
6上U6|The lights are still on. Please turn them off.|What does “them” mean?|The lights./The doors./The books.|them 代替复数名词 lights，放在 turn 和 off 之间。
6下U1|Our team lost on Monday but won yesterday.|What happened yesterday?|We won./We lost./We had no game.|won 和 lost 分别是 win 和 lose 的过去式，时间不同。
6下U2|We usually make lanterns at home. This year we made them at school.|Where did we make lanterns this year?|At school./At home./In a park.|usually 说惯例，this year 问这一次。
6下U3|There was one shop here. Now there are three.|What changed?|There are two more shops now./There are three more shops now./There are fewer shops now.|原有一家，现在三家，总数净增两家。
6下U4|My grandpa invented a small machine to pick fruit.|哪句能问出发明的用途？|What did he invent it for?/When did he invent it?/Where did he invent it?|What ... for 问用途，to pick fruit 说明目的是采水果。
7上S1|Good morning! Could you spell your name, please?|你叫 Lily，对方想听到什么？|L-I-L-Y./I'm twelve./I'm fine, thanks.|spell 要求把名字按字母拼出来。
7上S2|My keys are under the desk, but my bottle is on the chair.|Where should I look for my keys?|Under the desk./On the chair./In my bottle.|注意物品和方位成对出现，on the chair 对应水瓶。
7上S3|These ducks are near us. Those geese are by the pond.|Which animals are farther away?|The geese./The ducks./Both are beside us.|Those 对应远处的鹅。goose 的复数是 geese。
7上U1|I'm from Canada. Now I'm in Class Three in Beijing.|Which question does “Canada” answer?|Where are you from?/Where are you now?/What class are you in?|be from 问来自哪里，不能把现在的地点当作家乡。
7上U2|The boy in this photo is my aunt's son.|Who is the boy to the speaker?|A cousin./A brother./An uncle.|aunt's son 是姑姨等长辈的儿子，英语用 cousin。
7上U3|There is a hall next to the office. There are two fields behind the hall.|What is behind the hall?|Two fields./The office./A second hall.|behind 是在后面，next to 是紧挨着。
7上U4|History is hard for me, but it is my favourite subject.|Which is true?|I like history best./I find history easy./I dislike history.|but 连接转折，觉得难和最喜欢可以同时成立。
7上U5|I can sing and draw, but I can't play chess yet.|Which club teaches the skill I still need to learn?|The chess club./The singing club./The art club.|can't ... yet 表示暂时还不会，前两个动作已经会了。
7上U6|The bus leaves at seven. Tim usually arrives at the stop ten minutes early.|When does Tim usually get to the stop?|6:50./7:00./7:10.|early 要从发车时刻往前推。arrives 指到站，leaves 指发车。
7上U7|My birthday is on May first. The party is two days later.|When is the party?|May third./May first./May second.|从一日往后两天是三日。生日和聚会日期要分开。
7下U1|I love pandas because they are cute. I visit them on Sundays.|Which question does “Because they are cute” answer?|Why do you love pandas?/When do you visit them?/Where do they live?|Because 引出原因，选 Why 提问的句子。
7下U2|You must wear a uniform. You don't have to wear a hat.|Which item is optional?|A hat./A uniform./Neither item.|don't have to 表示可以不做，must 表示必须。
7下U3|I exercise twice a week for thirty minutes each time.|Which answer tells us how long each session lasts?|Thirty minutes./Twice a week./Two sessions.|how long 问持续时间，twice a week 表示频率。
7下U4|We need two bowls of rice and a little sugar.|Which question asks about the amount of sugar?|How much sugar do we need?/How many bowls of rice do we need?/How much is the rice?|问不可数的糖有多少用 how much sugar，问几碗要数 bowls。
7下U5|Mum usually rides a bike, but right now she is walking.|What is Mum doing now?|Walking./Riding a bike./Driving.|right now 和 is walking 指此刻，usually 提示习惯。
7下U6|It is dry here today. It was windy and rainy yesterday.|How was the weather yesterday?|Wet and windy./Dry and sunny./Hot and dry.|was 和 yesterday 对应过去，rainy 说明当时潮湿多雨。
7下U7|We planned to visit a museum, but it was closed. We went to a park instead.|Where did we actually go?|A park./A museum./A shop.|planned 是原计划，instead 后说明实际的替代安排。
7下U8|A fox found a key. It took the key home and gave it to a rabbit.|What happened just before the fox gave away the key?|It took the key home./It lost the key./It left the key in the forest.|按 found、took、gave 理清先后。just before 只往前找一步。
8上U1|Did you see anything unusual on the island? Yes, a pink beach!|What surprised the visitor?|The colour of the beach./The size of the island./The cost of the trip.|anything unusual 问特别之处。pink 修饰 beach，指沙滩的颜色。
8上U2|Could you please take out the rubbish while I sweep the floor?|Which chore is the listener asked to do?|Take out the rubbish./Sweep the floor./Wash the dishes.|Could you please 后接对方要做的事，I 后面是说话人的任务。
8上U3|Both sisters like music. Jo speaks to strangers more easily than May does.|Who seems more outgoing?|Jo./May./The text says they are equally outgoing.|两人都喜欢音乐，比较的是与陌生人交谈的自在程度。
8上U4|The oak is taller than the pine. The pine is taller than the apple tree.|Which tree is the shortest?|The apple tree./The pine./The oak.|根据两次比较排出从高到低的次序，再选最后一个。
8上U5|One bowl of soup needs half a spoonful of salt. We are making four bowls.|How many spoonfuls do we need in all?|Two./Four./Eight.|每碗半勺，四碗共两勺。spoonful 是一勺的量。
8上U6|I want to improve my French, so I'm going to listen to a short story every day.|Which part describes the plan rather than the goal?|Listening to a story daily./Improving my French./Moving to France.|want to 引出目标，going to 后面是为实现目标准备采取的行动。
8上U7|Perhaps robots will clean our classrooms one day. Today we still do it ourselves.|What is a prediction?|Robots will clean the classrooms./Students never clean the rooms./Robots already do the work.|Perhaps 和 will 提示预测，Today 引出当前情况。
8上U8|Unless you call me by six, I will take the bus.|It's 6:10. No one has called. What is the plan?|Take the bus./Wait for a call until seven./Walk home.|Unless 相当于 if ... not，六点前没有接到电话就坐公交车。
8上沪U1|Museum record · Lin was born in 1980. Her first show opened in 2004. A visitor says she is the best artist ever.|Which fact belongs under “First show”?|It opened in 2004./She was born in 1980./She is the best artist ever.|查首次展览要找 first show。出生年份属于另一栏，“最棒”是个人看法。
8上沪U2|Visitors to the number fair rose from 120 on Friday to 150 on Saturday. On Sunday there were 140.|Which report is correct?|Saturday had the most visitors./Sunday had the most visitors./Friday had more visitors than Sunday.|先把日期和数字一一对应，150 最大，对应星期六。
8上沪U3|Ari needs a laptop under 2 kg. Model A weighs 2.2 kg. Model B weighs 1.5 kg. Both have the same screen size.|Which model meets the weight limit?|Only B./Only A./Both models.|under 2 kg 意为少于 2 千克。两块屏幕同样大，与重量限制无关。
8上沪U4|Our old cart was hard to push. We changed the wheels. Now the cart is easier to push, but it carries the same number of boxes.|What improved?|Moving the cart takes less effort./The cart holds more boxes./The boxes are smaller.|easier to push 说明更省力，same number 说明载货箱数没变。
8上沪U5|I arrived on Monday. My host family showed me around on Tuesday. Today is Friday and I still haven't visited the museum.|What is still on my to-do list?|Visiting the museum./Meeting the host family./Arriving in town.|still haven't visited 表示到现在还没去。注意不要把已经发生的事当成计划。
8上沪U6|The gate was locked. Before the captain found the key, a soldier noticed a small door. They left through it. Then the captain found the key.|What happened first?|A soldier saw another door./The group left./The captain found the key.|先看到小门，再通过小门离开，最后找到钥匙。注意 before 引出的动作不一定先发生。
8上沪U7|Jo links the word “bridge” to a picture of a bridge. Bo repeats the word aloud. Both take a test the next day.|Who uses a picture to remember a word?|Jo./Bo./Both of them.|Jo 把词和图联系起来，Bo 用的是重复朗读。题目没有给出谁记得更牢。
8上沪U8|Jo likes dogs because they keep her company. Max worries that a dog may keep the neighbours awake at night.|What concerns Max?|Noise at night./The cost of food./Being alone.|keep someone awake 表示让人睡不着。注意区分 Jo 的理由和 Max 的担心。
8下U1|I hope to paint a landscape one day. For now, I have decided to practise drawing leaves.|What will I practise first?|Drawing leaves./Painting a full landscape./Taking photos.|hope to 说愿望，decided to 说明眼下已作的决定。
8下U2|We packed our bags ourselves, but Dad carried them downstairs.|What did we do without help?|Pack our bags./Carry the bags downstairs./Drive the car.|ourselves 强调打包是我们自己做的。搬下楼的是爸爸。
8下U3|I used to walk to school. Now I'm used to riding a bike.|Which is the present habit?|Cycling./Walking./Taking the bus.|used to walk 是过去的习惯，am used to riding 表示现在已经习惯骑车。
8下U4|Lake A is as deep as Lake B, but Lake B is wider.|Which feature is the same?|Depth./Width./Area.|as deep as 表明深度相同。wider 只比较宽度，不能推出面积。
8下U5|We were reading when thunder shook the windows. Then the lights went out.|What was already happening when the thunder came?|We were reading./The lights were already off./We were closing the windows.|were reading 表示雷声响起时正在进行的动作，Then 标出后续事件。
8下U6|Our host asked us to leave our shoes by the door and gave us slippers.|What did the host want the guests to do?|Leave their shoes by the door./Wear their own shoes inside./Bring more slippers.|asked us to 后面的动作才是给客人的请求。
8下U7|I've read three chapters of the novel so far. There are two more to go.|What can we tell about the reader?|The book is not finished yet./Only two chapters have been read./All five chapters have been read.|so far 是截至目前，two more to go 表示还剩两章。
8下U8|I joined the volunteer team in March and have worked here ever since.|Which question does “Since March” answer?|How long have you worked here?/How often do you work here?/How many people work here?|Since March 从起点说明时长。问频率和人数都不合适。
9上U1|Our town used to have one library. Two more have opened since 2020, and all are still open.|How many libraries are open now?|Three./Two./One.|used to 交代原有数量，two more 是新增的两家。
9上U2|I admire the coach who encouraged me to try again after I lost.|Who gave the encouragement?|The coach./The speaker./The winner.|who 指代前面的 coach，在从句中作 encouraged 的主语。
9上U3|I used to copy new words. Now I review them by testing myself with cards.|What is the current method?|Self-testing with cards./Copying each word./Watching a film.|by 后的动名词短语说明方法，注意 Now 和 used to 的对比。
9上U4|We met outside the station at noon. Can you remember where we met?|Which reply gives just the information requested?|Outside the station./At noon./Last Monday.|宾语从句 where we met 问地点，at noon 只能回答时间。
9上U5|The tool was designed by Mei and tested by her classmates.|Who checked whether the tool worked?|Mei's classmates./Mei alone./A factory owner.|按动作分别找到 by 后的人。tested 表示做测试，designed 表示设计。
9上U6|Photos can be taken on the moon, but they must be sent back to Earth for this project.|Which step is required by the project?|Sending the photos back./Printing them on the moon./Taking all photos on Earth.|can be 表示可以，must be sent 强调必须执行的动作。
9上U7|The song that opened the concert had no drums. The final song had a strong drumbeat.|Which song had no drums?|The opening song./The final song./Both songs.|that opened the concert 修饰第一首歌，后一句说的是最后一首。
9上U8|Although we lost the match, our coach praised us for working together.|Why did the coach praise the team?|For teamwork./For winning./For scoring first.|Although 引出未赢的事实，for 后面才是表扬的原因。
9下U1|I made the cards, and Leo put up the lights, but neither of us bought balloons.|Which job was left undone?|Buying balloons./Making cards./Putting up lights.|and 连接两项已完成的工作，but 后的 neither 表示两人都没买气球。
9下U2|The photo shows a bridge built in 2010. Someone says the photo was taken in 1990.|Which conclusion fits the evidence?|The date 1990 must be wrong./The photo must be from 2010 exactly./The bridge must be ancient.|桥在 2010 年建成，拍到这座桥的实景照片不可能早在 1990 年就拍好，但无法确定具体年份。
9下U3|We went to the gallery to study colour. We bought postcards on the way out.|What was the purpose of the visit?|To study colour./To sell postcards./To meet an artist.|to study 说明来访目的，买明信片是离开时做的事。
9下U4|Glass jars are washed by volunteers and reused by local shops.|Who uses the jars again?|Local shops./Volunteers alone./Glass factories.|are washed 和 reused 共用主语 jars。第二个 by 引出再次使用罐子的人。
9下U5|I'll send you the address as soon as I arrive. Then you can start your journey.|What happens first in this plan?|The speaker arrives./The listener starts the journey./The listener receives the address.|as soon as 引出触发条件，说话人先到达，随后发地址，听者再出发。`.split('\n').map(row=>{
 const [id,text,question,options,why]=row.split('|')
 return [id,{text,question,choices:options.split('/'),why}]
}))

// Optional production tasks. Each model is one possible response, with no automatic score.
const bookProjects = {
 '8上沪U1':["给一位虚构画家写两句百科介绍。写一条生平事实和一项成就。","Ari was born in 1990. She opened her first art show in 2015.","日期对应哪件事？去掉无法证实的夸奖。"],
 '8上沪U2':["给这组借书记录写两句报告。周一 20 本，周二 35 本，周三 30 本。","The number rose from 20 to 35. Then it fell to 30.","既写上升又写下降，数字别和日期错位。"],
 '8上沪U3':["为小组写一条使用平板的规则，再解释原因。","Turn off game alerts in class. They can distract us.","规则具体吗？理由能解释这条规则吗？"],
 '8上沪U4':["为书包设计一项新功能，说出问题、改动和好处。","My bag is hard to find. A tiny light helps me find it in the dark.","哪句话说出了原来的困难？请画出改动的位置。"],
 '8上沪U5':["交流结束，给接待家庭写一封简短的感谢信。","Dear Kim, thank you for showing me around. I loved the garden. Best wishes, Jo","说出感谢的具体事情，检查称呼与落款。"],
 '8上沪U6':["编一个靠智慧解决困难的小故事。按顺序讲出困难、办法和结果。","The key fell under the bed. Jo tied a magnet to a string. She got the steel key back.","把动作按先后排好，再换成 Jo 的口吻讲。"],
 '8上沪U7':["写一条记单词的建议，举一个例子解释怎样做。","Link words to pictures. For example, draw a sun next to the word sunny.","同伴能照着做吗？别把个人经验写成对所有人都有效。"],
 '8上沪U8':["为班级讨论写两三句话，说明是否适合养宠物，给出理由。","I don’t think I should get a dog now. I have little time to walk it.","有观点也有理由吗？换一个立场可以怎样说？"],

 '3上U1':['假装遇到新朋友。先打招呼，再用小名介绍自己。','Hi! I’m Jo.','有没有先问好，再说出名字？'],
 '3上U2':['画一位故事里的家人，用一句话介绍这位家人。','This is my mum.','指着画说，称呼和画里的人要对应。'],
 '3上U3':['画一只动物，试着一人问、一人答。也可以自己扮演两个人。','What’s this? It’s a cat.','换一张画，答案也要跟着换。'],
 '3上U4':['选一种喜欢的植物，说说你喜欢什么。','I like trees.','如果喜欢的是花，可以把 trees 换成 flowers。'],
 '3上U5':['选一件手边的物品，说出它的颜色。','My bag is blue.','把物品和颜色都说出来。'],
 '3上U6':['画几只猫，边指边数，再说一句话。','I see four cats.','画的只数和说的数字要一样。'],
 '7上S1':['按词典顺序排好 bus、bat、bag，再查出排在中间的词。','bag → bat → bus','首字母一样就往后看。a 在 u 前，g 在 t 前。查到 bat 的一个意思了吗？'],
 '7上S2':['挑一件看得见的东西，写出颜色和位置，先藏起名称让同伴猜。','It’s blue. It’s under the chair. It’s my bag.','只听前两句能找到它吗？找不到就补一条线索。'],
 '7上S3':['画一个小农场。说说画了什么动物，有几只，什么颜色。','I have three ducks. They’re white.','让同伴照你说的画一遍，比较数量和颜色。'],
 '7上U1':['给虚构的同学做名片，写名字和爱好。先扮演她，再向别人介绍她。','I’m Jo. I like music. → She’s Jo. She likes music.','换成 she 后，检查 am 和 like 怎么变。'],
 '7上U2':['为故事画一棵小家庭树，标出两代人。指一位家人，说关系和爱好。','This is Ben’s dad. He likes chess.','图中谁是谁的爸爸？用所有格说清楚。'],
 '7上U3':['画出图书馆和球场，当向导用两句话介绍它们的位置。','There’s a library here. The sports field is behind it.','听众能按你的话把球场指对吗？'],
 '7上U4':['排一个只有两节课的上午。介绍顺序，再说为什么这样排。','We have maths first and then art. I put maths first because I’m fresh in the morning.','and 连接安排，because 后面给理由。'],
 '7上U5':['读招募卡 “Art Club · Fridays · Beginners welcome”。写两三句申请，说说会什么、想学什么。','I can draw. I want to learn to paint. Can I join your club?','读者能找到你的本领和想学的内容吗？'],
 '7上U6':['当小记者，采访一位虚构的老师几点起床、几点上班。用 he 或 she 报道。','What time do you get up? When do you go to work? → She gets up at six and goes to work at eight.','核对两个时间。转述时检查 gets 和 goes。'],
 '7上U7':['在日历上为虚构人物圈出聚会日期。说出日期、地点和一项活动。','Let’s meet at the park on May third. We can play games.','听众能在日历上圈出同一天吗？']
}
// Target, correct match, contrast, cue, explanation.
const bookSounds = {
 S1:['B','D','K','读字母名，哪个和 B 押韵？','B 和 D 都以 /iː/ 收尾，K 以 /eɪ/ 收尾。'],
 S2:['cake','game','cat','哪个词里的 a 和 cake 里的 a 发音相同？','cake、game 中的 a 读 /eɪ/，cat 中的 a 读 /æ/。'],
 S3:['sit','fish','bike','哪个词里的 i 和 sit 里的 i 发音相同？','sit 和 fish 里读 /ɪ/，bike 里读 /aɪ/。'],
 U1:['sheep','green','ship','哪个词和 sheep 的元音相同？','sheep 和 green 都有 /iː/，ship 里是 /ɪ/。'],
 U2:['likes','books','plays','哪个词和 likes 的最后一个音相同？','likes 和 books 末尾是 /s/，plays 末尾是 /z/。'],
 U3:['food','blue','good','哪个词和 food 的元音相同？','food 和 blue 里是 /uː/，good 里是 /ʊ/。'],
 U4:['day','rain','boy','哪个词和 day 的元音相同？','day 和 rain 里是 /eɪ/，boy 里是 /ɔɪ/。'],
 U5:['park','pen','ball','哪个词和 park 的第一个音相同？','park 和 pen 都以 /p/ 开头，ball 以 /b/ 开头。'],
 U6:['see','sun','she','哪个词和 see 的第一个音相同？','see 和 sun 都以 /s/ 开头，she 以 /ʃ/ 开头。'],
 U7:['red','run','leg','哪个词和 red 的第一个音相同？','red 和 run 都以 /r/ 开头，leg 以 /l/ 开头。']
}

// Short independent texts. Clues guide a second reading before revealing the evidence.
const bookReading={
 U3:[{
  passage:'Dear Sam,\nYou asked about my new school. There are two gardens here. We read in the small one after lunch. The big one is next to the gym. We have science lessons there. What is your school like?\nBest,\nJo',
  question:'What did Sam most likely ask Jo about?',
  choices:['Her new school','Her favourite book','Her lunch today'],
  clue:'看看开头提出的话题，再找两处与它有关的地点。',
  reason:'两座花园和在里面做的事都在介绍学校。read 和 after lunch 只是其中的细节。'
 }],
 U6:[{
  passage:'On school days I get up at seven. I ride my bike to school with my brother. At noon we eat in the school dining hall. After school I help in the garden. At night I read for half an hour before bed.',
  question:'Which title fits the whole text?',
  choices:['A School Day from Morning to Night','A Bike Ride with My Brother','My Evening Reading Time'],
  clue:'哪一个标题能同时说到早上、中午和晚上？',
  reason:'从起床一直写到睡前。骑车和晚间读书各只占一天的一小段。'
 }],
 U7:[{
  passage:'Party list · 2 balloons and 1 cake\nShop · balloons ¥3 each, cakes ¥20 each\n“Two balloons and one cake, please. How much is that?”',
  question:'你是店员。该收多少钱？',
  choices:['¥26','¥23','¥46'],
  clue:'each 表示每一个。看看要买几个气球、几个蛋糕。',
  reason:'两个气球共 6 元，一个蛋糕 20 元，合计 26 元。换角色试着用英语问一次总价。'
 },{
  passage:'Lin · On my birthday, I make noodles with Dad. We eat them together and look at old photos.\nMax · My sister and I sing a song for Mum on her birthday. Then we all play games.',
  question:'What do the two families both do?',
  choices:['Spend time together on birthdays','Make noodles together','Sing for Mum'],
  clue:'必须在两则帖子中都能找到依据。',
  reason:'Lin 和爸爸一起做面，Max 和家人一起唱歌、玩游戏。两家都在一起庆生。'
 }]
}
