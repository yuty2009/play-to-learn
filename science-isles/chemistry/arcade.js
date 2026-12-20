// Five rounds per game. Each game keeps its own record outside classroom mode.
const miniGames=[
 ['守恒天平','调系数，让左右两边的原子一样多','⚖'],
 ['分子工坊','选取原子，拼出一个分子的组成','⚛'],
 ['符号翻翻乐','翻出对应的元素名称和符号','?'],
 ['浓度调配师','增减水量，配出指定质量分数','%'],
 ['无色迷局','用虚拟指示剂辨别酸碱性','pH'],
 ['材料分拣站','把传送带上的物品送到材料箱','♻']
]
const equations=[
 [['Mg','O₂','MgO'],2,'点燃'],
 [['H₂O','H₂','O₂'],1,'通电'],
 [['Al','O₂','Al₂O₃'],2,'点燃'],
 [['H₂O₂','H₂O','O₂'],1,'MnO₂'],
 [['NaOH','H₂SO₄','Na₂SO₄','H₂O'],2,'']
]
let runGame
function best(i){return i?state.arcade?.[i]||0:state.record}
function arcade(){
 popup('探险乐园','<p>每项挑战 5 轮，每轮 100 分。试错一次扣本轮 10 分，可以一直尝试。'+(teacher?'课堂练习不保存成绩。':'')+'</p><div class="miniList">'+miniGames.map(([title,desc,icon],i)=>button('<span>'+icon+'</span><b>'+title+'</b><small>'+desc+'</small><em>最高 '+best(i)+' 分</em>','launchMini('+i+')')).join('')+'</div>','big')
}
function launchMini(i){
 cleanup();view='arc';document.body.className='playing'
 runGame={i,n:0,points:0,sequence:shuffle([2,3,7,10,12])}
 main.innerHTML='<div class="board mini"><div class="row top">'+button(ic('back',21)+'地图','home()','paper')+button('探险乐园','arcade()','paper')+'<div class="trail">'+miniGames[i][0]+(teacher?' · 课堂练习':'')+'</div>'+tools()+'</div><section id="desk"></section></div>'
 miniRound()
}
function miniRound(){
 const g=runGame,{i,n}=g
 g.won=false;g.value=100;g.msg=''
 if(i===0){g.counts=equations[n][0].map(()=>1)}
 if(i===1){g.atoms=[];g.target=['H₂O','CO₂','NH₃','CH₄','C₂H₆O'][n]}
 if(i===2){
 const list=['H C O N','Na Cl K Ca','Al Mg Si P','Zn Fe Ag Cu','Ba He Mn Hg'][n].split(' ')
 g.cards=shuffle(list.flatMap(s=>[s,elementsData[elMap[s]][0]]));g.matches=[];g.up=[]
 }
 if(i===3){g.salt=[5,10,10,15,20][n];g.goal=[5,10,8,12,16][n];g.water=80}
 if(i===4){g.ph=g.sequence[n];g.tests=[]}
 if(i===5){
 g.items=shuffle([
 [['铜线',0],['玻璃杯',1],['塑料薄膜',2]],
 [['不锈钢碗',0],['陶瓷瓶',1],['涤纶布',2]],
 [['铝箔',0],['水泥',1],['尼龙绳',2]],
 [['黄铜钥匙',0],['瓷砖',1],['聚乙烯袋',2]],
 [['钛合金框',0],['石英玻璃',1],['合成橡胶圈',2]]
 ][n]);g.pos=0
 }
 drawMini()
}
function tally(){
 const [terms,split]=equations[runGame.n],totals={}
 terms.forEach((f,j)=>{for(const [s,count] of Object.entries(parseFormula(f))){
 totals[s]??=[0,0];totals[s][+(j>=split)]+=count*runGame.counts[j]
 }})
 return totals
}
function drawMini(){
 const g=runGame,{i,n,won}=g
 const act=(text,a=0,b=0,c='')=>button(text,'miniMove('+a+','+b+')',c)
 let html='',goal='',check=false
 if(i===0){
 const [terms,split,cond]=equations[n]
 goal='只调整系数，找出最简整数比。'
 html='<div class="equation">'+terms.map((s,j)=>(j===0?'':j===split?'<b><small>'+cond+'</small>⟶</b>':'+')+'<div>'+act('＋',j,1)+'<strong><em>'+g.counts[j]+'</em>'+s+'</strong>'+act('−',j,-1)+'</div>').join('')+'</div><div class="tally">'+Object.entries(tally()).map(([s,[l,r]])=>'<div class="'+(l===r?'equal':'')+'">'+s+'　'+l+(l===r?' = ':l>r?' > ':' < ')+r+'</div>').join('')+'</div>';check=true
 }
 if(i===1){
 goal='收集 '+g.target+' 中一个分子所含的全部原子。'
 html='<div class="atomBin">'+(g.atoms.map((s,j)=>act(s,j,-1,'bead '+s)).join('')||'点击下方原子放入，点已放入的原子撤回')+'</div><div class="tally">'+['C','O','H','N'].map((s,j)=>act(s,j,1,'bead '+s)).join('')+'</div>';check=true
 }
 if(i===2){
 goal='翻两张牌，匹配元素名和符号。配错后点下一张继续。'
 html='<div class="flips">'+g.cards.map((s,j)=>act(g.up.includes(j)||g.matches.includes(j)?s:'?',j,0,g.matches.includes(j)?'done':g.up.includes(j)?'on':'flip')).join('')+'</div>'
 }
 if(i===3){
 goal='食盐 '+g.salt+' g 全部溶解。调节水量，让溶质质量分数达到 '+g.goal+'%。'
 html='<div class="tank"><span style="height:'+((g.salt+g.water)/1.8)+'%"></span><b>水 '+g.water+' g<br>溶液 '+(g.water+g.salt)+' g</b></div><div class="tally">'+[-20,-5,5,20].map(v=>act((v>0?'＋':'−')+Math.abs(v)+' g 水',v)).join('')+'</div>';check=true
 }
 if(i===4){
 goal='用不同份的未知溶液做虚拟检测，再判断酸碱性（25 ℃）。'
 const result=[g.ph<5?'红色':g.ph>8?'蓝色':'紫色',g.ph>9?'红色':'无色','pH 约 '+g.ph]
 html='<div class="tally">'+['紫色石蕊','无色酚酞','pH 试纸'].map((s,j)=>act(s,j,1,g.tests.includes(j)?'on':'')).join('')+'</div><div class="samples">'+(g.tests.map(j=>'<div><span style="background:'+(['红色','蓝色','紫色','无色'].includes(result[j])?({'红色':'#ff7084','蓝色':'#6fb4ff','紫色':'#b48ced','无色':'#eefbff'})[result[j]]:'#fed278')+'"></span>'+result[j]+'</div>').join('')||'选择上面的检测工具')+'</div><div class="tally">'+['酸性','中性','碱性'].map((s,j)=>act(s,j)).join('')+'</div>'
 }
 if(i===5){
 goal='按主要材料分类，连续分对三件物品。'
 html='<div class="belt">'+g.items.map(([s],j)=>'<strong class="'+(j<g.pos?'passed':j===g.pos?'now':'')+'">'+(j<g.pos?'✓ ': '')+s+'</strong>').join('')+'</div><div class="tally">'+['金属材料','无机非金属材料','有机合成材料'].map((s,j)=>act(s,j)).join('')+'</div>'
 }
 $('#desk').innerHTML='<div class="miniStats">第 '+(n+1)+' / 5 轮　 ·　 累计 '+g.points+' 分</div><h1>'+goal+'</h1><div class="playzone" '+(won?'inert':'')+'>'+html+'</div><div class="miniFoot"><p role="status">'+g.msg+'</p>'+(won?button(n===4?'查看成绩':'下一轮','advanceGame()','gold'):check?button('检查','miniMove(99)','gold'):'')+'</div>'
}
function miniMove(a,b){
 const g=runGame,{i,n}=g
 if(g.won)return
 const error=s=>{g.msg=s;g.value=Math.max(0,g.value-10);play([290,213])}
 const pass=s=>{g.won=true;g.points+=g.value;g.msg=s+'　＋'+g.value+' 分';play([480,620,790]);if(n===4&&!teacher){
 if(i===0)state.record=Math.max(best(i),g.points)
 else{state.arcade??={};state.arcade[i]=Math.max(best(i),g.points)}
 save()
 }}
 g.msg=''
 if(i===0){
 if(a!==99)g.counts[a]=Math.max(1,Math.min(9,g.counts[a]+b))
 else if(Object.values(tally()).some(([l,r])=>l!==r))error('黄色的元素还没有配平。对照两侧的原子数。')
 else if([2,3,5,7].some(x=>g.counts.every(k=>k%x===0)))error('数量相等了！再把所有系数约成最简比。')
 else pass('原子守恒！书写时系数 1 省略。')
 }
 if(i===1){
 if(a===99){
 const counts=parseFormula(g.target),match=Object.entries(counts).every(([s,c])=>g.atoms.filter(v=>v===s).length===c)&&g.atoms.every(s=>counts[s])
 if(match)pass('组成正确！这里统计的是原子种类和数目。')
 else error('核对符号右下角的数字，没写数字表示 1。')
 }else if(b===-1)g.atoms.splice(a,1)
 else if(g.atoms.length<10)g.atoms.push(['C','O','H','N'][a])
 else g.msg='原子盘已满，点击盘里的原子即可撤回。'
 }
 if(i===2){
 if(g.matches.includes(a))return
 if(g.up.length===2)g.up=[]
 if(g.up.includes(a))return
 g.up.push(a)
 if(g.up.length===2){
 const [x,y]=g.up.map(j=>g.cards[j])
 if(elementsData.some(([name,s])=>(x===s&&y===name)||(y===s&&x===name))){
 g.matches.push(...g.up);g.up=[]
 if(g.matches.length===8)pass('四对元素都找到了！')
 else g.msg=x+' 和 '+y+' 是一对！'
 }else error('两张牌未配对，记住位置再试。')
 }
 }
 if(i===3){
 if(a!==99)g.water=Math.max(60,Math.min(160,g.water+a))
 else if(g.salt*100===g.goal*(g.salt+g.water))pass('调配成功！溶质质量 ÷ 溶液质量 × 100% ＝ '+g.goal+'%。')
 else error('当前约 '+fmt(g.salt*100/(g.salt+g.water))+'%，试试'+(g.salt*100>g.goal*(g.salt+g.water)?'增加':'减少')+'水量。')
 }
 if(i===4){
 if(b===1){if(!g.tests.includes(a))g.tests.push(a)}
 else if(!g.tests.length||g.tests.length===1&&g.tests[0]===1&&g.ph<=7)g.msg='证据还不够。酚酞无色时还要用其他方式判断。'
 else if(a===(g.ph<7?0:g.ph===7?1:2))pass('判定正确，样品的 pH 为 '+g.ph+'。')
 else error('再看看检测结果，25 ℃ 时中性溶液的 pH 为 7。')
 }
 if(i===5){
 if(g.items[g.pos][1]!==a)error('合金属于金属材料，普通玻璃和陶瓷属于无机非金属材料。')
 else if(++g.pos===3)pass('三个材料箱都装对了！')
 else g.msg='分拣正确！请看下一件。'
 }
 drawMini()
}
function advanceGame(){
 const g=runGame
 if(g.n<4){g.n++;miniRound();return}
 popup(miniGames[g.i][0]+' · 完成','<h1>'+g.points+' / 500 分</h1><p>'+(teacher?'本次为课堂练习。':'历史最高 '+best(g.i)+' 分')+'</p><div class="row">'+button('再玩一次','launchMini('+g.i+')')+button('其他游戏','arcade()','gold')+button('地图','home()')+'</div>')
}
