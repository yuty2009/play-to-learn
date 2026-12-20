// Regenerate the curriculum table from the same sources as the web game.
const fs=require('node:fs'),path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const vm=require('node:vm'),ctx=vm.createContext({})
for(const [,src] of read('source.html').matchAll(/<script src="([^"]+)"/g)){
 if(src==='icons.js')break
 vm.runInContext(read(src),ctx)
}
const {lessons,chapters,task,islands}=vm.runInContext('({lessons,chapters,task,islands})',ctx)
const lines=['# 化学奇境 · 教材与关卡对照','','按人教版九年级上下册单元顺序组织，编号是单元内的游戏顺序，实验和实践另标教材活动号。绪言为独立的材料选择任务。']
for(const l of lessons){
 if(l.k===1)lines.push('','## '+l.book+' · 第 '+l.ch+' 单元　'+chapters[l.ch],'','| 关卡 | 内容 | 地图 | 任务 |','|---|---|---|---|')
 const t=task(l)
 lines.push('| '+l.code+' | '+l.name+' | '+islands[l.island][0]+' | '+(t.tiles?t.goal:t.title)+' |')
}
fs.writeFileSync(path.join(__dirname,'关卡对照表.md'),lines.join('\n')+'\n')
