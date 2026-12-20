const spectrum=['#c11936','#e13945','#ef5544','#ff8035','#ffaf3a','#e7ce37','#a5cc44','#48ab61','#3caa99','#418dbc','#446cc0','#4a52ab','#59419e','#672f84','#462265']
lab('ph','指示剂侦探','把样品调到 pH 11，选择一种能从无色变为红色或粉红色的指示剂。',[dial('样品 pH','',1,13,7),pick('指示剂','紫色石蕊｜无色酚酞')],(p,i)=>{
 const color=i?(p<9?sky:p===9?'#f197b2':'#e63770'):(p<5?'#d43456':p>8?B:violet)
 return [glass(290,168,color,80)+many(15,j=>box(27+35*j,193,35,22,spectrum[j],2,W)+label(44+35*j,236,j,D,14))+arr(44+p*35,163,44+p*35,187,D)+label(116,90,'常温 pH '+p)+label(459,92,i?'酚酞':'石蕊')+label(92,138,'示意色卡',D,14),['酸性','中性','碱性'][Math.sign(p-7)+1]+' · '+(i?p<9?'近似无色':'粉红至红色':p<5?'红色':p>8?'蓝色':'紫色附近'),p===11&&i]
},'石蕊在明显碱性溶液中变蓝，酚酞在 pH 11 时显粉红至红色。蓝底透明杯表示无色。')
lab('neutral','消失的离子','虚拟盐酸中有 8 份 H⁺。调节加入的 NaOH 所提供的 OH⁻ 数量，使其刚好中和。',[dial('加入 OH⁻','份',0,14,3)],n=>{
 let h=Math.min(n,8)
 return [chip(290,29,'H⁺ ＋ OH⁻ → H₂O',W,274)+many(8,i=>i<h?mol(78+i%4*142,92+Math.floor(i/4)*64,'H₂O',.7):chip(78+i%4*142,92+Math.floor(i/4)*64,'H⁺','#ffacbd',64))+many(Math.max(0,n-h),i=>chip(68+89*i,210,'OH⁻','#a6cdfb',76))+label(290,250,'仅展示参与反应的离子及新生成的水',D,14),n===8?'恰好中和':n>8?'OH⁻ 剩余 '+(n-8)+' 份':'H⁺ 剩余 '+(8-n)+' 份',n===8]
},'每一份 H⁺ 恰好消耗一份 OH⁻，Na⁺ 和 Cl⁻ 仍留在溶液中。')
lab('salt','寻找白色沉淀','选择两种盐的水溶液，让 Ca²⁺ 和 CO₃²⁻ 相遇。看哪组能生成难溶的碳酸钙。',[pick('样本 A','NaCl｜CaCl₂'),pick('样本 B','KNO₃｜Na₂CO₃')],(a,b)=>[badges(a?'CaCl₂':'NaCl',b?'Na₂CO₃':'KNO₃')+glass(290,224,a&&b?'#fffdfa':sky,103,a&&b?22:0)+arr(140,76,203,124,jade)+arr(440,76,377,124,jade),a&&b?'白色沉淀 CaCO₃↓':'未出现沉淀',a&&b],'氯化钙提供钙离子，碳酸钠提供碳酸根离子。')
lab('react','反应观察室','找到使蓝色硫酸铜溶液出现蓝色沉淀的组合。观察四组模拟现象。',[pick('溶液','稀盐酸｜NaOH 溶液'),pick('样品','氧化铁｜硫酸铜溶液')],(a,b)=>{
 const k=2*a+b
 return [glass(290,220,['#f4c06d','#61bde9',sky,'#91ddef'][k],110)+(a?many(18,i=>dot(244+i%9*11,209-13*Math.floor(i/9),6,b?B:'#ad4932',b?'#275fc6':'#893625')):'')+chip(290,46,['红棕色固体溶解','无明显变化','固体未溶解','蓝色沉淀'][k],W,240),['生成氯化铁和水','无明显反应','常温下无明显反应','生成氢氧化铜和硫酸钠'][k],k===3]
},'Cu²⁺ 与 OH⁻ 结合会得到难溶的 Cu(OH)₂。')
lab('soil','温室对照实验','相同品种、光照和水分下，比较三组模拟记录。选择平均株高最大的 pH 组，并算出平均值。',[pick('土壤 pH','5｜6｜7'),dial('平均株高','cm',5,16,8)],(i,n)=>{
 const sets=[[7,9,8],[12,11,13],[9,11,10]]
 return [bars(sets[i].map((h,j)=>['样本 '+(j+1),h,'cm']),16),'当前三株合计 '+sets[i].reduce((a,b)=>a+b)+' cm',i===1&&n===12]
},'逐组把三个数相加后除以 3。比较三组的平均数，不只比较最高的一株。')
lab('space','给卫星配电','飞行器飞入阴影后，需要电能 120 Wh。模拟电池每块可用 40 Wh、质量 2 kg。选最少块数，且结构件与电池共不超过 10 kg。',[dial('电池块数','块',1,5,2),pick('结构件','钢架 7 kg｜轻合金 4 kg')],(n,i)=>[dot(477,57,39,Y,'#f49c26')+path('M0 200Q300 90 580 200V280H0Z','#87c2fe',B)+box(212,67,156,109,'#ebf6fa')+many(2,j=>box(43+j*330,93,165,57,B)+many(6,k=>line(51+330*j+k*27,95,51+330*j+k*27,148,W,2)))+many(n,j=>box(224+j*27,95,21,53,jade,4))+label(290,222,'模拟选型 · 已扣除充放电损耗'),'可用电量 '+n*40+' Wh · 总质量 '+(n*2+(i?4:7))+' kg',n===3&&i===1]
,'先算够用的最少电池数，再比较两种结构件组合后的总质量。')

