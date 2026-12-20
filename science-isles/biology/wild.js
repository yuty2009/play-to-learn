const mint='#78ce7b',fern='#258455',pink='#ff999f',purple='#a992df',gold='#ffda76',water='#76d7ee',tan='#bb7843'
const oval=(x,y,a,b,c,s=D)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="2"/>'
const plant=(x,y,h=100)=>group(x,y,line(0,0,0,-h,fern,6)+group(0,-h,path('M0 5Q-55 12 -59 -30Q-9 -33 0 5',mint,fern)+path('M0 9Q56 16 67 -33Q17 -35 0 9','#52b767',fern)+line(0,7,44,-18,fern)+line(0,6,-41,-18,fern)))
const sceneIcon=(x,y,s,size=57)=>group(x,y,'<text text-anchor="middle" font-family="Segoe UI Emoji,Apple Color Emoji,Noto Color Emoji" font-size="'+size+'" y="'+size*.33+'">'+s+'</text>')
function cards(items,sel=-1){
 const w=540/items.length
 return items.map(([icon,title,sub],i)=>{
 const x=20+w*(i+.5)
 return box(x-w*.45,27,w*.9,201,i===sel?'#fff2ae':'#ffffffce',20,i===sel?'#d79716':'#98ccd1')+sceneIcon(x,99,icon,Math.min(72,w*.45))+label(x,169,title,D,19)+label(x,201,sub||'',G,16)
 }).join('')
}
function markers(s,points,ch){
 return s+points.map(([x,y,a,b],i)=>line(x,y,a,b,ch===i?R:D,3)+dot(x,y,4,ch===i?Y:W)+dot(a,b,18,ch===i?Y:W)+label(a,b+6,'ABCDE'[i])).join('')
}
function pin(id,title,goal,s,points,opts,names,idx,ans,hint){
 const letters=points.map((_,i)=>'ABCDE'[i])
 lab(id,title,goal,[pick('图中标记',letters.join('｜')),pick('结构',opts,ans?0:1)],(i,k)=>[markers(s,points,i),'已选 '+letters[i]+' · '+names[i],i===idx&&k===ans],hint)
 labs[id].pins=points
}
function attachHands(){
 const panel=$('#figure')
 if(current.model==='pond')return attachPond(panel)
 if(!model.pins&&!model.drag)return
 panel.classList.add('movable')
 const action=e=>{
 const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(panel.querySelector('svg').getScreenCTM().inverse())
 if(model.pins){
 const i=model.pins.findIndex(([x,y,a,b])=>Math.min(Math.hypot(p.x-a,p.y-b),Math.hypot(p.x-x,p.y-y))<32)
 if(i>=0)change(0,i)
 }else model.drag(p.x,p.y).forEach((v,i)=>{let c=model.controls[i];change(i,fmt(Math.max(c.min,Math.min(c.max,c.min+Math.round((v-c.min)/c.step)*c.step))))})
 }
 panel.onpointerdown=e=>{if(e.isPrimary){panel.setPointerCapture(e.pointerId);action(e)}}
 panel.onpointermove=e=>{if(!model.pins&&panel.hasPointerCapture(e.pointerId))action(e)}
 if(model.pins)say('点击图中字母，再选择对应的结构。')
}
// All matching icons belong to one entry in the field notebook.
const pondAnimals=[
 ['青蛙','🐸',96,122],['蝴蝶','🦋',202,54],['鱼','🐟',394,207],
 ['蜗牛','🐌',285,146],['青蛙','🐸',493,122],['鱼','🐟',164,207],['小鸟','🐦',374,54]
]
const pondKinds=[...new Set(pondAnimals.map(a=>a[0]))]
function pondClue(){
 const missing=$('#figure .animal:not(.tagged)')
 const [, ,x,y]=pondAnimals[Number(missing.dataset.animal)]
 return '看看图的'+(x<230?'左':x>340?'右':'中')+(y<90?'上方':y>170?'下方':'部')+'，点一只还没打勾的动物。'
}
function attachPond(panel){
 const found=new Set()
 const buttons=[...panel.querySelectorAll('.animal')]
 function collect(el){
  if(!el||cleared||$('.activity').classList.contains('conceal'))return
  const name=el.dataset.kind
  if(found.has(name))return say(pondClue())
  found.add(name)
  for(const animal of buttons)if(animal.dataset.kind===name){
   animal.classList.add('tagged')
   animal.setAttribute('aria-pressed','true')
  }
  values[0]=found.size
  $('#read').textContent='已找到 '+found.size+' / '+pondKinds.length+' 种 · '+[...found].join('、')
  if(found.size===pondKinds.length)return checkLab()
  say('发现了'+name+'！再找一种没有打勾的动物。')
 }
 panel.onclick=e=>collect(e.target.closest('.animal'))
 panel.onkeydown=e=>{
  if(e.key==='Enter'||e.key===' '){
   e.preventDefault();e.stopPropagation()
   if(!e.repeat)collect(e.target.closest('.animal'))
  }
 }
 say('先点图中的一只青蛙。')
}
function pondPicture(interactive=false){
 const pond=box(-1,0,582,261,'#ffe6c2',0,'none')+dot(508,45,29,'#ff904a','none')+
  path('M0 147Q230 64 580 124V260H0Z','#57becd','none')+
  many(3,i=>oval(96+198*i,154,69,19,'#99d861',fern))+sceneIcon(36,55,'🌿')+sceneIcon(530,213,'🌷',42)
 const animals=pondAnimals.map(([name,icon,x,y],i)=>interactive?
  '<g class="animal" data-animal="'+i+'" data-kind="'+name+'" tabindex="0" role="button" aria-pressed="false" aria-label="记录'+name+'">'+
  dot(x,y,42,'transparent','none')+sceneIcon(x,y,icon,59)+
  '<g class="tick">'+dot(x+28,y-25,16,fern,W)+path('M'+(x+20)+' '+(y-25)+'l6 6 10 -12','none',W,4)+'</g></g>':sceneIcon(x,y,icon,59)).join('')
 return pond+animals
}
lab('pond','池塘里有几种动物？','每种点一只，找齐 5 种。',[dial('已记录','种',0,pondKinds.length,0)],n=>{
 return [pondPicture(true),n?'已记录 '+n+' 种':'已找到 0 / 5 种',n===pondKinds.length,'还有动物没打勾，看看水里和空中。']
},'图里的两只青蛙算一种。天上飞的、水里游的、荷叶上的都找一找。')
lab('scope','追踪视野里的绿点','把绿色物像移到十字中心，再用 10× 目镜和合适的物镜放大到 400 倍。滑块正值表示玻片向右、向上。',[dial('玻片左右','格',-3,3,0),dial('玻片上下','格',-3,3,0),pick('物镜','10×｜40×')],(x,y,z)=>{
 const k=z?4:1
 return [dot(165,130,121,D)+dot(165,130,112,'#ffffe0')+'<clipPath id="lens"><circle cx="165" cy="130" r="110"/></clipPath><g clip-path="url(#lens)">'+group(165+(2-x)*k*22,130+(y-1)*k*22,oval(0,0,13*k,10*k,mint,fern)+dot(3*k,-2*k,3*k,fern),-25)+'</g>'+line(55,130,275,130,D,1,'6 5')+line(165,20,165,240,D,1,'6 5')+sceneIcon(421,82,'🔬',82)+label(418,170,'目镜 10× · 物镜 '+10*k+'×')+label(418,208,'物像与玻片移动方向相反',G),'放大 '+100*k+' 倍 · '+(x===2&&y===1?'已居中':'尚未居中'),x===2&&y===1&&z]
},'先用低倍镜。物像偏右上，玻片也向右上移，像就会向左下移动。')
const nucleus=(x,y)=>dot(x,y,26,purple)+dot(x+6,y-4,10,'#735398')
function cellArt(wall,chlor,vac){
 return (wall?box(122,21,336,218,'#94c871',40,fern):'')+box(132,31,316,198,'#ffe8af',wall?32:97,fern)+(vac?box(245,67,154,122,'#b5ebf6',30,B):'')+nucleus(204,125)+(chlor?many(8,i=>oval(183+i%4*65,i<4?52:208,17,8,'#4bae51',fern)):'')+many(3,i=>oval(vac?186+(i%2)*38:224+44*i,vac?(i===2?81:172):173-i*37,14,6,'#ef9766',tan))
}
pin('leafCell','叶片的能量工厂','在绿色叶肉细胞模式图中，找到利用光能制造有机物的结构。',cellArt(1,1,1),[[125,76,63,43],[204,125,60,165],[378,52,514,50],[353,136,516,193]],'细胞壁｜叶绿体｜液泡｜细胞核',['支持细胞','储存遗传信息','捕获光能','内含细胞液'],2,1,'看绿色椭圆形结构，细胞内的叶绿体可以有很多个。')
pin('animalCell','遗传信息库','寻找动物细胞内储存主要遗传信息的结构。',cellArt(0,0,0),[[142,90,77,55],[204,125,74,193],[312,99,509,62]],'线粒体｜细胞膜｜细胞核',['控制物质进出','控制中心','参与供能'],1,2,'紫色圆形是细胞核，橙色小体代表线粒体。')
lab('divide','细胞倍增','从 1 个细胞开始，每轮所有细胞都一分为二。用最少的轮数得到 16 个，预测下一轮的总数。',[dial('轮数','轮',0,5,1),pick('下一轮','16 个｜24 个｜32 个')],(n,i)=>[many(2**n,j=>oval(80+j%8*60,44+Math.floor(j/8)*55,24,21,'#d2f7d6',G)+dot(80+j%8*60,44+Math.floor(j/8)*55,9,purple)),'当前 '+2**n+' 个细胞',n===4&&i===2],'连续翻倍，1、2、4、8、16，下一轮再乘 2。')
pin('paramecium','草履虫的船桨','找到帮助草履虫游动的结构。',oval(286,130,172,82,'#ade5ce',G)+many(50,i=>{let a=i*Math.PI/25;return line(286+172*Math.cos(a),130+82*Math.sin(a),286+184*Math.cos(a+.035),130+96*Math.sin(a+.035),G,2)})+nucleus(277,113)+dot(175,121,16,water)+dot(383,145,20,gold)+path('M277 210Q311 135 365 201','#dff4fa',G),[[175,121,57,91],[277,113,246,25],[383,145,516,183],[452,104,523,49]],'纤毛｜细胞核｜伸缩泡',['调节水分','主要遗传信息','消化食物','体表摆动'],3,0,'看细胞表面的短毛。')
lab('modelCell','给洋葱做模型','为洋葱鳞片叶内表皮细胞搭建典型模型。选出合适的结构组合。',[pick('细胞壁','无｜有'),pick('叶绿体','无｜有',1),pick('大液泡','无｜有')],(a,b,c)=>[cellArt(a,b,c),'绿色小体表示叶绿体，蓝色区域表示液泡',a&&!b&&c],'内表皮细胞有细胞壁和大液泡，通常不含叶绿体。')
pin('seed','种子里的小仓库','在菜豆种子的剖面中，找出主要储存营养的部分。',oval(290,127,151,105,tan)+oval(290,127,141,96,'#ffe2a1',tan)+path('M205 147Q287 114 238 56Q317 104 245 178L196 186Z',mint,fern)+oval(241,93,19,8,fern),[[158,87,66,55],[355,128,503,86],[209,173,96,202]],'胚根｜子叶｜种皮',['保护','提供营养','先长成根'],1,1,'菜豆的肥厚子叶占据了很大空间。')
function identify(id,title,goal,items,opts,result,a,b,hint){
 lab(id,title,goal,[pick('观察对象',items.map(r=>r[1]).join('｜')),pick('判断',opts,b===0?1:0)],(i,j)=>[cards(items,i),result[i],i===a&&j===b],hint)
}
identify('vertebrate','谁会飞又哺乳','寻找能主动飞行又能哺乳的动物，并确定它所属的类群。',[['🐦','麻雀','有羽毛'],['🦇','蝙蝠','有翼膜'],['🐋','鲸','有鳍状肢']],'鸟类｜哺乳类｜鱼类',['产卵，喙取食','以乳汁哺育后代','用肺呼吸，哺乳'],1,1,'蝙蝠飞行靠翼膜，具有哺乳动物的特征。')
lab('survey','观察记录校准','两张等面积影像分别记录到 8 个和 12 个微小生物。选择正确的统计量并给出每张的平均个数。',[pick('统计','合计｜平均值'),dial('填数','个',4,20,8)],(a,n)=>[bars([['影像甲',8,'个'],['影像乙',12,'个'],['你的记录',n,'个']],20),a?'每张平均':'两张合计',a===1&&n===10],'两张图中的个数相加，再除以 2。')
pin('bacterium','微观身份牌','在细菌结构示意图里找到遗传物质集中的区域。',box(123,41,330,177,mint,88,fern)+box(132,50,312,159,'#d2f6ce',80,G)+many(20,i=>dot(177+(i*63)%225,87+i%2*83,3,G))+path('M217 109C232 44 379 140 323 159S226 92 300 97S391 138 229 149','none','#9669be',6),[[127,118,65,65],[290,127,478,45],[357,171,510,200]],'拟核｜细胞壁｜细胞质',['外部支持','无核膜包围','内部基质'],1,0,'遗传物质画成紫色曲线，外围没有成形的细胞核。')
pin('virus','无细胞的访客','在简化病毒模型中，找到包围遗传物质的蛋白质外壳。',dot(290,130,99,'#e4dcff')+many(18,i=>dot(290+98*Math.cos(i*Math.PI/9),130+98*Math.sin(i*Math.PI/9),15,purple))+path('M237 111Q282 58 322 123Q363 188 267 150Q208 112 340 124','none',R,6),[[282,121,109,95],[386,128,494,64]],'细胞壁｜细胞核｜蛋白质外壳',['遗传信息','保护内部成分'],1,2,'病毒没有细胞壁或细胞核。')
identify('keyTree','树叶检索表','先按针形或阔叶分组，再找出阔叶中叶缘有锯齿的一种，并选对两步路径。',[['🌲','松','针形'],['🌿','女贞','阔叶 · 全缘'],['🍃','桃','阔叶 · 锯齿']],'针形｜阔叶→全缘｜阔叶→锯齿',['细长针形','边缘平滑','边缘呈锯齿状'],2,2,'先看整体形状，再看叶缘。图标只作标识，以文字记录为准。')

