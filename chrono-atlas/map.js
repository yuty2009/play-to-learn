'use strict'
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const locText=([x,y])=>Math.abs(y).toFixed(1)+'°'+(y<0?'S':'N')+'  '+Math.abs(x).toFixed(1)+'°'+(x<0?'W':'E')

const water=rivers.map(([rank,name,xy])=>{
 const x=[],y=[]
 for(let i=0;i<xy.length;i+=2){x.push(xy[i]);y.push(xy[i+1])}
 return {rank,xy,left:Math.min(...x),right:Math.max(...x),bottom:Math.min(...y),top:Math.max(...y)}
})
class AtlasMap {
 constructor(element){
  this.el=element;this.canvas=element.querySelector('canvas')
  this.ctx=this.canvas.getContext('2d')
  this.layer=element.querySelector('.pins')
  this.pointers=new Map()
  // Both resolutions cover the same extent. Swapping rasters keeps the current zoom and route.
  this.img=new Image()
  const detail=new Image()
  const loadDetail=()=>{
   detail.onload=()=>{this.img=detail;this.draw()}
   detail.onerror=()=>{
    if(!this.img.naturalWidth)element.querySelector('.mapNote').textContent='底图加载失败，请刷新页面'
   }
   detail.fetchPriority='low'
   detail.src='earth.webp'
  }
  this.img.onload=()=>this.draw()
  this.img.fetchPriority='high'
  this.img.src='earth-small.webp'
  if(document.readyState==='complete')loadDetail()
  else window.addEventListener('load',loadDetail,{once:true})
  this.showWater=true;this.names=true;this.grid=true
  this.center=[100,35];this.z=10;this.items=[]
  this.resize=new ResizeObserver(()=>{if(this.spec)this.fit()})
  this.resize.observe(element)
  this.initEvents()
 }
 set(spec,fit=true){
  this.spec=spec
  this.items=spec.items.map(p=>({...p,ll:places[p.name]}))
  this.layer.replaceChildren()
  this.items.forEach((p,i)=>{
   const b=document.createElement('button')
   b.className='point '+(p.kind||'')
   b.ariaLabel=this.names?p.title||p.name:'地点 '+(i+1)
   b.textContent=this.names?p.title||p.name:String.fromCharCode(65+i)
   if(p.num)b.dataset.step=p.num
   b.onclick=()=>spec.click(p.name,i)
   this.layer.append(b);p.el=b
  })
  if(fit)this.fit();else this.draw()
 }
 fit(){
  const w=this.el.clientWidth,h=this.el.clientHeight
  if(!this.spec||!w||!h)return
  this.w=w;this.h=h
  const d=Math.min(2,window.devicePixelRatio||1)
  this.canvas.width=Math.round(w*d);this.canvas.height=Math.round(h*d);this.ctx.setTransform(d,0,0,d,0,0)
  let extent=this.spec.extent||this.items.map(p=>p.ll)
  const xs=extent.map(p=>p[0]),ys=extent.map(p=>p[1])
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys)
  this.center=[(x0+x1)/2,(y0+y1)/2]
  this.z=Math.min((w-Math.min(170,w*.31))/Math.max(8,x1-x0),(h-Math.min(146,h*.41))/Math.max(6,y1-y0),45)
  this.center[1]+=9/this.z
  this.constrain();this.draw()
 }
 constrain(){
  this.z=clamp(this.z,Math.min(this.w/360,this.h/180),110)
  const dx=this.w/2/this.z,dy=this.h/2/this.z
  this.center[0]=dx>=180?0:clamp(this.center[0],-180+dx*.67,180-dx*.67)
  this.center[1]=dy>90?0:clamp(this.center[1],-90+dy*.66,90-dy*.66)
 }
 xy([x,y]){
  return [(x-this.center[0])*this.z+this.w/2,(this.center[1]-y)*this.z+this.h/2]
 }
 geo(x,y){return [this.center[0]+(x-this.w/2)/this.z,this.center[1]-(y-this.h/2)/this.z]}
 zoom(factor,x=this.w/2,y=this.h/2){
  const anchor=this.geo(x,y)
  this.z*=factor;this.constrain()
  const after=this.geo(x,y)
  this.center[0]+=anchor[0]-after[0];this.center[1]+=anchor[1]-after[1]
  this.constrain();this.draw()
 }
 initEvents(){
  const a=this.canvas
  a.addEventListener('wheel',e=>{
   e.preventDefault();this.zoom(Math.exp(-clamp(e.deltaY,-140,140)*.0027),e.offsetX,e.offsetY)
  },{passive:false})
  a.onpointerdown=e=>{
   a.setPointerCapture(e.pointerId);this.pointers.set(e.pointerId,[e.clientX,e.clientY])
   a.classList.add('moving')
  }
  a.onpointermove=e=>{
   const p=this.pointers.get(e.pointerId)
   if(!p)return
   const other=[...this.pointers].find(([i])=>i!==e.pointerId)?.[1]
   const dx=e.clientX-p[0],dy=e.clientY-p[1]
   if(other){
    const r=Math.hypot(other[0]-p[0],other[1]-p[1])
    if(r>1)this.z*=Math.hypot(other[0]-e.clientX,other[1]-e.clientY)/r
   }
   this.center[0]-=dx/this.z/(other?2:1);this.center[1]+=dy/this.z/(other?2:1)
   this.pointers.set(e.pointerId,[e.clientX,e.clientY])
   this.constrain();this.request()
  }
  a.onlostpointercapture=a.onpointercancel=a.onpointerup=e=>{this.pointers.delete(e.pointerId);if(!this.pointers.size)a.classList.remove('moving')}
  a.onkeydown=e=>{
   const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key]
   if(!delta)return
   e.preventDefault()
   this.center=this.center.map((v,i)=>v+delta[i]*55/this.z)
   this.constrain();this.draw()
  }
 }
 request(){
  if(!this.wait)this.wait=requestAnimationFrame(()=>{this.wait=0;this.draw()})
 }
 draw(){
  if(!this.w||!this.spec)return
  const c=this.ctx,z=this.z,w=this.w,h=this.h
  const [x,y]=this.xy([-180,90])
  c.fillStyle='#89b7c3';c.fillRect(0,0,w,h)
  if(this.img.naturalWidth){
   c.drawImage(this.img,x,y,360*z,180*z)
  }
  const [west,north]=this.geo(0,0),[east,south]=this.geo(w,h)
  const grad=c.createLinearGradient(0,0,w,h)
  grad.addColorStop(0,'#edb44f25');grad.addColorStop(.55,'#f6e5af16');grad.addColorStop(1,'#20646e1a')
  c.fillStyle=grad;c.fillRect(0,0,w,h)
  if(this.grid){
   const step=[1,2,5,10,15,30,45,60,90].find(v=>v*z>=88)||90
   c.font='11px Georgia';c.fillStyle='#173c4eab'
   for(let i=-180;i<=180;i+=step){
    const u=this.xy([i,0])[0];if(u<0||u>w)continue
    c.fillStyle='#24484c2e';c.fillRect(u,0,.9,h)
    c.fillStyle='#153b47b8';c.fillText(Math.abs(i)+'°'+(i<0?'W':i?'E':''),u+4,h-9)
   }
   for(let i=0;i<=90;i+=step){
    for(const v of (i?[-i,i]:[0])){
     const u=this.xy([0,v])[1];if(u<0||u>h)continue
     c.fillStyle=i?'#24484c2c':'#b051359c';c.fillRect(0,u,w,i?.9:1.6)
     c.fillStyle='#153b47b8';c.fillText(Math.abs(v)+'°'+(v<0?'S':v?'N':''),5,u-4)
    }
   }
  }
  if(this.showWater){
   c.save();c.beginPath()
   for(const r of water){
    if(r.right<west||r.left>east||r.top<south||r.bottom>north||r.rank>Math.min(6,1+z*.55))continue
    const q=r.xy;c.moveTo(x+(180+q[0])*z,y+(90-q[1])*z)
    for(let i=2;i<q.length;i+=2)c.lineTo(x+(180+q[i])*z,y+(90-q[i+1])*z)
   }
   c.strokeStyle='#267798b3';c.lineWidth=clamp(.65+z*.035,.8,2.6);c.stroke();c.restore()
  }
  this.route(c)
  const occupied=this.layout()
  if(this.names){
   c.save()
   c.textAlign='center';c.font='bold '+(w<500?12:15)+'px KaiTi,serif'
   for(const [i,[name,lon,lat]] of labels.entries()){
    if((i<21&&z<6)||(i>=21&&z>8)||this.items.some(p=>p.name===name))continue
    const [u,v]=this.xy([lon,lat]),l=c.measureText(name).width/2+10
    if(u<l||u>w-l||v<77||v>h-46||occupied.some(b=>b.x<u+l&&b.x+b.w>u-l&&b.y<v+12&&b.y+b.h>v-24))continue
    c.lineWidth=3;c.strokeStyle='#fffbe4aa';c.strokeText(name,u,v)
    c.fillStyle='#244b51af';c.fillText(name,u,v)
    occupied.push({x:u-l,y:v-18,w:2*l,h:25})
   }
   c.restore()
  }
 }
 route(c){
  const s=this.spec,n=s.done||0
  if(n<2||['对读','史事','水系','行军'].includes(s.lesson.type))return
  const route=s.lesson.path.slice(0,n)
  const nodes=[places[route[0]]]
  for(let i=1;i<route.length;i++){
   const a=route[i-1],b=route[i]
   nodes.push(...(bends[a+' '+b]||[]),places[b])
  }
  if(s.lesson.key==='wh-10'&&n===route.length&&n===4){
   nodes.push([15,-36],[5,-30],[-8,-12],[-22,2],[-26,20],[-10,36],nodes[0])
  }
  c.save();c.beginPath()
  for(let i=0;i<nodes.length;i++){
   const p=nodes[i],q=nodes[i-1]
   if(!i)c.moveTo(...this.xy(p))
   else if(Math.abs(p[0]-q[0])>180){
    const edge=q[0]<0?-180:180
    c.lineTo(...this.xy([edge,q[1]]));c.moveTo(...this.xy([-edge,q[1]]))
    c.lineTo(...this.xy(p))
   }else c.lineTo(...this.xy(p))
  }
  c.strokeStyle='#fff6cd';c.lineWidth=6;c.lineJoin='round';c.stroke()
  c.strokeStyle='#ad3b24';c.lineWidth=3.2;c.setLineDash([9,5]);c.stroke();c.restore()
 }
 layout(){
  const c=this.ctx,w=this.w,h=this.h
  const boxes=[{x:0,y:0,w,h:55},{x:w-57,y:h-164,w:57,h:164},{x:0,y:h-41,w:204,h:41}]
  const active=[]
  for(const p of this.items){
   const [x,y]=this.xy(p.ll)
   p.el.hidden=x<0||x>w||y<0||y>h
   if(!p.el.hidden){
    active.push({...p,x,y,w:p.el.offsetWidth,h:p.el.offsetHeight})
    boxes.push({x:x-7,y:y-7,w:14,h:14})
   }
  }
  active.sort((a,b)=>a.y-b.y)
  for(const p of active){
   let best=Infinity,rect
   for(let r=0;r<Math.max(h,w);r+=16){
    for(let j=0;j<16;j++){
     const a=j*Math.PI/8
     const x=clamp(p.x+Math.sin(a)*(r+p.w/2+13)-p.w/2,4,w-p.w-4)
     const y=clamp(p.y-Math.cos(a)*(r+p.h/2+13)-p.h/2,4,h-p.h-20)
     let penalty=0
     for(const b of boxes){
      const dx=Math.min(x+p.w+4,b.x+b.w)-Math.max(x-4,b.x)
      const dy=Math.min(y+p.h+4,b.y+b.h)-Math.max(y-4,b.y)
      if(dx>0&&dy>0)penalty+=dx*dy*(b.w===14?0.7:20)
     }
     const score=penalty+Math.hypot(x+p.w/2-p.x,y+p.h/2-p.y)+j*.22
     if(score<best){best=score;rect={x,y,w:p.w,h:p.h}}
    }
    if(best<r+40)break
   }
   boxes.push(rect);p.el.style.left=rect.x+'px';p.el.style.top=rect.y+'px'
   c.beginPath();c.moveTo(p.x,p.y);c.lineTo(rect.x+p.w/2,rect.y+p.h/2)
   c.strokeStyle='#fff9e3';c.lineWidth=3;c.stroke();c.strokeStyle='#283d40';c.lineWidth=1.6;c.stroke()
  }
  for(const p of active){
   c.beginPath();c.arc(p.x,p.y,6,0,Math.PI*2);c.fillStyle='#fff7d7';c.fill()
   c.lineWidth=1.5;c.strokeStyle='#163742';c.stroke()
   c.beginPath();c.arc(p.x,p.y,3.7,0,Math.PI*2);c.fillStyle=p.num?'#c74721':'#165865';c.fill()
  }
  return boxes
 }
}
