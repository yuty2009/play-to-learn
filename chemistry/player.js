// One browser profile for the three games, separate from exported game saves.
const player=(()=>{
 const storageKey='play-to-learn.player.v1'
 const validID=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)
 const valid=name=>typeof name==='string'&&/^[\p{L}\p{N}][\p{L}\p{N}_-]{0,9}$/u.test(name)
 function read(){
  try{
   const p=JSON.parse(localStorage.getItem(storageKey))
   if(p&&validID(p.id)&&valid(p.name))return {id:p.id,name:p.name,showName:p.showName!==false}
  }catch{}
 }
 let user=read(),playNext=false
 function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify(user));return true}catch{return false}
 }
 async function createID(){
  // Only self-hosted builds opt into the stateless ID issuer.
  if(document.querySelector('meta[name="server-player-id"]')){
   try{
    const r=await fetch('../player-id',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:AbortSignal.timeout(4000)})
    if(r.ok){const {id}=await r.json();if(validID(id))return id}
   }catch{}
  }
  if(crypto.randomUUID)return crypto.randomUUID()
  const bytes=crypto.getRandomValues(new Uint8Array(16))
  bytes[6]=bytes[6]&15|64;bytes[8]=bytes[8]&63|128
  return [...bytes].map((b,i)=>([4,6,8,10].includes(i)?'-':'')+b.toString(16).padStart(2,'0')).join('')
 }
 function refresh(){
  const greeting=document.querySelector('.intro b')
  if(!user||teacher)return
  if(greeting&&total()<lessons.length*3){
   greeting.textContent=[...user.name].length>6?user.name:total()?'欢迎回来，'+user.name+'！':user.name+'，出发吧！'
   greeting.title=greeting.textContent
  }
  const n=document.querySelector('.playerName')
  if(n)n.textContent=user.name
 }
 function journalRow(){
  if(teacher||!user)return ''
  return `<div class="playerRow">${ic('compass',34)}<div><b class="playerName">${user.name}</b><small>玩家 ID　${user.id}</small></div>${button('改昵称','player.edit()','rename')}</div>`
 }
 function edit(){
  const first=!user
  const box=document.createElement('dialog')
  box.id='passport'
  box.setAttribute('aria-labelledby','playerHeading')
  box.innerHTML=`<form novalidate>
   <div class="passportArt"><span>科学探险站　/　探险护照</span>
    <h2 id="playerHeading">${first?'怎么称呼你？':'换个昵称'}</h2><img alt="">
   </div>
   <div class="passportForm">
    <label for="playerName">你的探险昵称</label>
    <div class="nameLine"><input id="playerName" type="text" autocomplete="off" placeholder="例如 小小星航员" aria-describedby="nameHelp nameError" required>
    <button type="button" class="rollName">${ic('refresh',18)}换一个</button></div>
    <p id="nameHelp">1 至 10 个字，建议用代号，别填真实姓名。</p>
    <p id="nameError" role="alert"></p>
    <div class="passportActions">${first?'':'<button type="button" class="cancelName">取消</button>'}<button type="submit" class="gold">${first?'领取探险护照':'保存昵称'}${ic('next',20)}</button></div>
    <small>${first?'昵称和进度保存在本机。分享成绩时可隐藏昵称。':'改名后，玩家 ID 和游戏进度不变。'}</small>
   </div></form>`
  const form=box.querySelector('form'),field=box.querySelector('input'),error=box.querySelector('#nameError')
  box.querySelector('img').src=document.querySelector('.guide img,.tutor img')?.src||''
  field.value=user?.name||''
  box.addEventListener('cancel',e=>{if(first)e.preventDefault()})
  box.addEventListener('close',()=>box.remove(),{once:true})
  box.querySelector('.cancelName')?.addEventListener('click',()=>box.close())
  field.oninput=()=>{error.textContent='';field.removeAttribute('aria-invalid')}
  box.querySelector('.rollName').onclick=()=>{
   const pick=a=>a[Math.floor(Math.random()*a.length)]
   let n
   do{n=pick(['星际','闪电','彩虹','追风','月光','好奇','极光','奇妙'])+pick(['水獭','海豚','小鹿','雪狐','船长','飞鱼','熊猫','松鼠'])}while(n===field.value)
   field.value=n;field.oninput()
  }
  form.onsubmit=async e=>{
   e.preventDefault()
   const submit=form.querySelector('[type=submit]')
   if(submit.disabled)return
   const name=field.value.trim().normalize('NFC')
   if(!valid(name)){
    error.textContent='请用 1 至 10 个汉字、字母或数字，可在首字后加入 - 或 _。'
    field.setAttribute('aria-invalid','true');field.focus();return
   }
   submit.disabled=true
   try{
    const saved=read()||user
    const id=saved?.id||await createID()
    user={id:read()?.id||id,name,showName:saved?.showName!==false}
    const ok=persist()
    box.close();refresh()
    if(playNext){playNext=false;document.querySelector('.launch')?.click()}
    if(!ok)toast('浏览器限制了存储，本次昵称只在当前页面有效。')
   }catch{
    submit.disabled=false
    error.textContent='无法创建玩家 ID，请用最新版浏览器重试。'
   }
  }
  document.body.append(box)
  box.showModal()
  if(matchMedia('(pointer:fine)').matches)field.focus()
 }
 function sync(){
  const saved=read()
  if(!saved)return
  const wasNew=!user
  user=saved;refresh()
  if(wasNew)document.getElementById('passport')?.close()
 }
 window.addEventListener('storage',e=>{if(e.key===storageKey)sync()})
 window.addEventListener('pageshow',sync)
 return {
  valid,edit,refresh,journalRow,
  get name(){return user?.name||''},
  get showName(){return !!user?.showName},
  set showName(value){if(user){user.showName=value;persist()}},
  welcome(){if(!user)edit()},
  challenge(){if(user)document.querySelector('.launch')?.click();else playNext=true}
 }
})()
