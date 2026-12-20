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
我的心情|happy快乐的 sad难过的 angry生气的 afraid害怕的|感受与原因|I feel [happy/happily/happiness] today.|我今天很开心。|feel 表示感觉时，后面接形容词说明状态。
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
能源与自然|energy能源 light灯 turn转动 reuse再利用|动词短语|Please turn [off/up/into] the lights before leaving.|离开前请关灯。|turn off 表示关掉，turn up 表示调高。
#6下
快乐相聚|team团队 join加入 game游戏 win获胜|过去时|Our team [won/wins/winning] yesterday.|我们队昨天获胜了。|yesterday 表示过去，win 的过去式是 won。
我们的传统|festival节日 lantern灯笼 tradition传统 celebrate庆祝|节日活动|We usually [eat/eats/eating] mooncakes at this festival.|这个节日我们通常吃月饼。|usually 表示习惯性动作，主语 we 后用 eat。
过去与现在|before以前 now现在 change变化 different不同的|今昔对比|There [was/is/were] a farm here ten years ago.|十年前这里有一个农场。|ago 指过去，a farm 是单数，所以用 was。
伟大的发明|invent发明 wheel轮子 machine机器 useful有用的|过去时疑问句|Who did you [ask/asked/asking] about the invention?|关于这项发明，你问了谁？|did 已表示过去，后面的动作 ask 保持原形。
#7上
见面问候|hello你好 morning早晨 spell拼写 name名字|预备 · 问候|How [are/is/am] you today?|你今天好吗？|问候对方用 How are you，主语 you 和 are 搭配。
整理物品|desk书桌 bottle瓶子 key钥匙 chair椅子|预备 · 方位|My keys [are/is/am] under the chair.|我的钥匙在椅子下面。|keys 是复数，搭配 are。under 表示在下方。
欢迎来农场|farm农场 goose鹅 duck鸭子 animal动物|预备 · 指示代词|What are [those/that/this] over there?|远处那些是什么？|are 提醒我们要选复数，over there 指远处。
你和我|country国家 hobby爱好 classmate同班同学 mistake错误|be 动词疑问句|[Is/Are/Am] your new classmate from Japan?|你的新同学来自日本吗？|一个新同学是第三人称单数，把 is 放到句首提问。
我们是一家人|family家庭 cousin堂表兄弟姐妹 parent父亲或母亲 photo照片|名词所有格|This is my [sister's/sister/sisters] bike.|这是我姐姐的自行车。|一个姐姐的东西，用单数名词 sister 加 's 表示所属。
我的校园|building楼房 office办公室 field场地 hall大厅|存在句|There [are/is/has] two halls in our school.|我们学校有两个大厅。|表示某地有某物用 there be，two halls 对应 are。
喜欢的学科|subject科目 history历史 science科学 favourite最喜欢的|并列连词|Maths is difficult [but/or/so] interesting.|数学很难却很有趣。|难和有趣在这里形成转折，but 把两种特点连在一起。
有趣的社团|club社团 chess国际象棋 sing唱歌 draw画画|情态动词 can|Can your brother [play/plays/playing] chess?|你的哥哥会下国际象棋吗？|can 提前构成一般疑问句，主语后仍用动词原形。
一天的生活|usually通常 shower淋浴 breakfast早饭 arrive到达|一般现在时|Lily usually [gets/get/getting] up at six.|莉莉通常六点起床。|usually 表示日常习惯，Lily 是第三人称单数。
生日快乐|birthday生日 month月 date日期 gift礼物|序数词与日期|My birthday is on June [third/three/thirty].|我的生日是六月三日。|说日期用序数词，three 对应 third。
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
美味的一餐|pour倒入 mix混合 salt盐 spoon勺子|数量与量词|How many [spoons/spoon/salt] of salt do we need?|我们需要几勺盐？|盐不可数，但是勺子可以数。many 后用复数 spoons。
为自己做计划|future未来 goal目标 improve提高 plan计划|be going to|He [is going to/are going to/going to] learn French.|他打算学法语。|be going to 里的 be 要随主语变化，he 对应 is。
明天的世界|robot机器人 machine机器 perhaps也许 prediction预测|一般将来时|Robots will [help/helps/helped] us in the future.|将来机器人会帮助我们。|will 后用动词原形，in the future 是将来时间。
学会沟通|communicate交流 advice建议 explain解释 trust信任|条件状语从句|If she [calls/will call/call] me, I will listen.|如果她给我打电话，我会倾听。|if 引导真实条件，主句用 will 表将来，从句用一般现在时。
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
My name [is/are/am] Ben.|介绍名字时，主语是一个名字 my name，和 is 搭配。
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
钟面上分针指 12，时针指 8。|It's eight o'clock./It's twelve o'clock./It's half past eight.|分针指 12 是整点，看时针读出八点。
How [much/many/long] are these socks? — Ten yuan.|回答用元，问的是价格。复数物品也用 How much 问价。
Those are three [sheep/sheeps/sheep's].|sheep 单复数同形，三只羊也用 sheep。
First wash the apples. [Then/Yesterday/Last week] cut them.|first 和 then 分别表示先后两个步骤。
#5上
选一个询问性格的问题。— He is very kind.|What is he like?/What does he like?/How old is he?|What is he like 问人的特点，What does he like 问喜好。
The little girl looks [sad/sadly/sadness] today.|looks 表示看起来，后接形容词 sad。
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
Good morning, Jack! 早上见面怎样回应？|Good morning, Lucy!/Good night, Lucy!/Goodbye, Lucy!|对方在早晨问候，回应 Good morning。
Where [is/are/am] my water bottle?|一个水瓶是单数，疑问词后用 is。
Look at the two [geese/goose/gooses] by the pond.|goose 的复数形式是 geese，不能直接加 s。
[Are/Is/Am] you both in Class Two?|you 后用 are，变问句时放到 you 前。
This is our [parents'/parent's/parents] room. It belongs to both of them.|两位家长共有的房间，复数 parents 已有 s，在词尾加撇号。
Is there a gym here? — Yes, [there is/it does/there are].|Is there 提问一个场所是否存在，用 Yes, there is 简答。
I like art [because/but/or] I love drawing.|后半句说明喜欢美术的原因，用 because。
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
The teacher [who/which/where] helped me has moved away.|先行词为人，关系词作从句主语时可用 who。
He improved his listening by [watching/watch/watched] films.|by 是介词，接 watching 表达改善听力的方法。
Please tell me [what he said/what did he say/what does he say] yesterday.|宾语从句用陈述语序。过去的动作由 said 表示。
These bridges [were built/was built/built] in 1998.|桥是被建造的，主语是复数，过去时用 were built。
The photos must [be sent/send/be sending] back to Earth.|照片是被传回的，must 后用 be 加过去分词 sent。
I like music [that/who/where] makes me smile.|music 指物，关系词作从句主语，用 that。
[Although/So/But] the match was hard, we never gave up.|前半句让步，后半句说明仍然坚持，用 Although。
#9下
I wanted to go, [but/because/unless] I had no ticket.|想去却没有票，两个分句构成转折关系。
It [must/can't/mustn't] be Mia's bag. Her name is on it.|根据名字作肯定推测用 must，mustn't 是禁止。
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
