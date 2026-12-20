'use strict'
// All diagrams use the same 640 × 340 coordinate space. t is the scrub position, not elapsed wall time.
const ink='#183b58',blue='#358ae8',sea='#119987',orange='#ed673e',mango='#ffc342',lilac='#825ada',faint='#bedbe7',snow='#fff'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const mix=(x,y,t)=>x+(y-x)*t
const phase=(t,a=0,b=1)=>clamp((t-a)/(b-a),0,1)
const ease=t=>t*t*(3-2*t)
const fmt=n=>String(round(n)).replace('-','−')
const rect=(x,y,w,h,fill,stroke='none',r=6,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const dot=(x,y,r,fill,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
const line=(x,y,u,v,c=ink,w=3,dash='')=>`<path d="M${x} ${y}L${u} ${v}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}"/>`
const txt=(x,y,text,col=ink,s=23)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="bold" text-anchor="middle" dominant-baseline="central" fill="${col}">${text}</text>`
const poly=(pts,c,edge=ink,w=2)=>`<polygon points="${pts.map(p=>p.join(',')).join(' ')}" stroke-linejoin="round" fill="${c}" stroke="${edge}" stroke-width="${w}"/>`
const group=(x,y,s,theta=0,opacity=1)=>`<g transform="translate(${x} ${y}) rotate(${theta})" opacity="${opacity}">${s}</g>`
const polar=(x,y,r,rad)=>[x+Math.cos(rad)*r,y+Math.sin(rad)*r]
const sector=(x,y,r,a,b,col,edge=ink,w=2)=>`<path d="M${x} ${y}L${polar(x,y,r,a)}A${r} ${r} 0 ${b-a>Math.PI?1:0} 1 ${polar(x,y,r,b)}Z" fill="${col}" stroke="${edge}" stroke-width="${w}"/>`
const PI=Math.PI,rad=a=>a*PI/180
const label=(s,col=ink)=>txt(320,307,s,col,25)
const fruit=(x,y,col)=>dot(x,y+2,17,col,ink,1.8)+dot(x-6,y-4,4,'#ffffffa3')+group(x+1,y-14,'<ellipse rx="9" ry="4.5" fill="#62b536"/>',-29)
// Keep the last frame focused on the quantity asked for in an applied question.
function applicationCaption(item){
 const [,a,b,c]=item.fig,n=fmt(item.n)
 switch(item.lesson){
 case 8:return (a*b)+' ÷ '+b+' = '+n+' 人'
 case 9:return b+' 辆装满，另需 1 辆，共 '+n+' 辆'
 case 10:return (a+b)+' − '+a+' = '+n+' 厘米'
 case 11:return b+' 分钟 ÷ 5 = '+n+' 个大格'
 case 13:return '半周长 '+(a+b)+' − '+a+' = '+n+' 米'
 case 14:return (a*b)+' ÷ '+a+' = '+n+' 米'
 case 15:case 16:return '还剩 '+n+' 份'
 case 18:return '共 '+n+' 枚一角硬币'
 case 23:return '第三仓有 '+n+' 袋'
 case 24:return b+' ÷ '+c+' = '+n+' 米/秒'
 case 27:case 28:case 29:return '对应的高为 '+n+' 米'
 case 31:return '整块田有 '+n+' 平方米'
 case 32:return '黄色部分表示水，共 '+n+' 杯'
 case 33:return '黄色部分是省下的 '+n+' 元'
 case 34:return '周长 ÷ π ÷ 2 = '+n+' 厘米'
 case 36:return '容积 ÷ 底面积 = '+n+' 分米'
 case 38:return '代入 x = 1，原式 = '+n
 case 41:return 'x = '+a+'，代回得 y = '+(a+b)+' − '+a+' = '+n
 case 43:return '两点相距 '+n+' 个单位'
 case 44:return '常数项为 '+b+'² = '+n
 case 45:return '梯顶离地 '+n+' 米'
 case 48:return c+' − '+b+' = '+n
 case 49:return '已知根是 '+b+'，另一个根是 '+n
 case 50:return '当 x = '+a+' 时，最大高度为 '+n+' 米'
 case 52:return '影长是 '+b+' × '+c+' = '+n+' 米'
 case 53:return '梯脚离墙 '+n+' 米'
 case 54:return '黄色 '+(b-a)+' 格，概率为 '+n+'%'
 }
}
function board(item,t){
 const [type,a,b,c,d,e]=item.fig
 const u=ease(t),v=phase(t,0,.8),last=t>.97
 const frameLabel=(text,col)=>label(last&&item.base!=null?applicationCaption(item)||text:text,col)
 let out=''
 switch(type){
 case 'ten':
 case 'take':{
  const add=type==='ten',n=add?b:a-10
  const pos=i=>[86+(i%5)*49,125+Math.floor(i/5)*55]
  const pos2=i=>[360+(i%5)*49,125+Math.floor(i/5)*55]
  for(const x of [58,332])out+=rect(x,94,252,119,'#e4f4f7','#78a9bd',17)
  out+=seq(10,i=>dot(...pos(i),18,'white',faint)+dot(...pos2(i),18,'white',faint))
  if(add){
   out+=seq(a,i=>fruit(...pos(i),mango))
   const r=10-a
   out+=seq(b,i=>{
    const [x,y]=pos2(i),[xx,yy]=pos(a+i),f=i<r?ease(phase(t,i*.1,.58+i*.1)):0
    return fruit(mix(x,xx,f),mix(y,yy,f)-88*Math.sin(PI*f),orange)
   })+txt(184,53,last?10:a)+txt(456,53,last?b-r:b)+txt(320,151,'+',ink,27)
   return out+frameLabel(last?'10 + '+(b-r)+' = '+(a+b):'先把左边的十格盘填满')
  }
  out+=seq(10,i=>{
   const f=i>=10-b?ease(phase(t,(9-i)*.054,.46+(9-i)*.054)):0
   const [x,y]=pos(i)
   return group(x,y-60*f,dot(0,0,17,mango,ink)+dot(-6,3,3,ink)+dot(3,-6,3,ink)+dot(6,6,3,ink),0,1-f)
  })+seq(n,i=>group(...pos2(i),dot(0,0,17,mango,ink)+dot(-6,3,3,ink)+dot(3,-6,3,ink)+dot(6,6,3,ink)))
  return out+txt(184,51,'10 − '+b)+txt(458,51,'另有 '+n+' 块')+frameLabel(last?(10-b)+' + '+n+' = '+(a-b):'从整包的 10 块里减')
 }
 case 'tens':
 case 'money':{
  const money=type==='money',f=money?1:10
  out+=seq(a,i=>group(60+i*43,90,money?dot(0,53,20,mango,orange)+txt(0,53,'1',ink,21):seq(f,n=>rect(-14,11*n,28,9,n%2?'#328bdc':'#55b3ef',ink,2,1)),0,.12+.88*phase(v,i/a,(i+1)/a)))
  out+=seq(b,i=>dot(483+(i%3)*38,107+Math.floor(i/3)*37,14,money?'#cbdfec':orange,ink))
  return out+txt(222,47,a+(money?' 元':' 个十'))+txt(523,47,b+(money?' 角':' 个一'))+frameLabel(last?item.n+item.unit:'左边和右边的单位有什么不同？')
 }
 case 'bars':case 'sum':case 'times':case 'ratio':case 'frac':case 'equal':{
  const x=62,w=516
  const cells=(y,n,f,h=62)=>seq(n,i=>rect(x+i*w/n,y,w/n-2,h,f(i),ink,Math.min(5,20/n),1.6))
  if(type==='bars'){
   return cells(69,a,()=>orange)+cells(171,a,i=>i<b?blue:'#eff6fc')+txt(320,40,a+' 米')+txt(x+w*b/a/2,261,b+' 米')+group(0,0,rect(x+w*b/a-2,63,w*(a-b)/a+5,74,'none',lilac,8,4)+txt(x+w*(a+b)/(2*a),153,'?',lilac),0,u)+frameLabel(last?'相差 '+(a-b)+' 米':'先把两条的起点对齐')
  }
  if(type==='sum'){
   const unit=w/(a+b)*100
   return seq(a/100,i=>rect(x+unit*i,120,unit-3,68,blue)+txt(x+unit*(i+.5),153,'100',snow,20))+group(x+unit*a/100,95*(1-u),rect(0,120,b*unit/100,68,mango)+txt(b*unit/200,101,b,ink,21))+frameLabel(last?a+b+' 厘米':a/100+' 米 = '+a+' 厘米')
  }
  if(type==='times'){
   const cargo=item.base!=null,unit=cargo?' 箱':' 米'
   return cells(85,b,()=>orange)+cells(185,b,i=>i<=v*(b-1)?'#6cabef':'#edf8fc')+txt(320,48,a*b+unit)+txt(x+w/b/2,267,a+unit)+frameLabel(last?'一共 '+b+' 份':cargo?'一格代表一辆小推车的装载量':'用短绳依次量长绳')
  }
  if(type==='ratio')return txt(320,58,'一共 '+(a+b)*c+item.unit.replace('元',' 元'))+cells(116,a+b,i=>i<a?blue:mango,80)+group(0,0,seq(a+b,i=>txt(x+w*(i+.5)/(a+b),155,c,i<a?snow:ink,22)),0,phase(t,.4,1))+frameLabel(last?'蓝色 '+a*c+item.unit+'，黄色 '+b*c+item.unit:'先求一小格表示多少')
  out+=cells(71,b,i=>i<a?blue:snow)
  if(type==='equal'){
   out+=cells(183,b,i=>i<a?blue:snow)+group(0,0,seq(b*c-1,i=>line(x+w*(i+1)/(b*c),183,x+w*(i+1)/(b*c),245,ink,2)),0,u)
   return out+txt(320,37,a+' / '+b)+frameLabel(last?a*c+' / '+b*c:'把每格再分成 '+c+' 份')
  }
  if(c)out+=group(0,100*(1-u),seq(c,i=>rect(x+(a+i)*w/b,71,w/b-2,62,mango,ink,3)))
  else out+=group(0,0,seq(a,i=>txt(x+(i+.5)*w/b,181,d||1)),0,u)
  return out+txt(320,36,'平均分成 '+b+' 份')+frameLabel(last?(d?a+' × '+d+' = '+a*d:(a+c)+' / '+b):'每一份都一样大')
 }
 case 'clock':{
  const dial=(f,len,col,width)=>line(320,143,...polar(320,143,len,rad(f-90)),col,width)
  return dot(320,143,125,'#fffcf4',ink,5)+seq(60,i=>line(...polar(320,143,116,rad(i*6)),...polar(320,143,i%5?112:107,rad(i*6)),ink,2))+seq(12,i=>txt(...polar(320,143,91,rad(i*30-60)),i+1,ink,21))+dial((a+(b?b*u/60:u-1))*30,53,blue,10)+dial(b?b*u*6:360*(u-1),78,orange,6)+dot(320,143,7,ink)+frameLabel(b?'经过 '+Math.round(b*u)+' 分钟':last?a+' 时整':'分针回到 12')
 }
 case 'line':case 'ineq':case 'domain':{
  let start=a,end=a+b,min=Math.min(0,start,end),max=Math.max(0,start,end)
  if(type==='ineq'){start=-a;end=a;min=-8;max=8}
  const X=n=>70+500*(n-min)/(max-min||1)
  out=line(44,175,598,175)+poly([[602,175],[589,168],[589,182]],ink)
  const gap=type==='line'&&max-min>16?Math.abs(b/c):1
  for(let i=gap>1?start:min;i<=max;i+=gap)out+=line(X(i),175,X(i),183)+txt(X(i),207,i,ink,19)
  if(type==='ineq'){
   const x=X(mix(-a,a,u)),s=1-2*u
   out+=line(x,151,x+((s>0?54:586)-x)*Math.abs(s),151,blue,8)+dot(x,151,8,item.base!=null?blue:snow,blue,4)
   return out+frameLabel(last?'x '+(item.base!=null?'≥ ':'> ')+a:t<.4?'−x '+(item.base!=null?'≤ ':'＜ ')+(-a):'两边乘 −1，方向翻转')
  }
  if(type==='domain'&&item.base!=null)return out+dot(X(a),175,11,snow,orange,5)+txt(X(a),76,'分母为 0',orange)+frameLabel('这个点不能取')
  if(type==='domain')out+=dot(X(a),175,10,snow,orange,4)+txt(X(a),66,'排除 '+a,orange,22)
  const n=type==='domain'?1:c||1
  for(let i=0;i<n;i++){
   const x=X(start+b*i/n),xx=X(start+b*(i+1)/n)
   if(u*n>=i)out+=`<path d="M${x} 163 Q${(x+xx)/2} 58 ${xx} 163" fill="none" stroke="${blue}" stroke-width="3" stroke-dasharray="6 4"/>`
  }
  const f=u*n%1
  return out+dot(X(mix(start,end,u)),163-210*f*(1-f),11,orange,ink)+frameLabel(last?'落在 '+end:'从 '+start+' 出发')
 }
 case 'grid':case 'split':case 'square':{
  const wide=type==='split'?a+b:type==='square'?a+b:a,high=type==='split'?c:type==='square'?wide:b
  const left=type==='grid'&&c?c:0
  const s=Math.min(63,472/wide,222/(high+(left?1:0)))
  const x=320-s*wide/2,y=46+(217-s*(high+(left?1:0)))/2
  if(type==='grid'){
   out+=seq(a*b+left,i=>rect(x+i%a*s,y+Math.floor(i/a)*s,s-3,s-3,i>=a*b?mango:i<a*b*u?blue:'#d8ebf9',ink,4,1.4))
   return out+txt(320,y-23,'每行 '+a)+txt(x-43,y+s*b/2,b+' 行',ink,19)+frameLabel(last?a+' × '+b+(left?' + '+left:'')+' = '+(a*b+left):'按行观察，再看有没有剩余')
  }
  const block=(dx,dy,w,h,color,text)=>rect(x+dx*s,y+dy*s,w*s,h*s,color,ink,2)+txt(x+(dx+w/2)*s,y+(dy+h/2)*s,text,ink,Math.min(22,w*s/1.75))
  if(type==='split')return block(0,0,a,c,'#7dd4ee',a+'×'+c)+group(11*u,0,block(a,0,b,c,'#ffce66',b+'×'+c))+frameLabel('('+a+' + '+b+') × '+c)
  return block(0,0,a,a,'#9bdaf6','x²')+group(10*u,0,block(a,0,b,a,'#ffcf7b',b+'x'))+group(0,10*u,block(0,a,a,b,'#ffcf7b',b+'x'))+group(10*u,10*u,block(a,a,b,b,'#8ddccc',b+'²'))+frameLabel('x² + '+b+'x + '+b+'x + '+b+'²')
 }

 case 'rect':case 'shear':case 'triangle':case 'trap':{
  const trap=type==='trap',tri=type==='triangle'
  const w=trap?b:a,h=trap?c:b,s=Math.min(182/h,435/(trap?a+b+(b-a)*.5:w*1.4))
  const W=s*w,H=h*s,D=type==='rect'?0:trap?(b-a)*s/2:W*.29
  const x=320-(trap?s*(a+b)+D:W+D)/2,y=153+H/2
  const top=trap?D+a*s:W+D
  const P=[[0,0],[W,0],[top,-H],[D,-H]]
  if(type==='rect'){
   out=poly(P,'#cff2e7')+`<polygon points="${P.map(p=>p.join(',')).join(' ')}" stroke-width="9" fill="none" pathLength="100" stroke="${orange}" stroke-dasharray="${100*u} 100"/>`
  }else if(type==='shear'){
   out=poly([[D,0],[W,0],[top,-H],[D,-H]],'#89dbe4')+group(W*u,0,poly([[0,0],[D,-H],[D,0]],'#ffd061'))
  }else{
   const init=tri?[[0,0],[W,0],[D,-H]]:P
   // The half turn around the midpoint of the right edge sends its endpoints onto one another.
   const pivot=(W+(tri?D:top))/2
   out=poly(init,'#85cfeb')+group(pivot,-H/2,group(-pivot,H/2,poly(init,'#ffbd54')),180*u,.78*u)
  }
  out+=line(D,-H,D,0,ink,2,'5 4')+txt(D+(D?21:-21),-H/2,h,ink,20)+txt(W/2,20,w)
  if(trap)out+=txt(D+a*s/2,-H-20,a)
  return group(x,y,out)+frameLabel(last?(type==='rect'?'周长':'原图面积')+' = '+(item.base??item.n):tri||trap?'转动一块完全相同的图形':type==='shear'?'沿高剪开，水平移动':'沿四条边走一圈')
 }
 case 'scale':{
  const k=b===10?1:2
  out+=seq(4,i=>rect(105+108*i,77,106,150,'#e1f5fd',faint)+txt(158+i*108,103,['百位','十位','个位','十分位'][i],ink,21))
  out+=dot(426,199,5,ink)
  out+=group(-108*k*u,0,txt(374,167,Math.floor(a/10),blue,43)+txt(482,167,a%10,orange,43))
  if(k===2)out+=group(0,0,txt(374,167,0,ink,43),0,phase(t,.7,1))
  return out+frameLabel(a/10+' × '+b+(last?' = '+(item.base??item.n):''))
 }
 case 'angle':case 'parallel':case 'angles':{
  if(type==='angle'){
   const ang=rad(a*u)
   return line(105,212,535,212)+sector(320,212,87,PI+ang,2*PI,'#ffdc95')+sector(320,212,87,PI,PI+ang,'#79cff3')+line(320,212,...polar(320,212,172,PI+ang),blue,5)+dot(320,212,6,ink)+frameLabel('已转 '+Math.round(a*u)+'°，还差 '+(180-Math.round(a*u))+'°')
  }
  if(type==='parallel'){
   const dx=60/Math.tan(rad(a))
   if(item.base!=null)return line(60,88,580,88)+line(60,208,580,208)+line(320-1.65*dx,247,320+1.65*dx,49)+sector(320+dx,88,43,PI-rad(a),PI,'#ffbd44')+group(0,0,sector(320-dx,208,43,-rad(a),0,'#7fd2ec'),0,u)+frameLabel('两直线平行，内错角相等')
   return line(60,88,580,88)+line(60,208,580,208)+line(320-1.65*dx,247,320+1.65*dx,49)+sector(320+dx,88,43,-rad(a),0,'#ffbd44')+txt(410+dx,58,a+'°')+group(0,0,sector(320-dx,208,43,-PI,-rad(a),'#7fd2ec'),0,u)+sector(320+dx-2*dx*u,88+120*u,43,-rad(a),0,'#ffbd44')+frameLabel('平移同位角，再看邻补角')
  }
  const z=180-a-b,H=1/(1/Math.tan(rad(a))+1/Math.tan(rad(b))),W=Math.min(280,154/H),h=H*W
  const x=320-W/2,top=x+h/Math.tan(rad(a)),y=194
  out=poly([[x,y],[x+W,y],[top,y-h]],'#d6effa')
  const angles=[a,b,z],starts=[-a,-180,b],finals=[-a,-a-b,-180]
  return out+seq(3,i=>{
   const X=mix([x,x+W,top][i],320,u),Y=mix([y,y,y-h][i],257,u)
   const start=rad(mix(starts[i],finals[i],u)),end=start+rad(angles[i]),r=mix(36,81,u)
   return sector(X,Y,r,start,end,['#ffce59','#5cd2bd','#9bb8ff'][i])+txt(...polar(X,Y,r*.62,(start+end)/2),i===2&&!last?'?':angles[i]+'°',ink,mix(13,19,u))
  })+frameLabel(last?a+'° + '+b+'° + '+z+'° = 180°':'把三个角移到同一点')
 }
 case 'mean':case 'median':{
  const vals=type==='mean'?[a-b,a,a+b]:[a,b,c,d,e],rank=vals.slice().sort((x,y)=>x-y)
  const n=vals.length,s=475/n,h=177/Math.max(...vals)
  return seq(n,i=>{
   const m=type==='mean'?mix(vals[i],a,u):vals[i],k=rank.indexOf(vals[i]),x=320+((type==='mean'?i:mix(i,k,u))-(n-1)/2)*s
   return rect(x-31,246-h*m,62,h*m,type==='median'&&(item.base!==undefined?k===0||k===n-1:k===2)?mango:blue,ink)+txt(x,225-h*m,Math.round(m))
  })+line(59,246,581,246)+frameLabel(type==='mean'?'总量不变，移多补少':item.base!==undefined?'用最大值减去最小值':'先按大小排队，取中间一个')
 }
 case 'balance':{
  const total=a*c+b
  const f=phase(t,0,.52),z=phase(t,.55,1)
  out=poly([[271,260],[320,140],[369,260]],'#ffcb63')+line(117,158,523,158,ink,8)+dot(320,158,12,mango,ink)
  for(const x of [146,494])out+=line(x,130,x,158)+rect(x-110,120,220,14,sea,ink)
  const stack=(start,text,col)=>seq(a,i=>group(mix(start+i*34,start+68,z),80,rect(0,0,30,40,col,ink)+txt(15,20,text,ink,18),0,i?1-z:1))
  const plusB=x=>group(x,80-50*f,rect(0,0,44,40,'#ffcb63',ink)+txt(22,20,b),0,1-f)
  return out+stack(49,'x','#9bd6ff')+plusB(49+a*34)+stack(390,c,'#98dfbf')+plusB(390+a*34)+txt(145,203,(last?'x':a+' × x')+(t<.52?' + '+b:''))+txt(491,203,t<.52?total:last?c:a*c)+frameLabel(t<.52?'两边同时减去 '+b:last?'x = '+c:'两边同时除以 '+a)
 }
 case 'cancel':case 'remove':{
  if(type==='remove'){
   out=seq(2,i=>txt(190,54+i*54,i?'x':'2x')+txt(243,54+i*54,'+')+txt(298,54+i*54,'y',sea)+txt(352,54+i*54,'=')+txt(427,54+i*54,(2-i)*a+b))+line(149,141,465,141)
   return out+group(0,0,line(282,33,314,126,orange,4)+txt(320,207,'x = '+(2*a+b)+' − '+(a+b),blue,30),0,u)+frameLabel(last?'x = '+a:'两行相减，消去相同的 y')
  }
  const count=Math.min(a,b)
  out+=seq(a,i=>group(68+i*47,62+39*u,rect(0,0,43,43,'#9be2d6')+txt(21,22,'x'),0,i<count?1-u:1))
  out+=seq(b,i=>group(68+i*47,180-79*u,rect(0,0,43,43,'#ffb08f')+txt(21,22,'−x',ink,20),0,i<count?1-u:1))
  return out+txt(569,130,'+'+c)+frameLabel(last?'系数是 '+(a-b):'正负抵消，常数不动')
 }
 case 'cube':case 'cylinder':{
  if(type==='cylinder'){
   const h=160*u,r=52+a*8
   const oval=(y,color)=>`<ellipse cx="320" cy="${y}" rx="${r}" ry="27" fill="${color}" stroke="${ink}" stroke-width="2"/>`
   return rect(320-r,237-h,2*r,h,'#80d6eb',ink,0)+oval(237,'#6dc1e4')+rect(321-r,237-h,2*r-2,h,'#80d6eb','none',0)+oval(237-h,'#bcf3fe')+line(320,237-h,320+r,237-h)+txt(320+r/2,220-h,'r='+a,ink,17)+txt(477,153,'高 '+b)+frameLabel('底面积 × 高')
  }
  const size=Math.min(35,223/(c+(a+b)*.39))
  const cube=poly([[0,0],[1,.4],[0,.8],[-1,.4]],'#b6f3ef')+poly([[-1,.4],[0,.8],[0,1.8],[-1,1.4]],'#369be7')+poly([[1,.4],[0,.8],[0,1.8],[1,1.4]],'#1787a2')
  const tile=cube.replaceAll('stroke-width="2"','stroke-width=".045"')
  const layers=1+Math.floor(u*(c-.001))
  out=seq(layers,k=>seq(a,i=>seq(b,j=>group((i-j)*size,(.4*(i+j)-k)*size,`<g transform="scale(${size})">${tile}</g>`))))
  return group(320-(a-b)*size/2,146+(c-1-((a+b)*.4+1))*size/2,out)+frameLabel('第 '+layers+' 层　每层 '+a*b+' 块')
 }

 case 'wheel':{
  const r=60,x0=115,x=x0+2*PI*r*u
  return line(54,225,586,225)+line(x0,225,x,225,orange,7)+dot(x,165,r,'#caecfa',ink,4)+seq(6,i=>line(x,165,...polar(x,165,r,PI*2*(i/6+u)),blue,3))+dot(x,165,7,ink)+dot(...polar(x,165,r,PI/2+2*PI*u),9,orange,ink)+txt(x,71,'r = '+a)+frameLabel(last?'一周约 '+(item.base??item.n)+' 厘米':'红点再次触地时，刚好滚动一周')
 }
 case 'circle':{
  const n=t<.6?8:t<.81?16:32,R=99,h=PI/n,w=2*R*Math.sin(h),height=R*Math.cos(h)
  const f=ease(phase(t,0,.59))
  return seq(n,i=>{
   const target=i%2===0?-PI/2:PI/2
   const origin=i*2*h
   const turn=Math.atan2(Math.sin(target-origin),Math.cos(target-origin))
   const x=320+(i-(n-1)/2)*w*.5
   const y=142+(i%2?-1:1)*height/2
   const angle=origin+turn*f
   return sector(mix(320,x,f),mix(142,y,f),R,angle-h,angle+h,i%2?'#ffc04a':'#58bdf4',ink,1.4)
  })+txt(320,19,n+' 等份',ink,20)+frameLabel(t<.6?'扇形交错排列':'长趋近 πr，宽趋近 r')
 }
 case 'chance':{
  return seq(b,i=>sector(320,144,117,-PI/2+2*PI*i/b,-PI/2+2*PI*(i+1)/b,i<a?blue:mango,snow,3))+dot(320,144,117,'none',ink,3)+group(320,144,poly([[-7,4],[0,-97],[7,4]],ink)+dot(0,0,11,snow,ink),720*u)+frameLabel(a+' 格蓝色　共 '+b+' 格')
 }
 case 'pyth':{
  const P=[[0,0],[a,0],[0,b]]
  const ext=P.map(([x,y],i)=>{
   const [s,r]=P[(i+1)%3],dx=r-y,dy=x-s
   return [[x,y],[s,r],[s+dx,r+dy],[x+dx,y+dy]]
  })
  const xs=ext.flat().map(p=>p[0]),ys=ext.flat().map(p=>p[1])
  const scale=238/(Math.max(...ys)-Math.min(...ys)),X=320-scale*(Math.max(...xs)+Math.min(...xs))/2,Y=143-scale*(Math.max(...ys)+Math.min(...ys))/2
  const place=([x,y])=>[X+x*scale,Y+y*scale]
  out=poly(P.map(place),'#ffefc3')
  ext.forEach((points,i)=>{
   const side=[a,c,b][i],at=points.map(place),s=at[0],r=at[2]
   out+=group(0,0,poly(at,['#6ed4cd','#ffbd5b','#7bc0ff'][i])+txt((s[0]+r[0])/2,(s[1]+r[1])/2,i===1&&!last?'?':side+'²',ink,Math.min(22,side*scale*.49)),0,.24+.76*phase(t,i===1?.57:i===0?0:.28,i===1?1:i===0?.27:.56))
  })
  return out+frameLabel(last?a*a+' + '+b*b+' = '+c*c:'两个小正方形的面积和是多少？')
 }
 case 'similar':case 'ladder':{
  const m=type==='similar'?c:1,s=Math.min(377/(m*b),195/(m*a)),w=b*s,h=a*s
  const f=type==='similar'?1+u*(m-1):.3+.7*u
  const draw=(r,fill)=>poly([[97,249],[97+r*w,249],[97,249-r*h]],fill)+line(97+r*w,249,97,249-r*h,orange,4)
  return group((446-w*m)/2,0,draw(f,'#b6dbf9')+(type==='ladder'?txt(97+w*f-33,234,'α'):'')+(type==='similar'?draw(1,'#80cfc0'):'')+txt(61,245-h*f/2,last?a*m:'?',ink,22)+txt(97+w*f/2,269,last?b*m:'',ink,20))+frameLabel(type==='similar'?'对应边同时放大到 '+round(Math.round(f*10)/10)+' 倍':'sin α = 对边 / 斜边')
 }
 case 'mirror':case 'linear':case 'peak':case 'roots':case 'inverse':{
  let xlo=-1,xhi=6,ylo=-2,yhi=10,fn,x
  if(type==='mirror'){xlo=-7;xhi=7;ylo=-5;yhi=5;x=mix(a,-a,u);fn=()=>b}
  if(type==='linear'){fn=n=>a*n+b;x=c*u;xhi=c+1;ylo=Math.min(-2,fn(xlo)-1,fn(xhi)-1);yhi=Math.max(2,fn(xlo)+1,fn(xhi)+1)}
  if(type==='peak'){fn=n=>b-(n-a)**2;xhi=Math.max(a+4,6);yhi=b+2;ylo=-3;x=mix(a-Math.sqrt(b),a,u)}
  if(type==='roots'){fn=n=>(n-a)*(n-b);xhi=b+1;yhi=b-a+2;ylo=-((a-b)**2)/4-2;x=item.base!=null?mix(b,a,u):mix(a,b,u)}
  if(type==='inverse'){fn=n=>a*b/n;xhi=a*2+1;yhi=b*2+1;x=item.base!=null?mix(a,2*a,u):mix(2*a,a,u)}
  const X=n=>74+492*(n-xlo)/(xhi-xlo),Y=n=>265-230*(n-ylo)/(yhi-ylo)
  for(let i=Math.ceil(xlo);i<=xhi;i++)out+=line(X(i),32,X(i),265,'#cfe3ef',1.4)+txt(X(i),Y(0)+16,i,ink,15)
  for(let i=Math.ceil(ylo);i<=yhi;i++)if(i&&(yhi-ylo<15||i%2===0))out+=line(74,Y(i),566,Y(i),'#cfe3ef',1.4)+txt(X(0)-16,Y(i),i,ink,15)
  out+=line(58,Y(0),580,Y(0))+line(X(0),277,X(0),20)+txt(596,Y(0),'x')+txt(X(0),10,'y',ink,18)
  if(type==='mirror')out+=dot(X(a),Y(b),8,blue)+line(X(-a),Y(b),X(a),Y(b),blue,3,'6 6')
  else{
   let prev
   for(let i=0;i<=140;i++){
    const j=mix(xlo,xhi,i/140),y=fn(j)
    if(y>=ylo&&y<=yhi&&(type!=='inverse'||j>0)){
     const now=[X(j),Y(y)]
     if(prev)out+=line(...prev,...now,blue,4)
     prev=now
    }else prev=null
   }
  }
  if(type==='inverse')out+=rect(X(0),Y(fn(x)),X(x)-X(0),Y(0)-Y(fn(x)),'#48cbae55',sea,0)
  if(type==='roots')out+=dot(X(item.base!=null?b:a),Y(0),7,sea)
  const y=fn(x)
  return out+line(X(0),Y(y),X(x),Y(y),orange,2,'5 4')+line(X(x),Y(y),X(x),Y(0),orange,2,'5 4')+dot(X(x),Y(y),8,orange,ink)+frameLabel('x ≈ '+Number(x.toFixed(2))+'　 y ≈ '+Number(y.toFixed(2)))
 }
 default:throw Error('Missing visual '+type)
 }
}
