'use strict'
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const hub=process.argv.includes('--hub')
const server=hub?require('../preview.cjs'):require('./preview.cjs')
require('./verify.cjs')
;(async()=>{
 const b=await chromium.launch({headless:true,channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const root='http://127.0.0.1:'+server.address().port+'/'
  const base=root+'english-express/'
  const p=await b.newPage({viewport:{width:375,height:812},hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  p.setDefaultTimeout(6000)
  const tap=s=>p.locator(s).first().tap()
  const read=()=>p.evaluate(()=>JSON.stringify(localStorage))
  await p.goto(base)
  await tap('#extra')
  await tap('#quiz')
  for(let n=0;n<5;n++){
   const initial=await p.evaluate(()=>alphabet.find(a=>$('#inside h3').textContent.startsWith(a.zh+' ·')).letter)
   await tap('[data-initial="'+initial+'"]')
   await tap('#againLetter')
  }
  assert.match(await p.innerText('#inside'),/5 [/] 5/)
  await tap('#close')
  await tap('#teach')
  await tap('[data-stage="junior"]');await tap('#extra');await tap('[data-grammar="52"]')
  assert.equal(await p.evaluate(()=>run.key),'grammar')
  await tap('[data-step="6"]');await tap('#blind')
  assert.equal(await p.locator('.reading').count(),0)
  await tap('#reveal');assert(await p.locator('mark').count()>0)
  await tap('#map');await tap('#directory')
  await p.fill('#query','灯塔')
  await tap('[data-open="53"]')
  await tap('[data-step="5"]');await tap('#reveal')
  assert.match(await p.innerText('.correct'),/Although/)
  await tap('[data-step="2"]')
  const word=await p.evaluate(()=>run.word.en)
  await tap('#variant')
  assert.notEqual(await p.evaluate(()=>run.word.en),word)
  await tap('#leave')
  assert.equal(await read(),'{}')
  await tap('#repeat')
  await tap('#record')
  await p.waitForFunction(()=>document.querySelector('#record').textContent==='停止录音')
  await p.waitForTimeout(800)
  await tap('#record')
  await p.waitForFunction(()=>document.querySelector('#myAudio').readyState>0)
  await tap('#close')
  await tap('#cards')
  await p.fill('#query','volunteer')
  assert.equal(await p.locator('.wordEntry').count(),1)
  await tap('#mask');await tap('.meaning')
  assert.equal(await p.innerText('.meaning'),'志愿者')
  await tap('#close')
  await tap('#start');await p.fill('#nickname','麦芽车长');await tap('#passport .gold')
  const bad=await p.evaluate(()=>run.items.find(n=>n!==run.pile[0]))
  await tap('[data-car="'+bad+'"]')
  assert.equal(await p.innerText('#count'),'1')
  const before=await read()
  await tap('#teach');await tap('#reveal');await tap('#leave')
  assert.equal(await read(),before)
  await p.reload()
  for(const delay of [1,3,7,0]){
   await tap('#mistakes');await tap('[data-review]')
   for(let i=0;i<3;i++)await tap('[data-car="'+await p.evaluate(()=>run.pile[0])+'"]')
   await tap('#next')
   assert.equal(await p.evaluate(()=>mistakes().length?mistakes()[0].due-today():0),delay)
   await tap('#map')
   if(delay)await p.evaluate(()=>{mistakes()[0].due=today();save()})
  }
  await tap('[data-stage="junior"]');await tap('#extra');await tap('[data-grammar="47"]')
  await tap('[data-pick="'+await p.evaluate(()=>run.items.indexOf(run.target))+'"]')
  await tap('#next')
  assert.match(await p.innerText('.reward'),/专项练习完成/)
  assert.equal(await p.innerText('#score'),'0')
  await tap('#map');await tap('[data-stage="primary"]')
  await tap('#arcade');await tap('#free');await tap('[data-car]');await tap('#stop')
  assert.match(await p.innerText('#inside'),/\/ 1 件/)
  await tap('#done')
  await p.goto(base+'primary/')
  assert.equal(await p.evaluate(()=>course.g),1)
  await tap('#start')
  for(let i=0;i<3;i++)await tap('[data-car="'+await p.evaluate(()=>run.pile[0])+'"]')
  await tap('#next');await tap('#text')
  assert.match(await p.innerText('.reading'),/Leo/)
  await tap('[data-pick="'+await p.evaluate(()=>run.items.indexOf(run.target))+'"]')
  await tap('#next')
  for(const i of await p.evaluate(()=>{const a=run.items.slice();return run.target.map(t=>{const i=a.indexOf(t);a[i]=null;return i})})){
   await tap('[data-tile="'+i+'"]')
  }
  await tap('#submit');await tap('#next')
  await tap('#map')
  const dims=[320,375,550,760,761,820,901,1024,1366]
  for(const width of dims){
   await p.setViewportSize({width,height:815})
   const issues=await p.evaluate(()=>{
    const issues=[]
    for(const c of lessons){
     home(c)
     if(document.documentElement.scrollWidth>innerWidth)issues.push(c.id+' map')
     const r=$('.copy').getBoundingClientRect()
     if(innerWidth>760&&all('.copy>*').some(el=>el.getBoundingClientRect().bottom>r.bottom||el.getBoundingClientRect().top<r.top))issues.push(c.id+' hero')
    }
    return issues
   })
   assert.deepEqual(issues,[],width+'px '+issues)
  }
  // Traverse the same rendered controls with known correct choices, including repeated letters.
  await p.goto(base+'#stop-1')
  await tap('#start')
  for(let grade=1;grade<=9;grade++){
   await p.setViewportSize({width:[320,390,768,1000,1280,375,320,390,1366][grade-1],height:812})
   const issues=await p.evaluate(g=>{
    const issues=[]
    const tap=q=>{const el=$(q);if(!el||el.disabled)throw Error(course.name+' '+run.key+' '+q);el.click()}
    function check(){
     if(document.documentElement.scrollWidth>innerWidth||all('.prompt,.actions,.tiles,.built,.steps').some(el=>el.scrollWidth>el.clientWidth+2))issues.push(course.id+' '+run.key)
    }
    for(const c of atGrade(g)){
     if(c!==course)throw Error('Incorrect route '+c.id+' '+course.id)
     for(const key of itinerary(c)){
      if(run.key!==key)throw Error(key)
      check()
      if(key==='sort'){
       for(let k=0;k<3;k++)tap('[data-car="'+run.pile[0]+'"]')
      }else if(Array.isArray(run.target)){
       for(const t of run.target){
        const index=run.items.findIndex((v,i)=>v===t&&!run.placed.includes(i))
        tap('[data-tile="'+index+'"]')
       }
       check()
       tap('#submit')
      }else tap('[data-pick="'+run.items.indexOf(run.target)+'"]')
      if(!run.ok)throw Error(c.name+' '+key)
      if(key==='read'&&all('mark').length!==c.clues.length)throw Error(c.name+' missing evidence')
      check();tap('#next')
     }
     if(earned(c)!==3)throw Error('Stars '+c.id)
     if(c.id<54)tap('#onward')
    }
    return issues
   },grade)
   if(issues.length)errors.push(grade+'年级 '+issues.join(', '))
   console.log(grade,'年级 6/6')
  }
  assert.match(await p.innerText('.reward'),/全线通关/)
  await p.goto(base+'junior/')
  assert.equal(await p.innerText('#score'),'162')
  assert.equal(await p.evaluate(()=>course.stage),'junior')
  await tap('#profile')
  assert.match(await p.innerText('#who'),/麦芽车长/)
  await tap('#named')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(playerKey)).showName),false)
  if(hub){
   await p.goto(root)
   assert.deepEqual(await p.locator('[data-project=english-express] .score').allTextContents(),['★ 108 / 108','★ 54 / 54'])
  }
  assert.deepEqual(errors,[])
  console.log('两学段通关、课堂隔离、模拟麦克风、复习间隔、星级存档和布局通过')
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
