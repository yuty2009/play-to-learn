// Regenerate the curriculum table from the same sources as the web game.
const fs=require('node:fs'),path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const vm=require('node:vm'),ctx=vm.createContext({})
for(const [,src] of read('source.html').matchAll(/<script src="([^"]+)"/g)){
 if(src==='icons.js')break
 vm.runInContext(read(src),ctx)
}
const {lessons,chapters,task,islands}=vm.runInContext('({lessons,chapters,task,islands})',ctx)
const lines=['# 物理奇航 · 教材与关卡对照','',
'从“教材目录”按节号或名称进入关卡。绪言另设“科学探索之旅”，通过测量摆的周期练习控制变量。星号 ★ 表示有跨学科实践工坊。']
for(const l of lessons){
 if(l.k===1)lines.push('','## '+l.book+' · 第 '+l.ch+' 章　'+chapters[l.ch],'','| 节号 | 课节 | 地点 | 任务 |','|---|---|---|---|')
 const t=task(l)
 lines.push('| '+l.code+' | '+l.name+(l.practice?' ★':'')+' | '+islands[l.island][0]+' | '+(t.tiles?t.goal:t.title)+' |')
}
fs.writeFileSync(path.join(__dirname,'关卡对照表.md'),lines.join('\n')+'\n')
