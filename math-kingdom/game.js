'use strict'
const $=s=>document.querySelector(s)
if(location.protocol==='file:'){
 for(const a of document.querySelectorAll('.nextProject')){
  a.href='../'+a.dataset.project+'/index.html'
 }
 document.querySelector('.hubLink').href='../index.html'
}
const root=$('#app'),dialog=$('#dialog'),inside=$('#inside')
const shapes={
 book:'M2 4Q8 3 12 6Q16 3 22 4V19Q16 18 12 21Q8 18 2 19ZM12 6V21',
 bolt:'M14 2L4 14H11L10 22L21 9H13Z',
 board:'M2 4H22V17H2ZM12 17V21M8 21H16M6 13L10 9L13 12L18 7',
 star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',
 back:'M20 12H4M11 5L4 12L11 19',
 play:'M6 3L20 12L6 21Z',
 pause:'M7 4V20H9V4ZM15 4V20H17V4Z',
 hint:'M9 21H15M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17Z',
 check:'M4 12L10 18L21 5',
 next:'M8 5L15 12L8 19',
 redo:'M4 4V10H10M4 10A9 9 0 1 1 5 17'
}
const ic=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${shapes[k]}"/></svg>`
for(const el of document.querySelectorAll('[data-icon]'))el.insertAdjacentHTML('afterbegin',ic(el.dataset.icon))
const button=(id,title,cls='',icon='')=>`<button id="${id}" class="${cls}">${icon?ic(icon):''}${title}</button>`
const badge=n=>`<span class="stars" aria-label="${n} 星">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></span>`
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const stages=['primary','junior'],books={},last={},focusIds=[1,2,8,9,13,16,19,22,26,27,28,29,31,32,33,35,37,39,40,41,44,45,46,47,49,50,51,52,53]
const storage=s=>'math-kingdom.'+s+'.v1',playerKey='play-to-learn.player.v1'
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{notify('浏览器无法存档，离开页面后进度可能丢失。')}}
const byId=n=>courses[n-1]
const groupOf=g=>courses.filter(c=>c.g===g)
const nameOf=s=>s==='primary'?'小学':'初中'
let player=get(playerKey),teacher=false,prior,run,course
if(!player?.id||typeof player.name!=='string'||!player.name.trim())player=null
for(const s of stages){
 const b=get(storage(s))
 const bk=books[s]={stars:{},review:{},gems:{},last:b?.last,attempts:{}}
 last[s]=byId(b?.last)?.stage===s?byId(b.last):byId(s==='primary'?1:37)
 for(const c of courses.filter(x=>x.stage===s)){
  const i=c.idx,r=b?.review?.[i]
  if(b?.gems?.[c.id])bk.gems[c.id]=true
  if([1,2,3].includes(b?.stars?.[i]))bk.stars[i]=b.stars[i]
  if(Number.isSafeInteger(b?.attempts?.[i]))bk.attempts[i]=b.attempts[i]
  if(Number.isSafeInteger(r?.seed)&&r.seed>=0&&[0,1,2].includes(r.level)&&[0,1,2].includes(r.streak)){
   bk.review[i]={...r,reason:String(r.reason||"").replace(/[<&]/g,"")}
  }
 }
}
const book=c=>books[c.stage]
const earned=c=>book(c).stars[c.idx]||0
const review=c=>book(c).review[c.idx]
const sum=arr=>arr.reduce((v,c)=>v+earned(c),0)
const pending=()=>courses.filter(review)
const shuffle=items=>{
 const arr=items.slice()
 for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}
 return arr
}
let toastTimer
function notify(text){
 $('#toast').textContent=text;$('#toast').hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,2400)
}
function persist(){
 if(teacher||!player)return
 const b=book(course);b.last=course.id;set(storage(course.stage),b);set('math-kingdom.last.v1',course.id);hud()
}
function hud(){
 $('#score').textContent=sum(courses)
 $('#count').hidden=!pending().length
 $('#count').textContent=pending().length
 $('#teach').ariaPressed=teacher
 document.body.classList.toggle('teaching',teacher)
 for(const el of document.querySelectorAll('#stages button'))el.ariaPressed=el.dataset.stage===course.stage
}
function modal(title,html){
 pause()
 $('#heading').textContent=title;inside.innerHTML=html
 if(!dialog.open)dialog.showModal()
 inside.scrollTop=0
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
function identify(fn){
 if(player||teacher)return fn()
 modal('给小骑士取个昵称',`<form id="passport"><p>昵称会与同一浏览器中的学游记游戏共用。请不要填写真实姓名。</p>
 <input id="nickname" required autocomplete="off" placeholder="例如 星星骑士" aria-label="昵称">
 <p id="warning">1 至 10 个字，可使用汉字、字母、数字、短横线或下划线。</p>
 <div class="row"><button type="button" id="roll">随机昵称</button><button class="gold">出发</button></div></form>`)
 $('#nickname').focus()
 $('#roll').onclick=()=>$('#nickname').value=shuffle(['飞羽','海星','蜜桃','柠檬'])[0]+shuffle(['骑士','法师','船长','勇士'])[0]+Math.floor(Math.random()*99)
 $('#passport').onsubmit=e=>{
  e.preventDefault()
  const name=$('#nickname').value.trim()
  if(!/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,9}$/u.test(name)){
   $('#warning').textContent='请用汉字、字母或数字开头，最多 10 个字。';return
  }
  player={id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),name,showName:true}
  set(playerKey,player);dialog.close();fn()
 }
}

