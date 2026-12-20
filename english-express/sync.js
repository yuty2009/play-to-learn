'use strict'
// Side route. A unit stamp and pending corrections are independent of story stars.
const schoolRoute=(()=>{
 const key='english-express.textbook.v1'
 const terms=[...new Set(textbookUnits.map(u=>u.term))]
 const termName=t=>(t==='8上沪'?'沪教 ':t==='8上'?'人教 ':'')+gradeName(+t[0])+t[1]+'册'
 const unitName=u=>u.part.replace('S','预备 ').replace('U','Unit ')+' · '+u.title
 const section=t=>textbookUnits.filter(u=>u.term===t)
 const state=()=>{
  const obj=read(key)
  return obj&&typeof obj==='object'&&!Array.isArray(obj)?obj:{}
 }
 function open(term,query='',retry=false){
  if(!term){
   const saved=teacher?{}:state(),last=saved.last
   term=terms.includes(last)&&saved.origin===course.g?last:course.g===8?'8上沪':Math.max(course.g,3)+'上'
  }
  const progress=teacher?{}:state()
  const needs=u=>!!progress[u.id]?.retry
  const done=u=>!!progress[u.id]?.stamp
  modal('课本同步',`<div class="sync">
   <div class="bookNav"><select id="bookTerm" aria-label="选择册次">${terms.map(t=>'<option value="'+t+'" '+(term===t?'selected':'')+'>'+(+t[0]<=6?'PEP ':t.startsWith('8上')?'':'人教 ')+termName(t)+'</option>').join('')}</select>
    <button id="bookRetry" aria-pressed="${retry}">单元订正 ${teacher?'':textbookUnits.filter(needs).length}</button></div>
   <input id="bookFind" type="search" aria-label="全册搜索" placeholder="跨册查主题、词汇、语法，如比较级">
   <div class="row examBar"><button id="bookTest">本册自测</button><button id="sceneTest">情境挑战</button><button id="bookFix"></button><button id="sceneFix"></button></div>
   <p id="bookNote"></p><div id="bookList"></div>
   <p class="bookInfo">小学 PEP 三年级起点、初中人教版。八上另有沪教全国版。按单元主题自编，选练词汇与句型。同步印章与主线星星分开记录。</p></div>`)
  const pending=teacher?[]:section(term).filter(u=>progress[u.id]?.exam==='retry')
  $('#bookTest').textContent='换题自测 · '+section(term).length+' 题'
  $('#bookTest').onclick=()=>identify(()=>testBook(term))
  const scenes=section(term)
  const retryScenes=scenes.filter(u=>progress[u.id]?.scene==='retry')
  $('#sceneTest').textContent=teacher?'情境挑战':'情境挑战 · '+scenes.filter(u=>progress[u.id]?.scene==='pass').length+'/'+scenes.length
  $('#sceneTest').onclick=()=>identify(()=>testBook(term,shuffle(scenes),true))
  $('#sceneFix').hidden=!retryScenes.length
  $('#sceneFix').textContent='情境错题 '+retryScenes.length
  $('#sceneFix').onclick=()=>identify(()=>testBook(term,shuffle(retryScenes),true))
  $('#bookFix').hidden=!pending.length
  $('#bookFix').textContent='自测错题 '+pending.length
  $('#bookFix').onclick=()=>identify(()=>testBook(term,shuffle(pending)))
  const find=$('#bookFind')
  find.value=query
  $('#bookRetry').hidden=teacher
  $('#bookRetry').onclick=()=>open(term,'',!retry)
  $('#bookTerm').onchange=e=>open(e.target.value)
  function fill(){
   const q=find.value.trim().toLowerCase()
   $('.examBar').hidden=!!q||retry
   const books=q||retry?textbookUnits:section(term)
   const units=books.filter(u=>(!retry||needs(u))&&[termName(u.term),unitName(u),u.skill,u.why,sceneChecks[u.id].text,u.sentence,u.zh,...u.words.flatMap(w=>[w.en,w.cn])].join(' ').toLowerCase().includes(q))
   $('#bookNote').textContent=q||retry?'全部册次 · 找到 '+units.length+' 个单元':teacher?'课堂演示 · 不改变个人记录':'本册已盖章 '+units.filter(done).length+' / '+units.length+' · 点单元开始'
   $('#bookList').innerHTML=units.map(u=>`<button data-lesson="${u.id}" class="unitRow">
    <span><b>${q||retry?termName(u.term)+' · ':''}${unitName(u)}</b><small>${u.skill} · ${u.words[0].en}</small></span>
    <strong>${teacher?'演示':needs(u)?'订正':done(u)?'✓ 已盖章':'出发 →'}</strong></button>`).join('')||'<p>没有匹配的单元。可以切换册次或清空搜索。</p>'
   for(const b of all('[data-lesson]'))b.onclick=()=>preview(units.find(u=>u.id===b.dataset.lesson),showList)
  }
  const showList=()=>open(term,find.value,retry)
  find.oninput=fill;fill()
 }
 function readingTasks(part){
  return (bookReading[part]||[]).map((r,i)=>`<details class="miniRead" data-read="${i}">
   <summary>读一读 · ${r.question}</summary>
   <p lang="en">${r.passage}</p>
   <div class="row">${shuffle([0,1,2]).map(n=>`<button lang="en" data-option="${n}">${r.choices[n]}</button>`).join('')}</div>
   <p role="status"></p></details>`).join('')
 }
 function bindReading(part){
  for(const card of all('.miniRead')){
   const r=bookReading[part][card.dataset.read]
   for(const answer of card.querySelectorAll('button'))answer.onclick=()=>{
    const ok=answer.dataset.option==='0'
    const result=card.querySelector('[role=status]')
    result.textContent=ok?'选对了！'+r.reason:r.clue
    answer.disabled=true
    if(ok)for(const other of card.querySelectorAll('button'))other.disabled=true
    result.scrollIntoView({block:'nearest'})
   }
  }
 }
 function extension(u){
  const task=bookProjects[u.id],sound=u.term==='7上'&&bookSounds[u.part]
  if(!task)return ''
  const unit=+u.part.slice(1),starter=u.part.startsWith('S')
  const start=u.term==='8上沪'?2+16*(unit-1):u.term==='3上'?2+12*(unit-1):starter?1+6*(unit-1):19+8*(unit-1)
  return `<details class="sample bookLab"><summary>课后加练 · ${sound?'辨音与实践':u.term==='8上沪'?'动笔写':'开口说'} · 不计分</summary>
   <p class="bookInfo">新版单元从第 ${start} 页开始，印次不同请按主题找。</p>
   ${sound?`<b>试试辨音</b><p>${sound[3]}</p><div class="row">${speaker('soundSet','听一遍')}${shuffle(sound.slice(1,3)).map(word=>`<button data-sound="${word}" lang="en">${word}</button>`).join('')}</div>
   <p id="soundResult" role="status"></p>`:''}
   ${sound?readingTasks(u.part):''}
   <b>轮到你了</b><p>${task[0]}</p><details><summary>做完再看例子</summary>
   <p lang="en">${task[1]}</p><p>${task[2]}</p></details></details>`
 }
 function preview(u,back){
  modal(termName(u.term)+' · '+unitName(u),`<div class="sync">
   <button id="bookBack">‹ 选单元</button>
   <h3>听一听，跟着读</h3><div class="wordGrid">${u.words.map((w,i)=>`<button data-lex="${i}">${icon('sound')}<span>${w.en}<small>${w.cn}</small></span></button>`).join('')}</div>
   <div class="sample"><b>${u.skill}</b><p lang="en">${u.sentence}</p>${u.zh}
   <div class="row">${speaker('bookListen','听例句')}${button('bookRule','看规律','bare')}</div>
   <p id="bookWhy" hidden>${u.why}</p></div>
   <div class="row">${button('bookPlay',teacher?'投屏出题':'开始挑战','gold','play')}</div>
   <p class="bookInfo">配对 → 拼写 → 选词 → 还原例句。${teacher?'可直接揭晓答案。':'全程独立答对，获得本单元印章。'}</p>${extension(u)}</div>`)
  $('#bookBack').onclick=back
  if($('#soundSet')){
   bindReading(u.part)
   const [target,correct,,,why]=bookSounds[u.part]
   const opts=[...all('[data-sound]')]
   const sayWord=w=>u.part==='S1'?'The letter '+w:w
   $('#soundSet').onclick=e=>voice.say([target,...opts.map(o=>o.dataset.sound)].map(sayWord).join('. ')+'.',e.currentTarget,true)
   for(const o of opts)o.onclick=()=>{
    const ok=o.dataset.sound===correct
    $('#soundResult').textContent=ok?'选对了！'+why:'再读一读 '+target+' 和 '+o.dataset.sound+'，试试另一个。'
    if(ok)for(const b of opts)b.disabled=true
   }
  }
  for(const b of all('[data-lex]'))b.onclick=()=>voice.say(u.words[+b.dataset.lex].en,b)
  $('#bookListen').onclick=e=>voice.say(u.sentence,e.currentTarget)
  $('#bookRule').onclick=e=>{
   const p=$('#bookWhy');p.hidden=!p.hidden;e.currentTarget.textContent=p.hidden?'看规律':'收起规律'
  }
  $('#bookPlay').onclick=()=>identify(()=>challenge(u,back))
 }
 function challenge(u,back){
  let missed=false,step=0
  const id=u.id
  const saveResult=end=>{
   if(teacher)return
   const data=state(),old=data[id]
   data.last=u.term;data.origin=course.g
   data[id]={...old,stamp:!!old?.stamp||end&&!missed,retry:missed||(!end&&!!old?.retry),round:(Number(old?.round)||0)+Number(end)}
   write(key,data)
  }
  const word=u.words[teacher?0:(Number(state()[id]?.round)||0)%4]
  const reset=()=>preview(u,back)
  function wrong(message){
   if(!missed){missed=true;saveResult(false)}
   $('#bookTip').textContent=message
   $('#bookTip').className='bad'
  }
  function solved(msg){
   for(const b of all('#bookTask button:not(.soundBtn)'))b.disabled=true
   $('#bookTip').textContent=msg
   $('#bookTip').className='good'
   $('#bookReveal').hidden=true
   const next=$('#bookNext')
   next.hidden=false
   next.onclick=()=>{step++;if(step<4)task();else finish()}
   if(step===3)saveResult(true)
   next.scrollIntoView({block:'nearest'})
  }
  function task(){
   const titles=['点英文，再点对应的中文','听一听，拼出单词','选出合适的词填空','按听到的顺序拼回例句']
   modal(unitName(u),`<div class="sync"><div class="bookNav"><button id="bookBack">‹ 回顾本课</button><b>${teacher?'课堂 · ':''}${step+1} / 4</b></div>
    <h3>${titles[step]}</h3><div id="bookTask"></div><p role="status" id="bookTip"></p>
    <div class="row"><button class="white" id="bookReveal" hidden>揭晓答案</button>
    <button class="gold" id="bookNext" hidden>${step===3?'查看结果':'下一项 →'}</button></div></div>`)
   $('#bookBack').onclick=reset
   const area=$('#bookTask'),tip=$('#bookTip')
   function reveal(fn){
    $('#bookReveal').hidden=!teacher
    $('#bookReveal').onclick=fn
   }
   if(step===0){
    const col=(side,field)=>'<div>'+shuffle(u.words.map((_,i)=>i)).map(i=>`<button data-${side}="${i}">${u.words[i][field]}</button>`).join('')+'</div>'
    area.innerHTML='<div class="pairsPEP">'+col('en','en')+col('cn','cn')+'</div>'
    let selected=null,count=0
    for(const b of all('[data-en]'))b.onclick=()=>{
     selected=b
     for(const c of all('[data-en]'))c.ariaPressed=String(b===c)
     tip.textContent='右边哪个意思对应 '+b.textContent+'？';tip.className=''
     voice.say(b.textContent,b)
    }
    for(const b of all('[data-cn]'))b.onclick=()=>{
     if(!selected){tip.textContent='先点左边一个英文单词。';return}
     if(selected.dataset.en!==b.dataset.cn)return wrong(b.textContent+' 对应 '+u.words[+b.dataset.cn].en+'。再给 '+selected.textContent+' 找朋友。')
     selected.disabled=b.disabled=true;selected.ariaPressed='false'
     tip.className='good';tip.textContent=selected.textContent+' · '+b.textContent+'，配对成功！'
     selected=null
     if(++count===4)solved('四对全部找齐！')
    }
    reveal(()=>solved(u.words.map(w=>w.en+' '+w.cn).join(' · ')))
   }else if(step===2){
    area.innerHTML=`<div class="sample"><b>${u.skill}</b><p lang="en">${u.question}</p>${u.zh}</div>
     <div class="wordGrid">${shuffle([0,1,2]).map(i=>'<button data-gap="'+i+'">'+u.choices[i]+'</button>').join('')}</div>`
    const answer=()=>{area.querySelector('p').textContent=u.sentence;solved(u.why)}
    for(const b of all('[data-gap]'))b.onclick=()=>{
     if(b.dataset.gap==='0')return answer()
     b.disabled=true;wrong(u.why)
    }
    reveal(answer)
   }else{
    const spell=step===1,english=spell?word.en:u.sentence.split(' — ')[0]
    const parts=spell?[...english]:english.split(' '),blank=()=>spell?'▢':'___'
    const order=mixed(parts)
    area.innerHTML=`<div class="row">${speaker('bookAudio',spell?'听单词':'听原句')}<b>${spell?word.cn:u.zh.split('？')[0]+(english.endsWith('?')?'？':'')}</b></div>
     <div class="sample" id="assembly" lang="en"></div><div class="parts">${order.map((t,i)=>'<button data-piece="'+i+'">'+t+'</button>').join('')}</div>
     <div class="row"><button class="bare" id="bookText">看原文（需订正）</button><button class="bare" id="bookUndo">撤回一格</button></div>`
    $('#bookAudio').onclick=e=>voice.say(english,e.currentTarget)
    const chosen=[]
    function draw(){
     $('#assembly').textContent=parts.map((_,i)=>chosen[i]?.textContent||blank()).join(spell?'':' ')
     $('#bookUndo').disabled=!chosen.length
    }
    const answer=()=>{$('#assembly').textContent=english;solved(spell?word.cn+' · '+english:u.why)}
    $('#bookUndo').onclick=()=>{if(chosen.length)chosen.pop().disabled=false;draw()}
    $('#bookText').onclick=()=>wrong('原文：'+english+'。照着练一次，下次试试独立完成。')
    for(const b of all('[data-piece]'))b.onclick=()=>{
     if(b.textContent!==parts[chosen.length])return wrong('第 '+(chosen.length+1)+' 格需要换一个'+(spell?'字母':'词')+'。前面已拼对的部分保留，重听后再选。')
     b.disabled=true;chosen.push(b);tip.textContent='';draw()
     if(chosen.length===parts.length)answer()
    }
    area.dataset.spelling=String(spell)
    reveal(answer);draw()
   }
  }
  function finish(){
   const list=section(u.term),next=list[list.indexOf(u)+1]
   modal('单元小结',`<div class="sync center">${guide()}<h2>${teacher?'课堂回顾':missed?'练习完成 · 待订正':'✓ 单元印章到手'}</h2>
    <p>${termName(u.term)} · ${unitName(u)}</p>
    <div class="sample"><p lang="en">${u.sentence}</p>${u.why}</div>
    <p>${teacher?'请同学用自己的话再说一句。':missed?'本课已加入课本同步的待订正清单。再独立答对一轮即可移出。':'再练一轮会换一个词拼写。'}</p>
    <div class="row">${button('bookBack','选单元','bare')+button('againBook','再练一轮','white')+(next?button('nextBook','下一单元','gold'):'')}</div></div>`)
   $('#bookBack').onclick=back;$('#againBook').onclick=()=>challenge(u,back)
   if(next)$('#nextBook').onclick=()=>preview(next,back)
  }
  task()
 }
 function testBook(term,list=shuffle(section(term)),scene=false){
  const label=scene?'情境挑战':'换题自测'
  let cursor=0
  const missedUnits=[]
  function show(){
   const u=list[cursor]
   if(!u){
    modal(termName(term)+' · '+label+'小结',`<div class="sync"><h3>${teacher?'课堂讲解结束':'首次答对 '+(list.length-missedUnits.length)+' / '+list.length}</h3>
     <p>${missedUnits.length?'点单元名称可以重学，下面也能只练错过的题。':teacher?'可以换一册继续讲解。':'本轮全对！'}</p>
     ${missedUnits.map(c=>'<button class="unitRow" data-study="'+c.id+'">'+unitName(c)+' · '+c.skill+'</button>').join('')}
     <div class="row">${button('bookBack','选单元','white')+(missedUnits.length?button('tryMissed','只练错题','gold'):'')}</div></div>`)
    for(const b of all('[data-study]'))b.onclick=()=>preview(missedUnits.find(c=>c.id===b.dataset.study),show)
    if($('#tryMissed'))$('#tryMissed').onclick=()=>testBook(term,shuffle(missedUnits),scene)
    $('#bookBack').onclick=()=>open(term)
    return
   }
   const item=(scene?sceneChecks:termChecks)[u.id]
   modal(termName(term)+' · '+label,`<div class="sync">
    <div class="bookNav"><button id="bookBack">‹ 选单元</button><b>${cursor+1} / ${list.length}</b></div>
    <p>${teacher?'先讨论，再揭晓答案。':'选一个答案。答错的题会留在本册错题里。'}</p>
    ${scene?'<div class="sample"><p lang="en">'+item.text+'</p>'+speaker('sceneAudio','听情境')+'</div>':''}
    <h3 class="${scene?'':'sample'}">${item.question}</h3>
    <div class="termOpts">${shuffle([0,1,2]).map(i=>'<button data-check="'+i+'">'+item.choices[i]+'</button>').join('')}</div>
    <p id="bookTip" role="status"></p>
    <div class="row"><button id="checkReveal" class="white" ${teacher?'':'hidden'}>揭晓答案</button>
    <button id="checkNext" class="gold" hidden>${cursor+1===list.length?'看结果':'下一题'}</button></div></div>`)
   $('#bookBack').onclick=()=>open(term)
   if(scene)$('#sceneAudio').onclick=e=>voice.say(item.text,e.currentTarget)
   function answer(n){
    const right=n===0
    const tip=$('#bookTip')
    tip.className=right?'good':'bad'
    tip.textContent=(teacher?'':right?'答对了！':'你选了「'+item.choices[n]+'」，正确答案是「'+item.choices[0]+'」。')+item.why
    if(!teacher){
     if(!right)missedUnits.push(u)
     const data=state()
     data[u.id]={...data[u.id],[scene?'scene':'exam']:right?'pass':'retry'}
     data.last=term;data.origin=course.g;write(key,data)
    }
    for(const b of all('[data-check]')){
     b.disabled=true
     if(b.dataset.check==='0')b.textContent='✓ '+b.textContent
     if(!right&&b.dataset.check===String(n))b.textContent='× '+b.textContent
    }
    $('#checkReveal').hidden=true
    $('#checkNext').hidden=false
    $('#checkNext').scrollIntoView({block:'nearest'})
   }
   for(const b of all('[data-check]'))b.onclick=()=>answer(+b.dataset.check)
   $('#checkReveal').onclick=()=>answer(0)
   $('#checkNext').onclick=()=>{cursor++;show()}
  }
  show()
 }

 document.addEventListener('keydown',e=>{
  if(!document.querySelector('dialog[open] #bookTask[data-spelling=true]')||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return
  if(/^[a-z]$/i.test(e.key)){
   const b=all('[data-piece]:enabled').find(btn=>btn.textContent===e.key.toLowerCase())
   if(b){e.preventDefault();b.click()}
  }else if(e.key==='Backspace'){
   e.preventDefault();$('#bookUndo').click()
  }
 })
 return {open}
})()
