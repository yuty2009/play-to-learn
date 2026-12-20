// Each model returns [scene, live measurement, target reached, optional feedback].
const labs = {}, D='#184162', B='#147bbc', Y='#ffbc35', R='#e65839', G='#0c9679', W='#fff'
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
const cargo=(x,y,w=64,h=w)=>box(x-w/2,y-h,w,h,'#ffbd55',5)+line(x-w*.38,y-h*.84,x+w*.38,y-h*.16,'#cb7627',6)+line(x+w*.38,y-h*.84,x-w*.38,y-h*.16,'#cb7627',6)+box(x-w*.48,y-h*.57,w*.96,h*.14,'#ffe293',1)
const boat=(x,y,s=1)=>group(x,y,`<g transform="scale(${s})">${path('M-48 -16H47L32 4H-29Z','#ff793c')+line(-4,-19,-4,-74)+path('M1 -70V-22H36Z',W)+path('M-10 -60V-22H-36Z',Y)+path('M-5 -74l-21 5 21 5Z',R)}</g>`)
const waveWater=(y=150)=>box(0,y,580,270-y,'url(#water)',0,'none')+many(9,i=>line(i*70,y+7,i*70+22,y+7,W,3))
const floor=(y=190)=>box(0,y,580,270-y,'#9cdbbb',0,'none')+line(0,y,580,y,D,4)+many(20,i=>line(i*30,y+5,i*30-10,y+15,'#66b694',2))
const svg=s=>`<svg viewBox="0 0 580 260" aria-hidden="true"><defs><linearGradient id="water" x2="0" y2="1"><stop stop-color="#60dcee"/><stop offset="1" stop-color="#1984c7"/></linearGradient></defs>${s}</svg>`
const grid=(x=44,y=221,n=10,step=49,by=1)=>line(x,y,x+step*n,y)+many(n+1,i=>line(x+i*step,y,x+i*step,y+6)+label(x+i*step,y+25,fmt(by*i),D,15))
const dial=(t,u,min,max,val,step=1)=>({t,u,min,max,val,step})
const pick=(t,options,val=0)=>({t,options:options.split('/'),val})
function lab(id,title,goal,controls,run,hint){labs[id]={title,goal,controls,run,hint}}
function badges(a,b){return mark(165,36,a,W,197)+mark(430,36,b,W,223)}
function bars(data,max){
 const span=520/data.length
 return line(30,210,550,210)+many(data.length,i=>{
 let [t,v,u,c]=data[i],x=30+span*(i+.5),h=158*v/max
 return box(x-span*.29,210-h,span*.58,Math.max(0,h),c||[Y,'#48caca','#ffa388'][i%3],7)+label(x,197-h,fmt(v)+' '+u)+label(x,237,t)
 })
}
lab('ruler','修补帆船的桅杆','左端固定在 1.20 cm。调节右端位置，让两端相距 3.65 cm。',[dial('右端位置','cm',1.5,6.9,3.25,.05)],a=>{
 const x=38+72*a
 return [box(20,125,540,91,'#ffdf8d',4)+many(71,i=>line(38+i*7.2,125,38+i*7.2,125+(i%10?i%5?14:24:35),D,1.6))+
 many(8,i=>label(38+i*72,188,i))+label(508,205,'cm',D,14)+box(124.4,74,400,40,'#d79d65',3)+box(124.4,74,x-124.4,40,'#ffcb6d',3)+
 many(3,i=>line(130,82+i*10,x-4,82+i*10,'#eda445',2))+line(124.4,60,124.4,152,G,3,'5 4')+mark(124.4,42,'1.20',W,66)+line(x,62,x,161,R)+path('M'+(x-8)+' 50h16l-8 12Z',R,R)+mark(Math.min(535,Math.max(208,x)),31,a.toFixed(2),Y,75)+label(290,245,'每小格 1 mm · 读数估到 0.01 cm'), '长度 ＝ '+a.toFixed(2)+' − 1.20 cm',a===4.85,a<4.85?'木条还短，向右移。':'木条长了，往左收一点。']
},'左端没有对齐 0。右端读数应等于左端读数加上需要的长度。')
lab('relative','并肩护航','红船每秒向右走 5 m。调蓝旗船的速度，让两船的水平间距始终不变。改变观察时刻可以验证。',[dial('蓝旗船速度','m/s',0,8,2),dial('观察时刻','s',0,5,4)],(v,t)=>[waveWater(92)+boat(80+10*v*t,100)+boat(80+50*t,207)+line(80,212,80,36,D,2,'5 6')+mark(490,130,'蓝旗船',W)+mark(490,210,'红船 5 m/s')+path('M'+(76+10*v*t)+' 26l-21 5 21 5Z',B,B),'相对位移 '+(v-5)*t+' m · 相对速度 '+(v-5)+' m/s',v===5],'改变观察时刻，看看两艘船的水平间距会不会变。')
lab('speed','准时抵港','帆船从 0 m 出发做匀速直线运动。调速度和时间，让船在 8 s 末刚好到达 40 m 处的浮标。',[dial('航行速度','m/s',1,10,3),dial('航行时间','s',1,8,6)],(v,t)=>[waveWater(149)+grid(50,211,8,60,10)+line(290,89,290,176)+path('M290 89l36 14-36 12Z',R)+boat(50+6*v*t,149)+mark(290,52,'40 m')+label(480,195,'路程 / m',W),'s ＝ '+v+' × '+t+' ＝ '+v*t+' m',v*t===40&&t===8],'先调到 8 秒，再用路程除以时间求航速。')
lab('average','中途停靠','首段 60 m 用 10 s，停 5 s，末段 40 m。调末段用时，让全程平均速度为 4 m/s。',[dial('末段用时','s',5,25,15)],t=>[grid(56,210,8,59,5)+arr(56,210,56,23,D)+label(117,31,'路程 / m')+label(518,195,'时间 / s')+line(56,210,174,120,B,5)+line(174,120,233,120,R,5)+line(233,120,233+11.8*t,60,G,5)+dot(233+11.8*t,60,6)+label(205,101,'停靠')+label(417,42,'100 m'),'全程 100 m ÷ '+(15+t)+' s ＝ '+fmt(100/(15+t))+' m/s',t===10],'先算总时间，减去航行和停靠已用的 15 s。')
for (const sea of [false,true]){
 const v=sea?1500:340, goal=sea?600:102
 lab(sea?'sonar':'echo',sea?'海底寻宝':'回声定位',sea?'宝箱在船正下方 600 m 处，水中声速取 1500 m/s。从发声算起，几秒后船收到回波？':'你正对 102 m 外的山崖发声，空气中声速取 340 m/s。从发声算起，几秒后你听到第一声回响？',[dial('往返时间','s',.1,1.4,.3,.1)],t=>{
 const x=65+310*t
 return [(sea?waveWater(92)+boat(65,91,.8)+cargo(65+310*.8,235,48):waveWater(205)+boat(65,200,.8)+path('M251 204V63L302 97 338 86 499 204Z','#78ba9e'))+arr(65,117,x,117,R)+arr(x,167,65,167,B)+line(x,90,x,193,D,2,'4 4')+badges('声速 '+v+' m/s','回波 '+t+' s')+label(400,250,'示意图 · 横轴表示单程距离',sea?W:D,14),'单程 '+fmt(v*t/2)+' m',fmt(v*t/2)===goal]
 },'声速乘时间是往返路程，记得除以 2。')
}
function sine(f,a,y=140,n=4,c=B){return path('M'+many(501,i=>(40+i)+' '+(y-a*Math.sin(i/500*Math.PI*2*n*f))+' '),'none',c,3)}
lab('tone','调准船笛','匹配橙色目标波形。10 毫秒内振动 4 次，目标振幅为 3 格。',[dial('频率','Hz',100,800,200,50),dial('振幅','格',1,4,1)],(f,a)=>[many(9,i=>line(40,60+i*20,540,60+i*20,'#b7d5df',1))+line(40,140,540,140)+sine(1,60,140,4,'#ff934c')+sine(f/400,20*a)+badges('观察窗口 0.01 s','蓝线是你的船笛'),'每秒 '+f+' 次 · 相对振幅 '+a,f===400&&a===3],'用次数除以秒数得到频率。调节后可以试听。')
lab('quiet','给音乐屋隔音','屋内固定测点读数为 85 dB。预算 6 枚贝壳，让屋外读数不超过 55 dB。',[pick('墙板','薄板 1枚/夹层 4枚/厚墙 6枚'),pick('接缝','留缝/密封 2枚')],(a,b)=>{
 const cost=[1,4,6][a]+2*b,n=85-(b?[12,32,40]:[8,13,15])[a]
 return [path('M35 102L160 20 285 102V220H35Z','#ffdea2')+line(285,100,285,220,D,6+7*a)+(!b?line(285,171,285,195,W,19):'')+label(155,157,'♪  85 dB',D,25)+many(4,i=>path('M'+(310+i*26)+' '+(122-i*7)+'q30 33 0 '+(66+14*i),'none',B,3))+mark(490,159,n+' dB')+label(420,47,'本轮实测样本（模拟）'),'花费 '+cost+' 枚 · 屋外 '+n+' dB',cost<=6&&n<=55]
},'留缝时厚墙也会漏声。比较同一墙板封缝前后的数据。')
lab('temp','冷库温度计','调整冷库，使它比 −12 ℃ 升高 8 ℃。',[dial('温度设定','℃',-20,20,4)],a=>[box(71,96,448,40,W,20)+box(79,106,211+a*10,20,R,10,R)+dot(68,116,30,R)+many(41,i=>line(90+i*10,137,90+i*10,i%5?145:157,D,2))+many(9,i=>label(90+i*50,181,i*5-20))+label(290,56,'摄氏温标 · ℃')+label(290,226,'零刻度左边表示零下'),'温度变化 '+(a+12)+' ℃',a===-4],'在负数轴上从 −12 向右数 8 格。')
for (const hot of [false,true]){
 lab(hot?'boil':'melt',hot?'沸腾的水壶':'冰川补给站',hot?'在标准气压下加热纯水，找出温度刚到 100 ℃ 后又持续加热 3 分钟的时刻。':'标准气压下给冰均匀加热。调到冰恰好熔化一半的时刻。',[dial('加热时间','min',0,12,2)],t=>{
 const a=hot?6:3,b=hot?12:9,y=t=>t<a?192-90*t/a:t<=b?102:102-(t-b)*20
 return [grid(58,214,12,38)+arr(58,214,58,19,D)+label(112,30,'温度 / ℃')+label(520,201,'min')+line(58,192,58+a*38,102,B,5)+line(58+a*38,102,58+b*38,102,R,5)+line(58+b*38,102,514,y(12),B,5)+label(30,108,hot?100:0)+line(58,102,58+a*38,102,D,2,'3 5')+dot(58+t*38,y(t),9)+mark(340,32,'示意曲线 · 平台段持续吸热',W,254),hot?(t>=6?'沸腾 '+(t-6)+' min':'水温上升中'):(t<=3?'冰升温':t>=9?'冰已熔完':'冰水共存'),t===(hot?9:6)]
 },'看红色水平线，读出平台段起止时间。')
}
