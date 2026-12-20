'use strict'
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const server=require('../preview.cjs')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const p=await browser.newPage({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  p.setDefaultTimeout(5500)
  const tap=s=>p.locator(s).first().tap()
  const saved=()=>p.evaluate(()=>JSON.stringify(localStorage))
  const base='http://127.0.0.1:'+server.address().port+'/english-express/'
  await p.goto(base+'junior/')
  const initial=await saved()
  await tap('#teach');await tap('#textbook')
  assert.equal(await p.inputValue('#bookTerm'),'7上')
  await p.fill('#bookFind','比较级')
  assert(await p.locator('[data-lesson]').count()>=2)
  await tap('[data-lesson]');await tap('#bookPlay')
  for(let i=0;i<4;i++){await tap('#bookReveal');await tap('#bookNext')}
  await tap('#close');await tap('#textbook');await tap('#sceneTest')
  await tap('#checkReveal');assert(await p.locator('#bookTip').innerText())
  await tap('#close');await tap('#teach')
  assert.equal(await saved(),initial)
  await p.goto(base+'primary/')
  await tap('#textbook')
  assert.equal(await p.locator('#bookTerm option').count(),15)
  await tap('[data-lesson]');await tap('#bookPlay')
  await p.fill('#nickname','蓝莓');await tap('#passport .gold')
  await tap('[data-en="0"]');await tap('[data-cn="1"]')
  await p.reload();await tap('#textbook');await tap('#bookRetry')
  assert.equal(await p.locator('[data-lesson]').count(),1)
  await tap('#bookRetry')
  const ids=await p.evaluate(()=>textbookUnits.map(u=>u.id))
  assert.equal(new Set(ids).size,101)
  for(const [i,id] of ids.entries()){
   if(i%10===0)await p.setViewportSize({width:[320,375,768,1366][(i/10)%4],height:810})
   await p.evaluate(id=>{
    const u=textbookUnits.find(c=>c.id===id)
    const check=(ok,why)=>{if(!ok)throw Error(id+' '+why)}
    const get=s=>document.querySelector(s)
    const click=s=>{
     const b=typeof s==='string'?get(s):s
     check(b&&!b.disabled&&b.getClientRects().length,'inactive '+s)
     b.click()
    }
    const fits=()=>check(inside.scrollWidth<=inside.clientWidth+2&&document.documentElement.scrollWidth<=innerWidth+1,'overflow '+inside.innerText.slice(0,50))
    get('#bookTerm').value=u.term
    get('#bookTerm').dispatchEvent(new Event('change'))
    for(let round=0;round<4;round++){
     click('[data-lesson="'+id+'"]')
     fits()
     if(!round && ['3上','7上','8上沪'].includes(u.term)){
      click('.bookLab summary')
      if(u.term==='7上'){
       const [,right,wrong]=bookSounds[u.part]
       click('[data-sound="'+wrong+'"]')
       check(get('#soundResult').textContent.includes('再读'),'contrast')
       click('[data-sound="'+right+'"]')
       check(get('#soundResult').textContent.includes('选对了'),'sound')
       const cards=inside.querySelectorAll('.miniRead')
       check(cards.length===({U3:1,U6:1,U7:2}[u.part]||0),'reading count')
       for(const card of cards){
        click(card.querySelector('summary'))
        for(const n of [1,2,0]){
         click(card.querySelector('[data-option="'+n+'"]'))
         check(card.querySelector('[role=status]').textContent.includes('选对了')===(n===0),'reading')
         fits()
        }
       }
      }
      click('.bookLab details:not(.miniRead) summary')
      check(get('.bookLab details:not(.miniRead) p').innerText.trim(),'example')
      fits()
     }
     click('#bookPlay');fits()
     for(let j=0;j<4;j++){click('[data-en="'+j+'"]');click('[data-cn="'+j+'"]')}
     click('#bookNext');fits()
     const arrange=tokens=>{
      for(const t of tokens)click([...inside.querySelectorAll('[data-piece]:enabled')].find(el=>el.textContent===t))
      fits();click('#bookNext')
     }
     arrange([...u.words[round].en])
     fits()
     click('[data-gap="0"]')
     check(get('#bookTip').textContent===u.why,'explanation')
     click('#bookNext');fits()
     arrange(u.sentence.split(' — ')[0].split(' '))
     check(get('#inside h2').textContent.includes('印章'),'stamp')
     click('#bookBack')
    }
   },id)
  }
  const record=await p.evaluate(()=>JSON.parse(localStorage.getItem('english-express.textbook.v1')))
  assert(ids.every(id=>record[id].round===4&&record[id].stamp&&!record[id].retry))
  assert.equal(await p.evaluate(()=>total()),0)
  await p.setViewportSize({width:320,height:740})
  for(const mode of ["#bookTest","#sceneTest"])for(const term of await p.evaluate(()=>[...new Set(textbookUnits.map(u=>u.term))])){
   await p.selectOption('#bookTerm',term)
   const count=await p.locator('[data-lesson]').count()
   await tap(mode)
   if(mode==='#sceneTest')assert(await p.locator('#sceneAudio').isVisible())
   await p.evaluate(n=>{
    for(let i=0;i<n;i++){
     if(inside.scrollWidth>inside.clientWidth+1)throw Error('question overflows')
     if(!$('#inside h3').textContent||all('[data-check]').length!==3)throw Error('question missing')
     $('[data-check="0"]').click()
     if(!$('#bookTip').textContent||$('#checkNext').hidden)throw Error('answer missing')
     $('#checkNext').click()
    }
   },count)
   assert((await p.innerText('#inside h3')).includes(count+' / '+count))
   await tap('#bookBack')
  }
  await tap('#bookTest');await tap('[data-check="1"]')
  await tap('#close');await tap('#textbook')
  await tap('#bookFix');await tap('[data-check="0"]');await tap('#checkNext');await tap('#bookBack')
  assert(await p.locator('#bookFix').isHidden())
  await tap('#sceneTest');await tap('[data-check="2"]')
  await tap('#close');await tap('#textbook')
  assert(await p.locator('#bookFix').isHidden())
  await tap('#sceneFix');await tap('[data-check="0"]');await tap('#checkNext');await tap('#bookBack')
  assert(await p.locator('#sceneFix').isHidden())
  const checked=await p.evaluate(()=>JSON.parse(localStorage.getItem('english-express.textbook.v1')))
  assert(ids.every(id=>checked[id].exam==='pass'&&checked[id].scene==='pass'&&checked[id].stamp))
  console.log('15 册 101 道换题自测、101 道情境题和订正通过')

  assert.deepEqual(errors,[])
  console.log('101 个单元、课堂隔离、待订正、印章存档和布局通过')
 }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