function attachHands(){
 const drags={
 volume:(x,y)=>[1,(214-y)*[10,25,100][values[0]]/180],
 catalyst:x=>[1,(x-60)/38],particles:x=>[0,(x-50)/4.2],
 electro:(x,y)=>[0,(y-51)/(x<290?7.7:15.4)],
 carbon:(x,y)=>[0,Math.max(0,Math.min(3,Math.round((y-43)/56)))*8+Math.round((x-62)/65)+1],
 solubility:x=>[0,(x-249)/3.3],ph:x=>[0,(x-44)/35],
 mix:(x,y)=>[1,(213-y)/.9-values[0]],percent:(x,y)=>[0,(154-y)/.55],
 neutral:x=>[0,Math.round((x-24)/38)]
 }
 const el=$('#figure'),mapper=drags[current.model]
 if(!mapper)return
 el.className='movable'
 const info={volume:'上下拖动量筒中的水面。',solubility:'在曲线图上左右拖动改变温度。',ph:'直接点选色卡上的刻度。',carbon:'点击最后一盏需要更换的灯。',mix:'上下拖动液面微调水量。',percent:'拖动右边烧杯的液面改变水量。',electro:'拖动试管中的气液分界处。'}
 say(info[current.model]||'可以直接在图中拖动，再用加减按钮微调。')
 function move(e){
 const s=el.querySelector('svg'),p=s.createSVGPoint()
 p.x=e.clientX;p.y=e.clientY
 const {x,y}=p.matrixTransform(s.getScreenCTM().inverse())
 const [i,v]=mapper(x,y),c=model.controls[i]
 change(i,fmt(Math.max(c.min,Math.min(c.max,c.min+Math.round((v-c.min)/c.step)*c.step))))
 }
 el.onpointerdown=e=>{if(e.isPrimary&&e.button===0){el.setPointerCapture(e.pointerId);move(e)}}
 el.onpointermove=e=>{if(el.hasPointerCapture(e.pointerId))move(e)}
}
