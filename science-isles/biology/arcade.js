const miniGames=[
 ['雨林寻踪','🐾','找出藏在同伴中的不同生物'],
 ['翻牌搭档','🦋','把生物和对应的类群配成对'],
 ['叶片收支','🌱','改变日照，让一天的积累量达标'],
 ['红细胞旅行','🫀','沿血流方向走到指定站点'],
 ['食物链接龙','🐸','从生产者出发，按线索排列食物链'],
 ['豌豆竞猜','🫛','根据遗传棋盘计算隐性概率']
]
const twins=[['🐝','🪰'],['🦆','🦢'],['🦎','🐊'],['🐬','🐟'],['🐅','🐆']]
const pairsPool=[['青蛙','两栖类'],['麻雀','鸟类'],['鲸','哺乳类'],['眼镜蛇','爬行类'],['鲤鱼','鱼类'],['蝗虫','昆虫'],['蜗牛','软体动物'],['蚯蚓','环节动物'],['海葵','刺胞动物'],['涡虫','扁形动物']]
const menus=[
 ['青草','蚱蜢','青蛙','蛇'],['浮游植物','浮游动物','小鱼','大鱼'],['水稻','田鼠','蛇','鹰'],['树叶','毛虫','山雀','鹰'],['小麦','蝗虫','麻雀','隼']
]
let game
const high=i=>i?(state.arcade?.[i]||0):state.record
function arcade(){
 popup('探险乐园','<p>每项 5 轮，每轮 100 分。试错扣本轮 10 分，可反复尝试。'+(teacher?'课堂练习不保存成绩。':'')+'</p><div class="gameList">'+miniGames.map(([t,icon,desc],i)=>button('<span>'+icon+'</span><b>'+t+'</b><small>'+desc+'</small><em>最高 '+high(i)+' 分</em>','miniStart('+i+')')).join('')+'</div>','big')
}
function miniStart(i){
 cleanup();view='arc';document.body.className='playing'
 game={i,n:0,score:0}
 main.innerHTML='<div class="board mini"><div class="row top">'+button('地图','home()','paper')+button('探险乐园','arcade()','paper')+'<div class="trail">'+miniGames[i][0]+(teacher?' · 课堂练习':'')+'</div>'+tools()+'</div><section id="desk"></section></div>'
 newTurn()
}
function newTurn(){
 const g=game,{n}=g
 Object.assign(g,{value:100,won:false,reply:'',odd:Math.floor(Math.random()*20),pool:shuffle(pairsPool).slice(0,4),order:shuffle([0,1,2,3,4,5,6,7]),done:[],faces:[],sun:6,goal:[9,11,8,12,10][n],rate:[2,3,5,4,6][n],pos:[0,3,6,8,5][n],target:[3,5,8,1,0][n],walk:0,chain:shuffle(menus[n]),parents:[['AA','aa'],['Aa','aa'],['Aa','Aa'],['aa','aa'],['AA','Aa']][n]})
 drawTurn()
}
function drawTurn(){
 const g=game,{n,i,won}=g
 let field='',text=miniGames[i][2]
 const tap=(t,j,c='')=>button(t,'moveGame('+j+')',c)
 const controls=(a)=>'<div class="row">'+a.join('')+'</div>'
 if(i===0){
 text='找出唯一的 '+twins[n][1]+'。'
 field='<div class="wildGrid">'+many(20,j=>tap(twins[n][+(g.odd===j)],j,g.done.includes(j)?'wrong':won&&g.odd===j?'on':''))+'</div>'
 }
 if(i===1){
 field='<div class="wildGrid flipGrid">'+g.order.map(j=>tap(g.done.includes(j)||g.faces.includes(j)?g.pool[Math.floor(j/2)][j%2]:'?',j,g.done.includes(j)?'done':g.faces.includes(j)?'on':'')).join('')+'</div>'
 }
 if(i===2){
 text='每小时光照制造 '+g.rate+' 格，全天呼吸消耗 12 格。净积累目标为 '+(g.goal*g.rate-12)+' 格。'
 field=svg(bars([['制造',g.sun*g.rate,'格'],['消耗',12,'格']],16*g.rate))+controls([tap('−',-1),'光照 '+g.sun+' h',tap('＋',1),tap('检查',0,'gold')])
 }
 if(i===3){
 text='从'+route[g.pos]+'出发，走到'+route[g.target]+'。只沿箭头走，不绕圈。'
 field=svg(circuit((g.pos+g.walk)%10))+controls([tap('退一步',-1),'已走 '+g.walk+' 步',tap('向前',1),tap('到站',0,'gold')])
 }
 if(i===4){
 text='按食物到取食者的顺序，串起四个环节。'
 field='<h2>'+(g.done.map(j=>g.chain[j]).join(' → ')||'先找到生产者')+'</h2>'+controls(g.chain.map((name,j)=>g.done.includes(j)?'':tap(name,j)))
 }
 if(i===5){
 text='A 对 a 完全显性。子代出现隐性性状的理论概率是？'
 field=svg(square(...g.parents))+controls([0,25,50,75,100].map(n=>tap(n+'%',n)))
 }
 $('#desk').innerHTML='<div class="arcNum">第 '+(n+1)+' / 5 轮　·　累计 '+g.score+' 分</div><h1>'+text+'</h1><div class="zone" '+(won?'inert':'')+'>'+field+'</div><p role="status">'+g.reply+'</p>'+(won?button(n===4?'查看成绩':'下一轮','nextTurn()','gold'):'')
}
function moveGame(j){
 const g=game,{i,n}=g
 if(g.won)return
 const miss=t=>{g.value=Math.max(0,g.value-10);g.reply=t;play([320,240])}
 const pass=t=>{
 g.score+=g.value;g.won=true;g.reply=t+'　＋'+g.value+' 分';play([512,666,811])
 if(n===4&&!teacher){
 if(!i)state.record=Math.max(high(0),g.score)
 else{state.arcade??={};state.arcade[i]=Math.max(high(i),g.score)}
 save()
 }}
 g.reply=''
 if(i===0){
 if(g.odd===j)pass('找到目标了！分类前先仔细观察。')
 else if(!g.done.includes(j)){g.done.push(j);miss('留意身体、头部或花纹的差异。')}
 }
 if(i===1){
 if(g.done.includes(j))return
 if(g.faces.length===2)g.faces=[]
 if(g.faces.includes(j))return
 g.faces.push(j)
 if(g.faces.length===2){
 if(g.faces.every(v=>Math.floor(v/2)===Math.floor(j/2))){g.done.push(...g.faces);g.faces=[];if(g.done.length===8)pass('四对都找到了！')}
 else miss('组合不对，记住位置，翻下一张继续。')
 }}
 if(i===2){
 if(j)g.sun=Math.max(1,Math.min(16,g.sun+j))
 else if(g.sun===g.goal)pass('收支平衡表核对无误。')
 else miss('当前净积累 '+(g.sun*g.rate-12)+' 格，再调整光照。')
 }
 if(i===3){
 if(j)g.walk=Math.max(0,Math.min(9,g.walk+j))
 else if((g.pos+g.walk)%10===g.target)pass('顺利到达'+route[g.target]+'！')
 else miss('当前位于'+route[(g.pos+g.walk)%10]+'。对照箭头继续。')
 }
 if(i===4){
 if(g.chain[j]===menus[n][g.done.length]){g.done.push(j);if(g.done.length===4)pass('食物链连接成功。')}
 else miss(g.done.length?'找出能取食上一步生物的下一环，别漏掉中间环节。':'先选择制造有机物的生产者。')
 }
 if(i===5){
 if(j===cross(...g.parents).filter(x=>x==='aa').length*25)pass('每格代表四分之一的概率。')
 else miss('只数 aa 组合，再除以四。')
 }
 drawTurn()
}
function nextTurn(){
 if(game.n<4){game.n++;newTurn();return}
 popup('挑战完成','<h1>'+game.score+' / 500 分</h1><div class="row">'+button('再玩一次','miniStart('+game.i+')')+button('其他游戏','arcade()','gold')+button('返回地图','home()')+'</div>')
}
