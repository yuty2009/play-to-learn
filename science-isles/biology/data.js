const islands=[
 ['微镜湾','生物和细胞',[1],17,35,'#088464','微观侦探'],
 ['万兽林','多种多样的生物',[2],50,35,'#c76920','分类大师'],
 ['花果园','植物的生活',[3],83,35,'#548420','绿叶园丁'],
 ['心跳城','人体生理与健康',[4],17,69,'#c64f60','人体领航员'],
 ['蛙鸣泽','生物与环境',[5],50,69,'#2775b8','湿地守卫'],
 ['化石谷','生命的延续和发展',[6],83,69,'#8053ab','生命史学家']
]
const lessons=[],chapters=[, ...islands.map(a=>a[1])]
function addBook(book,data){
 let ch,topic
 const lines=data.trim().split('\n').map(s=>s.trim()).filter(Boolean)
 while(lines.length){
 const s=lines.shift()
 if(s.startsWith('#')){ch=+s[1];topic=s.slice(2);continue}
 const [name,model,note]=s.split('|'),k=1+lessons.filter(l=>l.ch===ch).length
 const qs=[lines.shift().split('|'),lines.shift().split('|')]
 lessons.push({id:lessons.length,k,ch,topic,name,model,note,qs,book,island:ch-1,code:ch+'.'+k,practice:name.startsWith('实践')})
 }
}
function shuffle(src){
 const a=[...src]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function task(l){
 if(labs[l.model])return labs[l.model]
 const order=l.model.startsWith('!')
 const [goal,...parts]=l.model.slice(1).split('/')
 const tiles=parts.map(s=>s.split('＝'))
 return {title:order?'重排工序':'配对解谜',goal,tiles,order,hint:l.note}
}
