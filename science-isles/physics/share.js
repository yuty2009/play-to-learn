// Shared by the three games. Score links are read-only snapshots, never save files.
const social=(()=>{
 const root='https://yuty2009.github.io/play-to-learn/science-isles/'
 const repo='https://github.com/yuty2009/play-to-learn'
 const [folder,title,ink,sky,light]={
  'physics-v1':['physics','物理奇航','#103d66','#247dc4','#9deaff'],
  'chem-v1':['chemistry','化学奇境','#35265e','#7562cc','#e3c7ff'],
  'bio-v1':['biology','生命奇旅','#134738','#168475','#acf0bf']
 }[initial().game]
 const max=lessons.length,game=root+folder+'/'
 const icon='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="m8 10 8-5M8 14l8 5"/><circle cx="5" cy="12" r="3"/><circle cx="18.5" cy="4.5" r="3"/><circle cx="18.5" cy="19.5" r="3"/></svg>'
 const support='<a class="support" href="'+repo+'" target="_blank" rel="noopener noreferrer" aria-label="去 GitHub 给学游记加 Star" title="去 GitHub 给项目加 Star">'+ic('star',21)+'Star</a>'
 const mine=()=>({points:total(),full:lessons.filter(l=>stars(l)===3).length})
 const shareButton=()=>teacher?'':button(icon+'分享成绩','social.open(true)','shareScore')
 function hud(){
  const label=teacher||!total()?'分享项目':'分享成绩'
  return '<div class="socialHud">'+button(ic('star',32)+total()+' <small>/ '+max*3+'</small><span>'+icon+'分享</span>','social.open()','coins',total()+' 颗星，'+label)+support+'</div>'
 }
 const box=document.createElement('dialog')
 box.id='sharing'
 box.setAttribute('aria-labelledby','shareHeading')
 document.body.append(box)
 const get=s=>box.querySelector(s)
 box.addEventListener('click',e=>{
  if(e.target!==box)return
  const r=box.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
 })
 let version=0
 box.addEventListener('close',()=>{if(!box.open){version++;box.replaceChildren()}})
 // QR data is generated on this device. Keep a four-module white border.
 function qr(c,url,x,y,size){
  const q=new ShareQRCode(-1,0)
  q.addData(url);q.make()
  const count=q.getModuleCount(),unit=Math.floor(size/(count+8)),pad=Math.round((size-count*unit)/2)
  c.fillStyle='#fff';c.fillRect(x,y,size,size);c.fillStyle='#102639'
  for(let i=0;i<count;i++)for(let j=0;j<count;j++)if(q.isDark(i,j))c.fillRect(x+pad+j*unit,y+pad+i*unit,unit,unit)
 }
 async function card(url,s,turn){
  const canvas=document.createElement('canvas')
  canvas.width=1000;canvas.height=760
  const c=canvas.getContext('2d')
  function text(t,x,y,size,color=ink,weight=800){
   c.fillStyle=color;c.font=weight+' '+size+'px "Microsoft YaHei","PingFang SC",sans-serif';c.fillText(t,x,y)
  }
  function star(x,y,r){
   c.save();c.translate(x,y);c.rotate(-.17);c.beginPath()
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.54:r
    c.lineTo(Math.cos(a)*d,Math.sin(a)*d)
   }
   c.closePath();c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#9f5a1d';c.stroke()
   c.fillStyle='#ffcf3d';c.fill();c.restore()
  }
  const grad=c.createLinearGradient(0,0,980,420)
  grad.addColorStop(0,ink);grad.addColorStop(.58,sky);grad.addColorStop(1,light)
  c.fillStyle=grad;c.fillRect(0,0,1000,760)
  c.fillStyle='#ffffff33';c.beginPath();c.arc(796,292,228,0,Math.PI*2);c.fill()
  c.beginPath();c.setLineDash([12,13]);c.strokeStyle='#ffffffab';c.lineWidth=4
  c.moveTo(0,312);c.bezierCurveTo(430,190,422,465,605,85);c.stroke();c.setLineDash([])
  text(s.name?'探险家  '+s.name:'科学探险站   /   探险成绩单',56,80,s.name&&[...s.name].length<=7?42:31,'#ffffff')
  text(title,48,191,92,'#fff7d5',900)
  text(s.full===max?'全图满星，挑战成功！':'这次，换你来挑战！',56,266,41,'#fff',700)
  star(544,134,39);star(940,70,27);star(495,46,17)
  const mascot=new Image()
  mascot.src=document.querySelector('.guide img,.tutor img')?.src||''
  try{
   await mascot.decode()
   if(version!==turn)return
   const k=Math.min(410/mascot.naturalWidth,342/mascot.naturalHeight)
   const w=k*mascot.naturalWidth,h=k*mascot.naturalHeight
   c.drawImage(mascot,771-w/2,373-h,w,h)
  }catch{star(777,194,110)}
  c.fillStyle='#fffaf0';c.beginPath();c.moveTo(0,337);c.quadraticCurveTo(250,291,556,345);c.quadraticCurveTo(830,390,1000,326);c.lineTo(1000,760);c.lineTo(0,760);c.fill()
  text('累计星星',54,425,36);star(247,408,22)
  text('满星关卡',374,425,36)
  function metric(n,limit,x){
   text(n,x,525,86)
   text('/ '+limit,x+c.measureText(String(n)).width+12,523,39,'#516878')
  }
  metric(s.points,max*3,49);metric(s.full,max,370)
  c.lineWidth=22;c.lineCap='round'
  function bar(ratio,color){if(!ratio)return;c.beginPath();c.moveTo(64,584);c.lineTo(64+526*ratio,584);c.strokeStyle=color;c.stroke()}
  bar(1,'#e5e7df');bar(s.points/(max*3),sky)
  text('科学探险站  ·  扫码一起闯关',51,691,36,ink)
  qr(c,url,652,392,328)
  if(version!==turn)return
  const img=get('.report'),save=get('.saveCard')
  try{img.src=canvas.toDataURL('image/png');if(save)save.disabled=false}
  catch{img.replaceWith(canvas);canvas.className='report';if(save)save.hidden=true}
 }
 function open(personal=total()>0,friend=null){
  const turn=++version
  const s=friend||(personal&&!teacher?mine():null)
  if(s&&!friend&&player.showName)s.name=player.name
  const url=s?game+'#score='+s.points+'-'+s.full+(s.name?'&name='+encodeURIComponent(s.name):''):root
  const heading=friend?(friend.name||'好友')+'的成绩单':s?'分享成绩':'分享项目'
  const result=s?(s.name?s.name+' · ':'')+title+' · '+s.points+' / '+max*3+' 颗星，'+s.full+' / '+max+' 关满星':''
  const message=s?(s.name||'我')+'在《'+title+'》集齐了 '+s.points+' 颗星，已有 '+s.full+' 关满星。来挑战吧！':'一起玩物理奇航、化学奇境和生命奇旅！'
  const data={title:s?title+' · 探险成绩单':'科学探险站',text:message,url}
  const native=typeof navigator.share==='function'
  box.innerHTML=`<header><h2 id="shareHeading">${heading}</h2>${iconBtn('close',"this.closest('dialog').close()",'关闭')}</header>
  <div class="shareBody">
  ${s?'<img class="report" alt="'+result+'">':'<h3>科学探险站</h3><p>扫码打开物理、化学和生物游戏</p><canvas width="410" height="410" class="projectQr" aria-label="科学探险站二维码"></canvas>'}
  ${friend?`<p class="compare">我的进度　${total()} 颗星 · ${mine().full} 关满星</p>
  <p>好友分享的成绩不会改变你的存档。</p>
  <div class="shareActions"><button class="gold challenge">${view==='home'?(total()?'继续我的冒险':'我也来挑战'):'返回游戏'}</button></div>`:
  `${s?'<label class="shareName"><input type="checkbox" '+(s.name?'checked':'')+'>带上昵称「'+player.name+'」</label>':''}
  <p>${s?(s.name?'收到链接或图片的人都能看到昵称和成绩。':'只分享星数和满星关数。'):'把链接发给同学，手机和电脑都能玩。'}</p>
  <div class="shareActions">
  ${native?'<button class="gold sendLink">'+icon+'分享给好友</button>':''}
  <button class="copyLink ${native?'':'gold'}">复制${s?'成绩':'项目'}链接</button>
  ${s?'<button class="saveCard" disabled>保存成绩卡</button>':''}
  </div>
  <input type="text" readonly hidden aria-label="分享链接">
  <div role="status" aria-live="polite"></div>
  <div class="shareFoot">${teacher?'':'<button class="switchShare">'+icon+(s?'分享项目':'分享成绩')+'</button>'}${support}</div>`}
  </div>`
  if(!box.open)box.showModal()
  box.scrollTop=0
  if(s)card(url,s,turn)
  else qr(get('canvas').getContext('2d'),url,0,0,410)
  if(friend){
   get('.challenge').onclick=()=>{box.close();if(view==='home')player.challenge()}
   return
  }
  const status=get('[role=status]'),field=get('input[type=text]')
  field.value=url
  if(s)get('.shareName input').onchange=e=>{
   const top=box.scrollTop
   player.showName=e.target.checked;open(true)
   get('.shareName input').focus({preventScroll:true});box.scrollTop=top
  }
  function manual(){
   field.hidden=false;field.focus();field.select();field.setSelectionRange(0,url.length)
   status.textContent='请长按链接，或按 Ctrl+C 复制。'
  }
  get('.copyLink').onclick=async()=>{
   try{await navigator.clipboard.writeText(url);status.textContent='已复制链接，快发给好友吧！'}
   catch{if(version===turn)manual()}
  }
  if(native)get('.sendLink').onclick=async()=>{
   try{await navigator.share(data)}
   catch(e){if(e.name!=='AbortError'&&version===turn)status.textContent='暂时无法打开系统分享，请复制链接。'}
  }
  if(!teacher)get('.switchShare').onclick=()=>open(!s)
  if(s)get('.saveCard').onclick=()=>{
   const a=document.createElement('a')
   a.download=title+'-'+s.points+'星.png';a.href=get('.report').src;a.click()
   status.textContent='若未自动下载，可长按成绩卡保存。'
  }
 }
 function receive(){
  if(!location.hash.startsWith('#score='))return
  const match=/^#score=(0|[1-9]\d{0,2})-(0|[1-9]\d{0,2})(?:&name=([^&]{1,150}))?$/.exec(location.hash)
  try{history.replaceState(history.state,'',location.href.split('#')[0])}catch{}
  const points=Number(match?.[1]),full=Number(match?.[2])
  // A non-full lesson can contribute at most two stars.
  if(!match||full>max||points<3*full||points>2*max+full){
   toast('成绩链接无效，请让好友重新分享。');return
  }
  let name=''
  try{const n=decodeURIComponent(match[3]||'');if(player.valid(n))name=n}catch{}
  open(false,{points,full,name})
 }
 window.addEventListener('hashchange',receive)
 return {hud,shareButton,open,receive}
})()
