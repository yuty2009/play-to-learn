const assert = require('node:assert/strict')
const {chromium}=require('playwright')
const server=require('./preview.cjs')
;(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true})
  try{
    await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
    const root='http://127.0.0.1:'+server.address().port+'/'
    const page=await browser.newPage({viewport:{width:1366,height:800},hasTouch:true})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
    page.setDefaultTimeout(6000)
    await page.goto(root)
    const list=await page.evaluate(()=>projects)
    const cards=page.locator('.card')
    assert.equal(await cards.count(),list.flatMap(p=>p.games).length)
    for(const width of [320,390,768,900,1366]){
      await page.setViewportSize({width,height:810})
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&
        [...document.images].every(img=>img.naturalWidth>0)))
    }
    await page.locator('.hall').first().tap()
    await page.waitForSelector('.play')
    assert.equal(new URL(page.url()).pathname,'/science-isles/')
    await page.goBack()
    await page.waitForSelector('.card')
    await page.locator('.hall').nth(1).tap()
    await page.waitForSelector('.point')
    assert.equal(new URL(page.url()).pathname,'/chrono-atlas/')
    await page.goBack()
    await page.waitForSelector('.card')
    await page.locator('.hall').nth(2).tap()
    await page.waitForSelector('.mission')
    assert.equal(new URL(page.url()).pathname,'/math-kingdom/')
    await page.goBack()
    await page.waitForSelector('.card')
    await page.locator('.hall').nth(3).tap()
    await page.waitForSelector('#start')
    assert.equal(new URL(page.url()).pathname,'/english-express/')
    await page.goBack()
    await page.waitForSelector('.card')
    for(const project of list){
      await page.goto(root+project.folder+'/')
      assert.equal(await page.locator('.hubLink,.hub').evaluate(a=>a.href),root)
      const links=await page.locator('.nextProject').evaluateAll(items=>items.map(a=>a.href).sort())
      assert.deepEqual(links,list.filter(other=>other!==project).map(other=>root+other.folder+'/').sort())
    }
    await page.goto(root)
    let id
    for(let i=0;i<await cards.count();i++){
      await cards.nth(i).tap()
      const atlasPage=list.flatMap(p=>p.games)[i].key.startsWith('chrono-atlas.')
      const mathPage=list.flatMap(p=>p.games)[i].key.startsWith('math-kingdom.')
      const englishPage=list.flatMap(p=>p.games)[i].key.startsWith('english-express.')
      await page.waitForSelector(englishPage?'#start':mathPage?'.mission':atlasPage?'.point':'.launch')
      if(!id){
        await page.fill('#playerName','星空旅客')
        await page.tap('#passport .gold')
        await page.waitForSelector('#passport',{state:'detached'})
      }
      const user=await page.evaluate(()=>JSON.parse(localStorage.getItem('play-to-learn.player.v1')))
      if(!id)id=user.id
      assert(user.id&&id===user.id)
      if(atlasPage||mathPage||englishPage){
        await page.tap('#profile')
        assert((await page.innerText('#who')).includes(user.name))
        await page.tap('#close')
        assert.equal(await page.evaluate(isMath=>isMath?course.stage:lesson.subject,mathPage||englishPage),list.flatMap(p=>p.games)[i].folder)
      }else{
        await page.tap('.launch')
        await page.waitForSelector('#desk')
      }
      await page.goBack()
      await page.waitForSelector('.card')
      assert.equal(await page.innerText('#nickname'),'星空旅客')
    }
    assert.deepEqual(errors,[])
    console.log('导航、共享昵称及五种屏幕尺寸检查通过')
  }finally{server.close();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
