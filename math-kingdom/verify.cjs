'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm')
const ctx=vm.createContext({})
for(const file of ['courses','visuals','workshops'])vm.runInContext(fs.readFileSync(__dirname+'/'+file+'.js','utf8'),ctx)
const {courses,puzzle,board}=vm.runInContext('({courses,puzzle,board})',ctx)
assert.equal(courses.length,54)
const diagrams=new Set()
for(const course of courses){
 assert(course.id>course.pre)
 const questions=new Set(),rangeAnswers=new Set()
 // a repeats every 60 seeds, b every 59 such cycles. Test each difficulty independently.
 for(let level=0;level<3;level++)for(let seed=0;seed<60*59;seed++){
  const p=puzzle(course,seed,level)
  assert(Number.isFinite(p.n)&&p.wrong.every(Number.isFinite))
  assert(!/NaN|undefined|Infinity/.test(p.ask+p.why+p.hint),course.name)
  assert(p.ask&&p.why&&p.hint&&p.tip)
  if(course.id===48&&level===2)rangeAnswers.add(p.n)
  if(course.id===47&&level===2)assert(p.ask.includes(p.fig[2]*p.fig[3]+' / (x − '+p.n+')'))
  questions.add(p.ask);diagrams.add(p.fig[0])
  const [_,a,b,c,d,e]=p.fig
  const expected=[
   ()=>a+b,()=>a-b,()=>10*a+b,()=>Math.abs(a-b),()=>a+b,()=>a,
   ()=>a*b,()=>a,()=>c,()=>a+b,()=>b,()=>a*b+c,
   ()=>2*(a+b),()=>a*b,()=>a,()=>a+c,()=>b,()=>a+0.1*b,
   ()=>b*c,()=>a*b/10,()=>a,()=>180-a-b,()=>a,()=>a+b,
   ()=>c,()=>a*c,()=>a*b,()=>a*b*.5,()=>(a+b)*c/2,()=>a*b*c,
   ()=>a*d,()=>a*c,()=>a*c,()=>6.28*a,()=>3.14*a*a,()=>3.14*a*a*b,
   ()=>a+b,()=>a-b,()=>c,()=>a+1,()=>a,()=>180-a,
   ()=>-a,()=>2*b,()=>Math.hypot(a,b),()=>a*c+b,()=>a+b,()=>[a,b,c,d,e].sort((x,y)=>x-y)[2],
   ()=>Math.max(a,b),()=>a,()=>b,()=>a*c,()=>Math.sqrt(c*c-b*b),()=>a/b*100
  ][course.id-1]()
  const inverses={9:b+1,10:b,11:b/5,13:b,14:b,15:b-a,16:b-a-c,18:10*a+b,19:(a+b)*c,20:a/10,21:180-a,23:a+b,24:b/c,25:c,26:a,27:b,28:b,29:c,30:c,31:b*d,32:b*c,33:b*c,34:a,35:3.14*a*a,36:b,38:a-b+c,40:a,41:b,42:a,43:2*Math.abs(a),44:b*b,45:b,46:c,47:a,48:Math.max(a,b,c,d,e)-Math.min(a,b,c,d,e),49:a,50:b,51:b/2,52:b*c,53:b,54:100-100*a/b}
  const answer=level===2?inverses[course.id]??expected:expected
  assert(Math.abs(answer-p.n)<1e-6,course.name+' '+p.ask)
  if(seed<60 || seed%60===0)for(const t of [0,.25,.66,1]){
   const s=board(p,t)
   assert(!/NaN|Infinity|undefined|width="-|height="-|<[^/a-z]/.test(s),course.name+' invalid figure')
  }
 }
 if(course.id===48)assert(rangeAnswers.size>1,"极差不能固定")
 assert(questions.size>4,course.name+' too few variants')
}
console.log('题目与图形参数核验通过',courses.length*60*59*3,'组，绘图类型',diagrams.size)


const example=id=>puzzle(courses[id-1],14,2)
const cargo=board(example(17),1)
assert(cargo.includes('箱')&&!cargo.includes('米'))
for(const id of [9,10,11,24,38,41,45,48,49,53,54]){
 const item=example(id)
 assert(board(item,1).split('<text').at(-1).split('>')[1].includes(String(item.n).replace('-','−')),item.ask)
}
const labs=vm.runInContext('miniLabs',ctx)
for(const lab of Object.values(labs)){
 let wins=0
 function visit(vals){
  if(vals.length===lab.knobs.length){
   assert(!/NaN|undefined|Infinity/.test(lab.draw(...vals)),lab.name)
   if(lab.win(...vals))wins++
   return
  }
  const [,min,max,,step=1]=lab.knobs[vals.length]
  for(let val=min;val<=max;val+=step)visit([...vals,val])
 }
 visit([])
 assert(wins>0,lab.name+' 没有可行解')
 assert(!lab.win(...lab.knobs.map(k=>k[3])),lab.name+' 起始状态已通关')
}
console.log('动手任务参数组合核验通过',Object.keys(labs).length,'项')