const labIds=Object.keys(miniLabs).map(Number)
function workshop(id){
 const c=byId(id),lab=miniLabs[id]
 const values=lab.knobs.map(v=>v[3])
 const panel=`<select id="labSelect" aria-label="选择动手挑战">${labIds.map(key=>`<option value="${key}" ${id===key?'selected':''}>${gradeName(byId(key).g)} · ${miniLabs[key].name}${book(byId(key)).gems[key]?'　◆':''}</option>`).join('')}</select>
 <p>${lab.challenge}</p>
 <svg id="engine" viewBox="0 0 640 340" aria-label="${lab.name}"></svg>
 ${lab.knobs.map(([name,min,max,start,step],i)=>`<label class="knob">${name}<input data-knob="${i}" type="range" min="${min}" max="${max}" step="${step||1}" value="${start}"><output></output></label>`).join('')}
 <div id="verdict" role="status"></div><div class="row">${button('tryAgain','重置','','redo')+button('verify',teacher?'揭晓解法':'检查结果','gold','check')}</div>`
 modal('动手挑战',panel)
 $('#labSelect').onchange=e=>workshop(+e.target.value)
 const controls=[...inside.querySelectorAll('[data-knob]')]
 function draw(){
  $('#engine').innerHTML=lab.draw(...values)
  controls.forEach((el,i)=>{el.value=values[i];el.nextElementSibling.textContent=values[i]})
  $('#verdict').textContent=''
 }
 controls.forEach((el,i)=>el.oninput=()=>{values[i]=+el.value;draw()})
 const svg=$('#engine')
 const move=e=>{
  const box=svg.getBoundingClientRect(),x=clamp((e.clientX-box.left)/box.width,0,1),y=clamp((e.clientY-box.top)/box.height,0,1)
  if(id===50){
   values[0]=clamp(Math.round((640*x-95)/75),1,5)
   values[1]=clamp(Math.round((255-340*y)/18),1,12)
  }else{
   lab.knobs.forEach(([,min,max,,step=1],i)=>{
    let f=i?1-y:x
    if(id===21)f=clamp(Math.atan2(Math.max(0,241-340*y),640*x-320)/Math.PI,0,1)
    if(id===27)f=i?x:1-y
    if(id===45)f=(640*x-172)/352
    values[i]=clamp(min+step*Math.round(f*(max-min)/step),min,max)
   })
  }
  draw()
 }
 svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)}
 svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)}
 $('#tryAgain').onclick=()=>workshop(id)
 $('#verify').onclick=()=>{
  const good=lab.win(...values)
  const verdict=$('#verdict')
  verdict.className=good||teacher?'answer':'hint'
  verdict.textContent=teacher?lab.why:good?'◆ 挑战成功！'+lab.why:'还差一点，再核对一下条件。'+c.goal
  if(good&&!teacher){
   book(c).gems[id]=true
   set(storage(c.stage),book(c))
   $('#labSelect').selectedOptions[0].textContent=gradeName(c.g)+' · '+lab.name+'　◆'
   if($('#gems'))$('#gems').textContent=gemCount()
  }
  verdict.scrollIntoView({block:'nearest'})
 }
 draw()
}
function gemCount(){return labIds.filter(id=>book(byId(id)).gems[id]).length+' / '+labIds.length}
function openLab(){
 identify(()=>workshop(miniLabs[course.id]?course.id:labIds.find(id=>byId(id).g===course.g)))
}

