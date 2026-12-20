'use strict'
const $=s=>document.querySelector(s)

const localHub=location.protocol==='file:'
const projectLink=localHub?'<a href="../index.html">返回学游记 →</a>':'<a href="https://github.com/yuty2009/play-to-learn" target="_blank" rel="noopener">★ GitHub 项目</a>'
const brand=$('.brand')
if(localHub){
 document.querySelector('.hubLink').href='../index.html'
 for(const a of document.querySelectorAll('.nextProject')){
  a.href='../'+a.dataset.project+'/index.html'
 }
}
brand.onclick=e=>{e.preventDefault();library()}
const icons={
 compare:'M2 4H10V20H2ZM14 4H22V20H14ZM5 9L7 7M17 16L19 14',
 book:'M3 4Q8 3 12 6Q16 3 21 4V19Q16 18 12 21Q8 18 3 19ZM12 6V21',
 board:'M2 4H22V17H2ZM12 17V21M8 21H16M6 13L10 9L13 12L17 8',
 star:'M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z',
 stack:'M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17',
 globe:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2Q3 12 12 22Q21 12 12 2',
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
 target:'M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V7M12 17V23M1 12H7M17 12H23',
 pin:'M12 22Q4 14 4 9A8 8 0 1 1 20 9Q20 14 12 22M15 9A3 3 0 1 1 9 9A3 3 0 1 1 15 9',
 bulb:'M9 21H15M9 17H15C15 14 19 13 19 9A7 7 0 1 0 5 9C5 13 9 14 9 17Z',
 rotate:'M3 4V10H9M3 10A9 9 0 1 1 4 17'
}
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[k]}"/></svg>`
for(const el of document.querySelectorAll('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
const shuffle=arr=>{
 const a=arr.slice()
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
const map=new AtlasMap($('#map')),popup=$('#popup'),body=$('#content'),panel=$('#panel')
let toastTimer,timer,pending,teacher=false,overview=false,hiddenClue=false
function notify(msg){
 $('#toast').textContent=msg;$('#toast').hidden=false
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,2800)
}
function modal(title,html){
 popup.classList.remove("compare")
 pause()
 $('#modalTitle').textContent=title;body.innerHTML=html
 if(!popup.open)popup.showModal()
 body.scrollTop=0
}
$('#close').onclick=()=>popup.close()
popup.onclick=e=>{if(e.target===popup)popup.close()}
function read(key){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function write(key,data){
 try{localStorage.setItem(key,JSON.stringify(data))}
 catch{notify('此浏览器无法保存，离开后进度会丢失')}
}
const resumeKey='chrono-atlas.last.v1',playerKey='play-to-learn.player.v1',saveKey=s=>'chrono-atlas.'+s+'.v1'
const books={},last={}
let player=read(playerKey)
if(!player?.id||typeof player.name!=='string'||!player.name.trim())player=null
const find=key=>atlas.all.find(t=>t.key===key)
for(const s of ['history','geography']){
 const data=read(saveKey(s))
 const book=books[s]={stars:{},progress:{},errors:{},wrong:[],last:data?.last}
 for(const l of atlas.all.filter(l=>l.subject===s)){
  const n=data?.stars?.[l.id],p=data?.progress?.[l.id]
  if([1,2,3].includes(n))book.stars[l.id]=n
  if(Number.isInteger(p)&&p>=0&&p<=l.path.length)book.progress[l.id]=p
  if([1,2,3].includes(data?.errors?.[l.id]))book.errors[l.id]=data.errors[l.id]
  if(Array.isArray(data?.wrong)&&data.wrong.includes(l.id))book.wrong.push(l.id)
 }
 if(find(book.last)?.subject===s)last[find(book.last).track]=find(book.last)
}
const points=l=>books[l.subject].stars[l.id]||0
const sum=arr=>arr.reduce((n,l)=>n+points(l),0)
function identify(fn){
 if(player||teacher)return fn()
 modal('领取旅行证',`<form id="passport"><p>用昵称记录足迹，与学游记的其他游戏共用。请避免填写真实姓名。</p>
 <label>你的昵称<input id="playerName" autocomplete="off" placeholder="例如 追风少年" required></label>
 <p id="warn">1–10 个中文、字母或数字，可含下划线和短横线。</p>
 <div class="row"><button type="button" id="roll">随机取名</button><button class="solid">开始探索</button></div></form>`)
 const field=$('#playerName')
 field.focus()
 $('#roll').onclick=()=>field.value=shuffle(['远山','海风','星夜','云端'])[0]+shuffle(['游侠','信使','小鹿','行者'])[0]+Math.floor(Math.random()*100)
 $('#passport').onsubmit=e=>{
  e.preventDefault();const name=field.value.trim()
  if(!/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,9}$/u.test(name)){
   $('#warn').textContent='请用字母、汉字或数字开头，最多 10 个字。';field.focus();return
  }
  player={name,id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),showName:true}
  write(playerKey,player);popup.close();fn()
 }
}
let missedMap,missedQuiz,lesson,step,choices,options,note,hint=false,failed=[],answerMiss=[],win=0
const track=()=>tracks[lesson.track]
const isEnd=()=>step===lesson.path.length
const current=()=>lesson.path[step]
function save(wrong=false,stars=0){
 if(teacher||!player)return
 const b=books[lesson.subject],id=lesson.id
 b.errors[id]=win?0:Number(missedMap)+Number(missedQuiz)*2
 b.last=lesson.key;b.progress[id]=win?0:step
 if(wrong&&!b.wrong.includes(id))b.wrong.push(id)
 if(stars){
  b.stars[id]=Math.max(stars,points(lesson))
  if(stars===3)b.wrong=b.wrong.filter(k=>k!==id)
 }
 write(saveKey(lesson.subject),b)
 write(resumeKey,lesson.key)
}
function openLesson(l,restart=false,record=true){
 pause()
 if(popup.open)popup.close()
 lesson=l;last[l.track]=l
 step=teacher||restart?0:books[l.subject].progress[l.id]||0
 const errors=teacher||restart?0:books[l.subject].errors[l.id]||0
 missedMap=!!(errors&1);missedQuiz=!!(errors&2)
 choices=shuffle([...l.path,...l.decoys]);options=shuffle([0,1,2])
 win=0;hint=false;note='';failed=[];answerMiss=[];overview=false;hiddenClue=false
 if(!teacher){
  try{history.replaceState(null,'',location.pathname+location.search+'#'+l.key)}catch{}
  if(record)save()
 }
 const img=['海航','海贸','水运'].includes(l.type)?'ocean':{ch:'history/cover',wh:'egypt',cg:'geography/cover',wg:'ocean'}[l.track]
 $('#art').src=img+'.svg'
 document.title=l.title+' · '+track().name+' · 时空奇旅'
 document.querySelectorAll('[data-area]').forEach(b=>b.ariaPressed=b.dataset.area===l.track[0])
 document.querySelectorAll('[data-class]').forEach(b=>b.ariaPressed=b.dataset.class===l.track[1])
 drawRail();render(true)
}
function selectTrack(k){openLesson(last[k]||tracks[k].lessons[tracks[k].start])}
document.querySelectorAll('[data-area]').forEach(b=>b.onclick=()=>selectTrack(b.dataset.area+lesson.track[1]))
document.querySelectorAll('[data-class]').forEach(b=>b.onclick=()=>selectTrack(lesson.track[0]+b.dataset.class))
const fmt=n=>String(n).padStart(2,'0')
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
function drawRail(){
 $('#trackName').textContent=track().name
 $('#level').textContent=fmt(lesson.i+1)+' / '+track().lessons.length
 $('#prev').disabled=!lesson.i;$('#next').disabled=lesson.i===track().lessons.length-1
 $('#rail').innerHTML=track().lessons.map((l,i)=>`<button data-i="${i}" class="${points(l)?'lit':''}" aria-current="${l===lesson}" title="${l.title}" aria-label="第${i+1}关 ${l.when} ${l.title}"><i></i><span>${l.when}</span></button>`).join('')
 const el=$('#rail [aria-current=true]')
 $('#rail').scrollLeft=el.offsetLeft+el.offsetWidth/2-$('#rail').clientWidth/2
 $('#score').textContent=sum(atlas.all)
 $('#score').parentNode.title='我的旅程 · '+sum(atlas.all)+' / '+atlas.all.length*3+' 星'
}
$('#rail').onwheel=e=>{
 const rail=$('#rail')
 if(rail.scrollWidth>rail.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)){
  e.preventDefault();rail.scrollLeft+=e.deltaY
 }
}
$('#rail').onkeydown=e=>{
 const dir={ArrowLeft:-1,ArrowRight:1}[e.key]
 if(!dir)return
 e.preventDefault()
 const t=track().lessons[lesson.i+dir]
 if(t){openLesson(t);$('#rail [aria-current=true]').focus({preventScroll:true})}
}
$('#rail').onclick=e=>{const b=e.target.closest('button');if(b)openLesson(track().lessons[+b.dataset.i])}
$('#prev').onclick=()=>openLesson(track().lessons[lesson.i-1])
$('#next').onclick=()=>openLesson(track().lessons[lesson.i+1])
function drawMap(fit=false){
 const world=lesson.track[0]==='w'
 map.set({
  lesson,done:step,click:pick,
  extent:lesson.key==='wh-10'&&!overview?[[-180,-63],[180,52]]:overview?(world?[[-180,-89],[180,89]]:[[73,16],[136,54],...choices.map(k=>places[k])]):null,
  items:choices.map(name=>{
   const i=lesson.path.indexOf(name),done=i>=0&&i<step
   return {name,kind:done?'reached':failed.includes(name)?'miss':hint&&current()===name?'hint':'',num:done?i+1:0}
  })
 },fit)
 $('#wide').ariaPressed=overview
}
function pick(name){
 const index=lesson.path.indexOf(name)
 if(win||isEnd()||index>=0&&index<step)return placeInfo(name)
 identify(()=>{
  pause()
  const good=name===current()
  if(good){
   step++;hint=false;failed=[];note='✓ 抵达'+name+' · '+locText(places[name])
  }else{
   missedMap=true
   if(!failed.includes(name))failed.push(name)
   const d=direction(places[current()],places[name])
   const arrow={'东面':'→','东北方':'↗','北面':'↑','西北方':'↖','西面':'←','西南方':'↙','南面':'↓','东南方':'↘'}[d]
   note='从'+name+'往'+d+' '+arrow+' 找。'+(hint?'点金色标记。':failed.length>=2?'点“给我提示”可标出位置。':'')
  }
  save(!good);render()
 })
}
function direction([x,y],[a,b]){
 const k=(((x-a)+540)%360-180)*Math.cos((y+b)*Math.PI/360)
 return ['东面','东北方','北面','西北方','西面','西南方','南面','东南方'][(Math.round(Math.atan2(y-b,k)*4/Math.PI)+8)%8]
}
function solve(i){
 if(teacher||win||answerMiss.includes(i))return
 if(i!==0){
  missedQuiz=true;answerMiss.push(i);note='你选了“'+lesson.answers[i]+'”。'+lesson.why+' 再选一次。';save(true);return render()
 }
 win=3-Number(missedMap)-Number(missedQuiz)
 note='';save(false,win);drawRail();render()
}

