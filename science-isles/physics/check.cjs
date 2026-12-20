// Run with Node.js. Check every control combination and each lesson's data.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const files=[...fs.readFileSync(__dirname+'/source.html','utf8').matchAll(/src="(.*?\.js)"/g)].map(m=>m[1])
const ctx=vm.createContext({})
for(const f of files.slice(0,files.indexOf('icons.js'))) vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),ctx,{filename:f})
const {lessons,task,labs}=vm.runInContext('({lessons,task,labs})',ctx)
assert.equal(lessons.length,92)
assert.deepEqual(Array.from({length:22},(_,i)=>lessons.filter(l=>l.ch===i+1).length),[4,5,5,5,5,4,3,4,5,4,4,4,3,4,5,5,4,4,3,6,3,3])
let count=0
const reflections=vm.runInContext('reflections',ctx)
assert.equal(Object.keys(reflections).length,lessons.length)
for (const l of lessons){
 assert(reflections[l.code]?.length===2&&reflections[l.code].every(Boolean),l.code)
 assert(l.island>=0 && l.note)
 for (const q of l.qs) assert(q.length===5&&q.every(Boolean)&&new Set(q.slice(1,4)).size===3,l.code)
 const m=task(l)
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