const pins=[[145,465],[317,340],[480,470],[664,367],[492,222],[712,166]]
const guide=()=>`<img class="guide" src="${course.stage}/guide.svg" alt="">`
function choose(c){
 course=c;last[c.stage]=c
 if(!teacher)try{history.replaceState(null,'',location.pathname+location.search+'#level-'+c.id)}catch{}
 hud();document.title=c.name+' · '+gradeName(c.g)+' · 数学王国'
}
function mapView(c=course){
 pause();dialog.close();run=null;choose(c)
 const r=review(c),g=c.g,arr=groupOf(g),unlocked=sum(arr),done=arr.filter(earned).length
 const grades=courses.filter(l=>l.stage===c.stage&&!l.slot)
 root.className='mapView'
 root.innerHTML=`<div class="gradebar">${grades.map(l=>`<button data-grade="${l.g}" aria-pressed="${l.g===g}">${gradeName(l.g)}${groupOf(l.g).every(earned)?'<span class="clear">♛</span>':''}</button>`).join('')}${g===8?'<button id="termEight">八上同步</button>':''}</div>
 <div class="world">
 <section class="island">
  <div class="sea"><img class="land" src="${c.stage}/land.svg" alt="">
  <button id="experiment"><svg viewBox="0 0 32 27" aria-hidden="true"><path d="M2 10L9 2H23L30 10L16 25Z" fill="#7ceef8" stroke="#203958" stroke-width="2"/><path d="M2 10H30L16 25L10 10L16 2L22 10L16 25" fill="#239cdb" stroke="#203958" stroke-width="1.6"/></svg>动手挑战 <small id="gems">${gemCount()}</small></button>
  <div class="banner"><strong>${chapters[g-1]}</strong><span>★ ${unlocked} / 18</span></div>
  ${arr.map((l,i)=>`<button class="pin ${earned(l)?'lit':''}" data-pin="${l.id}" aria-pressed="${c===l}" aria-label="第 ${i+1} 关 ${l.name} 已获 ${earned(l)} 星" style="left:${pins[i][0]/9.6}%;top:${pins[i][1]/6.8}%">
   <em>${i+1}</em>${earned(l)?badge(earned(l)):''}<span class="tag">${l.name}</span></button>`).join('')}
  </div>
 </section>
 <article class="mission">
  <div class="scene">${guide()}<div><small>${teacher?'教师演示':gradeName(g)+'　第 '+(c.slot+1)+' 关'}</small><h1>${c.name}</h1></div></div>
  <div class="paper"><div class="meta"><strong>${c.topic}</strong>${badge(earned(c))}</div>
  <p>${c.goal}</p>
  <button class="sample" id="preview" aria-label="打开${c.topic}动画实验"><svg viewBox="0 0 640 340">${board(puzzle(c,4),.34)}</svg><span>${ic('play')} 动画实验</span></button>
  ${button('start',teacher?'进入演示':earned(c)?'再闯一次':'开始闯关','gold','play')}
  ${teacher?button('leave','退出课堂','plain'):button('drill',r?'错题强化 · 连对 '+r.streak+' / 3':'专项强化','plain','bolt')}
  </div>
 </article></div>
 <div class="foot"><span>${teacher?'课堂模式不记录进度':done===6?'本岛通关！可继续收集星星。':'本岛已通过 '+done+' / 6 关'}</span><button id="tips">玩法说明</button></div>`
 for(const btn of document.querySelectorAll('[data-grade]'))btn.onclick=()=>{const arr=groupOf(+btn.dataset.grade);mapView(arr.find(t=>!earned(t))||arr[0])}
 for(const btn of document.querySelectorAll('[data-pin]'))btn.onclick=()=>{
  const l=byId(+btn.dataset.pin)
  if(l===course)start(l)
  else{
   mapView(l)
   if(innerWidth<840)document.querySelector('.mission').scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})
   else $('#start').focus({preventScroll:true})
  }
 }
 if(g===8)$('#termEight').onclick=()=>identify(termEight.open)
 $('#experiment').onclick=openLab
 $('#start').onclick=$('#preview').onclick=()=>start(course)
 if($('#drill'))$('#drill').onclick=()=>start(course,'drill')
 if($('#leave'))$('#leave').onclick=switchMode
 $('#tips').onclick=help
}
function help(){
 modal('骑士手册',`<p>在岛上点关卡，再点“开始闯关”。每个年级的关卡都可以直接挑战。</p><h3>先动手，再答题</h3><p>拖动动画或时间条，试着在动画结束前猜答案。再做三道新题。完成一关获得一星，全程答对加一星，没借助提示再加一星。重玩保留最高成绩。</p>
 <h3>错题怎么消除？</h3><p>答错或求助后，题目进入强化练习。先订正，再独立连对三道同知识点的题目，就能移出错题本。地图上的星星与强化记录分别保存。</p><h3>课堂模式</h3><p>切换后可换题、逐步播放和揭示答案。演示不记录成绩。退出后回到刚才的个人画面。</p><h3>学游记</h3><p><a href="https://github.com/yuty2009/play-to-learn">GitHub 项目</a></p>`)
}
for(const b of document.querySelectorAll('#stages button'))b.onclick=()=>mapView(last[b.dataset.stage])
function switchMode(){
 pause();dialog.close()
 if(!teacher){
  prior={course,run,last:{...last},pos}
  teacher=true
  if(run)start(course)
  else mapView()
  $('#toast').hidden=true
 }else{
  teacher=false;Object.assign(last,prior.last);choose(prior.course);run=prior.run
  if(run)render(prior.pos);else mapView()
  $('#toast').hidden=true
 }
}
$('#teach').onclick=switchMode
function listing(arr,practice){
 return arr.map(c=>`<button class="entry" data-open="${c.id}" data-practice="${practice}">
 <div><small>${gradeName(c.g)} · ${c.topic}</small><b>${c.name}</b></div>
 ${practice?`<span>${review(c)?'连对 '+review(c).streak+'/3':'练一练'}</span>`:badge(earned(c))}</button>`).join('')||'<p>没有匹配的关卡，换一个关键词试试。</p>'
}
function library(practice=false){
 const tabs=practice?['待复习','重难点','全部']:['全部','小学','初中','重难点']
 let tab=practice?(pending().length?0:1):0
 modal(practice?'强化练习':'王国地图册',`<input id="query" type="search" aria-label="搜索知识点" placeholder="输入年级、知识点或关卡名">
 <div class="filters">${tabs.map((s,i)=>`<button data-tab="${i}">${s}</button>`).join('')}</div><div id="list"></div>`)
 function fill(){
  const f=tabs[tab],q=$('#query').value.trim()
  const pool=f==='待复习'?pending():f==='重难点'?focusIds.map(byId):courses.filter(c=>f==='全部'||nameOf(c.stage)===f)
  const arr=pool.filter(c=>[gradeName(c.g),c.name,c.topic,c.goal].join(' ').includes(q))
  for(const b of inside.querySelectorAll('[data-tab]'))b.ariaPressed=+b.dataset.tab===tab
  $('#list').innerHTML=f==='待复习'&&!pool.length?'<p>还没有待复习的题目。可从“重难点”挑一关，试试连续答对三题。</p>':listing(arr,practice)
 }
 for(const b of inside.querySelectorAll('[data-tab]'))b.onclick=()=>{tab=+b.dataset.tab;fill()}
 $('#query').oninput=fill;fill()
}
inside.onclick=e=>{
 const b=e.target.closest('[data-open]')
 if(b){dialog.close();start(byId(+b.dataset.open),b.dataset.practice==='true'?'drill':'play')}
}
$('#catalogue').onclick=()=>library()
$('#practice').onclick=()=>library(true)
$('#profile').onclick=()=>{
 modal('我的骑士勋章',`<h3 id="who"></h3>
 ${chapters.map((title,i)=>`<button class="entry" data-map="${i+1}"><b>${gradeName(i+1)}　${title}</b><span>${groupOf(i+1).every(earned)?'♛ ':''}★ ${sum(groupOf(i+1))} / 18</span></button>`).join('')}
 <p>动手挑战 ◆ ${gemCount()}</p><p>进度保存在当前浏览器。昵称与学游记共用。</p><label><input id="named" type="checkbox"> 分享成绩时附上昵称</label><div class="row">${button('share','分享成绩','gold')}${button('review','强化练习')}</div>`)
 $('#who').textContent=(player?.name||'小骑士')+' · 通关 '+courses.filter(earned).length+' / 54'
 for(const b of inside.querySelectorAll('[data-map]'))b.onclick=()=>mapView(groupOf(+b.dataset.map)[0])
 $('#named').checked=!!player&&player.showName!==false
 $('#named').disabled=teacher||!player
 $('#named').onchange=e=>{player.showName=e.target.checked;set(playerKey,player)}
 $('#review').onclick=()=>library(true)
 $('#share').disabled=!player||teacher;$('#share').onclick=share
}
async function share(){
 if(!player||teacher)return
 const text=(player.showName===false?'我':player.name)+'在《数学王国》闯过了 '+courses.filter(earned).length+' 关，收集了 '+sum(courses)+' 颗星！'
 try{if(navigator.share)return await navigator.share({text})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);dialog.close();notify('成绩已复制')}
 catch{modal('复制成绩','<textarea readonly></textarea>');$('textarea').value=text;$('textarea').select()}
}

