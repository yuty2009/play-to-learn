'use strict'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {lessons,itinerary,alphabet,grammarTitles}=vm.runInNewContext(fs.readFileSync(__dirname+'/courses.js','utf8')+'\n;({lessons,itinerary,alphabet,grammarTitles})')
assert.equal(lessons.length,54)
assert.equal(alphabet.map(a=>a.letter).join(''),'ABCDEFGHIJKLMNOPQRSTUVWXYZ')
assert.equal(grammarTitles.length,18)
let tasks=0,words=0
for(const c of lessons){
 const title=c.id+' '+c.name
 assert.equal(c.g,Math.ceil(c.id/6))
 assert.equal(c.idx,c.id-1-(c.g<7?0:36))
 assert(c.clues.every(part=>part.length&&c.text.includes(part))&&c.reason,title)
 assert.equal(c.words.length,3,title)
 assert.equal(new Set(c.words.map(w=>w.zh)).size,3,title)
 assert.equal(new Set(c.words.map(w=>w.en)).size,3,title)
 for(const w of c.words){
  assert(/^[a-z]+$/.test(w.en)&&w.zh&&w.icon,title)
  words++
 }
 assert(c.name&&c.cn&&c.sentence&&c.translation&&c.hear&&c.listenQ&&c.talk&&c.text&&c.readQ&&c.note,title)
 assert(c.sentence.split(' ').length>1,title)
 assert.equal(!!c.gap,c.g>6,title)
 if(c.gap)assert.equal(c.gap.split('___').length,2,title)
 for(const a of [c.listen,c.answers,c.replies,...(c.gap?[c.grammar]:[])]){
  assert.equal(a.length,3,title)
  assert(a.every(t=>t&&t.trim()===t))
  assert.equal(new Set(a).size,3,title)
 }
 tasks+=itinerary(c).length
}
assert.equal(tasks,342)
console.log('题库结构检查通过',lessons.length,'站',words,'张词卡',tasks,'项任务')

const {textbookUnits:units,termChecks,sceneChecks}=vm.runInNewContext(fs.readFileSync(__dirname+'/textbook.js','utf8')+'\n;({textbookUnits,termChecks,sceneChecks})')
const counts={'3上':6,'3下':6,'4上':6,'4下':6,'5上':6,'5下':6,'6上':6,'6下':4,'7上':10,'7下':8,'8上':8,'8上沪':8,'8下':8,'9上':8,'9下':5}
assert.equal(units.length,101)
assert.equal(new Set(units.map(u=>u.id)).size,101)
assert.equal(Object.keys(termChecks).length,101)
for(const [term,n] of Object.entries(counts))assert.equal(units.filter(u=>u.term===term).length,n,term)
assert.equal(Object.keys(sceneChecks).length,units.length)
assert.equal(new Set(Object.values(sceneChecks).map(l=>l.text)).size,units.length)
for(const u of units){
 assert.equal(u.words.length,4,u.id)
 for(const key of ['en','cn'])assert.equal(new Set(u.words.map(w=>w[key])).size,4,u.id)
 assert(u.words.every(w=>/^[a-z]+$/.test(w.en)&&w.cn.trim()),u.id)
 assert(u.zh&&u.sentence&&u.skill&&u.title,u.id)
 assert.equal(u.question.replace('____',u.choices[0]),u.sentence,u.id)
 const transfer=termChecks[u.id]
 assert(sceneChecks[u.id]?.text,u.id)
 for(const item of [u,transfer,sceneChecks[u.id]]){
  assert(item.why&&item.question&&item.choices.every(s=>s.trim()===s&&s),u.id)
  assert.equal(item.choices.length,3,u.id)
  assert.equal(new Set(item.choices).size,3,u.id)
 }
 assert.notEqual(u.question,transfer.question,u.id)
}
console.log('课本同步',units.length,'个单元',new Set(units.flatMap(u=>u.words.map(w=>w.en))).size,'个不同词形',Object.keys(termChecks).length,'道自测')