lab('sprout','唤醒种子','选一种让有活力、已解除休眠的模拟种子萌发的组合。模型的适宜温度为 20 ℃。',[pick('水分','干燥｜湿润'),pick('温度','5 ℃｜20 ℃'),pick('空气','不足｜充足')],(a,b,c)=>{
 const ok=a&&b&&c
 return [box(0,171,580,89,a?'#9b694a':'#c69467',0,'none')+oval(290,169,41,22,gold,tan)+(ok?plant(290,162,88)+path('M290 178Q278 212 309 234M288 198L263 215','none','#fff2c4',6):'')+sceneIcon(78,58,a?'💧':'☀️')+mark(486,53,b?'20 ℃':'5 ℃',W),ok?'模拟观察期内萌发':'尚未萌发',ok]
},'检查水分、温度和氧气，缺一项也可能影响萌发。')
pin('rootTip','地下吸水站','根尖哪个区域有大量根毛？',box(255,-14,70,246,'#ffecbc',35,tan)+many(9,i=>line(255,7+i*8,208,1+i*8,tan,2)+line(325,8+i*8,377,5+i*8,tan,2))+many(4,i=>line(258,128+i*15,322,128+i*15,tan))+path('M256 193Q289 280 324 193Z','#c99256',tan),[[290,212,441,207],[290,153,130,154],[290,100,448,104],[255,39,115,41]],'根冠｜分生区｜伸长区｜成熟区',['保护','细胞分裂','迅速伸长','吸收水和无机盐'],3,3,'根毛分布于成熟区。')
pin('flower','追踪未来的种子','在花的纵切示意图里找出受精后发育成种子的结构。',many(2,i=>group(290,178,oval(i?65:-65,-65,49,96,pink,'#ca6388'),i?28:-28))+line(290,170,290,256,fern,13)+line(290,44,290,152,G,18)+oval(290,39,27,13,mint)+oval(290,167,58,51,mint,fern)+oval(290,167,28,30,'#fff1b0',tan),[[290,38,129,28],[243,142,101,160],[290,165,472,184]],'子房壁｜柱头｜胚珠',['接收花粉','将形成果皮','位于子房内'],2,2,'受精后胚珠发育成种子，子房发育成果实。')
lab('pore','气孔调度员','在其他条件不变的模型中，把气孔调到半开。比较全开和半开时，水分散失怎样变化？',[dial('开度','%',0,100,100,10),pick('半开时','增多｜减少｜不变')],(p,i)=>[oval(290,130,177,108,'#d1f7cf',G)+many(2,j=>oval(290+(j?1:-1)*(49+p*.38),130,49,91,mint,fern))+many(p/10,j=>dot(290+(j%2?1:-1)*p*.14,215-j*20,5,water,B)), '示意失水速率 '+p/10+' 格',p===50&&i===1],'气孔是水蒸气散失的门户，开度减小时散失通常减少。')
lab('light','给温室补光','调节光照与二氧化碳供应，使模拟光合速率达到 8 格，并使用能达标的最低光照。',[dial('光照','格',0,10,3),pick('二氧化碳','有限｜充足')],(a,b)=>{
 const rate=Math.min(a,b?8:4)
 return [sceneIcon(90,63,'☀️',30+a*6)+plant(155,211,92)+grid(297,212,5,47,2)+arr(297,212,297,29,D)+label(416,26,'光合速率 / 格')+path('M297 212L'+(297+(b?8:4)*23.5)+' '+(b?60:136)+'H532','none',G,5)+dot(297+23.5*a,212-rate*19,9,Y)+label(522,251,'光照',D,14),'速率 '+rate+' 格 · 示意曲线',a===8&&b===1]
},'找到光照增加后曲线首次不再上升的拐点。')
labs.light.drag=x=>[(x-297)/23.5]
lab('respire','叶片收支账','模拟一天中每小时光照制造 3 格有机物，全天呼吸消耗 24 格。调节光照时长，恰好净积累 12 格。',[dial('光照时长','h',4,16,7)],a=>[bars([['制造',3*a,'格'],['消耗',24,'格']],48),'净积累 '+(3*a-24)+' 格',a===12],'先把需要积累的量和消耗量相加，再除以每小时制造量。')
lab('trial','向光生长','A 组每天受光 8 小时、供水 20 mL。选出只改变光照的 B 组，比较株高。',[pick('B 组光照','8 h｜12 h'),pick('B 组水量','10 mL｜20 mL')],(a,b)=>[badges('A 组','B 组')+plant(152,215,89)+plant(427,215,54+30*a+35*b)+label(290,246,'同品种同龄幼苗 · 模拟观察'),a&&b?'仅光照不同':a?'两项不同':b?'两组相同':'仅供水不同',a&&b],'保持水量相同，再让光照时长不同。')
