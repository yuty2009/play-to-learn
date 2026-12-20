'use strict'
// Generate the teacher's checklist from the same data as the games.
// Default mode compares it with the checked-in edition. Use --write to refresh it.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path')
const read=file=>fs.readFileSync(path.resolve(__dirname,'..',file),'utf8').replaceAll('\r\n','\n')
function get(files,names){
 const ctx=vm.createContext({})
 for(const f of files)vm.runInContext(read(f),ctx,{filename:f})
 return vm.runInContext('({'+names+'})',ctx)
}
function report(name,columns,rows,count,help){
 assert.equal(rows.length,count,name)
 assert.equal(new Set(rows.map(row=>row[0])).size,count,name)
 const table=[columns,columns.map(()=>'---'),...rows].map(row=>{
  assert.equal(row.length,columns.length)
  return '| '+row.map(item=>{
   assert(item&&!/NaN|undefined|Infinity/.test(item),name+' '+row[0])
   return String(item).replaceAll('|','&#124;').replaceAll('<','&lt;').replaceAll('\n',' ')
  }).join(' | ')+' |'
 })
 const data=['# '+name+' · '+count+' 项','','[返回教学审校记录](README.md)','',help,'',...table,''].join('\n')
 const dest=path.join(__dirname,name+'.md')
 if(process.argv.includes('--write'))fs.writeFileSync(dest,data)
 else assert(read(dest)===data,'请同步更新 '+name)
 console.log(name,count)
}
for(const [folder,name,count] of [['biology','生物',72],['physics','物理',92],['chemistry','化学',47]]){
 const dir='science-isles/'+folder+'/'
 const files=Array.from(read(dir+'source.html').matchAll(/src="(.*?\.js)"/g),m=>m[1])
 const scripts=files.slice(0,files.indexOf('icons.js'))
 if(folder==='chemistry')scripts.push('library.js','field.js')
 const {lessons,task,reflections}=get(scripts.map(f=>dir+f),'lessons,task,reflections')
 const rows=lessons.map(l=>{
  const m=task(l)
  const [ask,why]=reflections[l.code]
  if(m.tiles)for(const key of m.order?[0]:[0,1])assert.equal(new Set(m.tiles.map(t=>t[key])).size,m.tiles.length,name+l.code)
  return [l.code+' '+l.name,m.goal,l.qs.map(q=>q[0]+' → '+q[1]).join(' / '),ask,why]
 })
 report(name,['关卡','操作目标','两道判断与参考答案','说一说','核对思路'],rows,count,'先让孩子说明做了什么、看到了什么，再问倒数第二栏的问题。最后一栏给出一种可接受的解释。')
}
const {atlas,pairs,tracks}=get(['data','china-history','world-history','china-geo','world-geo','pairs'].map(f=>'chrono-atlas/'+f+'.js'),'atlas,pairs,tracks')
const key=k=>atlas.all.find(l=>l.key===k)
report('历史地理',['路线','时间或主题','选点顺序','追问','推理依据'],atlas.all.map(l=>{
 assert.equal(l.path.length,l.steps.length)
 assert.equal(new Set(l.answers).size,3)
 assert(pairs.some(p=>p.slice(0,2).includes(l.key)))
 return [tracks[l.track].name+(l.i+1)+' '+l.title,l.when,l.path.join(' → '),l.question,l.why]
}),64,'连线表示学习次序。读图时先分清同一事件的行程、不同年代的对照和跨区域比较。')
report('地图对读',['路线组合','比较问题','课堂讨论依据'],pairs.map(([x,y,q,a])=>[key(x).title+' × '+key(y).title,q,a]),34,'对比时先说两幅图各自的时间和范围，再说相同点与不同点。')
const {courses,puzzle}=get(['math-kingdom/courses.js'],'courses,puzzle')
report('数学',['关卡','要掌握的本领','基础例题','应用例题','应用题解法'],courses.map(c=>{
 const p=puzzle(c,12),a=puzzle(c,14,2)
 return [c.id+' '+c.topic,c.goal,p.ask+' → '+p.n+p.unit,a.ask,a.why]
}),54,'表中只列两道样题。完整参数的数值校验在 math-kingdom/verify.cjs 中执行。')
const {lessons,textbookUnits,termChecks,sceneChecks}=get(['courses','textbook'].map(f=>'english-express/'+f+'.js'),'lessons,textbookUnits,termChecks,sceneChecks')
report('英语主线',['站点','听辨','对话','造句或语法','阅读依据'],lessons.map(l=>[
 l.id+' '+l.cn,l.listenQ+' → '+l.listen[0],l.talk+' → '+l.replies[0],l.gap?l.gap.replace('___',l.grammar[0]):l.sentence,l.reason
]),54,'一年级和二年级供启蒙选玩。对话列给出候选项中的合适回应，允许口头使用其他意思相同的表达。')
const syllabus=read('english-express/教材对照.md')
report('英语同步',['册次和单元','重点','换题自测','情境任务','情境题答案与依据'],textbookUnits.map(u=>{
 const t=termChecks[u.id],s=sceneChecks[u.id]
 const row=[u.part,u.title,u.words.map(w=>w.en).join(' · '),u.skill,t.question.replace('____','…')].join(' | ')
 assert(syllabus.includes('| '+row+' |'),u.id+' 应更新教材对照表')
 return [u.id+' '+u.title,u.skill,t.question+' → '+t.choices[0],s.text+' '+s.question,s.choices[0]+' '+s.why]
}),101,'按学期和单元定位。可只读英文情境让同学先听后答，再展示题干和备选项。')

