'use strict'
// Synthetic UI checks only. No child observations are collected.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const server=require('../preview.cjs')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true})
 try{
  await new Promise(r=>server.listen(0,'127.0.0.1',r))
  const base='http://127.0.0.1:'+server.address().port+'/'
  const errors=[]
  for(const [width,height] of [[320,568],[375,812],[768,1024]]){
   const p=await b.newPage({viewport:{width,height},hasTouch:true,reducedMotion:'reduce'})
   p.on('pageerror',e=>errors.push(e.message))
   p.setDefaultTimeout(5000)
   const box=s=>p.locator(s).first().boundingBox()
   const inView=async s=>{
    const r=await box(s)
    assert(r&&r.y>=-1&&r.y+r.height<=height+1,width+' '+s+' '+JSON.stringify(r))
    return Math.round(r.y+r.height)
   }
   await p.goto(base+'trial.html',{waitUntil:'networkidle'})
   assert.equal(await p.locator('#task option').count(),10)
   for(let i=0;i<10;i++){
    await p.selectOption('#task',String(i))
    assert(await p.innerText('#observe'))
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
   }
   await p.selectOption('#task','0')
   const submit=async answers=>{
    await p.evaluate(a=>{
     a.forEach((j,i)=>document.querySelectorAll('input[name=q'+i+']')[j].click())
     document.querySelector('form').requestSubmit()
    },answers)
   }
   await submit([0,0,0,0,0,3])
   await submit([0,4,1,3,2,2])
   await submit([1,0,0,1,0,0])
   const result=await p.inputValue('#summary')
   for(const part of ['首次 · 2 次','重玩 · 1 次','第一步独立做对 1/1','能复述或演示 1/2','能独立迁移 0/1','能独立迁移 1/1'])assert(result.includes(part),part)
   await p.tap('#undo')
   assert.equal(await p.innerText('#count'),'2')
   p.once('dialog',d=>d.accept())
   await p.tap('#clear')
   assert.equal(await p.innerText('#count'),'0')
   await submit([0,0,0,0,0,0])
   await p.reload()
   assert.equal(await p.innerText('#count'),'0')
   assert.equal(await p.evaluate(()=>localStorage.length+sessionStorage.length),0)
   await p.goto(base+'science-isles/biology/',{waitUntil:'networkidle'})
   await p.fill('#playerName','测试')
   await p.tap('#passport [type=submit]')
   await p.tap('.launch')
   const bounds=[]
   for(const s of ['.goal','#feedback','#figure','#read','#proceed button'])bounds.push(await inView(s))
   for(const i of [0,4])await p.tap('[data-animal="'+i+'"]')
   assert((await p.innerText('#read')).includes('1 / 5'))
   assert((await p.innerText('#feedback')).includes('左上方'))
   for(const i of [1,2,3,6])await p.tap('[data-animal="'+i+'"]')
   await inView('#proceed button')
   await p.tap('#proceed button')
   await inView('.pondReview svg')
   await p.tap('.actions .help')
   assert((await p.innerText('dialog[open]')).includes('证据'))
   await p.tap('dialog[open] .gold')
   assert.equal(await p.locator('.pondReview [tabindex]').count(),0)
   await p.locator('.quiz button').filter({hasText:'荷叶'}).tap()
   await inView('#proceed button')
   await p.tap('#proceed button')
   assert((await p.innerText('#feedback')).includes('位置'))
   await p.evaluate(()=>{window.print=()=>{};worksheet()})
   assert.equal(await p.locator('#worksheet svg').count(),1)
   assert(!(await p.innerText('#worksheet')).includes('三次尝试'))
   console.log(width,height,'目标、提示、图、记录、操作区底边',bounds)
   await p.close()
  }
  assert.deepEqual(errors,[])
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
