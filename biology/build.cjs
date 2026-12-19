// Regenerate the curriculum table from the same sources as the web game.
const fs=require('node:fs'),path=require('node:path')
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8')
const vm=require('node:vm'),ctx=vm.createContext({})
for(const [,src] of read('source.html').matchAll(/<script src="([^"]+)"/g)){
 if(src==='icons.js')break
 vm.runInContext(read(src),ctx)
}
const {lessons,chapters,task,islands}=vm.runInContext('({lessons,chapters,task,islands})',ctx)
const lines=['# 生命奇旅 · 教材与关卡对照','','参照人教版新版七、八年级生物学。编号是单元内关卡序号，第四单元跨七下和八上。']
for(const l of lessons){
 if(l.k===1||lessons[l.id-1].book!==l.book)lines.push('','## '+l.book+' · 第 '+l.ch+' 单元　'+chapters[l.ch],'','| 关卡 | 主题 | 内容 | 地图 | 任务 |','|---|---|---|---|---|')
 const t=task(l)
 lines.push('| '+l.code+' | '+l.topic+' | '+l.name+' | '+islands[l.island][0]+' | '+(t.tiles?t.goal:t.title)+' |')
}
fs.writeFileSync(path.join(__dirname,'关卡对照表.md'),lines.join('\n')+'\n')
