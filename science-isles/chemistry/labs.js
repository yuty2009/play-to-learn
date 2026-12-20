// Each model returns [scene, live measurement, target reached, optional feedback].
const labs = {}, D='#233c5d', B='#147bbc', Y='#ffbc35', R='#e65839', G='#0c9679', W='#fff'
const fmt=n=>Number(n.toFixed(3)), rad=n=>n*Math.PI/180
const box=(x,y,w,h,f=W,r=8,s=D)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" rx="${r}" stroke="${s}" stroke-width="2"/>`
const line=(a,b,c,d,s=D,w=3,dash='')=>`<path d="M${a} ${b}L${c} ${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`
const dot=(x,y,r,f=Y,s=D)=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${s}" stroke-width="2" fill="${f}"/>`
const label=(x,y,t,c=D,z=17)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="bold" fill="${c}" text-anchor="middle">${t}</text>`
const path=(d,f='none',s=D,w=3)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const group=(x,y,s,angle=0)=>`<g transform="translate(${x} ${y}) rotate(${angle})">${s}</g>`
const arr=(a,b,c,d,s=R,w=4)=>line(a,b,c,d,s,w)+group(c,d,path('M0 0L-11 -6V6Z',s,s,1),Math.atan2(d-b,c-a)*180/Math.PI)
const mark=(x,y,t,f=Y,w=94)=>box(x-w/2,y-19,w,31,f,14,'none')+label(x,y+3,t,f===D?W:D,16)
const svg=s=>`<svg viewBox="0 0 580 260" aria-hidden="true"><defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#60dcee"/><stop offset="1" stop-color="#1984c7"/></linearGradient></defs>${s}</svg>`
const grid=(x=44,y=221,n=10,step=49,by=1)=>line(x,y,x+step*n,y)+many(n+1,i=>line(x+i*step,y,x+i*step,y+6)+label(x+i*step,y+25,fmt(by*i),D,15))
const dial=(t,u,min,max,val,step=1)=>({t,u,min,max,val,step})
const pick=(t,options,val=0)=>({t,options:options.split('｜'),val})
function lab(id,title,goal,controls,run,hint){labs[id]={title,goal,controls,run,hint}}
function badges(a,b){return mark(165,36,a,W,197)+mark(430,36,b,W,223)}
function bars(data,max){
 const span=520/data.length
 return line(30,210,550,210)+many(data.length,i=>{
 let [t,v,u,c]=data[i],x=30+span*(i+.5),h=158*v/max
 return box(x-span*.29,210-h,span*.58,Math.max(0,h),c||[Y,'#48caca','#ffa388'][i%3],7)+label(x,197-h,fmt(v)+' '+u)+label(x,237,t)
 })
}