function pause(){
 clearInterval(timer);timer=null
 if($('#auto'))$('#auto').textContent='自动演示'
}
const action=(id,label,k='',cls='')=>`<button id="${id}" class="${cls}">${k?icon(k):''}${label}</button>`
function render(fit=false){
 drawMap(fit)
 const l=lesson,done=isEnd(),all=track().lessons.every(points),n=l.path.length
 const signal=`<div class="signal" role="status">${note}</div>`
 const head=`<div class="meta"><b>${l.when}</b><span>${l.type}</span><span class="rating" title="本站最佳成绩">${teacher?'课堂演示':stars(points(l))}</span></div><h1>${l.title}</h1>`
 const path=`<div class="steps">${l.path.map((name,i)=>`<button data-stop="${i}" class="${i<step?'past':i===step?'here':''}" ${i>=step?'disabled':''}><i>${i<step?'✓':i+1}</i><span>${i<step?name:i===step?'寻找中':'未抵达'}</span></button>`).join('')}</div>`
 let html=''
 if(!done){
  html=path+`<div class="clue"><b>${icon('pin')}第 ${step+1} / ${l.path.length} 站 <small>按线索点地名，虚线只表示答题顺序</small></b>
   <p>${hiddenClue?'请观察地形，预测下一站。':l.steps[step]}</p></div>${signal}`
  if(!teacher)html+=`<div class="row">${action('hint',hint?'已标出地点':'给我提示','bulb') }${action('reset','重新出发','rotate')}</div>`
 }else if(!win){
  html=`<p class="story">${l.story}</p><h3>${l.question}</h3>`
  if(teacher)html+=`<details><summary>揭晓答案与讲解</summary><p><b>${l.answers[0]}</b></p>${l.why}</details>`
  else html+=`<div id="answers">${options.map((i,k)=>`<button data-answer="${i}" ${answerMiss.includes(i)?'disabled':''}><b>${String.fromCharCode(65+k)}</b>${l.answers[i]}</button>`).join('')}</div>${signal}`
 }else{
  const finish=atlas.all.every(points)
  html=`<div class="won"><strong>${stars(win)}</strong>${finish?'四条路线全部通关！':all?track().name+'全线通关！':'挑战成功！'}</div>
  <p class="story"><b>${l.answers[0]}。</b>${l.why}</p><p class="reward">${win===3?'定位与推理全部正确，获得满星。':'完成 +1 星，'+(missedMap?'':'定位无误 +1 星，')+(missedQuiz?'':'推理无误 +1 星，')+'重玩可补星。'}</p>
  <div class="row">${action('reset','重走','rotate')+action('share','分享成绩')+action('onward',finish?'总图志':all?'下一路线':'下一关 →','','solid')}</div>`
 }
 if(teacher){
  html+=`<div class="row teacher">${action('backstep','上一步')+action('auto',timer?'暂停':'自动演示')+action('advance',done?'从头演示':'下一站','','solid')}</div>
   <div class="row">${done?'':action('conceal',hiddenClue?'显示线索':'隐藏线索')+action('blind',map.names?'隐去地名':'显示地名') }${action('leave','退出课堂')}</div>`
 }
 panel.innerHTML=head+html
 panel.querySelectorAll('[data-stop]:enabled').forEach(b=>b.onclick=()=>placeInfo(l.path[b.dataset.stop]))
 panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>solve(+b.dataset.answer))
 if($('#hint'))$('#hint').onclick=()=>identify(()=>{
  hint=true;missedMap=true;note='点金色标记 · '+locText(places[current()]);overview=false;map.names=true
  save(true);render(true)
 })
 if($('#reset'))$('#reset').onclick=()=>openLesson(l,true)
 if($('#onward')){
  $('#onward').onclick=()=>{
   const next=arr=>arr.slice(arr.indexOf(l)+1).concat(arr).find(t=>!points(t))
   const t=next(track().lessons)||next(atlas.all)
   if(t)openLesson(t);else profile()
  }
  $('#share').onclick=()=>share()
 }
 if(teacher){
  $('#leave').onclick=toggleClass
  $('#backstep').disabled=step===0
  $('#backstep').onclick=()=>{pause();step--;failed=[];note='';render()}
  $('#auto').disabled=done
  $('#auto').onclick=()=>{
   if(timer)return pause()
   advance()
   if(!isEnd()){
    timer=setInterval(advance,4200)
    $('#auto').textContent='暂停'
   }
  }
  $('#advance').onclick=()=>{pause();advance()}
  if(!done){
   $('#blind').onclick=()=>{map.names=!map.names;render()}
   $('#conceal').onclick=()=>{hiddenClue=!hiddenClue;render()}
  }
 }
 document.querySelector('aside').scrollTop=0
 document.querySelector('aside').classList.toggle('compact',done)
}
function advance(){
 if(isEnd())return openLesson(lesson,true)
 note='✓ '+current()+' · '+locText(places[current()])
 step++;failed=[];if(isEnd())pause()
 render()
}
document.addEventListener('keydown',e=>{
 if(popup.open||!teacher||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='PageDown'||e.key==='PageUp'){
  e.preventDefault()
  $(e.key==='PageDown'?'#advance':'#backstep').click()
 }
})
function toggleClass(){
 teacher=!teacher
 if(teacher)pending={lesson,last:{...last},names:map.names,win,choices,step,options,note,failed,answerMiss,hint}
 else{
  lesson=pending.lesson;map.names=pending.names
  for(const k in tracks)last[k]=pending.last[k]
 }
 $('#teach').ariaPressed=teacher
 document.body.classList.toggle('classroom',teacher)
 openLesson(lesson,false,false)
 if(!teacher){
  ;({win,choices,step,options,note,failed,answerMiss,hint}=pending)
  render(true)
 }
 notify(teacher?'教师演示 · 不记录成绩':'已回到个人旅程')
}
$('#teach').onclick=toggleClass
$('#layer').onclick=()=>{
 modal('地图图层',[['names','显示地名'],['showWater','主要河流'],['grid','经纬网与赤道']].map(([k,label])=>`<label class="check"><input type="checkbox" data-layer="${k}" ${map[k]?'checked':''}>${label}</label>`).join('')+'<p>隐去地名后，可按字母选点。回到关卡视野请按地图右下角的定位键。</p>')
 body.querySelectorAll('input').forEach(b=>b.onchange=()=>{map[b.dataset.layer]=b.checked;render()})
}
$('#wide').onclick=()=>{overview=!overview;drawMap(true)}
$('#plus').onclick=()=>map.zoom(1.45)
$('#minus').onclick=()=>map.zoom(1/1.45)
$('#fit').onclick=()=>{overview=false;drawMap(true)}
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{notify('此设备无法切换全屏')}
}
$('#about').onclick=()=>modal('读图指南',`<p>按线索点选地图地名。点已到达的地点可查阅相关关卡。拖动地图、滚轮或双指缩放。电脑可聚焦地图后按方向键平移。</p><p>现代地形采用等距圆柱投影，高纬度形状和面积会变形。区域用代表点标注，古地名按近似位置标示。虚线表示学习顺序，不能当作实测航迹、河道或历史疆界。河流图层只显示部分主要河流。</p><p>地形与水系数据来自 <a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>。教学内容为原创主题选编。</p>${projectLink}`)

