'use strict'
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const app=$('#app'),dialog=$('#popup'),inside=$('#inside')
const paths={
 home:'M3 10L12 3L21 10V21H3ZM9 21V14H15V21',
 book:'M2 4Q8 2 12 6Q16 2 22 4V20Q16 18 12 21Q8 18 2 20ZM12 6V21',
 loop:'M4 11A8 8 0 1 1 6 18M4 4V11H11M12 8V13L15 15',
 board:'M2 4H22V17H2ZM12 17V21M7 21H17M6 13L10 9L13 11L17 7',
 star:'M12 2L15 8.5L22 9.5L17 14.5L18 22L12 18.5L6 22L7 14.5L2 9.5L9 8.5Z',
 sound:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 4Q26 12 19 20',
 play:'M6 3L21 12L6 21Z',arrow:'M4 12H20M13 5L20 12L13 19',back:'M20 12H4M11 5L4 12L11 19',
 mic:'M9 5A3 3 0 1 1 15 5V12A3 3 0 0 1 9 12ZM5 10V12A7 7 0 0 0 19 12V10M12 19V22M8 22H16',
 ticket:'M2 5H22V9A3 3 0 0 0 22 15V19H2V15A3 3 0 0 0 2 9ZM15 6V8M15 11V13M15 16V18',
 check:'M4 12L10 18L20 6',drop:'M5 9L12 16L19 9',flag:'M5 22V4Q8 1 13 4T21 4V15Q17 18 13 15T5 15',
 bolt:'M14 2L3 14H11L10 22L21 9H13Z',list:'M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21'
}
const icon=k=>`<svg class="ic ${k}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]}"/></svg>`
const button=(id,name,cls='',k='')=>`<button id="${id}" class="${cls}">${k?icon(k):''}${name}</button>`
const shuffle=list=>{
 const a=list.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}
 return a
}
function mixed(list){
 const a=shuffle(list)
 if(a.join('')===list.join(''))a.push(a.shift())
 return a
}
const pick=a=>a[Math.floor(Math.random()*a.length)]
const grades='一二三四五六七八九'
const pad=n=>String(n).padStart(2,'0')
const stars=n=>`<span class="stars" aria-label="${n} 颗星">${'★'.repeat(n)}<i>${'★'.repeat(3-n)}</i></span>`
const playerKey='play-to-learn.player.v1',prefix='english-express.',today=()=>Math.floor(Date.now()/86400000)
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
function write(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{notify('浏览器无法存档，关闭页面后进度可能丢失。')}}
let player=read(playerKey),teacher=false,course,run=null,prior=null,timer,toastTimer,tabTimer
if(!player?.id||typeof player.name!=='string'||!player.name.trim())player=null
const books={}
for(const stage of ['primary','junior']){
 const data=read(prefix+stage+'.v1')
 const b=books[stage]={stars:{},mistakes:{},attempts:{},best:{},last:data?.last}
 for(const c of lessons.filter(l=>l.stage===stage)){
  const i=c.idx,n=data?.stars?.[i],a=data?.attempts?.[i]
  b.stars[i]=[1,2,3].includes(n)?n:0
  b.attempts[i]=Number.isSafeInteger(a)&&a>=0?a:0
  const best=data?.best?.[c.g]
  if(Number.isInteger(best)&&best>0)b.best[c.g]=best
  for(const task of itinerary(c)){
   const k=c.id+'-'+task,old=data?.mistakes?.[k]
   if(old&&Number.isInteger(old.due)&&[0,1,2,3].includes(old.box)){
    b.mistakes[k]={id:c.id,task,due:old.due,box:old.box,variant:[0,1,2].includes(old.variant)?old.variant:0}
   }
  }
 }
}
const book=c=>books[c.stage],earned=c=>book(c).stars[c.idx]
const total=(ls=lessons)=>ls.reduce((s,c)=>s+earned(c),0)
const mistakes=()=>Object.values(books).flatMap(b=>Object.values(b.mistakes)).sort((a,b)=>a.due-b.due)
const due=()=>mistakes().filter(m=>m.due<=today())
const startOf=stage=>lessons.find(c=>c.stage===stage&&c.id===books[stage].last)||byID(stage==='primary'?1:37)
function save(c=course){
 if(!teacher&&player){
  write(prefix+c.stage+'.v1',book(c))
  write(prefix+'last.v1',c.id)
 }
 hud()
}
function hud(){
 $('#score').textContent=total()
 $('#count').hidden=!due().length||teacher
 $('#count').textContent=due().length
 for(const b of all('[data-stage]'))b.ariaPressed=course.stage===b.dataset.stage
 $('#teach').ariaPressed=teacher
 $('#teach').innerHTML=icon('board')+(teacher?'退出课堂':'课堂<span>模式</span>')
 document.body.dataset.stage=course.stage
 document.body.classList.toggle('teacher',teacher)
}
function notify(text){
 clearTimeout(toastTimer)
 const el=dialog.open?$('#voiceNotice'):$('#toast')
 el.hidden=false;el.textContent=text
 toastTimer=setTimeout(()=>{el.hidden=true;el.textContent=''},3350)
}
function stop(){
 clearInterval(timer);clearTimeout(tabTimer)
 voice.clean()
}
function close(){
 stop();dialog.close()
}
function modal(title,content){
 stop();$('#toast').hidden=true;$('#voiceNotice').hidden=true
 $('#heading').textContent=title;inside.innerHTML=content
 if(!dialog.open)dialog.showModal()
 inside.scrollTop=0
}
$('#close').onclick=close
dialog.oncancel=stop
dialog.onclick=e=>{if(e.target===dialog)close()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)voice.clean()})
window.addEventListener('pagehide',stop)
for(const el of all('[data-icon]'))el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon))
const local=location.protocol==='file:'||['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&location.port==='4173'
if(local){
 const page=location.protocol==='file:'?'index.html':''
 $('.hub').href='../'+page
 for(const a of all('.nextProject'))a.href='../'+a.dataset.project+'/'+page
}
function identify(next){
 if(player||teacher)return next()
 modal('领取乘车证',`<form id="passport"><p>取一个昵称，在同一浏览器的学游记中共用。不要填写真实姓名。</p>
 <input id="nickname" autocomplete="off" aria-label="昵称" placeholder="例如 小岛车长" required maxlength="10">
 <p id="warning">1 至 10 个字，可以用汉字、字母和数字。</p><div class="row"><button id="roll" type="button">随机昵称</button><button class="gold">确认上车</button></div></form>`)
 $('#nickname').focus()
 $('#roll').onclick=()=>$('#nickname').value=pick(['橘子','小岛','泡泡','松果','小满'])+'车长'+Math.floor(Math.random()*90+10)
 $('#passport').onsubmit=e=>{
  e.preventDefault()
  const name=$('#nickname').value.trim()
  if(!/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,9}$/u.test(name)){$('#warning').textContent='请用汉字、字母或数字开头，最多 10 个字。';return}
  player={name,id:crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),showName:true}
  write(playerKey,player);close();next()
 }
}
const guide=()=>`<img alt="" class="guide" src="${course.stage}/guide.svg">`
function select(c){
 course=c;hud()
 document.title=c.name+' · '+gradeName(c.g)+' · 英语快线'
 if(!teacher){
  try{history.replaceState(null,'',location.pathname+location.search+'#stop-'+c.id)}catch{}
 }
}
function goGrade(g){const line=atGrade(g);home(line.find(c=>!earned(c))||line[0])}
function home(c=course){
 close();run=null;select(c)
 const line=atGrade(c.g)
 app.className='map'
 app.innerHTML=`<section class="hero">
  <div class="panorama"><img src="${c.stage}/cover.svg" alt="兔子列车员驾驶蒸汽火车穿过海湾"><span class="puff"></span><span class="puff second"></span></div>
  <div class="copy"><div class="station">${button('line',gradeName(c.g)+icon('drop'))}<span>${lineNames[c.g-1]}　/　第 ${c.idx%6+1} 站</span></div>
   <h1 lang="en" class="${c.name.length>16?'long':''}">${c.name}</h1>
   <div class="chips">${c.words.map((w,i)=>`<button data-word="${i}" aria-label="听读 ${w.en}，${w.zh}">${icon('sound')}${w.en}</button>`).join('')}</div>
   <div class="launch">${button('start',teacher?'课堂演示':earned(c)?'再闯一次':'出发闯关','gold','play')+button('repeat','跟读练习','white','mic')}</div>
  </div>
 </section>
 <section class="route"><div class="routeHead"><h2>${icon('ticket')}${gradeName(c.g)}路线 <small>${teacher?'演示不记分':total(line)+' / 18 ★'}</small></h2>
 <div class="row">${button('extra',c.stage==='primary'?'字母站':'语法站','bare','book')+button('arcade','极速分拣','bare','bolt')+button('directory','全部车站','bare','list')}</div></div>
 <div class="rail">${line.map((l,i)=>`<button data-stop="${l.id}" aria-pressed="${l===c}" class="${earned(l)?'done':''}"><b>${l===c?'<img src="train.svg" alt="">':earned(l)?icon('check'):pad(i+1)}</b><span>${l.cn}</span>${stars(earned(l))}</button>`).join('')}</div>
 </section><footer>${button('help','玩法说明','bare')}<span>进度保存在当前浏览器</span></footer>`
 $('#line').onclick=()=>modal('选择年级',`<div class="gradeList">${lineNames.map((s,i)=>`<button data-grade="${i+1}" aria-pressed="${i===c.g-1}"><b>${gradeName(i+1)}</b>${s}<small>${total(atGrade(i+1))}/18 ★</small></button>`).join('')}</div>`)
 for(const b of all('[data-stop]'))b.onclick=()=>{
  const next=byID(+b.dataset.stop)
  if(course===next)start(c)
  else{home(next);if(innerWidth<820)window.scrollTo({top:0})}
 }
 for(const b of all('[data-word]'))b.onclick=()=>voice.say(c.words[+b.dataset.word].en,b)
 $('#start').onclick=()=>start(c)
 $('#repeat').onclick=()=>shadow(c)
 $('#directory').onclick=()=>library(false)
 $('#extra').onclick=()=>c.stage==='primary'?letters():grammarBook()
 $('#arcade').onclick=()=>arcade()
 $('#help').onclick=()=>modal('乘车指南',`<h3>听一听，再上车</h3><p>点击单词听发音。点击年级或“全部车站”自由换站。每站完成行李分拣、听力、拼写、组句、对话和阅读，初中另有语法检票。</p><h3>怎样拿星？</h3><p>完成一站得一星，首次作答全对加一星，不查看提示再加一星。每站保留最高分。听不见时可直接看文字。</p><h3>及时复习</h3><p>错题和用过提示的题进入复习。独立答对后分别等 1、3、7 天再练，第四次过关后移出。中途答错就重新安排。</p><h3>老师上课</h3><p>切到课堂模式，可任选任务，点一下揭晓答案。退出后回到个人进度。跟读录音只在当前练习中临时回放。</p>`)
}

