// Run with Node.js. Check every control combination and each lesson's data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const files=[...fs.readFileSync(__dirname+'/source.html','utf8').matchAll(/src="(.*?\.js)"/g)].map(m=>m[1])
const ctx=vm.createContext({})
for(const f of files.slice(0,files.indexOf('icons.js'))) vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f})
vm.runInContext(fs.readFileSync(__dirname+'/library.js','utf8'),ctx)
vm.runInContext(fs.readFileSync(__dirname+'/field.js','utf8'),ctx)
const {elementsData,parseFormula,projects}=vm.runInContext('({elementsData,parseFormula,projects})',ctx)
assert.equal(elementsData.length,118)
assert.equal(new Set(elementsData.map(a=>a.slice(4).join())).size,118)
assert(elementsData.every(a=>a[0]&&a[1]))
assert.equal(parseFormula('Al₂(SO₄)₃').O,12)
assert.throws(()=>parseFormula('Ca(OH'))
const {lessons,task,labs}=vm.runInContext('({lessons,task,labs})',ctx)
assert.equal(lessons.length,47)
assert.equal(lessons.filter(l=>l.experiment).length,8)
assert.equal(lessons.filter(l=>l.practice).length,10)
assert.equal(lessons.filter(l=>l.book==='九上').length,28)
assert.equal(lessons.filter(l=>l.book==='九下').length,19)
assert.equal(Object.keys(projects).length,18)
assert.equal(Object.keys(labs).length,40)
for(const f of ['replay.js','arcade.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx)
const {tracks,chestTask}=vm.runInContext('({tracks,chestTask})',ctx)
assert.equal(tracks.length,4)
for(let i=1;i<=11;i++)for(let n=3;n<=9;n++)assert(Number.isFinite(chestTask(i,n)[1]))
for(const f of files)new vm.Script(fs.readFileSync(__dirname+'/'+f,'utf8'),{filename:f})
assert.deepEqual(Array.from({length:11},(_,i)=>lessons.filter(l=>l.ch===i+1).length),[2,5,4,5,3,5,4,5,6,5,3])
let count=0
const reflections=vm.runInContext('reflections',ctx)
assert.equal(Object.keys(reflections).length,lessons.length)
for (const l of lessons){
 assert(reflections[l.code]?.length===2&&reflections[l.code].every(Boolean),l.code)
 assert(l.island>=0 && l.note && l.qs.length===2)
 for (const q of l.qs) assert(q.length===5&&q.every(Boolean)&&new Set(q.slice(1,4)).size===3,l.code)
 if(l.practice||l.experiment)assert(projects[l.code]);const m=task(l)
 if(m.tiles){assert(m.tiles.length>=3&&m.tiles.every(t=>t.length===(m.order?1:2)),l.code);continue}
 const start=m.controls.map(c=>c.val)
 assert(!m.run(...start)[2],l.code+' already solved')
 let win=0
 function visit(a){
 const c=m.controls[a.length]
 if(c){if(c.options)c.options.forEach((_,i)=>visit([...a,i]))
 else for(let i=c.min;i<=c.max+.00001;i+=c.step) visit([...a,+i.toFixed(5)])
 return}
 const [s,r,ok]=m.run(...a);count++
 assert(s&&r&&!/NaN|Infinity|undefined|(?:width|height)="-/.test(s+r),l.code+' '+a)
 if(ok) win++
 }
 visit([])
 assert(win,l.code+' unsolvable')
}
console.log(lessons.length+' lessons, '+Object.keys(labs).length+' models, '+count+' parameter settings checked.')
