'use strict'
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const server=require('../preview.cjs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const base='http://127.0.0.1:'+server.address().port+'/'
  const p=await b.newPage({viewport:{width:320,height:568},hasTouch:true,reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(4500)
  const tap=s=>p.locator(s).first().tap()
  const saved=()=>p.evaluate(()=>localStorage.getItem('math-kingdom.g8a.v1'))
  await p.goto(base+'math-kingdom/junior/',{waitUntil:'networkidle'})
  await tap('[data-grade="8"]')
  await tap('#termEight')
  await p.fill('#nickname','测试')
  await tap('#passport .gold')
  assert.equal(await p.locator('[data-t8]').count(),22)
  await tap('#river8')
  await tap('#test8')
  assert.equal(await saved(),null)
  await tap('#mirror8')
  for(const [width,height,x] of [[320,568,5],[375,812,9],[1024,768,5]]){
   await p.setViewportSize({width,height})
   const best=await p.evaluate(()=>{
    const distances=[]
    for(let x=0;x<=14;x++){
     const slider=$('#riverX')
     slider.value=x
     slider.dispatchEvent(new Event('input'))
     distances.push(+$('#distance8').textContent.split('≈ ')[1].split(' ')[0])
    }
    return distances.indexOf(Math.min(...distances))
   })
   assert.equal(best,x)
   await p.locator('#riverFig').scrollIntoViewIfNeeded()
   const point=await p.evaluate(x=>{
    const c=new DOMPoint(x*32,156).matrixTransform($('#riverFig').getScreenCTM())
    return [c.x,c.y]
   },x)
   await p.touchscreen.tap(...point)
   assert.equal(await p.inputValue('#riverX'),String(x))
   await tap('#test8')
   assert((await p.innerText('#msg8')).includes('线段最短'))
   await tap('#flip8')
  }
  await tap('.back8')
  await p.setViewportSize({width:320,height:568})
  await p.evaluate(()=>{
   const check=()=>{if(inside.scrollWidth>inside.clientWidth+1||document.documentElement.scrollWidth>innerWidth+1)throw Error('页面横溢')}
   check()
   const tasks=termEight.tasks
   for(const [i,t] of tasks.entries()){
    if(new Set(t.options).size!==3)throw Error(t.id)
    for(const retry of [true,false]){
     $('[data-t8="'+i+'"]').click()
     check()
     const buttons=[...inside.querySelectorAll('.opt8')]
     if(retry)buttons.find(b=>b.textContent!==t.right).click()
     buttons.find(b=>b.textContent===t.right).click()
     check()
     if($('#next8').hidden||!$('#reason8').textContent.includes(t.why))throw Error(t.id)
     $('.back8').click()
     if($('[data-t8="'+i+'"]').classList.contains('retry')!==retry)throw Error('错题 '+t.id)
    }
   }
  })
  const results=await saved()
  assert.equal(Object.values(JSON.parse(results)).filter(v=>v==='ok').length,23)
  await tap('#close');await tap('#teach');await tap('#termEight')
  await tap('[data-t8="0"]')
  await p.evaluate(()=>[...inside.querySelectorAll('.opt8')].find(el=>el.textContent!==termEight.tasks[0].right).click())
  assert.equal(await saved(),results)
  await p.goto(base+'english-express/junior/',{waitUntil:'networkidle'})
  await tap('#line');await tap('[data-grade="8"]');await tap('#textbook')
  assert.equal(await p.inputValue('#bookTerm'),'8上沪')
  await tap('[data-lesson="8上沪U1"]');await tap('#bookPlay')
  await tap('[data-en="0"]');await tap('[data-cn="1"]')
  const progress=await p.evaluate(()=>JSON.parse(localStorage.getItem('english-express.textbook.v1')))
  assert(progress['8上沪U1'].retry&&!progress['8上U1'])
  assert.deepEqual(errors,[])
  console.log('八上同步 22 题、两条最短路线、课堂隔离、英语分版通过')
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