function start(c,review=null){
 identify(()=>{
  close();select(c);window.scrollTo(0,0)
  const b=book(c),v=review?.variant??b.attempts[c.idx]%3
  run={review,variant:v,steps:review?[review.task]:itinerary(c),step:0,miss:false,help:false}
  if(!teacher){b.last=c.id;if(!review)b.attempts[c.idx]++;save()}
  prepare()
 })
}
function prepare(){
 const r=run,c=course,key=r.steps[r.step],v=r.variant
 const choice={listen:c.listen,read:c.answers,talk:c.replies,grammar:c.grammar}[key]
 const word=c.words[v]
 Object.assign(r,{key,word,ok:false,reveal:false,hinted:false,failed:false,subtitle:false,blind:false,feedback:'',bad:[],placed:[],lastSorted:null,pile:[],items:[],target:null})
 if(key==='sort'){
  r.pile=teacher?[v,(v+1)%3,(v+2)%3]:shuffle([0,1,2]);r.items=shuffle([0,1,2])
 }else if(key==='spell'||key==='order'){
  r.target=key==='spell'?word.en.split(''):c.sentence.split(' ')
  r.items=mixed(r.target)
 }else{
  r.target=choice[0];r.items=shuffle(choice)
 }
 render()
}
function record(reason){
 const r=run
 if(teacher)return
 if(reason==='help')r.help=r.hinted=true
 else r.miss=r.failed=true
 book(course).mistakes[course.id+'-'+r.key]={id:course.id,task:r.key,variant:r.variant,due:today(),box:0}
 save()
}
function correct(){
 const r=run,c=course,k=c.id+'-'+r.key
 if(r.ok||teacher)return
 r.ok=true;r.feedback=''
 if(r.review&&!r.hinted&&!r.failed){
  const old=book(c).mistakes[k]
  if(old&&old.due<=today()){
   if(old.box===3)delete book(c).mistakes[k]
   else{old.due=today()+[1,3,7][old.box];old.box++}
  }
 }
 if(r.step===r.steps.length-1&&!r.review){
  r.won=3-Number(r.miss)-Number(r.help)
  book(c).stars[c.idx]=Math.max(earned(c),r.won)
 }
 save();render()
}
function submit(i){
 const r=run,c=course
 if(r.ok||teacher)return
 voice.cancel()
 if(r.key==='sort'){
  if(i===r.pile[0]){
   r.lastSorted=r.pile.shift();r.feedback='';r.bad=[]
   if(!r.pile.length)return correct()
  }else{
   record('miss');r.bad.push(i)
   r.feedback=c.words[i].zh+' 对应 '+c.words[i].en+'，再看看行李牌。'
  }
 }else if(Array.isArray(r.target)){
  if(r.placed.length!==r.target.length){notify('先把所有方块都放上去。');return}
  const index=r.placed.findIndex((n,k)=>r.items[n]!==r.target[k])
  if(index===-1)return correct()
  record('miss')
  r.placed=r.placed.slice(0,index)
  r.feedback='从第 '+(index+1)+(r.key==='spell'?' 个字母':' 个词')+' 再试试，正确的部分已保留。'
 }else{
  if(r.items[i]===r.target)return correct()
  record('miss');r.bad.push(i)
  r.feedback={listen:'再听一遍，特别注意人名、数字或发生变化的部分。',read:'回到原文，找和问题相关的句子。',talk:'想一想，对方在问什么，或希望得到什么回应？',grammar:c.note}[r.key]
 }
 render()
}
function answerOf(c,r){
 switch(r.key){
  case 'sort':return c.words.map(w=>w.en+' · '+w.zh).join('　')
  case 'order':return c.sentence
  case 'spell':return r.word.en
  case 'grammar':return c.gap.replace('___',r.target)
  default:return r.target
 }
}
function speaker(id,text){return button(id,text,'soundBtn','sound')}
function cars(c,ids,blocked=[]){
 return `<div class="cars">${ids.map((i,n)=>`<button data-car="${i}" ${blocked.includes(i)?'disabled':''}><small>${n+1} 号车</small><span>${c.words[i].icon}</span>${c.words[i].zh}</button>`).join('')}</div>`
}
function tiles(r){
 const spelling=r.key==='spell'
 return `<div class="builder ${spelling?'letters':''}">
 <div class="built" aria-label="当前答案">${r.target.map((_,k)=>k<r.placed.length?`<button data-remove="${k}" title="移回下方">${r.items[r.placed[k]]}</button>`:'<i></i>').join('')}</div>
 <div class="tiles">${r.items.map((t,i)=>`<button data-tile="${i}" ${r.placed.includes(i)?'disabled':''}>${t}</button>`).join('')}</div>
 <div class="row">${button('clear','清空','bare','loop')+button('submit','检查答案','gold','check')}</div></div>`
}
function render(){
 voice.cancel()
 if(run.finished)return finish()
 const r=run,c=course,word=r.word,key=r.key,shown=teacher?r.reveal:r.ok
 let task='',subtitle='',controls='',explain=c.note
 let prompt=key==='sort'?'读行李牌，选对车厢':key==='spell'?'拼出行李上的单词':key==='order'?'把词块拼成一句话':key==='listen'?'听广播，找线索':key==='talk'?'选择合适的回应':key==='grammar'?'选词补全句子':'读一读，找出答案'
 const passage=shown||r.hinted?c.clues.reduce((s,t)=>s.replace(t,'<mark>'+t+'</mark>'),c.text):c.text
 const passenger=`<div class="passenger">${guide()}<div class="bubble" lang="en">${c.talk}</div></div>`
 switch(key){
  case 'sort':
   task=`<div class="parcel"><span>${c.words[r.pile[0]??r.lastSorted??r.variant].en}</span></div><div class="row">${speaker('audio','听行李牌')}<b>${3-r.pile.length} / 3</b></div>`
   controls=cars(c,r.items,r.bad)
   explain='对照行李牌和图案，读一遍这三个单词。'
   subtitle=c.words[r.pile[0]??r.lastSorted??r.variant].zh
   break
  case 'listen':
   task=`<div class="radio"><div class="wave">${Array.from({length:33},(_,i)=>`<i style="height:${12+(i*37)%47}px;animation-delay:-${i*.12}s"></i>`).join('')}</div><div class="row">${speaker('audio','播放广播')+speaker('slow','慢速')}</div></div>
    ${r.subtitle||shown?`<p class="reading" lang="en">${c.hear}</p>`:button('text','查看听力原文','bare')}
    <h2>${c.listenQ}</h2>`
   explain='回听原句，对照问题里的关键词。'
   subtitle=c.hear
   break
  case 'spell':
   task=`<div class="poster">${word.icon}</div><h2>${word.zh}</h2>${speaker('audio','听单词')}`
   subtitle=word.en.slice(0,2)+'…　共 '+word.en.length+' 个字母'
   explain=word.zh+' · '+word.en.toUpperCase().split('').join(' · ')
   break
  case 'order':
   task=`<h2>${c.translation}</h2><p>轻点词块排好顺序，点上方的词可撤回。</p>`
   subtitle='以 '+r.target[0]+' 开头。'+c.note
   break
  case 'talk':task=passenger+speaker('audio','听对话');subtitle='观察问句或招呼语的用途，排除答非所问的句子。';explain=c.talk+'　—　'+r.target;break
  case 'grammar':task=`<p class="reading big" lang="en">${c.gap}</p>`;subtitle=c.note;break
  case 'read':task=`${r.blind&&!shown?'<p class="listeningOnly">请仔细听短文</p>':'<p class="reading" lang="en">'+passage+'</p>'}<div class="row">${speaker('audio','听短文')}${teacher&&!shown?button('blind',r.blind?'显示原文':'隐藏原文','bare'):''}</div><h2>${c.readQ}</h2>`;subtitle='找出黄色标记之间的联系，再回答问题。';explain=c.reason;break
 }
 if(Array.isArray(r.target))controls=tiles(r)
 else if(key!=='sort')controls=`<div class="choices">${r.items.map((s,i)=>`<button data-pick="${i}" ${r.bad.includes(i)?'disabled':''}><b>${'ABC'[i]}</b>${s}</button>`).join('')}</div>`
 const ans=answerOf(c,r)
 const audioText={sort:c.words[r.pile[0]??r.lastSorted??r.variant].en,spell:word.en,order:c.sentence,talk:c.talk,listen:c.hear,read:c.text,grammar:ans}[key]
 if(teacher){
  if(Array.isArray(r.target))controls=`<div class="tiles">${r.items.map(t=>`<b>${t}</b>`).join('')}</div>`
  controls=`<div class="demoOptions" inert>${controls}</div>`
 }
 const answerBlock=`<div class="correct"><small>${teacher?'参考答案':r.failed||r.hinted?'订正完成':'Great job!'}</small><h2>${ans}</h2><p>${explain}</p>
  ${key==='talk'||key==='grammar'||key==='order'||key==='spell'?speaker('model','听示范'):''}</div>`
 const next=r.step===r.steps.length-1?(r.review?.focus?'完成练习':r.review?'查看复习结果':'领取车票'):'下一项'
 app.className='game'
 app.innerHTML=`<div class="top">${button('map','车站','bare','back')}<b>${gradeName(c.g)} · ${c.cn}</b><span>${teacher?'课堂演示':r.review?.focus?'语法专项':r.review?'错题复习':(r.step+1)+' / '+r.steps.length}</span></div>
 <div class="steps">${r.steps.map((k,i)=>`<button data-step="${i}" aria-pressed="${i===r.step}" ${teacher?'':'disabled'} class="${i<r.step&&!teacher?'done':''}">${i<r.step&&!teacher?icon('check'):i+1}<span>${taskNames[k]}</span></button>`).join('')}</div>
 <article class="challenge"><section class="prompt"><span class="eyebrow">${taskNames[key]}</span><h1>${prompt}</h1>${task}</section>
 <section class="actions">
 ${shown?answerBlock:controls}
 ${teacher?`<div class="row">${button('reveal',shown?'隐藏答案':'揭晓答案','gold')+button('reading','跟读','white','mic')}</div><div class="row">${(key==='spell'||key==='sort'?button('variant','换个词','bare','loop'):'')+button('nextDemo','下一项','bare','arrow')+button('leave','退出课堂','bare')}</div>`:
 shown?button('next',next,'gold','arrow'):
 `<div class="feedback" role="status">${r.feedback}</div>${r.hinted?`<p class="hint">${subtitle}</p>`:button('hint','需要提示','bare','star')}`}
 </section></article>`
 $('#map').onclick=()=>home()
 if($('#audio'))$('#audio').onclick=e=>voice.say(audioText,e.currentTarget,false,key==='listen'?()=>{r.subtitle=true;render()}:null)
 if($('#slow'))$('#slow').onclick=e=>voice.say(c.hear,e.currentTarget,true,()=>{r.subtitle=true;render()})
 if($('#blind'))$('#blind').onclick=()=>{r.blind=!r.blind;render()}
 if($('#text'))$('#text').onclick=()=>{r.subtitle=true;render()}
 if($('#model'))$('#model').onclick=e=>voice.say(ans,e.currentTarget)
 if(teacher){
  for(const b of all('[data-step]'))b.onclick=()=>{r.step=+b.dataset.step;prepare()}
  if($('#variant'))$('#variant').onclick=()=>{r.variant=(r.variant+1)%3;prepare()}
  $('#leave').onclick=toggleClass
  $('#reveal').onclick=()=>{r.reveal=!r.reveal;render()}
  $('#reading').onclick=()=>shadow(c)
  $('#nextDemo').onclick=()=>{r.step=(r.step+1)%r.steps.length;prepare()}
 }else if(shown){
  $('#next').onclick=()=>{
   if(r.step===r.steps.length-1){r.finished=true;finish()}
   else{r.step++;prepare()}
   window.scrollTo(0,0)
  }
 }else{
  for(const b of all('[data-pick],[data-car]'))b.onclick=()=>submit(+(b.dataset.pick??b.dataset.car))
  for(const b of all('[data-tile]'))b.onclick=()=>{r.placed.push(+b.dataset.tile);r.feedback='';render()}
  for(const b of all('[data-remove]'))b.onclick=()=>{r.placed.splice(+b.dataset.remove,1);render()}
  if($('#clear'))$('#clear').onclick=()=>{r.placed=[];render()}
  if($('#submit'))$('#submit').onclick=()=>submit()
  $('#hint').onclick=()=>{record('help');render()}
 }
}
function finish(){
 voice.cancel()
 const c=course,r=run,review=r.review,next=lessons.slice(c.id).concat(lessons.slice(0,c.id)).find(l=>!earned(l))
 const rec=book(c).mistakes[c.id+'-'+r.key]
 const lineDone=atGrade(c.g).every(earned)
 const title=review?.focus?'专项练习完成':review?'复习完成':!next?'全线通关！':lineDone?lineNames[c.g-1]+'抵达终点！':'车票已盖章！'
 const note=review?.focus?(rec?'语法题已在复习清单，点复习查看。':c.gap.replace('___',c.grammar[0])):review?rec?(rec.due>today()?'下次复习在 '+(rec.due-today())+' 天后。':'已订正，下一次独立答对后进入间隔复习。'):'完成四次独立复习，这道题已移出错题本。':c.name
 app.className='game'
 app.innerHTML=`<article class="reward">${guide()}<div class="ticket"><b>English Express　·　${pad(c.id)}</b><h1>${title}</h1><p>${note}</p>${review?'':stars(r.won)}</div>
 <div class="row">${button('map','回到车站','white')+button('onward',review?.focus?'语法站':review?'复习清单':next?'下一站 · '+next.cn:'我的车票','gold','arrow')}</div>
 <div class="row">${button('again','再来一次','bare','loop')+button('share','分享成绩','bare','ticket')}</div></article>`
 $('#map').onclick=()=>home()
 $('#onward').onclick=()=>review?.focus?grammarBook():review?reviews():next?start(next):profile()
 $('#again').onclick=()=>start(c,review?.focus?review:review&&rec||null)
 $('#share').onclick=share
 window.scrollTo(0,0)
}

