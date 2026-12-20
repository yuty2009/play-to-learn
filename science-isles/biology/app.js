'use strict'
const $=s=>document.querySelector(s), main=$('#game'), modal=$('#sheet')
const key='bio-quest-v1', initial=()=>({game:"bio-v1",stars:{},mistakes:[],last:0,sound:true,record:0})
let state=initial(),localOK=true
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{localOK=false}
let teacher=false,view='home',current,model,values,stage,cleared,attempt,logs,chosen,linked,tileOrder,roundQ,mode='all',book='',term='',clockId,remaining=60,score=[0,0],audioCtx,toastId
let reviewing=false
const stars=(l)=>state.stars[l.id]||0
const total=(ls=lessons)=>ls.reduce((s,l)=>s+stars(l),0)
const part=i=>lessons.filter(l=>l.island===i)
const nextLesson=(id=0)=>[...lessons.slice(id),...lessons.slice(0,id)].find(l=>stars(l)<3)||lessons[0]
const button=(s,act,cls='',title='')=>`<button class="${cls}" onclick="${act}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${s}</button>`
const iconBtn=(n,act,title)=>button(ic(n),act,'round',title)
const starrow=n=>`<span class="starrow" aria-label="${n} 颗星">${many(3,i=>`<span class="${i<n?'':'empty'}">${ic('star',26)}</span>`)}</span>`
function save(){try{localStorage.setItem(key,JSON.stringify(state));localOK=true}catch{localOK=false;toast('本机限制了存储，本次进度仅在当前页面有效。')}}
function toast(s){const el=$('#toast');(modal.open?modal:document.body).append(el);el.textContent=s;el.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('show'),3000)}
function play(notes=[523],duration=.09,vol=.042){
 if(!state.sound)return
 try{
 audioCtx ||= new (window.AudioContext||window.webkitAudioContext)()
 const ctx=audioCtx
 if(ctx.state==='suspended')ctx.resume()
 notes.forEach((f,i)=>{
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*duration*.8
 o.frequency.value=f;o.connect(g);g.connect(ctx.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.start(t);o.stop(t+duration+.03)
 })
 }catch{}
}
document.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('.sound,.silent'))play([620],.06,.018)},true)
function sound(){state.sound=!state.sound;save();document.querySelectorAll('.sound').forEach(e=>{e.innerHTML=ic(state.sound?'sound':'mute');e.title=e.ariaLabel=state.sound?'关闭声音':'开启声音'});play([523,784])}
async function full(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{toast('浏览器不支持全屏按钮，可以尝试按 F11。')}}
function tools(){return button(ic(state.sound?'sound':'mute'),'sound()','round sound',state.sound?'关闭声音':'开启声音')+iconBtn('full','full()','切换全屏')}
function popup(title,content,cls=''){
 document.body.append($('#toast'));modal.className=cls
 modal.innerHTML=`<header><h2>${title}</h2>${iconBtn('close','modal.close()','关闭')}</header><div class="sheetBody">${content}</div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}})
function cleanup(){
 modal.close();clearInterval(clockId);clockId=null;remaining=60

}
function home(){
 reviewing=false
 cleanup();view='home'
 document.body.className='world'
 const l=nextLesson(state.last),all=total()===216
 main.innerHTML=`<div class="ocean">
 <div class="atlas"><div class="sea"></div>
 ${islands.map(([name,tag,chs,x,y,color],i)=>{
 const ls=part(i),n=total(ls),max=ls.length*3
 return `<button onclick="catalog(${i})" class="island ${i===l.island&&!all?'active':''}" style="--x:${x}%;--y:${y}%;--tone:${color}" aria-label="${name}，${tag}，${n} 颗星">
 <span class="place"><i>${max===n?'✓':i+1}</i>${name}</span><span class="iscore">${ic('star',19)}${n}<small>/ ${max}</small></span></button>`
 }).join('')}
 </div>
 <div class="hud"><a href="${location.protocol==='file:'?'../index.html':'../'}" aria-label="返回科学探险站" title="返回科学探险站" class="logo" style="text-decoration:none">${ic('leaf',62)}<b data-t="生命奇旅">生命奇旅</b></a>
 <div class="tools">${social.hud()}${button(ic('teacher')+(teacher?'退出课堂':'课堂模式'),'toggleTeacher()','teacherBtn '+(teacher?'gold':''))}${tools()}</div></div>
 <div class="dock">
 <div class="guide"><img src="fox.png" alt=""><div class="intro"><b>${teacher?'课堂已开启':all?'全地图满星！':total()?'欢迎回来，探险家！':'探险家，准备好了吗？'}</b><span>${teacher?'自由选课，独立演示':l.book+' · '+l.code+' '+l.name}</span></div>
 ${button(ic('play',22)+(teacher?'选择课程':all?'再玩一次':total()?'继续冒险':'开始冒险'),teacher?'catalog()':'start('+l.id+','+(all?0:stars(l))+')','gold launch')}</div>
 <nav>${[['leaf','生命图鉴','atlasBook()'],['book','教材目录','catalog()'],['game','探险乐园','arcade()'],['chest','探索日志','journal()']].map(([n,t,f])=>button('<span>'+ic(n,44)+'</span>'+t,f,'shortcut')).join('')}</nav></div>
 </div>`
 player.refresh()
 if(!localOK)toast('当前浏览器限制了存储，进度仅在本次有效。')
}
function toggleTeacher(){
 teacher=!teacher;score=[0,0];home()
 if(teacher)catalog()
}
function catalog(i='all'){
 mode=i;book='';term=''
 const school=teacher?'课堂选课':'教材目录'
 popup(typeof i==='number'?islands[i][0]+' · '+islands[i][1]:i==='review'?'错题重练':school,`
 ${teacher?'<div class="banner">课堂模式 · 可记录观察、计时讨论、分组记分。操作不计入个人存档。</div>':''}
 <div class="filter"><div id="tabs"></div><input id="search" type="search" placeholder="搜索知识点或题目" aria-label="搜索知识点或题目" oninput="term=this.value.trim();listCourses()"></div>
 <div id="list"></div>`,'big')
 listCourses()
}
function listCourses(){
 const ls=lessons.filter(l=>(mode==='review'?state.mistakes.some(k=>k.split(':')[0]==l.id):mode==='all'||mode===l.island)&&(!book||book===l.book)&&(!term||[l.code,l.name,l.topic,chapters[l.ch],l.note,l.model,task(l).goal,...l.qs.flat()].join(' ').includes(term)))
 $('#tabs').innerHTML=['','七上','七下','八上','八下'].map(b=>button(b||'全部',`book='${b}';listCourses()`,book===b?'on':'')).join('')
 let section=0
 const pre=''
 $('#list').innerHTML=pre+ls.map(l=>{
 let title=''
 if(section!==l.topic){section=l.topic;title=`<h3>${l.book} · ${l.ch}　${chapters[l.ch]}　/　${l.topic}</h3>`}
 if(mode==='review')return title+state.mistakes.filter(k=>k.split(':')[0]==l.id).map(k=>{
 const n=Number(k.split(':')[1])
 return '<div class="course">'+button('<em>'+l.code+'</em><span><small>'+l.name+' · 第 '+n+' 题</small><br>'+l.qs[n-1][0]+'</span>','start('+l.id+','+n+',true)','courseBtn reviewBtn')+'</div>'
 }).join('')
 return title+`<div class="course">${button('<em>'+l.code+'</em><span>'+l.name+'</span>'+(teacher?'':starrow(stars(l))), 'start('+l.id+')','courseBtn')}${iconBtn('book','notes('+l.id+',true)','知识卡')}</div>`
 }).join('')||'<p class="blank">没有匹配的关卡，换个关键词或册别试试。</p>'
 $('#list').scrollTop=0
}
function notes(id,fromList=false){
 const l=lessons[id],m=task(l)
 if(fromList) {
 const el=document.createElement('div');el.className='subnote'
 el.innerHTML=`<h3>${l.code}　${l.name}</h3><p>${l.note}</p>${button('返回列表','this.parentElement.remove()')}${button('进入关卡','start('+id+')','gold')}`
 modal.append(el);el.querySelector('button').focus()
 return
 }
 if(l.model==='pond'&&!teacher){
  const clue=['','看看青蛙在哪里。你能在图中指出哪一句的证据？','想一想，哪些特征能直接看见，哪些要靠闻或摸？'][stage]
  const hint=stage?clue:cleared?'点“下一步”，再看一次池塘图。':pondClue()
  return popup('观察提示','<p class="note">'+hint+'</p>'+button('继续探索','modal.close()','gold'))
 }
 popup('知识卡 · '+l.name,`<p class="note">${l.note}</p><h3>闯关提示</h3><p>${m.tiles?'看清每个现象对应的条件和结果。':m.hint}</p>${button('继续探索','modal.close()','gold')}`)
}
function journal(){
 const n=lessons.filter(l=>stars(l)===3).length
 popup('探索日志',`${player.journalRow()}<div class="stats"><b>${n} / 72 关满星</b><b>${total()} / 216 颗星</b><b>寻踪最高 ${state.record} 分</b></div>
 ${social.shareButton()}${n===lessons.length?button(ic('star',22)+'查看通关证书','diploma()','gold diplomaBtn'):''}<div class="ach">${islands.map(([s,,c,x,y,color,award],i)=>{
 const ls=part(i),f=total(ls),max=ls.length*3
 return button(`<div class="medal ${f===max?'':'locked'}" style="--tone:${color}">${ic(f===max?'star':'compass',38)}</div><b>${award}</b><span>${s} · ${f} / ${max} 星</span><progress value="${f}" max="${max}"></progress>`,'catalog('+i+')')
 }).join('')}</div>
 <details><summary>单元宝箱　${state.keys?.length||0} / 6</summary><div class="chests">${chapters.map((name,i)=>button((state.keys?.includes(i)?'✓ ':'')+i+'. '+name,'treasure('+i+')')).join('')}</div></details><p>每关有一个动手任务和两道挑战。集齐岛上所有星星，就能点亮对应勋章。进度保存在本机当前浏览器。</p>
 <div class="row">${button('错题重练（'+state.mistakes.length+'）',state.mistakes.length?"catalog('review')":"toast('还没有错题，继续探索吧！')",'gold')}${button('导出存档','downloadSave()')}${button('导入存档',"$('#restore').click()")}<input hidden id="restore" type="file" accept=".json" onchange="restoreSave(this.files[0])"></div>`)
}
function downloadSave(){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='生命奇旅-进度.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
async function restoreSave(file){
 if(!file)return
 try{
 const data=JSON.parse(await file.text())
 if(data.game!=="bio-v1"||!data.stars||typeof data.stars!=='object'||Array.isArray(data.stars)||!Array.isArray(data.mistakes)||!Number.isInteger(data.last)||!lessons[data.last])throw Error()
 if(Object.entries(data.stars).some(([i,n])=>!/^\d+$/.test(i)||!lessons[i]||![0,1,2,3].includes(n)))throw Error()
 const incoming=initial()
 for(let l of lessons)if([1,2,3].includes(data.stars[l.id]))incoming.stars[l.id]=data.stars[l.id]
 incoming.mistakes=[...new Set(data.mistakes.filter(x=>typeof x==='string'&&/^\d{1,2}:[12]$/.test(x)&&lessons[x.split(':')[0]]&&Number(x.split(':')[1])<=(incoming.stars[x.split(':')[0]]||0)))]
 incoming.keys=[...new Set((data.keys||[]).filter(n=>Number.isInteger(n)&&n>0&&n<7))];incoming.arcade={};for(let i=1;i<6;i++){const n=data.arcade?.[i];if(Number.isInteger(n)&&n>=0&&n<=500)incoming.arcade[i]=n}
 incoming.last=data.last;incoming.sound=!!data.sound;incoming.record=Number.isSafeInteger(data.record)&&data.record>=0&&data.record<=500?data.record:0
 if(confirm('用这份存档（'+Object.values(incoming.stars).reduce((a,b)=>a+b,0)+' 星）替换当前进度吗？')){state=incoming;save();home();journal()}
 }catch{toast('存档不匹配，请选择本学科导出的 JSON 文件。')}
}
function start(id,index=0,review=false){
 reviewing=review&&!teacher
 cleanup();view='lesson';current=lessons[id];model=task(current);logs=[];values=model.controls?.map(c=>c.val)||[]
 if(!teacher&&!reviewing){state.last=id;save()}
 document.body.className='playing'+(teacher?' teaching':'')
 main.innerHTML=`<div class="board"><div class="row top">
 ${button(ic('back',21)+'地图','home()','paper')} ${button(ic('book',22)+'选关','catalog()','paper')}
 <div class="trail">${current.book}　${current.code}　${current.name}</div>
 ${teacher?button('退出课堂','toggleTeacher()','gold'):'<div id="earned">'+starrow(stars(current))+'</div>'}${tools()}</div>
 ${teacher?classBar():''}<section id="desk"></section></div>`
 go(index)
}
function classBar(){
 return `<div class="classBar row"><b>课堂讨论</b>${button('计时 60 s','timer()','timer')}${iconBtn('refresh','resetTimer()','计时复位')}
 ${[0,1].map(i=>button('队伍','addScore('+i+')','team')).join('')}${button('清分','score=[0,0];drawScores()')}${button('打印学习单','worksheet()')}</div>`
}
function drawScores(){document.querySelectorAll('.team').forEach((e,i)=>e.textContent=(i?'蓝':'红')+'队 '+score[i]+' ＋')}
function drawTimer(){$('.timer').textContent=remaining?(clockId?'暂停 ':remaining===60?'计时 ':'继续 ')+remaining+' s':'重新计时'}
function resetTimer(){clearInterval(clockId);clockId=null;remaining=60;drawTimer()}
function timer(){
 if(clockId){clearInterval(clockId);clockId=null}
 else {if(!remaining)remaining=60;clockId=setInterval(()=>{remaining--;if(!remaining){clearInterval(clockId);clockId=null;play([660,880]);toast('讨论时间到！')}drawTimer()},1000)}
 drawTimer()
}
function addScore(i){score[i]++;drawScores()}
function go(i){
 if(!i&&current.model==='pond')values=[0]
 if(!teacher&&i>stars(current))return toast('先完成前一个任务。')
 $('#desk').classList.toggle('pondLesson',current.model==='pond'&&!teacher)
 stage=i;cleared=false;attempt=0;chosen=-1;linked=[]
 if(teacher)drawScores()
 const m=model
 let t=i?(i===1?'现象推理':'迁移挑战'):m.title
 let g=i?current.qs[i-1][0]:m.goal
 $('#desk').innerHTML=`<div class="steps">${['动手探索','思考挑战','举一反三'].map((s,j)=>button((!teacher&&stars(current)>j?'✓ ':j+1+'　')+s,'reviewing=false;go('+j+')',i===j?'on':'')).join('')}</div>
 <div class="lessonBody"><div class="mission"><div class="eyebrow">${ic('flag',22)}${islands[current.island][0]}　/　${chapters[current.ch]}　/　${current.topic}</div><h1>${t}</h1><p class="goal">${g}</p>
 <div class="tutor"><img src="fox.png" alt=""><div id="feedback" role="status">${i?'先想想依据，再选择答案。':m.tiles?(m.order?'按先后顺序点选，点已选项可撤回。':'先点左栏，再点右栏，找出所有搭档。'):'试试不同选择，观察发生了什么。'}</div></div></div>
 <div class="activity"></div></div><div class="actions row">
 ${button(ic('bulb',22)+(teacher?'知识卡':'看提示'),'notes('+current.id+')','help')}
 ${!i&&!m.tiles?iconBtn('refresh','resetLab()','重置参数'):''}
 ${teacher&&!i&&!m.tiles?'<button id="curtain" onclick="cloak()">先预测</button>'+button('记录数据','addLog()','')+button('对比 ( '+logs.length+' )','showLogs()','logsBtn'):''}
 ${(current.practice||current.experiment)?button('探究工坊','showProject()','projectBtn'):''}
 ${button(ic('chest',24),'treasure('+current.ch+')','bonusBtn','单元宝箱')}
 ${button(ic('leaf',24),'atlasBook()','bonusBtn','生命图鉴')}<div class="stretch"></div><div id="proceed"></div></div>`
 if(i)quiz()
 else if(m.tiles) puzzle()
 else renderLab()
 nextBtn()
 window.scrollTo(0,0)
}
function nextBtn(){
 let act=cleared?(stage===2?'finish()':'go('+(stage+1)+')'):stage?'judge()':model.tiles?'checkPuzzle()':'checkLab()'
 let txt=cleared?(stage===2?'完成本站':'下一步'):stage?(teacher?'揭晓答案':'确认答案'):current.model==='pond'?'找不到了':'检查任务'
 if(reviewing&&cleared){
 act="returnToReview()";txt=attempt?'重新练习':state.mistakes.length?'返回错题':'完成复习'
 }
 $('#proceed').innerHTML=button(txt+ic('next',22),act,'gold silent')
}
function returnToReview(){
 if(attempt)return start(current.id,stage,true)
 home()
 if(state.mistakes.length)catalog('review')
 else{journal();toast('所有错题都已独立答对！')}
}
function renderLab(){
 if(current.model==='pond'){
  const [scene,caption]=model.run(0)
  $('.activity').innerHTML='<div id="figure">'+svg(scene)+'</div><div id="read" aria-live="polite"></div>'
  $('#figure svg').removeAttribute('aria-hidden')
  $('#read').textContent=caption
  values[0]=0
  attachHands()
  return
 }
 $('.activity').innerHTML=`<div id="figure"></div><div id="read" aria-live="polite"></div>
 <div class="controls">${model.controls.map((c,i)=>`<div class="control"><b>${c.t}</b>${c.options?'<div class="picks">'+c.options.map((s,j)=>button(s,'change('+i+','+j+')','p'+i)).join('')+'</div>':
 `<div class="range">${button('−','stepBy('+i+',-1)','','减小'+c.t)}<input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${values[i]}" aria-label="${c.t}" oninput="change(${i},+this.value)" id="v${i}">${button('＋','stepBy('+i+',1)','','增大'+c.t)}<output id="out${i}"></output></div>`}</div>`).join('')}</div>`
 drawLab();attachHands()
}
function stepBy(i,d){const c=model.controls[i];change(i,Math.max(c.min,Math.min(c.max,fmt(values[i]+d*c.step))))}
function resetLab(){cleared=false;nextBtn();values=model.controls.map(c=>c.val);renderLab();if(current.model!=='pond')say('已恢复初始参数。')}
function change(i,n){
 if(cleared&&values[i]!==n){cleared=false;nextBtn()}
 values[i]=n;drawLab()
 if(!cleared&&!$('.activity').classList.contains('conceal'))say('已调整「'+(model.controls[i].t==='第'?'第几'+model.controls[i].u:model.controls[i].t)+'」。对照目标和图中结果，再点“检查任务”。')
}
function drawLab(){
 model.controls.forEach((c,i)=>{
 const v=values[i]
 if(c.options)document.querySelectorAll('.p'+i).forEach((el,j)=>{el.classList.toggle('on',v===j);el.setAttribute('aria-pressed',v===j)})
 else{$('#v'+i).value=v;$('#out'+i).textContent=v+' '+c.u}
 })
 const [s,r]=model.run(...values)
 $('#figure').innerHTML=svg(s)
 $('#read').textContent=r
}

// A targeted nudge is safe only when this single control can solve the current step.
function nextClue(){
 if(model.controls.length<2)return ''
 for(const [i,c] of model.controls.entries()){
  const trial=values.slice()
  const count=c.options?c.options.length:Math.round((c.max-c.min)/c.step)+1
  for(let j=0;j<count;j++){
   trial[i]=c.options?j:Number((c.min+j*c.step).toFixed(6))
   if(trial[i]!==values[i]&&model.run(...trial)[2]){
    const name=c.t==='第'?'第几'+c.u:c.t
    return '其余设置可以保留，试着只改「'+name+'」。'
   }
  }
 }
 return ''
}
function checkLab(){
 if($('.activity').classList.contains('conceal'))cloak()
 const [,r,ok,hint]=model.run(...values)
 if(current.model==='pond'){
  if(ok)return win('找齐了！7 只动物，分成 5 种。点“下一步”继续。')
  return fail(pondClue())
 }
 if(ok)win('任务达成！'+r)
 else fail(nextClue()+(hint||model.hint))
}
function addLog(){
 logs.push([...values.map((v,i)=>{let c=model.controls[i];return c.options?c.options[v]:v+' '+c.u}),model.run(...values)[1]])
 $('.logsBtn').textContent='对比 ( '+logs.length+' )';toast('已记录第 '+logs.length+' 组')
}
function showLogs(){
 if(!logs.length)return toast('调整参数后，用“记录数据”保存一组读数。')
 const row=a=>'<tr>'+a.map(v=>'<td>'+v+'</td>').join('')+'</tr>'
 popup('实验记录 · '+current.name,'<div class="scroll"><table>'+row([...model.controls.map(c=>c.t),'结果'])+logs.map(row).join('')+'</table></div>'+button('清空本节记录',"logs=[];modal.close();document.querySelector('.logsBtn').textContent='对比 ( 0 )'")+button('继续实验','modal.close()','gold'),'big')
}
function diploma(){
 if(total()!==lessons.length*3)return journal()
 const now=new Date()
 popup('通关纪念',`<section class="diploma">
 <div class="starrow">${ic('star',30)}${ic('star',44)}${ic('star',30)}</div>
 <h1>生命奇旅 · 满星证书</h1>
 <p>已完成全部 ${lessons.length} 关，获得 ${total()} 颗星</p>
 <div class="badges">${islands.map(([s,,,,,color,name])=>'<b style="border-color:'+color+'">'+name+'<small>'+s+'</small></b>').join('')}</div>
 <p>探险者　${player.name}</p>
 <small>科学探险站　·　制证日期 ${now.toLocaleDateString('zh-CN')}</small>
 </section><div class="row">${button('返回日志','journal()')}${social.shareButton()}${button('打印或另存为 PDF','window.print()','gold')}</div>`,'big')
}