const listing=arr=>arr.map(l=>`<button class="entry" data-go="${l.key}"><span><small>${tracks[l.track].name} · ${fmt(l.i+1)} · ${l.when}</small>${l.title}</span><b>${stars(points(l))}</b></button>`).join('')||'<p>没有匹配的关卡。</p>'
body.onclick=e=>{const b=e.target.closest('[data-go]');if(b)openLesson(find(b.dataset.go))}
function placeInfo(name){
 const match=oldNames.find(([names])=>names.includes(name))
 const arr=atlas.all.filter(l=>l.path.some(n=>(match?.[0]||[name]).includes(n)))
 modal(name,`<p>代表点 · ${locText(places[name])}</p><p>${match?.[1]||''}</p><h3>探访这个地点的关卡</h3>${listing(arr)}`)
}
function library(filter='all'){
 modal('关卡目录',`<input type="search" id="search" placeholder="搜索地点、年代、标题或知识点" aria-label="搜索关卡">
 <div class="filters">${Object.entries({all:'全部',...Object.fromEntries(Object.entries(tracks).map(([k,t])=>[k,t.name])),wrong:'待复习'}).map(([k,t])=>`<button data-filter="${k}">${t}</button>`).join('')}</div><div id="results"></div>`)
 function run(){
  const q=$('#search').value.trim()
  const arr=atlas.all.filter(l=>(filter==='all'||filter===l.track||filter==='wrong'&&books[l.subject].wrong.includes(l.id))&&[l.title,l.when,l.story,l.question,l.why,...l.path,...l.path.map(n=>oldNames.find(([names])=>names.includes(n))?.[0].join(' ')||''),...l.steps].some(s=>s.includes(q)))
  body.querySelectorAll('[data-filter]').forEach(b=>b.ariaPressed=b.dataset.filter===filter)
  $('#results').innerHTML=filter==='wrong'&&!arr.length&&!q?'<p>还没有待复习的关卡。出现错误或使用提示后会自动加入，满星重玩即可移出。</p>':listing(arr)
 }
 body.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;run()})
 $('#search').oninput=run;run()
}
$('#library').onclick=()=>library()
function profile(){
 modal('我的旅程',`<p id="who"></p>
 <div class="row">${action('review','待复习 · '+Object.values(books).reduce((n,b)=>n+b.wrong.length,0))+action('shareTotal','分享成绩','','solid')}</div>
 ${Object.entries(tracks).map(([k,t])=>`<button class="entry" data-book="${k}">${t.name}　${t.lessons.filter(points).length} / ${t.lessons.length}<b>★ ${sum(t.lessons)} / ${3*t.lessons.length}</b></button>`).join('')}
 <p>每关通关得一星，找点全对且未用提示得一星，推理首次答对再得一星。记录最高成绩，保存在当前浏览器。</p>
 <label class="check"><input id="displayName" type="checkbox">分享时附上昵称</label>${projectLink}`)
 $('#who').textContent=(player?.name||'访客')+' · 已完成 '+atlas.all.filter(points).length+' / '+atlas.all.length+' 关'
 $('#review').onclick=()=>library('wrong')
 body.querySelectorAll('[data-book]').forEach(b=>b.onclick=()=>library(b.dataset.book))
 $('#displayName').checked=!!player&&player.showName!==false
 $('#displayName').disabled=!player||teacher
 $('#displayName').onchange=e=>{player.showName=e.target.checked;write(playerKey,player)}
 $('#shareTotal').disabled=teacher||!player
 $('#shareTotal').onclick=()=>share(true)
}
$('#profile').onclick=profile
async function share(total=false){
 const title='学游记 · 时空奇旅'
 const message=(player.showName!==false?player.name:'我')+'在《时空奇旅》'+(total?'已完成 '+atlas.all.filter(points).length+' / 64 关，共获 '+sum(atlas.all)+' 颗星！':'完成了「'+lesson.title+'」'+stars(win))+' 一起来挑战吧！'
 const url=/^https?:/.test(location.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(location.hostname)?location.href:''
 const text=message+(url?'\n'+url:'')
 try{if(navigator.share)return await navigator.share({title,text})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);notify('成绩已复制，粘贴给朋友吧')}
 catch{modal('复制成绩','<textarea rows="5" readonly></textarea>');body.querySelector('textarea').value=text;body.querySelector('textarea').select()}
}
const subject=document.body.dataset.subject
const defaultTrack=tracks[subject==='geography'?'cg':'ch']
const initial=find(location.hash.slice(1))||find(subject?books[subject]?.last:read(resumeKey))||defaultTrack.lessons[defaultTrack.start]
openLesson(initial,false,false)
window.addEventListener('hashchange',()=>{const l=find(location.hash.slice(1));if(l)openLesson(l)})

