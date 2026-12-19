const islands=[
 ['云瓶岛','空气与实验',[1,2],18,35,'#128b81','实验先锋'],
 ['微粒泉','微观世界与水',[3,4],50,35,'#347ac4','分子侦探'],
 ['熔岩城','化学计量、碳和能源',[5,6,7],82,35,'#d45832','反应大师'],
 ['晶矿谷','金属与溶液',[8,9],18,69,'#7950bc','晶体工匠'],
 ['绯花园','酸、碱、盐',[10],50,69,'#ca4281','鉴定专家'],
 ['森光港','化学与社会',[11],82,69,'#32874e','绿色先驱']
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
 lessons.push({id:lessons.length,code:ch+'.'+(++k),ch,k,book,name,model,note,qs,island,practice:name.startsWith('实践'),experiment:name.startsWith('实验')})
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
