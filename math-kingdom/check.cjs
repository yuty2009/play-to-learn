'use strict'
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const hub=process.argv.includes('--hub')
const server=hub?require('../preview.cjs'):require('./preview.cjs')
require('./verify.cjs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const base='http://127.0.0.1:'+server.address().port+'/'
  const p=await b.newPage({viewport:{width:1366,height:815},hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  p.setDefaultTimeout(4500)
  const tap=selector=>p.locator(selector).tap()
  const viewport=width=>p.setViewportSize({width,height:810})
  const state=()=>p.evaluate(()=>JSON.stringify(localStorage))
  await p.goto(base+'math-kingdom/')
  await tap('#teach')
  await tap('#experiment')
  await tap('#verify')
  await tap('#close')
  await tap('#catalogue')
  await p.fill('#query','勾股')
  await tap('[data-open="45"]')
  await tap('#variant');await tap('#forward');await tap('#reveal')
  assert.equal(await p.evaluate(()=>pos),1)
  const box=await p.locator('#diagram').boundingBox()
  await p.mouse.move(box.x+box.width*.25,box.y+box.height*.5)
  await p.mouse.down()
  await p.mouse.move(box.x+box.width*.75,box.y+box.height*.5)
  await p.mouse.up()
  assert(Math.abs(await p.evaluate(()=>pos)-.75)<.01)
  await tap('#toggleType');await tap('#reveal')
  assert.equal(await p.evaluate(()=>run.applied),true)
  assert.match(await p.innerText('.answer'),/答案/)
  await tap('#leave')
  assert.equal(await state(),'{}')
  await tap('#start');await p.fill('#nickname','菠萝骑士')
  await tap('#passport .gold')
  await tap('#forward')
  assert.equal(await p.evaluate(()=>pos),.25)
  await tap('#test')
  const first=await p.evaluate(()=>run.item.ask)
  await tap('[data-pick="'+await p.evaluate(()=>run.options.findIndex(n=>n!==run.item.n))+'"]')
  await tap('#example')
  assert.notEqual(await p.innerText('#inside p:first-child'),first)
  await tap('#showStep');await tap('#showStep')
  assert((await p.innerText('#inside')).includes(first))
  await tap('#return')
  assert.equal(await p.evaluate(()=>run.item.ask),first)
  await tap('#hint')
  assert.equal(await p.innerText('#count'),'1')
  const before=await state()
  await tap('#teach');await tap('#reveal');await tap('#leave')
  assert.equal(await state(),before)
  assert.equal(await p.evaluate(()=>run.item.ask),first)
  await p.reload();await tap('#practice');await tap('[data-open="1"]')
  assert.equal(await p.evaluate(()=>run.item.ask),first)
  const solve=async()=>{
   const n=await p.evaluate(()=>String(run.item.n))
   await p.fill('#value',n)
   await tap('#number .gold');await tap('#continue')
  }
  await solve()
  assert.equal(await p.evaluate(()=>run.streak),0)
  const attempts=new Set([first])
  for(let i=0;i<3;i++){
   attempts.add(await p.evaluate(()=>run.item.ask));await solve()
  }
  assert.equal(attempts.size,4)
  assert.equal(await p.evaluate(()=>pending().length),0)
  await tap('#map')
  await tap('#profile')
  await tap('#named')
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem(playerKey)).showName),false)
  await tap('#close');await viewport(375)
  await tap('#experiment')
  const solutions={1:[3],7:[8,3],13:[5],15:[9],21:[125],27:[4,3],32:[6,9],39:[6],45:[8],46:[2,1],50:[3,9]}
  for(const [id,values] of Object.entries(solutions)){
   await p.selectOption('#labSelect',id)
   await tap('#verify')
   assert.equal(await p.evaluate(()=>$('#verdict').className),'hint')
   await p.evaluate(vals=>vals.forEach((v,i)=>{
    const a=document.querySelectorAll('.knob input')[i]
    a.value=v;a.dispatchEvent(new Event('input'))
   }),values)
   await tap('#verify')
   assert.match(await p.innerText('#verdict'),/挑战成功/)
  }
  await tap('#tryAgain')
  const engine=await p.locator('#engine').boundingBox()
  await p.touchscreen.tap(engine.x+engine.width/2,engine.y+engine.height*93/340)
  await tap('#verify')
  assert.match(await p.innerText('#verdict'),/挑战成功/)
  await tap('#close')
  assert.equal(await p.innerText('#gems'),'11 / 11')
  await p.reload()
  assert.equal(await p.innerText('#gems'),'11 / 11')
  for(const width of [320,375,768,840,930,1366]){
   await viewport(width)
   const issues=await p.evaluate(()=>{
    const list=[]
    for(const c of courses.filter(l=>l.slot===0)){
     mapView(c)
     if(document.documentElement.scrollWidth>innerWidth)list.push([c.name,'overflow'])
     const rects=Array.from(document.querySelectorAll('.tag,#experiment'),el=>el.getBoundingClientRect())
     for(const [i,r] of rects.entries()){
      if(rects.slice(i+1).some(s=>s.left<r.right&&s.right>r.left&&s.top<r.bottom&&s.bottom>r.top))list.push([c.name,'overlap',i])
     }
    }
    return list
   })
   assert.deepEqual(issues,[],width+' '+JSON.stringify(issues))
  }
  await p.goto(base+'math-kingdom/primary/#level-1')
  await tap('#start')
  for(let id=1;id<=54;id++){
   if(id===19)await viewport(375)
   if(id===37)await viewport(1050)
   assert.equal(await p.evaluate(()=>course.id),id)
   await tap('#reveal')
   await tap('#test')
   const seen=new Set()
   for(let i=0;i<3;i++){
    seen.add(await p.evaluate(()=>run.item.ask))
    if(i<2){
     const right=await p.evaluate(()=>run.options.indexOf(run.item.n))
     await tap('[data-pick="'+right+'"]')
     await tap('#continue')
    }else await solve()
   }
   assert.equal(seen.size,3,'duplicate task in '+id)
   assert.equal(await p.evaluate(()=>run.won),3)
   if(id%6===0)console.log(id/6,'年级 6/6')
   if(id<54)await tap('#nextCourse')
  }
  assert.equal(await p.innerText('#score'),'162')
  assert.match(await p.innerText('.trophy'),/全线通关/)
  if(hub){
   await p.goto(base)
   assert.deepEqual(await p.locator('[data-project=math-kingdom] .score').allTextContents(),['★ 108 / 108','★ 54 / 54'])
  }else{
   await p.goto(base+'math-kingdom/junior/')
   assert.equal(await p.evaluate(()=>course.stage),'junior')
   await Promise.all([p.waitForURL(url=>url.pathname==='/math-kingdom/'),tap('.brand')])
   await p.waitForSelector('.mission')
   assert.equal(new URL(p.url()).pathname,'/math-kingdom/')
   assert.equal(await p.innerText('#score'),'162')
  }
  assert.deepEqual(errors,[])
  console.log('通关、强化、动手挑战、课堂隔离通过',hub?'星级同步通过':'独立导航通过')
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
