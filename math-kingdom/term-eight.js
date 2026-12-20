'use strict'
// Extra route, independent of the six story levels per grade.
const termEight=(()=>{
 const key='math-kingdom.g8a.v1'
 const tasks=`13.1|2|三角形的概念|小光说：“等边三角形也是等腰三角形。”你同意吗？|同意，有两条边相等就符合|不同意，必须恰好两边相等|不同意，等腰三角形不能有三个相等的角|先看等腰三角形要求几条边相等。|三条边都相等，任取两条也相等。等边三角形是特殊的等腰三角形。
13.2|5|拼三角形|三根小棒首尾相接，哪组能围成三角形？长度单位为厘米。|4、5、8|3、5、8|2、5、8|先把较短两根的长度相加。|4＋5＞8。3＋5 刚好等于 8，只能拉直。2＋5＜8，接不上。
13.2b|7|分清三条线|在三角形 ABC 中，D 是边 BC 的中点。只根据这个条件，能确定 AD 是什么？|BC 边上的中线|BC 边上的高|∠A 的平分线|已知条件说的是边被平分，还是角被平分？|线段连接顶点和对边中点，符合中线的定义。没有给出垂直或角相等的条件。
13.3|11|内角和|三角形的两个内角是 38° 和 72°，第三个内角是多少？|70°|110°|80°|三个内角合起来是一个平角。|180°−38°−72°＝70°。试着过顶点作对边的平行线，找出构成平角的三个角。
13.3b|15|三角形外角|把三角形 ABC 的边 BC 延长到 D。∠A＝40°，∠B＝65°，求 ∠ACD。|105°|75°|115°|画出图，标出与外角相邻的内角。|∠ACB＝180°−40°−65°＝75°。外角是 180°−75°＝105°，正好等于另两个内角之和。
13P|23|寻找重心|一块厚度和密度都均匀的三角形薄板，想用一个点托住它。应该找哪两条线的交点？|两条中线|两条高|两条角平分线|试想沿着一条中线分开后两块的面积。|均匀三角形薄板的重心是三条中线的交点。画出两条即可定位，用第三条检查。
14.1|29|找对应边|已知 △ABC ≌ △DEF，AB＝7，BC＝5，AC＝6。EF 长多少？|5|6|7|按全等符号两侧的字母顺序配对。|E 对应 B，F 对应 C。全等三角形的对应边相等，所以 EF＝BC＝5。
14.2|32|全等判定|两个三角形都有两条边分别长 4 和 6。再知道什么就一定能判定全等？|这两条边的夹角相等|它们都有一个锐角|它们的内角和相等|连接两条已知边的那个角很关键。|两边及其夹角分别相等，用边角边判定。每个三角形都有锐角，内角和也都相等。
14.3|48|角平分线|P 在 ∠AOB 的平分线上。P 到直线 OA 的距离是 3 厘米。P 到直线 OB 的距离是多少？|3 厘米|6 厘米|无法确定|点到直线的距离要量垂线段。|从 P 向两边作垂线。由角平分线的性质，两条垂线段等长。
15.1|62|轴对称|A、B 是关于直线 ℓ 对称的两个不同的点。直线 ℓ 和线段 AB 有什么关系？|垂直且平分 AB|只需平分 AB|只需垂直 AB|想象沿 ℓ 对折后两个点重合。|折痕垂直于 AB，且过 AB 的中点。只满足其中一个条件不能保证重合。
15.2|72|画对称点|点 P 的坐标是 (−2, 3)。它关于 x 轴的对称点在哪里？|(−2, −3)|(2, 3)|(2, −3)|关于水平轴翻折，左右位置会改变吗？|横坐标不变，纵坐标变为相反数。可以在方格纸上分别向轴上方和下方量三格。
15.3|78|等腰三角形|等腰三角形的顶角是 40°。每个底角是多少？|70°|40°|140°|两个底角相等。|两个底角的和为 180°−40°＝140°，平分得到 70°。
16.1|98|幂的运算|把 a³ · a⁴ 写成一个幂。|a⁷|a¹²|2a⁷|把幂展开，数一数有多少个 a 相乘。|3 个 a 再乘 4 个 a，一共 7 个。同底数幂相乘，指数相加。
16.2|103|整式的乘法|展开 (x＋2)(x＋3)，一次项是多少？|5x|6x|x|两个括号各选一项。哪些乘积只含一个 x？|一次项来自 x · 3 和 2 · x，合并为 5x。2 · 3 是常数项。
16.3|112|乘法公式|用平方差公式快算 103 × 97。|9991|10009|9409|两个数都和 100 相差 3。|(100＋3)(100−3)＝100²−3²＝9991。
17.1|124|提公因式|6x²＋9x 的两项都含有 3x。提出来后，括号里是什么？|2x＋3|2x＋9|3x＋2|把括号里的两项分别乘回 3x 试试。|3x(2x＋3)＝6x²＋9x。乘回原式可以检验。
17.2|128|公式法分解|把 x²−25 分解因式。|(x−5)(x＋5)|(x−5)²|(x−25)(x＋25)|25 是几的平方？|把 25 写成 5²，逆用平方差公式。完全平方展开还会有一次项。
18.1|138|分式的条件|将 (x²−4) ÷ (x−2) 约成 x＋2 后，还要保留哪个条件？|x ≠ 2|x ≠ −2|不再有限制|原式的分母不能等于零。|约去 x−2 前它必须不为零，所以 x 仍不能取 2。
18.2|146|分式乘除|x ≠ 0。计算 (3／x) ÷ (6／x)。|1／2|2|18／x²|除以一个非零的数，等于乘什么？|把除数取倒数，(3／x) × (x／6)＝1／2。
18.3|152|分式加减|x ≠ 0。计算 1／x ＋ 1／(2x)。|3／(2x)|2／(3x)|2／(2x)|先把两个分母化为 2x。|第一项等于 2／(2x)。分母相同后只把分子相加。
18.4|158|整数指数幂|2⁻³ 等于多少？|1／8|−8|−1／8|负指数表示取倒数。|2⁻³＝1／2³＝1／8，负号出现在指数上。
18.5|164|分式方程的检验|解方程 1／(x−1)＝x／(x−1)。去分母得到 x＝1，最后怎么判？|原方程无解|解是 1|解是 −1|把候选值代回原分母。|x＝1 使原分母为零，是增根。没有其他候选值，所以原方程无解。`.split('\n').map(row=>{
  const [id,page,title,question,right,b,c,hint,why]=row.split('|')
  return {id,page,title,question,right,options:[right,b,c],hint,why}
 })
 const book=()=>teacher?{}:get(key)||{}
 function mark(id,value){
  if(!teacher)set(key,{...book(),[id]:value})
 }
 function open(){
  const state=book(),done=tasks.filter(t=>state[t.id]==='ok').length
  modal('八上 · 人教同步',`<section class="term8">
   <button id="river8">封面实验 · 到河边再回家 ${state.river==='ok'?'✓':''} →</button>
   <p>${teacher?'课堂演示，不记录进度。':'已独立答对 '+done+' / '+tasks.length+' 题。橙色标记的题再独立做一次。'}</p>
   ${tasks.map((t,i)=>`<button data-t8="${i}" class="${state[t.id]==='retry'?'retry':''}">
   <b>${state[t.id]==='ok'?'✓ ':state[t.id]==='retry'?'再练 ':''}${t.id.replace('b','').replace('P',' 实践')}　${t.title}</b><small>第 ${t.page} 页</small></button>`).join('')}
  </section>`)
  $('#river8').onclick=river
  for(const btn of inside.querySelectorAll('[data-t8]'))btn.onclick=()=>ask(+btn.dataset.t8)
 }
 function ask(i){
  const t=tasks[i]
  let helped=false
  modal(t.title,`<section class="term8">
   <button class="plain back8">‹ 八上目录 · 第 ${t.page} 页</button>
   <h3>${t.question}</h3>
   ${shuffle(t.options).map(c=>`<button class="opt8">${c}</button>`).join('')}
   <p role="status" id="reason8">先想理由，再选答案。</p>
   <button id="hint8" class="plain">给我一点提示</button>
   <button id="next8" hidden class="gold">${i===tasks.length-1?'回到目录':'下一题 →'}</button>
  </section>`)
  $('.back8').onclick=open
  $('#next8').onclick=()=>i===tasks.length-1?open():ask(i+1)
  const hint=()=>{helped=true;$('#reason8').textContent=t.hint}
  $('#hint8').onclick=hint
  const opts=inside.querySelectorAll('.opt8')
  for(const btn of opts)btn.onclick=()=>{
   if(btn.textContent!==t.right){
    btn.disabled=true
    hint()
    mark(t.id,'retry')
   }else{
    mark(t.id,helped?'retry':'ok')
    for(const el of opts)el.disabled=true
    btn.classList.add('ok')
    $('#reason8').textContent='答对了！'+t.why
    $('#hint8').hidden=true
    $('#next8').hidden=false
    $('#next8').scrollIntoView({block:'nearest'})
   }
  }
 }
 function river(){
  modal('河边最短路',`<section class="term8">
   <p>从 A 到河边取水，再去 B。拖动橙点 C，找最短路线。</p>
   <svg viewBox="-18 -26 484 364" id="riverFig" role="img" aria-label="A 和 B 在河岸同一侧，C 可以沿岸移动"></svg>
   <input type="range" min="0" max="14" value="10" aria-label="取水点位置" id="riverX">
   <output id="distance8" for="riverX"></output>
   <div class="row"><button id="mirror8" aria-pressed="false">看 B 的对称点</button><button id="test8">检查路线</button></div>
   <p role="status" id="msg8">先试两个位置，比一比总长度。</p>
   <button id="flip8" class="plain">交换 A、B 到岸的距离</button>
   <button class="plain back8">‹ 八上目录 · 第 94–96 页</button>
  </section>`)
  const fig=$('#riverFig'),slider=$('#riverX'),msg=$('#msg8')
  let a=2,b=4,mirror=false
  function draw(){
   const x=+slider.value,X=x*32,yA=156-32*a,yB=156-32*b
   const line=(p,q,r,s,col,dashed=false)=>`<line x1="${p}" y1="${q}" x2="${r}" y2="${s}" stroke="${col}" stroke-width="4" stroke-dasharray="${dashed?'7 6':'none'}"/>`
   const point=(x,y,letter,col,dy=-17)=>`<circle cx="${x}" cy="${y}" r="10" fill="${col}" stroke="#183b58" stroke-width="3"/><text x="${x}" y="${y+dy}" fill="#143754" font-size="27" font-weight="bold" text-anchor="middle">${letter}</text>`
   fig.innerHTML=`<rect width="448" height="312" fill="#d9f3bf"/><rect y="156" width="448" height="156" fill="#a2e5fa"/>
    <path d="M35 228q15 -12 30 0t30 0 M240 261q15 -12 30 0t30 0" fill="none" stroke="#fff" stroke-width="5"/>
    ${line(0,156,448,156,'#267799')}
    ${mirror?line(416,yB,416,312-yB,'#627890',true)+line(X,156,416,312-yB,'#974d99')+point(416,312-yB,'B′','#ffc2f8',-16):''}
    ${line(32,yA,X,156,'#195582')+line(X,156,416,yB,'#195582')}
    ${point(32,yA,'A','#fff')+point(416,yB,'B','#fff')+point(X,156,'C','#ff9426',36)}`
   const length=Math.hypot(x-1,a)+Math.hypot(x-13,b)
   $('#distance8').textContent='第 '+x+' 格　AC ＋ CB ≈ '+length.toFixed(2)+' 格'
  }
  function move(){draw();msg.textContent=mirror?'让 A、C、B′ 在同一条直线上。':'比较路线长度，再点检查路线。'}
  slider.oninput=move
  function drag(e){
   const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(fig.getScreenCTM().inverse())
   slider.value=Math.round(pt.x/32)
   move()
  }
  fig.onpointerdown=e=>{if(e.isPrimary){fig.setPointerCapture(e.pointerId);drag(e)}}
  fig.onpointermove=e=>{if(fig.hasPointerCapture(e.pointerId))drag(e)}
  function reflect(show){
   mirror=show
   $('#mirror8').ariaPressed=String(show)
   $('#mirror8').textContent=show?'隐藏对称点':'看 B 的对称点'
   move()
  }
  $('#mirror8').onclick=()=>reflect(!mirror)
  $('#test8').onclick=()=>{
   msg.scrollIntoView({block:'nearest'})
   if(+slider.value!==1+12*a/(a+b)){
    msg.textContent=mirror?'折线还有弯。移动 C，让它落在 A 和 B′ 之间的直线上。':'还有更短的路线。试试打开对称点。'
    return
   }
   reflect(true)
   mark('river','ok')
   msg.textContent='找到了！河岸是 BB′ 的垂直平分线，CB＝CB′。现在 A、C、B′ 在一条直线上，AC＋CB 等于 AB′，两点之间线段最短。'
  }
  $('#flip8').onclick=()=>{[a,b]=[b,a];slider.value=7;reflect(false);msg.textContent='远近换了。猜猜 C 会往哪边移？'}
  $('.back8').onclick=open
  draw()
 }
 return {open,tasks}
})()