// A seed reproduces the original task in the notebook, including the chosen numbers.
function start(c,mode='play'){
 identify(()=>{
  pause();dialog.close();choose(c)
  const b=book(c),idx=c.idx
  const seed=(b.attempts[idx]||0)*43+7+c.id*5
  run={mode:teacher?'class':mode,seed,step:0,streak:review(c)?.streak||0,miss:false,help:false,seen:[],example:0}
  if(!teacher){b.attempts[idx]=(b.attempts[idx]||0)+1;persist()}
  if(!teacher&&mode==='drill')question(!!review(c)&&!run.streak)
  else demo()
  window.scrollTo(0,0)
 })
}
function demo(){
 run.state='demo';run.item=puzzle(course,run.seed+run.example,run.applied?2:0);run.shown=false
 render(0)
 if(!reduced.matches&&!teacher)play()
}
function question(retry=false){
 const r=run,drill=r.mode==='drill',entry=retry&&review(course)
 r.state='task';r.hinted=false;r.correct=false;r.incorrect=[];r.feedback='';r.failed=false
 r.retry=!!entry
 r.level=entry?entry.level:drill?Math.min(2,r.streak):r.step
 let s=entry?entry.seed:r.seed+12+r.step*11
 let item=puzzle(course,s,r.level)
 if(!entry){
  for(let i=0;i<70&&(r.seen.includes(item.ask)||item.ask===r.item?.ask||item.ask===puzzle(course,r.seed+r.example).ask);i++)item=puzzle(course,++s,r.level)
 }
 r.seen.push(item.ask);r.taskSeed=s;r.item=item
 const choices=new Set([item.n,...item.wrong])
 for(let j=1;choices.size<4;j++)choices.add(round(item.n+j))
 r.options=shuffle(Array.from(choices).slice(0,4))
 r.numeric=drill||r.level===2
 render(0)
}
function markError(reason){
 const r=run
 if(teacher)return
 book(course).review[course.idx]={seed:r.taskSeed,level:r.level,streak:0,reason}
 r.streak=0;persist()
}
function hint(){
 if(run.hinted||run.correct)return
 run.help=run.hinted=true;markError('借助提示')
 render(0)
 if(!reduced.matches)play()
}
function tenFeedback(p,value){
 const [,a,b]=p.fig,need=10-a
 if(value===10+b)return '移过去的 '+need+' 颗已经算过了。第二盘原来有 '+b+' 颗，拿走 '+need+' 颗，还剩几颗？'
 return '左盘还缺 '+need+' 颗。把 '+b+' 分成 '+need+' 和几？用 10 加上剩下的部分。'
}
function similarExample(){
 const r=run,original=r.item
 let ex
 for(let i=1;i<=120;i++){
  const other=puzzle(course,r.taskSeed+i,r.level)
  if(other.ask!==original.ask&&other.n!==original.n){ex=other;break}
 }
 if(!ex)return hint()
 r.help=true;markError('看过同类例题')
 let step=0
 function explain(){
  const lines=[ex.hint,ex.why,'回到原题：'+original.ask]
  modal('同类例题 · '+course.topic,'<p><b>'+ex.ask+'</b></p><svg class="mini" viewBox="0 0 640 340">'+board(ex,[0,1,1][step])+'</svg>'+
   '<p class="hint">'+lines[step]+'</p><div class="row">'+button('return','回原题')+
   (step<2?button('showStep',step?'对照原题':'看解法','gold'):button('retryStep','再看一次'))+'</div>')
  $('#return').onclick=()=>dialog.close()
  if(step<2)$('#showStep').onclick=()=>{step++;explain()}
  else $('#retryStep').onclick=()=>{step=0;explain()}
 }
 explain()
}
function answer(value){
 const r=run,p=r.item
 if(r.correct||!Number.isFinite(value)||teacher)return
 if(value!==p.n){
  r.miss=r.failed=true;r.incorrect.push(value)
  r.feedback=course.id===1?tenFeedback(p,value):value===p.wrong[0]?p.tip:p.hint
  markError('上次答了 '+fmt(value)+p.unit)
  render(pos)
  if($('#value'))$('#value').focus({preventScroll:true})
  return
 }
 r.correct=true
 if(r.mode==='drill'){
  if(!r.hinted&&!r.failed&&!r.retry)r.streak++
  if(review(course))review(course).streak=r.streak
  if(r.streak>=3)delete book(course).review[course.idx]
  persist()
 }
 render(1)
}
function next(){
 const r=run
 if(r.mode==='drill'?r.streak===3:r.step===2){
  r.state='finished'
  if(r.mode!=='drill'){
   r.won=3-Number(r.miss)-Number(r.help)
   book(course).stars[course.idx]=Math.max(earned(course),r.won)
   persist()
  }
  render()
 }else{r.step++;question()}
}
function finish(){
 const r=run,drill=r.mode==='drill'
 const arr=groupOf(course.g),complete=arr.every(earned),all=courses.every(earned)
 const victory=drill?'强化成功！':all?'王国全线通关！':complete?chapters[course.g-1]+'通关！':'拿到城堡之星！'
 const nextCourse=courses.slice(course.id).concat(courses.slice(0,course.id)).find(l=>!earned(l))
 root.className='finish'
 root.innerHTML=`<article class="trophy">${guide()}<h1>${victory}</h1>
  ${drill?'<strong>连续 3 题独立答对</strong>':badge(r.won)}
  <p>${course.topic} · ${drill?'已完成本轮练习':review(course)?'可以到强化练习继续巩固':'已经通过本关'}</p>
  ${drill?button('more','继续强化','gold'):button('nextCourse',nextCourse?'下一关 · '+nextCourse.name:'查看勋章','gold')}
  <div class="row">${button('map','回到地图')+button('again','重新挑战')+button('share','分享成绩')}</div></article>`
 $('#map').onclick=()=>mapView()
 $('#again').onclick=()=>start(course)
 $('#share').onclick=share
 if(drill)$('#more').onclick=()=>library(true)
 else $('#nextCourse').onclick=()=>nextCourse?start(nextCourse):$('#profile').click()
}
let pos=0,animation=0
function stopIcon(){
 if($('#play'))$('#play').innerHTML=ic(pos>=1?'redo':'play')+(pos>=1?'重播':'播放')
}
function pause(){
 cancelAnimationFrame(animation);animation=0;stopIcon()
}
function seek(t){
 pos=clamp(t,0,1)
 if(!$('#diagram'))return
 $('#diagram').innerHTML=board(run.item,pos)
 $('#time').value=Math.round(pos*1000)
 if(!animation)stopIcon()
}
function play(){
 if(animation)return pause()
 if(pos>=1)pos=0
 const startTime=performance.now()-pos*5200
 const tick=now=>{
  seek((now-startTime)/5200)
  if(pos>=1)pause()
  else animation=requestAnimationFrame(tick)
 }
 $('#play').innerHTML=ic('pause')+'暂停'
 animation=requestAnimationFrame(tick)
}
function bindBoard(t){
 const el=$('#diagram')
 $('#play').onclick=play
 $('#prev').onclick=()=>{pause();seek((Math.ceil(pos*4)-1)/4)}
 $('#forward').onclick=()=>{pause();seek((Math.floor(pos*4)+1)/4)}
 $('#time').oninput=e=>{pause();seek(e.target.value/1000)}
 const drag=e=>{
  const box=el.getBoundingClientRect()
  seek((e.clientX-box.left)/box.width)
 }
 el.onpointerdown=e=>{pause();el.setPointerCapture(e.pointerId);drag(e)}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))drag(e)}
 seek(t)
}
function render(t=0){
 pause()
 const r=run,c=course,p=r.item,demoMode=r.state==='demo',drill=r.mode==='drill',ok=r.correct
 if(r.state==='finished')return finish()
 const diagram=demoMode||r.hinted||ok
 const stepTitle=teacher?'课堂演示':demoMode?'动画实验':drill?r.retry?'先订正原题':'连续答对 '+r.streak+' / 3':['第一题 · 找规律','第二题 · 换个数','第三题 · 灵活应用'][r.step]
 const activity=`<div class="blackboard"><svg id="diagram" viewBox="0 0 640 340" aria-label="${c.topic}演示，可左右拖动查看过程"></svg>
 <div class="controls">${button('play','播放')}<button id="prev" aria-label="上一步">‹</button><input aria-label="动画进度" id="time" type="range" min="0" max="1000"><button id="forward" aria-label="下一步">›</button></div></div>`
 const test=`<div class="questionBoard"><div class="actor">${guide()}<b>${drill?'独立连对三题':'王冠挑战'}</b></div><h2>${p.ask}</h2></div>`
 let content=''
 if(demoMode){
  content=`<h2>${p.ask}</h2><p class="hint">${p.hint}</p>
   ${r.shown?`<p class="answer"><strong>答案 ${fmt(p.n)}${p.unit}</strong><br>${p.why}</p>`:''}
   <div class="row">${button('reveal',r.shown?'收起讲解':'看讲解','','hint')+button('variant','换一题','','redo')}</div>
   ${teacher?button('toggleType',r.applied?'切换基础题':'切换应用题','gold')+button('leave','退出课堂','plain'):button('test','挑战三题','gold','play')}`
 }else if(ok){
  const feedback=drill?r.retry?'订正完成，再做三题':r.hinted||r.failed?'订正完成，继续练习':'连续答对 '+r.streak+' 题':'回答正确！'
  content=`<h2 class="success">${feedback}</h2><p class="ask">${p.ask}</p><p class="answer"><strong>答案 ${fmt(p.n)}${p.unit}</strong><br>${p.why}</p>
   ${button('continue',(drill?r.streak===3:r.step===2)?'领取奖励':'下一题','gold')}`
 }else{
  const options=`<div class="options">${r.options.map((n,i)=>`<button data-pick="${i}" ${r.incorrect.includes(n)?'disabled':''}>${fmt(n)}</button>`).join('')}</div>`
  const input=`<form id="number"><div class="row"><button type="button" id="negative" aria-label="切换正负号">±</button><input id="value" aria-label="输入数值" inputmode="decimal" autocomplete="off" placeholder="填数字" maxlength="18" required><b>${p.unit}</b></div><button class="gold">提交答案</button></form>`
  content=`${r.hinted?`<p class="ask">${p.ask}</p>`:`<h2>${r.numeric?'写下你的答案':'选一个答案'}</h2>`}
   ${r.numeric?input:options}<div role="status" class="feedback">${r.feedback||(r.hinted?p.hint:r.retry?review(c)?.reason||'再想一想':'')}</div>
   ${r.hinted?'':button('hint','看动画提示','plain','hint')}${r.failed?button('example','看同类例题','plain'):''}`
 }
 const pre=byId(c.pre)
 root.className='lab'
 root.innerHTML=`<div class="topline">${button('map','地图','','back')}<b>${gradeName(c.g)} · ${c.name}</b><span>${stepTitle}</span></div>
 <div class="bench"><section class="work">${diagram?activity:test}
 <div class="track">${demoMode?'拖动图形或进度条，观察每一步':seq(3,i=>`<i class="${i<(drill?r.streak:r.step+Number(ok))?'filled':''}"></i>`)}</div></section>
 <article class="panel"><div class="meta"><strong>${c.topic}</strong>${teacher?'教师':badge(earned(c))}</div>
 ${content}
 ${(demoMode&&miniLabs[c.id])?button('lab','动手挑战 · '+miniLabs[c.id].name,'plain'):''}
   ${pre&&(demoMode||r.hinted||r.failed)?button('pre','回顾基础 · '+pre.topic,'plain prereq'):''}
 </article></div>`
 $('#map').onclick=()=>mapView()
 if(diagram)bindBoard(t)
 if($('#lab'))$('#lab').onclick=openLab
 if($('#pre'))$('#pre').onclick=()=>prerequisite(pre)
 if(demoMode){
  $('#variant').onclick=()=>{const orig=r.item.ask;do{r.example++;r.item=puzzle(c,r.seed+r.example,r.applied?2:0)}while(orig===r.item.ask&&r.example<1000);r.shown=false;render(0)}
  $('#reveal').onclick=()=>{r.shown=!r.shown;render(r.shown?1:0)}
  if(teacher){$('#leave').onclick=switchMode;$('#toggleType').onclick=()=>{r.applied=!r.applied;r.example++;demo()}}
  else $('#test').onclick=()=>question()
 }else if(ok)$('#continue').onclick=next
 else{
  if($('#hint'))$('#hint').onclick=hint
  if($('#example'))$('#example').onclick=similarExample
  for(const el of root.querySelectorAll('[data-pick]'))el.onclick=()=>answer(r.options[+el.dataset.pick])
  if($('#number')){
   const v=$('#value')
   $('#negative').onclick=()=>{v.value= /^[-−－]/.test(v.value)?v.value.slice(1):'-'+v.value;v.focus()}
   $('#number').onsubmit=e=>{
    e.preventDefault()
    const s=v.value.trim().replace(/[−－]/g,'-').replace(/[。．]/g,'.').replace(/[０-９]/g,n=>n.charCodeAt(0)-65296)
    if(!/^-?(?:\d+\.?\d*|\.\d+)$/.test(s)){$('.feedback').textContent='请填写数字，不需要写单位。';return}
    answer(Number(s))
   }
  }
 }
}
function prerequisite(c){
 const p=puzzle(c,run.seed+5)
 modal('基础回顾 · '+c.topic,`<p>${p.ask}</p><svg class="mini" viewBox="0 0 640 340">${board(p,1)}</svg>
 <p>${p.why}</p><div class="row">${button('return','继续当前题')+button('openPre','去练基础','gold')}</div>`)
 $('#return').onclick=()=>dialog.close()
 $('#openPre').onclick=()=>{dialog.close();start(c,'drill')}
}
document.addEventListener('keydown',e=>{
 if(dialog.open||!$('#diagram')||e.target.matches('input,textarea'))return
 if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();$(e.key==='PageUp'?'#prev':'#forward').click()}
})
const requested=document.body.dataset.stage
const initial=byId(Number(location.hash.match(/^#level-(\d+)$/)?.[1]))||(requested?last[requested]:byId(get('math-kingdom.last.v1')))||last.primary
mapView(initial)
window.addEventListener('hashchange',()=>{const c=byId(Number(location.hash.match(/^#level-(\d+)$/)?.[1]));if(c)mapView(c)})
