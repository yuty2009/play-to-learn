const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({channel:'chrome',headless:true})
try{
const p=await b.newPage({viewport:{width:1366,height:810},hasTouch:true}),errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log(e)})
p.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})

const size=(width,height)=>p.setViewportSize({width,height}),ev=(fn,...args)=>p.evaluate(fn,...args)
await p.emulateMedia({reducedMotion:'reduce'})
p.setDefaultTimeout(5000)
// Use an isolated browser context and fulfill requests from the published files.
const root='https://games.test/play-to-learn/science-isles/'
const baseDir=__dirname+'/'
await p.route(root+'**',route=>{
 const pathname=decodeURIComponent(new URL(route.request().url()).pathname.slice('/play-to-learn/science-isles/'.length))
 if(pathname.includes('..')||!/^[\w./\-\u4e00-\u9fff]*$/.test(pathname))throw Error('invalid path')
 return route.fulfill({path:baseDir+pathname+(!pathname||pathname.endsWith('/')?'index.html':'')})
})
await p.goto(root)
const origin='https://yuty2009.github.io/play-to-learn/science-isles/'
assert.equal(await p.locator('.starLink').getAttribute('href'),'https://github.com/yuty2009/play-to-learn')
const downloads=p.locator('article .small')
assert.equal(await downloads.count(),3)
for(const a of await downloads.all()){
 assert.equal(await a.getAttribute('href'),'https://github.com/yuty2009/play-to-learn')
 assert.equal(await a.getAttribute('download'),null)
 assert.equal(await a.getAttribute('target'),'_blank')
}
await p.tap('button.share')
assert.equal(await p.locator('#link').getAttribute('href'),origin)
await p.tap('.close')
async function checkShare(name,len){
 const snapshot=await ev(()=>localStorage.getItem(key))
 await p.tap('#sheet .shareScore')
 await p.waitForSelector('#sharing .report[src]')
 const expected=origin+name+'/#score='+len*3+'-'+len
 const withName=expected+'&name='+encodeURIComponent('星空水獭')
 assert.equal(await p.inputValue('#sharing input[type=text]'),withName)
 await p.tap('.shareName input')
 await p.waitForSelector('#sharing .report[src]')
 assert.equal(await p.inputValue('#sharing input[type=text]'),expected)
 await ev(()=>document.querySelector('.report').decode())
 assert.equal(await ev(()=>document.querySelector('.report').naturalWidth),1000)
 await p.tap('.shareName input')
 await p.waitForSelector('#sharing .report[src]')
 assert.equal(await p.inputValue('#sharing input[type=text]'),withName)
 await p.tap('#sharing header button')
 assert(await p.isVisible('#sheet[open]'))
 assert.equal(await ev(()=>localStorage.getItem(key)),snapshot)
}