// Check document arithmetic and references independently of content review.
const pages=read('教学审校/逐页核验.md')
const counts=[0,0,0,0]
const kinds=['判','做','关','缺']
const blocks=pages.split(/^## /m)
for(const m of pages.matchAll(/^\| ([^|]+?) \| (\d+)–(\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \| (\d+) \|$/gm)){
 const [,name,lo,hi,n,...nums]=m
 const section=blocks.find(b=>b.startsWith(name+'\n'))
 assert(section,name)
 const rows=[...section.matchAll(/^\| (\d+)\*? \| [^|]+ \| (判|做|关|缺) \| [^|]+ \| [^|]+ \|$/gm)]
 assert.equal(rows.length,+n,name)
 assert.equal(+hi-Number(lo)+1,+n,name)
 rows.forEach((r,i)=>assert.equal(+r[1],+lo+i,name))
 kinds.forEach((k,i)=>{
  const size=rows.filter(r=>r[2]===k).length
  assert.equal(size,+nums[i],name+k)
  counts[i]+=size
 })
}
const total=counts.reduce((a,b)=>a+b)
assert(total>0 && pages.includes('| 已核样页合计 | — | '+total+' | '+counts.join(' | ')+' |'))
assert(pages.includes((counts[0]+counts[1])+'/'+total+' 页有直接练习'))
const wordRows=pages.split('## 七上英语词卡逐项核对')[1].split('## ')[0].split('\n')
for(const u of textbookUnits.filter(u=>u.term==='7上')){
 const line=wordRows.find(row=>row.startsWith('| '+u.part+' |'))
 assert(line && u.words.every(w=>line.match(/[a-z]+/g).includes(w.en)),u.id+' 核对词卡出处')
}
console.log('核验清单页数',total,counts)

// Keep OCR-based checks separate from the earlier samples.
const eight=read('教学审校/八上核验.md')
const [english8,math8]=eight.split('\n## 数学\n')
for(const [section,ranges] of [[english8,[[2,129]]],[math8,[[1,27],[61,71],[78,96]]]]){
 const rows=[...section.matchAll(/^\| (\d+) \| (判|做|关|缺) \| [^|]+ \|$/gm)]
 const expected=ranges.flatMap(([lo,hi])=>Array.from({length:hi-lo+1},(_,i)=>lo+i))
 assert.deepEqual(rows.map(r=>+r[1]),expected)
 const numbers=[rows.length,...kinds.map(k=>rows.filter(r=>r[2]===k).length)]
 assert(eight.includes('| '+numbers.join(' | ')+' |'),'八上核验页数需同步更新')
}
for(const u of textbookUnits.filter(u=>u.term==='8上沪')){
 const row=english8.split('\n').find(s=>s.startsWith('| '+u.part+' |'))
 assert(row?.includes(u.words.map(w=>w.en).join(' · ')),u.id)
}
const {termEight}=get(['math-kingdom/term-eight.js'],'termEight')
assert.equal(termEight.tasks.length,22)
assert.equal(new Set(termEight.tasks.map(t=>t.id)).size,22)
for(const t of termEight.tasks)assert(math8.includes('| '+t.page+' | '+t.title+' | '+t.right+' |'),t.id)
console.log('八上英语文字稿 128 页、数学样页 57 页、同步题目与清单一致')