function letters(i=0){
 const a=alphabet[i]
 modal('字母站',`<div class="letterSample"><div><strong>${a.letter}${a.letter.toLowerCase()}</strong><span>${a.icon}</span></div>
 <div class="row">${speaker('name',a.letter+' 的读音')+speaker('example',a.en+' · '+a.zh)}</div></div>
 <div class="alphabet">${alphabet.map((l,n)=>`<button aria-pressed="${n===i}" data-letter="${n}">${l.letter}${l.letter.toLowerCase()}</button>`).join('')}</div>
 <div class="row">${button('quiz','挑战首字母','gold','play')}</div>`)
 const name='The letter '+a.letter+'.'
 $('#name').onclick=e=>voice.say(name,e.currentTarget,true)
 $('#example').onclick=e=>voice.say(a.en,e.currentTarget,true)
 for(const b of all('[data-letter]'))b.onclick=()=>{
  const n=+b.dataset.letter
  letters(n)
  voice.say('The letter '+alphabet[n].letter+'. '+alphabet[n].en,$('#name'),true)
 }
 $('#quiz').onclick=()=>alphabetQuiz(shuffle(alphabet))
}
function alphabetQuiz(deck,index=0,score=0){
 const a=deck[index],options=shuffle([a,...shuffle(alphabet.filter(e=>e!==a)).slice(0,2)])
 modal('找首字母 · '+(index+1)+' / 5',`<div class="center"><div class="poster">${a.icon}</div><h3>${a.zh} · _${a.en.slice(1)}</h3>${speaker('example','听单词')}
 <div class="row">${options.map(v=>`<button class="white" data-initial="${v.letter}">${v.letter}${v.letter.toLowerCase()}</button>`).join('')}</div>
 <p role="status" id="verdict">选一个首字母，把单词补完整。</p><div id="after"></div></div>`)
 let tried=false
 $('#example').onclick=e=>voice.say(a.en,e.currentTarget,true)
 for(const b of all('[data-initial]'))b.onclick=()=>{
  if(b.dataset.initial!==a.letter){
   tried=true;b.disabled=true;$('#verdict').textContent='再听一次，试试别的字母。';return
  }
  if(!tried)score++
  for(const btn of all('[data-initial]'))btn.disabled=true
  $('#verdict').textContent=a.letter+' · '+a.en+' · '+a.zh
  $('#after').innerHTML=button('againLetter',index===4?'查看结果':'下一题','gold','arrow')
  $('#againLetter').onclick=()=>{
   if(index<4)alphabetQuiz(deck,index+1,score)
   else{
    modal('首字母挑战',`<div class="center">${guide()}<h2>首次答对 ${score} / 5</h2>${button('alphabetHome','回到字母站','gold')}</div>`)
    $('#alphabetHome').onclick=()=>letters()
   }
  }
 }
}
function grammarBook(){
 modal('语法站',`<p>选择一项直接练习。专项练习不计星，答错会加入复习。</p>${grammarTitles.map((label,i)=>{
  const c=byID(i+37)
  return `<button class="entry" data-grammar="${c.id}"><b><small>${gradeName(c.g)} · ${c.cn}</small>${label}</b><span>练习 →</span></button>`
 }).join('')}`)
 for(const b of all('[data-grammar]'))b.onclick=()=>{
  const c=byID(+b.dataset.grammar)
  if(teacher){start(c);run.step=run.steps.indexOf('grammar');prepare()}
  else start(c,{task:'grammar',focus:true,variant:0})
 }
}
document.addEventListener('keydown',e=>{
 if(!run||teacher||dialog.open||run.finished||run.key!=='spell'||run.ok||e.ctrlKey||e.altKey||e.metaKey)return
 if(/^[a-z]$/i.test(e.key)){
  const b=all('[data-tile]:not(:disabled)').find(el=>el.textContent===e.key.toLowerCase())
  if(b){e.preventDefault();b.click()}
 }else if(e.key==='Backspace'){
  e.preventDefault();all('[data-remove]').at(-1)?.click()
 }else if(e.key==='Enter'&&document.activeElement===document.body){e.preventDefault();$('#submit').click()}
})