let id
// Move through the visible controls, matching quiz text against the authored key.
// Model search tests whether each numerical task can be completed from the interface.
for(const [ix,name,len] of [[0,'physics',92],[1,'chemistry',47],[2,'biology',72]]){
 await size(375,812)
 await p.locator('.play').nth(ix).tap()
 await p.waitForSelector('.launch')
 if(!ix){
  await p.fill('#playerName','  ')
  await p.tap('#passport [type=submit]')
  assert(await p.innerText('#nameError'))
  await p.fill('#playerName','星空水獭')
  await p.tap('#passport [type=submit]')
  await p.waitForSelector('#passport',{state:'detached'})
 }
 const user=await ev(()=>JSON.parse(localStorage.getItem('play-to-learn.player.v1')))
 assert.equal(user.name,'星空水獭')
 if(ix===0)id=user.id
 assert(id&&id===user.id)
 assert.equal(await p.locator('#passport').count(),0)
 assert.equal(await ev(()=>total()),0)
 await p.tap('.launch')
 const at=await ev(()=>lessons.length)
 assert.equal(at,len)
 let stats={count:0,qs:0,clicks:0,issues:[],maxHeight:0},markers=[]
 for(let id=0;id<len;id++){
 if(id===Math.floor(len/2)){await p.reload();await p.tap('.launch')}
 if(id%6===0)await size(360,740)
 if(id%6===2)await size(1280,720)
 if(id%6===4)await size(800,1000)
 const s=await ev(id=>{
 const issue=[],init=total(),check=(v,t)=>{if(!v)throw Error('id '+id+' '+t+' '+document.querySelector('#feedback')?.textContent)}
 const $q=q=>document.querySelector(q)
 let clicks=0
 function click(x){
 const el=typeof x==='string'?$q(x):x
 check(el&&!el.disabled&&el.getClientRects().length,'click '+x)
 if(el instanceof SVGElement)el.dispatchEvent(new MouseEvent('click',{bubbles:true}))
 else el.click()
 clicks++
 }
 check(init===id*3&&current.id===id&&stage===0,'unexpected start '+current.id+' / '+stage)
 const l=current,m=model
 function audit(n){
 const w=document.documentElement.scrollWidth,h=document.documentElement.scrollHeight

 if(w>innerWidth+2)issue.push('overflow '+n+' '+innerWidth+'->'+w)
 if(h>innerHeight+80&&innerWidth>=1100)issue.push('tall '+n+':'+h)
 for(const el of document.querySelectorAll('#figure svg text')){
 const r=el.getBoundingClientRect(),s=el.closest('svg').getBoundingClientRect()
 if(r.right>s.right+2||r.left<s.left-2||r.bottom>s.bottom+3||r.top<s.top-3)issue.push('clip '+el.textContent)
 }
 if(/NaN|undefined|Infinity/.test($q('#desk').innerText)) issue.push('bad readout')
 return h
 }
 const height=audit(0)
 if(l.model==='pond'){
  const mark=i=>click('[data-animal="'+i+'"]')
  mark(0);mark(4)
  check($q('#feedback').textContent.includes('左上方')&&attempt===0,'guide to missing kind')
  check(values[0]===1 && document.querySelectorAll('.tagged').length===2,'same species counted twice')
  click('#proceed button')
  check(!cleared,'incomplete set')
  click('[onclick="resetLab()"]')
  check(values[0]===0&&!$q('.tagged'),'restart')
  for(const i of [5,2,3,1,6,4])mark(i)
  check(cleared&&values[0]===5&&document.querySelectorAll('.tagged').length===7,'unique species')
  audit('pond')
 }else if(m.tiles){
 for(let i=0;i<m.tiles.length;i++){
 if(!m.order)click('[onclick="selectLeft('+i+')"]')
 click('[onclick="pickTile('+i+')"]')
 }
 if(m.order)click('#proceed button')
 }else{
 function solve(a=[]){
 const c=m.controls[a.length]
 if(!c)return m.run(...a)[2]?a:null
 for(let n=c.options?0:c.min;n<=(c.options?c.options.length-1:c.max)+1e-6;n+=c.step||1){
 const found=solve([...a,+n.toFixed(5)])
 if(found)return found
 }}
 click('#proceed button')
 check(!cleared&&attempt===1&&$q('#feedback').textContent,'initial failure must guide')
 const x=solve()
 check(x,'no solution')
 x.forEach((v,i)=>{
 if(m.controls[i].options){click(document.querySelectorAll('.p'+i)[v])}
 else{let el=$q('#v'+i);el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));clicks++}
 })
 audit('solved')
 click('#proceed button')
 }
 check(stars(l)===1&&cleared,'task failed')
 for(let j=1;j<=2;j++){
 click('#proceed button')
 audit(j)
 check(stage===j,'incorrect stage')
 const wrong=Array.from(document.querySelectorAll('.quiz button')).find(el=>el.querySelector('span').textContent===l.qs[j-1][2])
 click(wrong);click('#proceed button')
 check(!cleared&&wrong.disabled&&stars(l)===j&&$q('#feedback').textContent.includes(l.qs[j-1][4]),'wrong option and explanation '+j)
 const choice=Array.from(document.querySelectorAll('.quiz button')).find(el=>el.querySelector('span').textContent===l.qs[j-1][1])
 click(choice);click('#proceed button')
 check(cleared&&stars(l)===j+1,'quiz '+j)
 }
 click('#proceed button')
 check(modal.open&&total()===init+3,'finish')
 const review=modal.querySelector('.recall details')
 check(review&&!review.open,'reflection initially closed')
 click('.recall summary')
 check(review.open&&review.textContent.includes(l.note)&&review.textContent.includes(reflections[l.code][1]),'reflection answer')
 const heading=modal.querySelector('h2').textContent
 if(id<lessons.length-1)click('#sheet .row .gold')
 return {code:l.code,issues:[...new Set(issue)],clicks,height,heading}
 },id)
 stats.count++;stats.qs+=2;stats.clicks+=s.clicks;stats.maxHeight=Math.max(stats.maxHeight,s.height)
 if(s.issues.length)stats.issues.push(s.code+' '+s.issues.join(','))
 if(s.heading.includes('勋章'))markers.push(s.code)
 }
 console.log(name,JSON.stringify(stats),markers,await p.innerText('dialog h2'))
 await checkShare(name,len)
 await p.reload()
 assert.equal(await ev(()=>total()),3*len)
 assert.deepEqual(stats.issues,[])
 await p.tap('nav button:last-child')
 await p.tap('.diplomaBtn')
 assert((await p.innerText('.diploma')).includes(String(len*3)))
 assert((await p.innerText('.diploma')).includes('星空水獭'))
 await checkShare(name,len)
 await p.tap('#sheet header button')
 const before=await ev(()=>localStorage.getItem(key))
 await p.goto(root+name+'/#score=3-1&name='+encodeURIComponent('好奇海豚'))
 await p.waitForSelector('.report[src]')
 assert.equal(await p.innerText('#shareHeading'),'好奇海豚的成绩单')
 assert.equal(await ev(()=>player.name),'星空水獭')
 await p.tap('#sharing header button')
 await p.goto(root+name+'/#score=3-1')
 await p.waitForSelector('#sharing .report[src]')
 assert((await p.locator('.report').getAttribute('alt')).includes('3 / '+len*3))
 assert.equal(await ev(()=>localStorage.getItem(key)),before)
 await p.tap('#sharing header button')
 await p.tap('a.logo');await p.waitForSelector('.games')
}
assert.deepEqual(errors,[]);console.log('all passed')
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
