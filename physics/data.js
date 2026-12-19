const islands=[
 ['启航岛','运动与测量',[1,6],14.7,67,'#219865','探路先锋'],
 ['回声谷','声现象',[2],25.5,32.7,'#ca7537','音波使者'],
 ['冰火岛','物态与热学',[3,13,14],44.2,70,'#dd573a','热能大师'],
 ['星光岛','光学',[4,5],53.3,35.8,'#975ed5','追光者'],
 ['齿轮港','力与机械',[7,8,9,10,11,12],79.6,69.5,'#317ace','机械大师'],
 ['雷霆岛','电磁与能源',[15,16,17,18,19,20,21,22],85,34,'#5160c0','雷电领航员']
]
const lessons=[],chapters=[]
function addBook(book,data){
 const lines=data.trim().split('\n').map(s=>s.trim())
 let ch,k
 while(lines.length){
 const s=lines.shift()
 if(s.startsWith('#')){
 const i=s.indexOf(' ')
 ch=Number(s.slice(1,i)); chapters[ch]=s.slice(i+1);k=0
 continue
 }
 const [name,model,note]=s.split('|')
 const qs=[lines.shift().split('|'),lines.shift().split('|')]
 const island=islands.findIndex(a=>a[2].includes(ch))
 lessons.push({id:lessons.length,code:ch+'.'+(++k),ch,k,book,name,model,note,qs,island,practice:['2.5','3.5','5.5','9.4','10.4','12.2','14.4','16.5','18.3','19.3','20.5','22.3'].includes(ch+'.'+k)})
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
 const tiles=parts.map(s=>s.split('='))
 return {title:order?'重排工序':'配对解谜',goal,tiles,order,hint:l.note}
}
