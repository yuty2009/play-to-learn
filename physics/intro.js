// Optional introduction: collect evidence with a small-angle pendulum and stopwatch.
let swing,pendulumRAF
function intro(){
 cleanup();view='intro';document.body.className='playing'
 swing={length:40,mass:20,elapsed:0,running:false,records:[]}
 main.innerHTML=`<div class="board"><div class="top row">${button(ic('back')+'地图','home()','paper')}${button('选关','catalog()','paper')}<div class="trail">八上　绪言　科学探索之旅</div>${tools()}</div>
 <section id="desk" class="arcBody"><div class="lessonBody">
 <div class="mission"><div class="eyebrow">启航岛 · 预备任务</div><h1>谁让船钟变慢了？</h1>
 <p class="goal">修钟师说换个更重的摆球，钟就会变慢。你能用数据检验这个猜想吗？</p>
 <p>从最右端出发，回到最右端算一次。每组测 5 次完整摆动的总时间。固定一个条件，只改变另一个，至少做三组对照。</p>
 <div id="swingTable"></div></div>
 <div class="activity"><div id="figure"></div><div id="read"></div>
 <div class="controls">${[['length','摆长',[20,40,80],'cm'],['mass','球的质量',[20,40,80],'g']].map(([k,t,vs,u])=>'<div class="control"><b>'+t+'</b><div class="picks">'+vs.map(v=>button(v+' '+u,'swingSet(\''+k+'\','+v+')',k+v)).join('')+'</div></div>').join('')}</div></div>
 </div><div class="actions row">${button('开始计时','runSwing()','gold pendulum')}${button('记录五次用时','takeSwing()')}${button('清空记录','intro()')}<div class="stretch"></div>${button('得出结论','concludeSwing()','paper')}</div></section></div>`
 swingSet('length',40)
}
function swingSet(k,v){
 cancelAnimationFrame(pendulumRAF)
 Object.assign(swing,{[k]:v,running:false,elapsed:0})
 swing.period=2*Math.PI*Math.sqrt(swing.length/980)
 $('.pendulum').textContent='开始计时'
 for(const name of ['mass','length'])for(const val of [20,40,80])$('.'+name+val).classList.toggle('on',swing[name]===val)
 const len=2.4*swing.length
 $('#figure').innerHTML=svg(line(80,23,500,23,D,8)+line(290,30,290,237,D,2,'5 5')+
 '<g id="swingBob">'+line(290,23,290,23+len,D,3)+dot(290,23+len,9+Math.cbrt(swing.mass)*3,Y)+'</g>'+dot(290,23,6)+label(109,93,'摆长 '+swing.length+' cm')+label(466,93,'质量 '+swing.mass+' g')+label(111,231,'小角度 · 忽略阻力',D,15))
 updateSwing()
}
function updateSwing(){
 const count=swing.elapsed/swing.period
 $('#swingBob').setAttribute('transform','rotate('+(-10*Math.cos(2*Math.PI*count))+' 290 23)')
 $('#read').textContent='秒表 '+swing.elapsed.toFixed(2)+' s　完整摆动 '+Math.floor(count+1e-6)+' / 5 次'
}
function runSwing(){
 if(swing.running){cancelAnimationFrame(pendulumRAF);swing.running=false;$('.pendulum').textContent='继续计时';return}
 if(swing.elapsed>=swing.period*5)swing.elapsed=0
 swing.running=true;$('.pendulum').textContent='暂停'
 let prev=performance.now()
 function frame(now){
 if(view!=='intro'||!swing.running)return
 if(!document.hidden&&!modal.open)swing.elapsed=Math.min(5*swing.period,swing.elapsed+Math.min((now-prev)/1000,.07))
 prev=now;updateSwing()
 if(swing.elapsed>=5*swing.period){swing.running=false;$('.pendulum').textContent='再测一次';takeSwing();return}
 pendulumRAF=requestAnimationFrame(frame)
 }
 pendulumRAF=requestAnimationFrame(frame)
}
function takeSwing(){
 swing.elapsed=swing.period*5;swing.running=false;cancelAnimationFrame(pendulumRAF);updateSwing()
 $('.pendulum').textContent='再测一次'
 const {length:l,mass:m,elapsed:t,records}=swing
 if(records.some(r=>r[0]===l&&r[1]===m))return toast('同一组已记录。试着只改一个条件。')
 records.push([l,m,t.toFixed(2)]);play([554,880])
 $('#swingTable').innerHTML='<table><tr><td>摆长</td><td>质量</td><td>5 次</td><td>平均 1 次</td></tr>'+records.map(([a,b,t])=>'<tr><td>'+a+' cm</td><td>'+b+' g</td><td>'+t+' s</td><td>'+(t/5).toFixed(2)+' s</td></tr>').join('')+'</table>'
}
function concludeSwing(){
 const rs=swing.records
 const pair=k=>rs.some(a=>rs.some(b=>a[k]===b[k]&&a[1-k]!==b[1-k]))
 if(!pair(0))return toast('还需要一对摆长相同、摆球质量不同的数据。')
 if(!pair(1))return toast('还需要一对质量相同、摆长不同的数据。')
 popup('哪种做法让钟摆变慢？',`<div class="row">${button('只增加摆球质量',"$('#rationale').textContent='再看摆长相同的两行，它们用时有差别吗？'")}${button('只增加摆长','introDone()')}${button('只缩短摆长',"$('#rationale').textContent='比较同一质量的两组，找出用时更长的一组。'")}</div><p id="rationale"></p>`)
}
function introDone(){
 play([523,659,784,1046])
 popup('船钟修好了！','<p>小角度理想摆模型中，摆长越长，完整摆动一次的时间越长。同样的摆长下，改变球的质量不会改变周期。</p><p>你完成了一次科学探究。提出问题、作出猜想、控制变量、收集证据，再用数据检验猜想。真实测量还会遇到按表反应时间、空气阻力等误差。</p>'+button('继续探究','modal.close()')+button('进入 1.1 长度和时间的测量','start(0)','gold'))
}
