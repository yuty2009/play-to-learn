const projects={
 '1.11':['细胞模型展','用三种颜色区分细胞膜、细胞质和细胞核，再为模型添加细胞壁和大液泡。','哪一处颜色或比例只是示意？哪些结构能帮助区分细胞类型？'],
 '2.9':['整理食品标签','查找两种食品的包装资料，记录配料、每份质量和蛋白质含量。无需制作或品尝。','换算到每 100 g 再比较。哪些信息无法从配料表确定？'],
 '3.8':['一份公平的种植计划','任选光照或水分为变量，设计两组观察计划，列出相同条件与每日记录项目。','某一株长得特别高，能代表一组吗？怎样展示全部结果？'],
 '4.12':['循环路线模型','用纸箭头画出两条循环路线，在血液含氧状况明显变化的位置换色。','哪一处应加单向瓣膜？颜色为什么不能用来判断动脉或静脉？'],
 '4.21':['匿名问卷展演','把题中 40 人的调查结果画成比例图，写出调查范围、人数和局限。','可以说全校的比例也是如此吗？还需要哪些证据？'],
 '5.4':['模拟生态瓶','记录光照 6、10、14 小时的日变化量，试画氧气收支图。','模型忽略了哪些可能变化的因素？用模拟结果代替实物密封试验。'],
 '6.2':['苗圃调查','用三组模拟记录算出各组成活率，比较合并样本与单组的差异。','若各组枝条数不同，可以直接取三个百分比的平均值吗？'],
 '6.4':['观察箱设计图','用纸笔为一种熟悉的动物绘制观察箱，标出遮蔽处、通气处和观察点。','查阅动物习性资料检验设计。用公开影像分析，不捕捉动物。']
}
function showProject(){
 const [t,a,b]=projects[current.code]
 popup('探究工坊 · '+t,'<h3>小组任务</h3><p>'+a+'</p><h3>讨论与证据</h3><p>'+b+'</p>'+button('返回任务','modal.close()','gold'))
}
let bonus
function chestTask(ch,n){
 return [null,
 ['1 个细胞连续同步分裂 '+n+' 轮，最后有多少个细胞？',2**n,'个','每一轮都将上一轮总数乘以 2。'],
 ['样方记录 '+n+' 只蜘蛛和 2 只成体蝗虫。若足均完整，它们共有多少条步行足（含跳跃足）？',8*n+12,'条','蜘蛛有 4 对步足，蝗虫有 3 对足。'],
 ['50 粒种子中有 '+(50-n)+' 粒萌发。发芽率是多少？',100-2*n,'%','萌发粒数除以总粒数，写成百分数。'],
 ['虚拟记录中，心脏每次泵出 70 mL 血液。左心室连续泵出 '+n+' 次，合计多少？',70*n,'mL','每次的量乘以次数。'],
 ['能量沿食物链传递一级。若模型中传递比例为 10%，生产者固定 '+100*n+' 格，初级消费者得到多少格？',10*n,'格','能量乘以题设的传递比例。'],
 ['豌豆 Aa 与 Aa 杂交，在完全显性模型中，'+n*20+' 株后代里隐性植株的理论期望数是多少？',n*5,'株','四种等可能组合中只有一种是 aa。实际数量可能有偏差。']
 ][ch]
}
function treasure(ch){
 bonus=chestTask(ch,2+Math.floor(Math.random()*6))
 popup('单元宝箱 · '+chapters[ch],`<p class="note">${bonus[0]}</p>
 <form class="row" onsubmit="openChest(${ch});return false"><input autofocus type="number" id="guess" step="any" required placeholder="输入数值" aria-label="数值">${bonus[2]}
 <button class="gold">打开宝箱</button></form><p id="clue" role="status"></p>
 ${button('看思路',"$('#clue').textContent=bonus[3]")}${button('换一题','treasure('+ch+')')}${button('返回任务','modal.close()')}`)
}
function openChest(ch){
 if(Math.abs($('#guess').valueAsNumber-bonus[1])<.00001){
 if(!teacher){state.keys||=[];if(!state.keys.includes(ch))state.keys.push(ch);save()}
 $('#clue').textContent='宝箱已打开！'+bonus[3]
 play([523,784,1046],.17)
 }else{$('#clue').textContent='再核对一下单位和计算。'+bonus[3];play([330,220])}
}
function atlasBook(i=view==='lesson'?current.island:0){
 popup('生命图鉴','<div class="row bioTabs">'+islands.map(([name],j)=>button(name,'atlasBook('+j+')',i===j?'on':'')).join('')+'</div><div class="album">'+part(i).map(l=>{
 const m=task(l)
 return button((m.tiles?'<span>'+ic(m.order?'compass':'book',53)+'</span>':svg(m.run(...m.controls.map(c=>c.val))[0]))+'<b>'+l.code+'　'+l.name+'</b>','atlasEntry('+l.id+')')
 }).join('')+'</div>','big')
}
function atlasEntry(id){
 const l=lessons[id],m=task(l)
 const content=m.tiles?'<ol>'+m.tiles.map(t=>'<li>'+t.join(' · ')+'</li>').join('')+'</ol>':'<div id="atlasFig"></div><div class="row" id="atlasSwitch"></div>'
 popup(l.code+'　'+l.name,content+'<p>'+l.note+'</p><div class="row">'+button('回到图鉴','atlasBook('+l.island+')')+button('关闭','modal.close()')+button('进入关卡','start('+id+')','gold')+'</div>','big')
 if(m.tiles)return
 if(l.model==='pond'){
  $('#atlasFig').innerHTML=svg(m.run(0)[0])+'<p>图中有 7 只动物。两只青蛙算一种，两条鱼也算一种。进入关卡试着找齐它们。</p>'
  return
 }
 const v=m.controls.map(c=>c.val)
 function draw(){
 const [s,r]=m.run(...v)
 $('#atlasFig').innerHTML=svg(s)+'<p>'+r+'</p>'
 $('#atlasSwitch').innerHTML=m.controls.map((c,i)=>button(c.t+' · '+(c.options?c.options[v[i]]:v[i]+c.u)+' ↻','')).join('')
 modal.querySelectorAll('#atlasSwitch button').forEach((e,i)=>e.onclick=()=>{
 const c=m.controls[i];v[i]=c.options?(v[i]+1)%c.options.length:v[i]>=c.max?c.min:fmt(v[i]+c.step);draw()
 })
 }
 draw()
}
