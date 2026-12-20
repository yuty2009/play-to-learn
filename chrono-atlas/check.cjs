'use strict'
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const hub=process.argv.includes('--hub')
const server=hub?require('../preview.cjs'):require('./preview.cjs')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true})
 const errors=[]
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const base='http://127.0.0.1:'+server.address().port
  const p=await browser.newPage({viewport:{width:1366,height:810},hasTouch:true})
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  p.setDefaultTimeout(5500)
  let release
  const hold=new Promise(r=>{release=r})
  await p.route('**/earth.webp',async route=>{await hold;await route.continue()})
  await p.goto(base+'/chrono-atlas/')
  try{
   assert.equal(await p.evaluate(()=>map.img.naturalWidth),2048)
   await p.click('#plus')
   const zoom=await p.evaluate(()=>map.z)
   release()
   await p.waitForFunction(()=>map.img.naturalWidth===8192)
   assert.equal(await p.evaluate(()=>map.z),zoom)
   await p.click('#fit')
  }finally{release()}
  const data=await p.evaluate(()=>atlas.all)
  assert.equal(data.length,64)
  assert.equal(new Set(data.map(l=>l.subject+l.id)).size,64)
  assert.equal(data.reduce((a,l)=>a+l.path.length,0),187)
  for(const l of data){
   assert.equal(l.path.length,l.steps.length,l.key)
   assert.equal(new Set(l.answers).size,3,l.key)
   assert.equal(new Set([...l.path,...l.decoys]).size,l.path.length+l.decoys.length,l.key)
   assert(l.steps.every(Boolean)&&l.question&&l.story&&l.why)
  }
  assert(await p.evaluate(()=>Object.values(places).every(([x,y])=>Math.abs(x)<=180&&Math.abs(y)<=90)))
  const click=s=>p.locator(s).click()
  const pin=name=>p.locator('.pins').getByRole('button',{name,exact:true}).click()
  const state=()=>p.evaluate(()=>JSON.stringify(localStorage))
  const size=(width,height)=>p.setViewportSize({width,height})
  assert.equal(await p.evaluate(()=>pairs.length),34)
  assert(await p.evaluate(()=>atlas.all.every(l=>pairs.some(([a,b])=>a===l.key||b===l.key))&&pairs.every(([a,b])=>find(a)&&find(b))))
  await click('#compare')
  for(let i=0;i<34;i++)await p.selectOption('#pair',String(i))
  assert.equal(await p.locator('#split canvas').count(),2)
  await click('#close')
  await click('#teach')
  await click('#blind')
  assert.equal(await p.innerText('.point:first-child'),'A')
  await click('#auto');await click('#auto');await click('#backstep')
  await click('[data-area=w]');await click('[data-class=g]')
  await click('#advance');await click('#leave')
  assert.equal(await state(),'{}')
  await click('#layer');await click('[data-layer=grid]');await click('#close')
  assert.equal(await p.evaluate(()=>map.grid),false)
  await click('#plus');await click('#minus');await click('#fit')
  await pin('成都')
  await p.fill('#playerName','旅人01')
  await click('#passport .solid')
  assert.match(await p.innerText('.signal'),/从成都往东北方 ↗ 找/)
  await click('#hint');await pin('长安')
  await p.reload()
  assert.equal(await p.evaluate(()=>step),1)
  await pin('长安')
  assert.match(await p.innerText('#content'),/西安/)
  await click('#close')
  const before=await state()
  await click('#teach');await click('[data-area=w]');await click('#advance');await click('#leave')
  assert.equal(before,await state())
  for(const place of ['武威','敦煌','喀什'])await pin(place)
  await click('[data-answer="1"]')
  assert.equal(await p.innerText('.signal'),await p.evaluate(()=>'你选了“'+lesson.answers[1]+'”。'+lesson.why+' 再选一次。'))
  await click('[data-answer="0"]')
  assert.equal(await p.innerText('.won strong'),'★☆☆')
  await p.evaluate(()=>Object.defineProperty(navigator,'share',{value:async v=>{window.shared=v.text}}))
  await click('#share')
  assert.match(await p.evaluate(()=>window.shared),/旅人01/)
  await click('#profile');await click('#displayName');await click('#shareTotal')
  assert.doesNotMatch(await p.evaluate(()=>window.shared),/旅人01/)
  await click('#review')
  assert.equal(await p.locator('#results .entry').count(),1)
  await click('[data-filter=all]');await p.fill('#search','丝路')
  await click('[data-go=ch-6]');await click('#reset')
  await click('[data-i="4"]')
  for(const name of data[4].path)await pin(name)
  await click('[data-answer="0"]');await click('#onward')
  assert.equal(await p.evaluate(()=>lesson.key),'ch-7')
  await p.evaluate(()=>localStorage.removeItem('chrono-atlas.history.v1'))
  await p.reload()
  for(const [width,height] of [[320,640],[390,844],[768,910],[840,630],[1366,810]]){
   await size(width,height)
   const issues=await p.evaluate(()=>{
    const out=[]
    for(const l of atlas.all){
     openLesson(l,true)
     const buttons=[...document.querySelectorAll('.point')]
     if(document.documentElement.scrollWidth>innerWidth)out.push(l.key+' overflow')
     const rects=buttons.map(b=>b.getBoundingClientRect())
     for(const [i,r] of rects.entries()){
      if(!r.width||!r.height)out.push(l.key+' hidden '+buttons[i].textContent)
      if(rects.slice(i+1).some(s=>s.right>r.left&&s.left<r.right&&s.bottom>r.top&&s.top<r.bottom))out.push(l.key+' overlap')
     }
    }
    return out
   })
   assert.deepEqual(issues,[],String(width)+' '+issues.join(','))
  }
  await click('[data-area=c]');await click('[data-class=h]')
  await click('[data-i="0"]')
  for(const [i,l] of data.entries()){
   if(i===16||i===48)await size(360,740)
   if(i===32)await size(1180,720)
   assert.equal(await p.evaluate(()=>lesson.key),l.key)
   for(const name of l.path)await pin(name)
   await click('[data-answer="0"]')
   assert.equal(await p.innerText('.won strong'),'★★★',l.key)
   if(i%16===15)console.log(l.track,'16/16')
   if(i===63)assert.match(await p.innerText('.won'),/四条路线全部通关/)
   await click('#onward')
  }
  assert.match(await p.innerText('#who'),/64 \/ 64/)
  assert.match(await p.innerText('#review'),/0/)
  assert.equal(await p.innerText('#score'),'192')
  if(hub){
   await p.goto(base+'/')
   const scores=await p.locator('[data-project=chrono-atlas] .score').allTextContents()
   assert.deepEqual(scores,['★ 96 / 96','★ 96 / 96'])
  }else{
   for(const subject of ['history','geography']){
    await p.goto(base+'/chrono-atlas/'+subject+'/')
    assert.equal(await p.evaluate(()=>lesson.subject),subject)
    await click('.brand')
    assert.equal(await p.innerText('#modalTitle'),'关卡目录')
   }
  }
  assert.deepEqual(errors,[])
  console.log('64 关全通、192 星、错题复习、存档恢复、课堂隔离与五种屏幕尺寸通过')
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
