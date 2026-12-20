// A level is a closed walk through every active tile. Connector codes run clockwise from north.
const loops=[
 [3,[0,1,2,5,8,7,6,3]],
 [4,[0,1,2,3,7,11,10,6,5,9,8,4]],
 [4,[0,1,5,6,2,3,7,11,15,14,13,12,8,4]],
 [4,[0,1,2,3,7,6,5,9,10,11,15,14,13,12,8,4]],
 [5,[0,1,2,3,4,9,8,7,6,11,12,13,14,19,24,23,18,17,22,21,20,15,10,5]]
]
const dirs=[-1,0,1,0],dxs=[0,1,0,-1]
function wireInit(){
 const [n,loop]=loops[arc.round-1]
 arc.n=n
 arc.blocks=Array.from({length:n*n},(_,j)=>{
 const k=loop.indexOf(j)
 if(k<0)return null
 const sides=[loop[(k+loop.length-1)%loop.length],loop[(k+1)%loop.length]].map(a=>[-n,1,n,-1].indexOf(a-j))
 const straight=(sides[0]+2)%4===sides[1]
 return {sides,straight,turn:pickN(straight?2:4)}
 })
 const straight=loop.filter(j=>arc.blocks[j].straight)
 arc.source=straight[0];arc.bulb=straight[Math.floor(straight.length/2)]
 if(wireTrace().ok)arc.blocks[0].turn++
 drawWire()
}
function wireTrace(){
 const {n,blocks,source}=arc
 const seen=new Set([source]),queue=[source]
 const sides=j=>blocks[j].sides.map(d=>(d+blocks[j].turn)%4)
 let complete=true
 while(queue.length){
 const j=queue.pop()
 for(const d of sides(j)){
 const x=j%n+dxs[d],y=Math.floor(j/n)+dirs[d],k=y*n+x
 if(x<0||x>=n||!blocks[k]||!sides(k).includes((d+2)%4)){complete=false;continue}
 if(!seen.has(k)){seen.add(k);queue.push(k)}
 }
 }
 return {seen,ok:complete&&seen.size===blocks.filter(Boolean).length}
}
function drawWire(){
 const {n,source,blocks,moves}=arc,{seen,ok}=wireTrace()
 let tiles=blocks.map((b,i)=>{
 if(!b)return '<div></div>'
 const color=ok?'#078c65':seen.has(i)?'#007fce':'#7892a3'
 let img=b.sides.map(d=>line(50,50,50+dxs[d]*50,50+dirs[d]*50,color,8)).join('')
 if(i===source)img+=group(50,50,box(-12,-22,24,44,W,0,'none')+line(-7,-24,-7,24,D,5)+line(7,-14,7,14,D,7)+label(-21,-12,'+',D,20),b.sides[0]%2?0:90)
 if(i===arc.bulb)img+=bulb(50,50,ok)
 return button('<svg viewBox="0 0 100 100">'+group(50,50,group(-50,-50,img),b.turn*90)+'</svg>','turnBlock('+i+')','','旋转'+(i===source?'电池':i===arc.bulb?'灯泡':'导线')+' '+i)
 }).join('')
 arcDraw(tileGrid(tiles,n,'wires'),'已连接 '+seen.size+' / '+blocks.filter(Boolean).length+' 块 · 旋转 '+moves+' 次')
 if(ok)arcWin('回路闭合，灯塔亮了！')
}
function turnBlock(i){
 if(arc.done)return
 const b=arc.blocks[i]
 b.turn++;arc.moves++
 b.spins=(b.spins||0)+1
 if(b.spins%(b.straight?2:4)===0)arc.penalty+=b.straight?4:8
 drawWire()
}