function preview(canvas,l){
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height
 const ll=l.path.map(n=>places[n]),xs=ll.map(p=>p[0]),ys=ll.map(p=>p[1])
 const bounds=values=>[Math.min(...values),Math.max(...values)]
 let [west,east]=bounds(xs),[south,north]=bounds(ys)
 if(l.key==='wh-10'){west=-180;east=180}
 const z=Math.max(w/360,Math.min(w*.79/Math.max(1,east-west),h*.7/Math.max(.6,north-south),120))
 const mx=clamp((west+east)/2,-180+w/(2*z),180-w/(2*z)),my=clamp((north+south)/2,-90+h/(2*z),90-h/(2*z))
 const xy=([x,y])=>[w/2+(x-mx)*z,h/2+(my-y)*z]
 c.fillStyle='#9bc4cc';c.fillRect(0,0,w,h)
 if(map.img.naturalWidth)c.drawImage(map.img,...xy([-180,90]),360*z,180*z)
 c.lineWidth=3;c.strokeStyle='#fff4c5';c.textAlign='center';c.textBaseline='middle'
 c.font='bold 28px Georgia'
 const occupied=[]
 for(const [i,p] of ll.entries()){
  const [x,y]=xy(p)
  let u=x,v=y
  for(let j=0;j<48;j++){
   const radius=Math.ceil(j/8)*24
   u=clamp(x+radius*Math.cos(j*Math.PI/4),22,w-22)
   v=clamp(y+radius*Math.sin(j*Math.PI/4),22,h-22)
   if(occupied.every(([s,t])=>Math.hypot(u-s,v-t)>45))break
  }
  occupied.push([u,v])
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  c.beginPath();c.arc(u,v,20,0,Math.PI*2)
  c.fillStyle='#99382a';c.fill();c.stroke();c.fillStyle='white';c.fillText(i+1,u,v)
 }
}
function compare(index){
 const [a,b,question,answer]=pairs[index],duo=[find(a),find(b)]
 modal('中外对照',`<select id="pair" aria-label="切换对照题">${pairs.map(([x,y,q],i)=>`<option value="${i}" ${i===index?'selected':''}>${fmt(i+1)} · ${q}</option>`).join('')}</select>
 <div id="split">${duo.map(l=>`<section><b>${tracks[l.track].name} · ${l.when}</b><h3>${l.title}</h3>
  <canvas width="680" height="340" aria-label="${l.path.join('、')}"></canvas><p>${l.path.map((n,i)=>i+1+' '+n).join('　')}</p>
  <button class="solid" data-go="${l.key}">进入这关 →</button></section>`).join('')}</div>
 <small>两图按各自范围缩放，数字代表观察顺序。请分别阅读年代与主题。</small>
 <details><summary>查看讨论参考</summary>${answer}</details>`)
 popup.classList.add('compare')
 body.querySelectorAll('canvas').forEach((canvas,i)=>preview(canvas,duo[i]))
 $('#pair').onchange=e=>compare(Number(e.target.value))
}
$('#compare').onclick=()=>compare(Math.max(0,pairs.findIndex(([a,b])=>[a,b].includes(lesson.key))))
