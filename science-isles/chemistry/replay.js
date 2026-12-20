// A constant set of labeled atoms is rearranged into product groups.
// Paths demonstrate bookkeeping only, not the time course of a reaction.
const tracks=[
 ['水的分解','2H₂O　→　2H₂↑ ＋ O₂↑','通电','两组氢原子分别组成两个氢分子，两个氧原子组成一个氧分子。',[
 ['O',160,146,266,190],['O',420,146,314,190],
 ['H',127,116,139,92],['H',193,116,175,92],['H',387,116,405,92],['H',453,116,441,92]]],
 ['过氧化氢的分解','2H₂O₂　→　2H₂O ＋ O₂↑','二氧化锰作催化剂','每个过氧化氢分子比水分子多一个氧原子。催化剂没有写入两侧的原子清单。',[
 ['O',126,127,132,101],['O',174,127,266,182],['O',406,127,314,182],['O',454,127,448,101],
 ['H',94,98,99,131],['H',206,156,165,131],['H',374,156,415,131],['H',486,98,481,131]]],
 ['甲烷完全燃烧','CH₄ ＋ 2O₂　→　CO₂ ＋ 2H₂O','点燃','碳原子进入二氧化碳，四个氢原子分成两组进入水。氧原子分别进入两种产物。',[
 ['C',290,128,290,85],['O',84,128,126,162],['O',132,128,242,85],['O',448,128,338,85],['O',496,128,454,162],
 ['H',260,98,93,192],['H',260,158,159,192],['H',320,98,421,192],['H',320,158,487,192]]],
 ['中和反应','H⁺ ＋ OH⁻　→　H₂O','溶液中的离子','只追踪参与反应的离子。H⁺ 与 OH⁻ 一比一结合形成水，溶液中还有其他离子和水分子。',[
 ['H',146,141,257,143],['O',395,111,290,113],['H',428,141,323,143]]]
]
const scenes={change:0,water:0,electro:0,catalyst:1,collect:1,fuel:2,neutral:3}
let replayFrame=0
function replay(which=0){
 cancelAnimationFrame(replayFrame)
 const [name,equation,condition,why,list]=tracks[which]
 const counts={}
 const points=list.map(([s,x,y,a,b])=>({s,x,y,a,b,num:counts[s]=(counts[s]||0)+1}))
 popup('原子追踪 · '+name,'<div class="row replays">'+tracks.map(([n],i)=>button(n,'replay('+i+')',which===i?'on':'')).join('')+
 '</div><div class="trackHead"><small>'+condition+'</small><h2>'+equation+'</h2></div><div id="stageView"></div><div class="row scrub">'+
 button('播放','','gold')+'<input type="range" min="0" max="100" value="0" aria-label="反应回放进度">'+button('回到起点','')+'</div><p>'+why+'</p><small>圆点后的编号用于跟踪同一个原子。路径仅演示原子归属，不表示实际运动、反应步骤或空间构型。</small>','big')
 const scrub=$('.scrub input'),btn=$('.scrub button'),panel=$('#stageView')
 const draw=()=>{
 const p=Number(scrub.value)/100,f=p*p*(3-2*p)
 let scene=label(290,27,p===0?'反应前':p===1?'反应后':'原子去向示意',D,17)
 for(const {s,x,y,a,b,num} of points){
 const bend=which===2&&s==='H'&&num%2===1?-36:0
 const cx=x+(a-x)*f,cy=y+(b-y)*f+bend*Math.sin(Math.PI*f)
 const r=s==='H'?18:24
 scene+=dot(cx,cy,r,atoms[s],dark)+dot(cx-r*.37,cy-r*.55,r*.2,'#ffffff9a','none')+label(cx,cy+5,s+'·'+num,s==='C'?W:dark,14)
 }
 if(which===3&&p===0)scene+=label(165,117,'+',D,22)+label(444,100,'−',D,24)
 panel.innerHTML=svg(scene+label(290,247,Object.entries(counts).map(([s,n])=>s+' 原子 '+n+' 个').join('　 ·　 '),D,17))
 }
 function pause(){
 cancelAnimationFrame(replayFrame);replayFrame=0
 btn.textContent=+scrub.value===100?'重播':'播放'
 }
 btn.onclick=()=>{
 if(replayFrame){pause();return}
 if(+scrub.value===100)scrub.value=0
 const t0=performance.now()-35*Number(scrub.value)
 btn.textContent='暂停'
 function tick(t){
 if(!modal.open||!panel.isConnected){pause();return}
 scrub.value=Math.min(100,Math.floor((t-t0)/35));draw()
 if(+scrub.value===100)pause()
 else replayFrame=requestAnimationFrame(tick)
 }
 replayFrame=requestAnimationFrame(tick)
 }
 scrub.oninput=()=>{pause();draw()}
 $('.scrub button:last-child').onclick=()=>{scrub.value=0;pause();draw()}
 draw()
}
