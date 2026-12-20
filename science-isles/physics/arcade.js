const games=[
 ['海上救援','算准提前量，给浮台空投物资。','1.3'],
 ['声呐寻宝','从不同位置发射声波，定位水下宝箱。','2.3'],
 ['冰火快递','在冰川与火山之间，规划保温路线。','13.1'],
 ['镜光迷阵','旋转平面镜，把光束送到接收器。','4.2'],
 ['吊桥配重','挂上两只砝码，让吊桥恢复水平。','12.1'],
 ['灯塔电工','旋转接线块，接成闭合电路。','15.2']
]
let arc
function arcade(){
 popup('探险乐园',`<p>六座岛，六项挑战。每项有 5 轮，满分 500 分。${teacher?'课堂试玩不改写纪录。':'成绩单独保存，不影响课本闯关。'}</p>
 <div class="gameMenu">${games.map(([n,s],i)=>button(`<div class="badgePhoto" style="background-position:${[0,17,42,56,99,100][i]}% ${[85,3,85,3,85,4][i]}%"></div><span><b>${n}</b><small>${s}</small><em>最高 ${(i?state.arcade?.[i]:state.record)||0} 分</em></span>`,i?'newArc('+i+')':'rescue()')).join('')}</div>`,'big')
}
const pickN=n=>Math.floor(Math.random()*n)
const arcadeGuide=[
 '',
 '海水中声速取 1500 m/s。每格 75 m，回声时间为往返时间。点格子探测，圆周经过宝箱中心。切到“打捞”后点宝箱所在格。两次探测以内满分，多一次扣 10 分，捞错扣 20 分。',
 '保温箱里有 1 kg 水，出发时 30 ℃。每步只能向右或向下，橙格吸热、蓝格放热，数字单位是 kJ。把水送到右下角，达到目标温度。水的比热容取 4.2 kJ/(kg·℃)。可撤回，到达终点温度不对扣 10 分。',
 '从左侧发光，点击任一面镜子旋转 90°，让光从右侧射入红色接收器。光线每次碰镜都遵守反射定律。每多转一面无关的镜子，扣 5 分。',
 '先选砝码，再点右侧挂钩。两只都要挂，不能共用挂钩。右侧两个“重力 × 力臂”的和应等于左侧。移动砝码不扣分，每次检查失败扣 10 分。',
 '点接线块顺时针旋转 90°。把电池、灯泡和全部导线首尾接成一个串联回路。蓝线表示从电池接线柱可达的导线，接通后灯泡发光。同一块转回原来的接法，每步扣 2 分。'
]
function newArc(i,round=1,points=0){
 cleanup();view='arc';document.body.className='playing'
 arc={i,round,points,penalty:0,done:false,moves:0,report:''}
 main.innerHTML=`<div class="board arcade"><div class="top row">${button(ic('back',21)+'地图','home()','paper')}${button('乐园','arcade()','paper')}<div class="trail">${games[i][0]}　${round} / 5</div><div class="coins">${ic('star')} <span id="ap">${points}</span> 分</div>${tools()}</div>
 <section id="desk" class="arcBody"><div><div class="eyebrow">${ic('flag')}${islands[i][0]} · 第 ${round} 轮</div><h1>${games[i][0]}</h1>
 <p>${arcadeGuide[i]}</p><div id="ar" role="status"></div><div id="ab" class="row"></div></div><div class="arena"></div></section></div>`
 ;[null,sonarInit,heatInit,mirrorInit,weightInit,wireInit][i]()
}
function arcDraw(content,info,controls=''){
 $('.arena').innerHTML=content
 $('#ar').innerHTML=info
 $('#ab').innerHTML=controls+button('回课本','start('+lessons.find(l=>l.code===games[arc.i][2]).id+')','learn')
}
function arcWin(s){
 if(arc.done)return
 arc.done=true
 const {i,round}=arc,score=Math.max(10,100-arc.penalty)
 arc.points+=score
 if(!teacher&&round===5){state.arcade||={};state.arcade[i]=Math.max(state.arcade[i]||0,arc.points);save()}
 $('#ap').textContent=arc.points
 $('#ar').innerHTML='<b>成功！＋'+score+' 分</b>　'+s+(round===5?' 本局共 '+arc.points+' 分。':'')
 $('#ab').innerHTML=button(round===5?'再来一局':'下一轮',round===5?'newArc('+i+')':'newArc('+i+','+(round+1)+','+arc.points+')','gold')+button('乐园','arcade()')
 play([523,659,784,1046],.14)
}
function tileGrid(items,cols,cls=''){
 return '<div class="tileGrid '+cls+'" style="--cols:'+cols+'">'+items+'</div>'
}
function sonarInit(){
 arc.n=4+Math.floor(arc.round/2)
 arc.treasure=pickN(arc.n**2);arc.pings=[];arc.dive=false;arc.misses=[]
 drawSonar()
}
function sonarDist(a,b,n){return Math.hypot(a%n-b%n,Math.floor(a/n)-Math.floor(b/n))}
function drawSonar(win=false){
 const {n,treasure,pings,dive,misses}=arc
 const dots=pings.map(j=>{
 let r=sonarDist(j,treasure,n)*100
 return dot(j%n*100+50,Math.floor(j/n)*100+50,r,'none','#9effe1').replace('stroke-width="2"','stroke-width="5"')
 }).join('')
 const squares=many(n*n,j=>button(win&&j===treasure?ic('chest',40):pings.includes(j)?fmt(sonarDist(j,treasure,n)/10)+' s':misses.includes(j)?'×':'·','ping('+j+')',pings.includes(j)?'scanned':'','第 '+(1+Math.floor(j/n))+' 行 '+(1+j%n)+' 列'))
 arcDraw(tileGrid(squares+`<svg viewBox="0 0 ${100*n} ${100*n}">${dots}</svg>`,n,'sonar'),'探测 '+pings.length+' 次 · '+(arc.report||(dive?'点击目标格打捞':'试试从角落发出一束声波。')),button('探测','arc.dive=false;drawSonar()',dive?'':'on')+button('打捞','arc.dive=true;drawSonar()',dive?'on':''))
}
function ping(j){
 if(arc.done)return
 const {treasure,n,pings}=arc,d=sonarDist(j,treasure,n)
 if(!arc.dive){
 if(pings.includes(j))return
 pings.push(j);if(pings.length>2)arc.penalty+=10
 arc.report='回波 '+fmt(d/10)+' s，距离约 '+fmt(d*75)+' m（'+fmt(d)+' 格）'
 play([850,1090],.18);drawSonar()
 }else if(j===treasure){drawSonar(true);arcWin('距离＝声速 × 回波时间 ÷ 2。')}
 else{arc.penalty+=20;arc.report='这里没有宝箱，试试圆周交点。';arc.misses.push(j);drawSonar()}
}
function heatInit(){
 const n=arc.n=3+Math.floor(arc.round/2)
 arc.heat=Array.from({length:n*n},()=>[1,2,3,-1,-2,-3][pickN(6)])
 arc.heat[0]=0;arc.route=[0]
 const path=shuffle([...Array(n-1).fill(1),...Array(n-1).fill(n)])
 let j=0;arc.goal=30+path.reduce((a,d)=>a+arc.heat[j+=d],0)
 heatDraw()
}
function heatDraw(){
 const {n,heat,route,goal}=arc,t=30+route.reduce((s,i)=>s+heat[i],0),last=route.at(-1)
 const s=many(n*n,j=>button(j===0?'起点':(j===n*n-1?'终点<br>':'')+(heat[j]>0?'+':'')+fmt(heat[j]*4.2),'heatWalk('+j+')',(heat[j]>0?'hot':'ice')+(route.includes(j)?' walked':'')+(last===j?' here':'')))
 arcDraw(tileGrid(s,n,'iceField'),'水温 '+t+' ℃　目标 '+goal+' ℃<br>每吸收 4.2 kJ，水温升高 1 ℃。'+arc.report,button('退一步','heatBack()')+button('回起点','arc.route=[0];arc.report=\'\';heatDraw()'))
 if(last===n*n-1){
 if(t===goal)arcWin('送达温度 '+t+' ℃，净吸热量为 '+fmt((goal-30)*4.2)+' kJ。')
 else{arc.penalty+=10;$('#ar').innerHTML+='<br>还差 '+(goal-t)+' ℃，撤回试试其他路线。'}
 }
}
function heatBack(){if(!arc.done){if(arc.route.length>1)arc.route.pop();heatDraw()}}
function heatWalk(j){
 if(arc.done)return
 const {route,n}=arc,last=route.at(-1)
 if(j!==last+n&&!(j===last+1&&j%n!==0))return toast('只能走到相邻的右格或下格。')
 route.push(j);heatDraw()
}
// Mirror boards store [column,row,orientation] with 0 = /, 1 = backslash.
const mirrorPaths=[
 [3,1,[[2,3,0],[2,1,0],[4,4,1]]],
 [1,3,[[1,1,1],[1,4,1],[4,4,0],[4,3,0],[3,0,1]]],
 [4,0,[[0,4,0],[0,2,0],[3,2,0],[3,0,0],[4,3,0],[1,1,0]]],
 [2,4,[[2,2,0],[2,0,0],[4,0,1],[4,3,0],[1,3,0],[1,4,1],[3,1,0]]],
 [0,2,[[3,0,1],[3,4,0],[0,4,1],[0,1,0],[2,1,1],[2,2,1],[4,3,1],[1,2,1]]]
]
function mirrorInit(){
 const [y,end,list]=mirrorPaths[arc.round-1]
 arc.y=y;arc.end=end;arc.mirrors=list.map(([x,y,t],i)=>[x,y,i===0?1-t:pickN(2)])
 if(traceRay(y,end,arc.mirrors).ok)arc.mirrors=list.map(([x,y,t],i)=>[x,y,i===0?1-t:t])
 arc.min=mirrorMinimum()
 drawMirror()
}
function traceRay(y,end,mirrors){
 let x=-1,dx=1,dy=0,d='M0 '+(y*100+50)
 for(let i=0;i<102;i++){
 x+=dx;y+=dy;d+=' L'+(x*100+50)+' '+(y*100+50)
 if(x<0||x>4||y<0||y>4)break
 const m=mirrors.find(a=>a[0]===x&&a[1]===y)
 if(m)[dx,dy]=m[2]?[dy,dx]:[-dy,-dx]
 }
 return {d,ok:x===5&&y===end}
}
function mirrorMinimum(){
 const {mirrors,y,end}=arc
 let best=Infinity
 for(let i=0;i<2**mirrors.length;i++){
 let moves=0
 const a=mirrors.map(([c,r,t],j)=>{const f=(i>>j)&1;moves+=f;return [c,r,t^f]})
 if(moves<best&&traceRay(y,end,a).ok)best=moves
 }
 return best
}
function drawMirror(){
 const {y,end,mirrors,moves}=arc,{d,ok}=traceRay(y,end,mirrors)
 let cells=many(25,i=>{
 const j=mirrors.findIndex(a=>i===a[0]+5*a[1])
 return j<0?'<div></div>':button(`<svg viewBox="0 0 100 100">${group(50,50,line(-45,0,45,0,'#6bc7ee',16)+line(-45,-4,45,-4,W,6),mirrors[j][2]?45:-45)}</svg>`,'rotateMirror('+j+')','','旋转第 '+(j+1)+' 面镜子')
 })
 const layer=`<svg viewBox="0 0 500 500">${path(d,'none','#ffbd39',11)+path(d,'none','#fffaae',4)+dot(7,50+y*100,17,Y)+dot(489,50+end*100,19,ok?G:R,W)}</svg>`
 arcDraw(tileGrid(cells+layer,5,'mirrorMaze'),'转动 '+moves+' 次 · 最少 '+arc.min+' 次','')
 if(ok){arc.penalty=Math.max(0,moves-arc.min)*5;arcWin('光线已抵达接收器。入射角等于反射角。')}
}
function rotateMirror(j){if(!arc.done){arc.mirrors[j][2]^=1;arc.moves++;drawMirror()}}
function weightInit(){
 const [a,b]=shuffle([1,2,3,4,5,6])
 arc.w=[1+pickN(arc.round+1),1+pickN(arc.round+1)]
 arc.target=a*arc.w[0]+b*arc.w[1];arc.hooks=[0,0];arc.hand=0
 weightDraw()
}
function weightDraw(){
 const {hooks,w,target,hand}=arc,s=hooks[0]*w[0]+hooks[1]*w[1]
 const scene=beam(290,150,269,Math.max(-9,Math.min(9,(s-target)*.65)),
 box(-209,-60,84,53,Y)+label(-167,-27,fmt(target/4)+' N')+label(-167,36,'4 格'),
 many(6,i=>dot(42*(i+1),0,5,W)+label(42*(i+1),31,i+1))+hooks.map((x,i)=>x?box(x*42-19,-54,38,46,i?'#ffac72':'#7de2d4')+label(x*42,-24,w[i]+'N',D,15):'').join(''))
 arcDraw('<div class="balanceScene">'+svg(scene)+'</div><div class="hooks">'+many(6,i=>button(i+1+'','putWeight('+(i+1)+')',hooks.includes(i+1)?'on':''))+'</div>',
 '左侧 '+target+' N·格　右侧 '+s+' N·格<br>'+w.map((v,i)=>v+' N → '+(hooks[i]?hooks[i]+' 格':'待挂')).join('　'),
 w.map((v,i)=>button((i?'橙':'绿')+' '+v+' N','arc.hand='+i+';weightDraw()',hand===i?'on':'')).join('')+button('检查','weighCheck()','gold'))
}
function putWeight(i){
 if(arc.done)return
 if(arc.hooks.includes(i))return toast('挂钩已占用，请选其他位置。')
 arc.hooks[arc.hand]=i;arc.hand=1-arc.hand;weightDraw()
}
function weighCheck(){
 if(arc.done)return
 if(!arc.hooks.every(Boolean))return toast('两只砝码都要挂好。')
 if(arc.hooks[0]*arc.w[0]+arc.hooks[1]*arc.w[1]===arc.target)arcWin('两侧转动效果相互抵消。')
 else{arc.penalty+=10;toast('看哪边下沉，试试改变力臂。')}
}
