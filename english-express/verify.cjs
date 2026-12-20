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