function shadow(c,index=0){
 const parts=[c.sentence,c.hear,c.talk+' '+c.replies[0],c.text]
 const labels=['例句','广播','对话','短文']
 const text=parts[index]
 modal('跟读练习 · '+c.cn,`<div class="tabs">${labels.map((s,i)=>`<button data-shadow="${i}" aria-pressed="${index===i}">${s}</button>`).join('')}</div>
 <p class="reading big" lang="en">${text}</p>
 ${index===0?`<p>${c.translation}</p>`:''}<div class="row">${speaker('say','听示范')+speaker('slower','慢速')}</div>
 <div class="record"><p>先听一遍，再跟着说。录音仅在当前练习中回放，不评分，换段或关闭后清除。</p>${button('record','录音对比','gold','mic')}<p id="recordStatus" role="status"></p><audio controls id="myAudio" hidden></audio></div>`)
 for(const b of all('[data-shadow]'))b.onclick=()=>shadow(c,+b.dataset.shadow)
 $('#say').onclick=e=>voice.say(text,e.currentTarget)
 $('#slower').onclick=e=>voice.say(text,e.currentTarget,true)
 voice.bindRecorder()
}
function library(vocab=true){
 let grade=course.g,masked=false
 modal(vocab?'单词本':'全部车站',`<div class="row filters"><select id="filter" aria-label="筛选年级"><option value="0">全部年级</option>${lineNames.map((s,i)=>`<option value="${i+1}">${gradeName(i+1)}</option>`).join('')}</select><input type="search" id="query" placeholder="搜英文或中文" aria-label="搜索"></div>${vocab?button('mask','遮住中文，自测词义','bare','book'):''}<div id="list"></div>`)
 $('#filter').value=grade
 function fill(){
  const q=$('#query').value.trim().toLowerCase()
  const hits=lessons.filter(c=>!grade||c.g===grade)
  const rows=hits.map(c=>{
   const match=[c.cn,c.name,gradeName(c.g)].join(' ').toLowerCase().includes(q)
   const wordHit=w=>(w.en+w.zh).toLowerCase().includes(q)
   if(vocab)return c.words.map((w,i)=>match||wordHit(w)?`<div class="wordEntry"><button data-say="${c.id}-${i}"><span>${w.icon}</span><b>${w.en}</b>${icon('sound')}</button><button class="meaning" aria-pressed="${!masked}" data-meaning="${w.zh}">${masked?'看词义':w.zh}</button><button data-open="${c.id}">${c.cn} →</button></div>`:'').join('')
   return match||c.words.some(wordHit)||c.note.toLowerCase().includes(q)?`<button class="entry" data-open="${c.id}"><b><small>${gradeName(c.g)} · ${c.cn}</small>${c.name}</b>${stars(earned(c))}</button>`:''
  }).join('')
  $('#list').innerHTML=rows||'<p>没有匹配结果，试试全部年级或更短的词。</p>'
 }
 if(vocab){
  $('#mask').onclick=()=>{masked=!masked;$('#mask').textContent=masked?'显示全部中文':'遮住中文，自测词义';fill()}
  $('#list').onclick=e=>{
   const b=e.target.closest('[data-meaning]')
   if(!b)return
   const show=b.ariaPressed!=='true'
   b.textContent=show?b.dataset.meaning:'看词义';b.ariaPressed=show
  }
 }
 $('#filter').onchange=e=>{grade=+e.target.value;fill()}
 $('#query').oninput=()=>{if($('#query').value.trim()){$('#filter').value='0';grade=0}fill()}
 fill()
}
function reviews(){
 const list=mistakes()
 modal('错题复习',`<p>今天待练 ${due().length} 项　·　共 ${list.length} 项</p>
 ${list.map(m=>{
  const c=byID(m.id)
  return `<button class="entry" data-review="${c.id}-${m.task}"><b><small>${gradeName(c.g)} · ${c.cn} · ${m.box}/4</small>${taskNames[m.task]}${m.task==='spell'?' · '+c.words[m.variant].zh:''}</b><span>${m.due<=today()?'现在练 →':(m.due-today())+' 天后'}</span></button>`
 }).join('')||'<p>还没有错题。可以进单词本听一遍，也可以试试极速分拣。</p>'}
 <p>独立答对后，依次间隔 1、3、7 天再练。提前练习不增加复习次数。</p><div class="row">${button('reviewCards','单词本','white')+button('reviewArcade','极速分拣','gold')}</div>`)
 $('#reviewCards').onclick=()=>library()
 $('#reviewArcade').onclick=arcade
}
function profile(){
 modal('我的车票',`<h3 id="who"></h3><p>已到达 ${lessons.filter(earned).length} / 54 站　·　★ ${total()} / 162</p>
 ${lineNames.map((s,i)=>`<button class="entry" data-grade="${i+1}"><b>${gradeName(i+1)} · ${s}</b><span>${atGrade(i+1).every(earned)?'✓ ':''}★ ${total(atGrade(i+1))}/18</span></button>`).join('')}
 <label><input type="checkbox" id="named"> 分享成绩时附上昵称</label><div class="row">${button('share','分享成绩','gold','ticket')}</div><p>进度只保存在当前浏览器。</p>`)
 $('#who').textContent=(player?.name||'小旅客')+' 的旅行记录'
 $('#named').checked=!!player&&player.showName!==false
 $('#named').disabled=teacher||!player
 $('#named').onchange=e=>{player.showName=e.target.checked;write(playerKey,player)}
 $('#share').disabled=teacher||!player
 $('#share').onclick=share
}
async function share(){
 if(!player||teacher)return
 const text=(player.showName===false?'我':player.name)+'在《英语快线》抵达了 '+lessons.filter(earned).length+' 站，收集了 '+total()+' 颗星！'+(location.hostname.endsWith('.github.io')?' '+new URL('./',document.baseURI).href:'')
 try{if(navigator.share)return await navigator.share({text})}catch(e){if(e.name==='AbortError')return}
 try{await navigator.clipboard.writeText(text);notify('已复制成绩')}
 catch{modal('复制成绩','<textarea readonly aria-label="成绩"></textarea>');$('textarea').value=text;$('textarea').select()}
}
function arcade(){
 identify(()=>{
  const g=course.g
  modal('极速分拣 · '+gradeName(g),`<div class="center">${guide()}<h3>行李要上哪节车厢？</h3><p>看英文选中文。答对一件得一分，答错会看到正确去向。练习不影响星级和错题。</p>
  <p>本年级最高分　${book(course).best[g]||0}</p><div class="row">${button('free','自由练习','white')+button('timed','挑战 45 秒','gold','bolt')}</div></div>`)
  $('#free').onclick=()=>rush(g,false)
  $('#timed').onclick=()=>rush(g,true)
 })
}
function rush(g,timed){
 const words=atGrade(g).flatMap(c=>c.words)
 let deck=shuffle(words),points=0,count=0,locked=false
 const end=Date.now()+45000
 modal('极速分拣',`<div class="row"><b id="points">0 分</b><span id="time">${timed?'45 秒':'自由练习'}</span>${button('stop','结束','bare')}</div><div id="belt"></div>`)
 function finishRush(){
  clearInterval(timer);clearTimeout(tabTimer)
  if(!teacher&&timed){const b=book(course);b.best[g]=Math.max(points,b.best[g]||0);save()}
  modal('分拣完成',`<div class="center">${guide()}<h2>送对了 ${points} / ${count} 件行李</h2><p>${teacher?'课堂演示不计分':timed?'本年级最高分 '+book(course).best[g]:'自由练习不计时'}</p><div class="row">${button('repeatGame','再来一次','gold')+button('done','结束','white')}</div></div>`)
  $('#done').onclick=close
  $('#repeatGame').onclick=()=>rush(g,timed)
 }
 function deal(){
  if(!deck.length)deck=shuffle(words)
  locked=false
  const w=deck.pop(),choices=shuffle([w,...shuffle(words.filter(d=>d.zh!==w.zh)).slice(0,2)])
  $('#belt').innerHTML=`<div class="parcel"><span>${w.en}</span></div>${cars({words:choices},[0,1,2])}<p role="status" id="result"></p>`
  for(const b of all('#belt [data-car]'))b.onclick=()=>{
   if(locked)return
   if(timed&&Date.now()>=end)return finishRush()
   locked=true;count++
   const yes=choices[+b.dataset.car]===w
   if(yes)points++
   $('#points').textContent=points+' 分'
   $('#result').textContent=(yes?'✓ 送达　':'再记一次　')+w.en+' · '+w.zh
   $('#belt [data-car="'+choices.indexOf(w)+'"]').classList.add('right')
   tabTimer=setTimeout(deal,yes?500:1450)
  }
 }
 $('#stop').onclick=finishRush
 if(timed)timer=setInterval(()=>{
  const left=Math.ceil((end-Date.now())/1000)
  if(left<=0)finishRush()
  else $('#time').textContent=left+' 秒'
 },200)
 deal()
}
function toggleClass(){
 close()
 if(!teacher){
  prior={course,run}
  teacher=true
  if(run)start(course)
  else home(course)
 }else{
  teacher=false
  select(prior.course);run=prior.run
  if(run)render()
  else home(course)
 }
}
inside.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.grade)goGrade(+b.dataset.grade)
 if(b.dataset.open)start(byID(+b.dataset.open))
 if(b.dataset.say){const [id,i]=b.dataset.say.split('-');voice.say(byID(+id).words[i].en,b)}
 if(b.dataset.review){
  const c=byID(+b.dataset.review.split('-')[0])
  start(c,book(c).mistakes[b.dataset.review])
 }
})
for(const b of all('[data-stage]'))b.onclick=()=>home(startOf(b.dataset.stage))
$('#teach').onclick=toggleClass
$('#profile').onclick=profile
$('#cards').onclick=()=>library()
$('#mistakes').onclick=reviews
$('.brand').onclick=e=>{e.preventDefault();home(course)}
const fromHash=()=>byID(Number(location.hash.match(/^#stop-(\d+)$/)?.[1]))
const stage=document.body.dataset.entry
home(fromHash()||(stage?startOf(stage):byID(read(prefix+'last.v1')))||byID(1))
window.addEventListener('hashchange',()=>{if(fromHash())home(fromHash())})
