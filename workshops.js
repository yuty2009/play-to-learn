'use strict'
// Small construction missions. Sliders and pointer gestures share the same constrained values.
const miniLabs={
 1:{
  name:'让第一盘刚好装满',challenge:'左盘有 7 颗，右盘有 6 颗。把右盘的果子移过去，让左盘正好有 10 颗。',
  knobs:[['移过去',0,6,0]],win:x=>x===3,
  why:'从 6 颗里移走 3 颗，剩下 3 颗。两个盘子里一共还是 13 颗。',
  draw(x){
   return [7+x,6-x].map((n,i)=>{
    const dx=i?345:44
    return txt(dx+122,39,n+' 颗')+rect(dx,77,248,179,'#e6f4fc',ink,18)+seq(10,j=>dot(dx+32+j%5*46,116+Math.floor(j/5)*52,18,snow,faint))+seq(n,j=>fruit(dx+32+j%5*46,116+Math.floor(j/5)*52,j<7&&!i?mango:orange))
   }).join('')+label('左盘 '+(7+x)+' + 右盘 '+(6-x)+' = 13')
  }
 },
 7:{
  name:'搭一座宝石墙',challenge:'只用 24 颗宝石排成完整的长方形。至少排 3 行，每行比行数多。',
  knobs:[['每行颗数',2,9,5],['行数',2,8,3]],win:(x,y)=>x*y===24&&x>y&&y>=3,
  why:'4 行，每行 6 颗。3 行、每行 8 颗也是一种解法。',
  draw:(x,y)=>board({fig:['grid',x,y]},1)
 },
 13:{
  name:'围出最大的花园',challenge:'20 米篱笆围成一个长方形，边长都是整米。找出面积最大的围法，正方形也算长方形。',
  knobs:[['一边长度',1,9,2]],win:x=>x===5,
  why:'两条邻边的和是 10 米。由 1 × 9 到 5 × 5，面积依次是 9、16、21、24、25 平方米。再增大一边，面积就减小了。',
  draw:x=>{
   const y=10-x,s=24,u=320-x*s/2,v=140-y*s/2
   return seq(x*y,i=>rect(u+i%x*s,v+Math.floor(i/x)*s,s,s,'#8edec0',snow,0))+rect(u,v,x*s,y*s,'none',orange,0,5)+txt(u-39,140,y+' 米')+txt(320,v+y*s+20,x+' 米')+label('周长 20 米　面积 '+x*y+' 平方米')
  }
 },
 15:{
  name:'让两条彩带一样长',challenge:'上面的蓝色占整条的四分之三。在下面的 12 格里涂色，让两条彩带涂色部分一样长。',
  knobs:[['涂色格数',0,12,2]],win:x=>x===9,
  why:'上面一格正好与下面三格一样长。3/4 和 9/12 表示相同的大小。',
  draw(x){return [4,12].map((n,j)=>seq(n,i=>rect(68+i*504/n,61+120*j,504/n,69,i<(j?x:3)?(j?mango:blue):snow,ink,0))).join('')+label('3/4　和　'+x+'/12')}
 },
 21:{
  name:'瞄准灯塔',challenge:'旋转光束，让它穿过金色灯塔。观察这个角与直角相差多少度。',
  knobs:[['角度',0,180,40,5]],win:x=>x===125,
  why:'从向右的水平射线逆时针转 125°，比直角多 35°。',
  draw:x=>line(80,241,555,241)+line(320,241,320,36,ink,2,'6 6')+txt(348,38,'90°')+sector(320,241,63,-rad(x),0,'#9eddf5')+dot(...polar(320,241,189,-rad(125)),13,mango,ink)+line(320,241,...polar(320,241,211,-rad(x)),orange,5)+label(x+'°')
 },
 27:{
  name:'把花坛推斜',challenge:'保持底为 8 米，把高调到让面积等于 32 平方米。再把顶边向右推 3 米，面积变了吗？',
  knobs:[['高',2,7,3],['向右推',0,5,0]],win:(h,d)=>h===4&&d===3,
  why:'变的是斜边的方向和长度。只要底和对应的高不变，面积始终是 8 × 4 = 32 平方米。',
  draw(h,d){
   const x=119+30*d,y=253-h*30
   return poly([[119,253],[359,253],[x+240,y],[x,y]],'#85d7ef')+line(x,y,x,253,orange,4,'6 5')+txt(x-25,253-h*15,h)+txt(235,272,'8')+label('底 × 高 = '+h*8+' 平方米')
  }
 },
 32:{
  name:'配出王室果汁',challenge:'调出 15 杯饮料，果汁和水的体积比是 2∶3。每杯的容量相同。',
  knobs:[['果汁杯数',1,12,3],['清水杯数',1,12,5]],win:(x,y)=>x+y===15&&3*x===2*y,
  why:'15 杯分成 5 份，一份是 3 杯。两份果汁和三份清水分别是 6 杯、9 杯。',
  draw:(x,y)=>[x,y].map((v,j)=>txt(68,90+j*108,j?'水':'果汁')+seq(v,i=>rect(116+39*i,57+j*108,31,62,j?'#80d9fc':mango,ink,7))).join('')+label('共 '+(x+y)+' 杯　果汁∶水 = '+x+'∶'+y)
 },
 39:{
  name:'让吊桥保持水平',challenge:'左边有 3 箱同样重的货物和 2 千克砝码，右边重 20 千克。调节每箱重量，让桥面水平。',
  knobs:[['每箱千克数',1,10,3]],win:x=>3*x+2===20,
  why:'3x + 2 = 20。先扣除 2 千克砝码，再把 18 千克平均分成 3 份，每箱重 6 千克。',
  draw(x){
   const angle=(20-3*x-2)*1.25
   let s=line(-233,0,233,0,ink,9)
   for(const side of [-1,1]){
    const stack=side===1?rect(-45,-49,90,47,'#91d6aa',ink)+txt(0,-26,'20'):seq(4,i=>rect(-78+39*i,-40,36,38,i===3?mango:'#8ac6fe',ink)+txt(-60+39*i,-21,i===3?2:x))
    s+=group(side*172,0,stack,-angle)
   }
   return poly([[320,151],[257,262],[383,262]],'#ffd059')+group(320,151,s,angle)+dot(320,151,11,orange,ink)+label((3*x+2)+' 千克　'+(angle===0?'＝':angle>0?'＜':'＞')+'　20 千克')
  }
 },
 45:{
  name:'架好斜撑',challenge:'竖直柱高 6 米，斜撑长 10 米。调节柱脚到斜撑底端的水平距离，让斜撑恰好够长。',
  knobs:[['水平距离',1,12,4]],win:x=>x===8,
  why:'6² + 8² = 10²。也可以从 10² − 6² = 64 得到水平距离是 8 米。',
  draw(x){
   const h=Math.hypot(6,x)
   return poly([[140,60],[140,252],[140+x*32,252]],'#a2e5ee')+line(140,60,140+x*32,252,orange,6)+txt(101,151,'6 米')+txt(140+16*x,271,x+' 米')+label('所需斜撑约 '+Number(h.toFixed(2))+' 米')
  }
 },
 46:{
  name:'让缆车穿过两站',challenge:'调节斜率 k 和截距 b，让直线 y = kx + b 同时经过 A(0, 1) 和 B(3, 7)。',
  knobs:[['斜率 k',-3,3,1],['截距 b',-3,3,-1]],win:(k,b)=>b===1&&3*k+b===7,
  why:'A 在 y 轴上，确定 b = 1。从 A 到 B，横坐标多 3、纵坐标多 6，所以 k = 6 ÷ 3 = 2。',
  draw(k,b){
   const pt=(x,y)=>[183+82*x,210-y*18]
   return line(...pt(-1,0),...pt(5,0))+line(...pt(0,-3),...pt(0,10))+seq(5,i=>txt(...pt(i,-1),i,ink,16))+
    `<svg x="0" y="0" width="640" height="275">${line(...pt(-1,-k+b),...pt(5,5*k+b),blue,5)}</svg>`+
    [[0,1],[3,7]].map(([x,y],i)=>dot(...pt(x,y),9,k*x+b===y?sea:orange,ink)+txt(154+82*x,199-y*18,i?'B':'A')).join('')+label('y = '+k+'x'+plus(b))
  }
 },
 50:{
  name:'喷泉接水赛',challenge:'喷口在 (0, 0)，水槽在 (6, 0)。调节抛物线 y = −(x − h)² + k 的顶点，让水流通过两个点。',
  knobs:[['顶点 h',1,5,2],['顶点 k',1,12,5]],win:(h,k)=>h===3&&k===9,
  why:'两端高度相同，对称轴在中间的 x = 3 处。把 (0, 0) 代入得到 k = 9。',
  draw(h,k){
   const f=x=>k-(x-h)**2
   return line(45,255,591,255)+line(320,23,320,255,faint,2,'5 4')+
    seq(148,i=>{const x=i/20-.7;if(f(x)<0||f(x+.05)<0)return ''
     return line(95+x*75,255-f(x)*18,95+(x+.05)*75,255-f(x+.05)*18,blue,6)})+
    dot(95+75*h,255-k*18,8,orange,ink)+[0,6].map(x=>dot(95+75*x,255,11,f(x)===0?sea:mango,ink)+txt(95+75*x,278,'('+x+', 0)',ink,18)).join('')+label('顶点 ('+h+', '+k+')')
  }
 }
}
