// Common classroom relative atomic masses, rounded for use in calculations.
const weights={H:1,He:4,Li:7,Be:9,B:11,C:12,N:14,O:16,F:19,Ne:20,Na:23,Mg:24,Al:27,Si:28,P:31,S:32,Cl:35.5,Ar:40,K:39,Ca:40,Sc:45,Ti:48,V:51,Cr:52,Mn:55,Fe:56,Co:59,Ni:59,Cu:64,Zn:65,Br:80,Kr:84,Ag:108,I:127,Ba:137,Pt:195,Au:197,Hg:201,Pb:207,Sn:119}
const elementsData=[]
;[
 ['氢氦','H He'],
 ['锂铍硼碳氮氧氟氖','Li Be B C N O F Ne'],
 ['钠镁铝硅磷硫氯氩','Na Mg Al Si P S Cl Ar'],
 ['钾钙钪钛钒铬锰铁钴镍铜锌镓锗砷硒溴氪','K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'],
 ['铷锶钇锆铌钼锝钌铑钯银镉铟锡锑碲碘氙','Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'],
 ['铯钡镧铈镨钕钷钐铕钆铽镝钬铒铥镱镥铪钽钨铼锇铱铂金汞铊铅铋钋砹氡','Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn'],
 ['钫镭锕钍镤铀镎钚镅锔锫锎锿镄钔锘铹𬬻𬭊𬭳𬭛𬭶鿏𫟼𬬭鿔鿭𫓧镆𫟷鿬鿫','Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og']
].forEach(([names,syms],r)=>syms.split(' ').forEach((s,j)=>{
 const f=r>=5&&j>=2&&j<=16
 const col=f?j+1:j+(r===0&&j?16:r>0&&r<3&&j>=2?10:r>=5&&j>16?-14:0)+1
 elementsData.push([[...names][j],s,weights[s],r+1,col,f?r+3:r+1])
}))
const elMap=Object.fromEntries(elementsData.map((a,i)=>[a[1],i]))
function elements(){
 popup('元素图鉴',`<div class="row libnav">${button('元素周期表','elements()','on')}${button('化学式拆解','formulaTool()')}${button('原子追踪','replay()')}<input type="search" oninput="findElement(this.value)" id="elSearch" placeholder="名称、符号或序数" aria-label="查找元素"></div><div id="elInfo"></div><div class="scroll"><div class="periodic">${elementsData.map(([n,s,w,p,c,r],i)=>`<button style="grid-row:${r};grid-column:${c}" class="el ${w?'common':''}" onclick="elementInfo(${i})" aria-label="${i+1} ${s} ${n}"><small>${i+1}</small>${s}</button>`).join('')}<b style="grid-column:1/3;grid-row:8">镧系</b><b style="grid-column:1/3;grid-row:9">锕系</b></div></div><p>蓝绿色格子附初中计算常用近似相对原子质量。题目给定数值时以题目为准。可横向滑动，部分生僻字需系统字体支持。</p>`,'big')
 elementInfo(7)
}
function findElement(v){
 v=v.trim().toLowerCase()
 const i=elementsData.findIndex(([n,s],i)=>s.toLowerCase()===v||n===v||String(i+1)===v)
 if(i===-1){$('#elInfo').textContent='输入完整符号，如 Na，或输入 11。';return}
 elementInfo(i)
 modal.querySelector('.el.activeEl').scrollIntoView({block:'nearest',inline:'nearest'})
}
function elementInfo(i){
 const [n,s,w,p]=elementsData[i]
 $('#elInfo').innerHTML='<strong>'+s+' · '+n+'</strong>　原子序数 '+(i+1)+'　质子数 '+(i+1)+'　第 '+p+' 周期'+(w?'　相对原子质量约 '+w:'')
 modal.querySelectorAll('.el').forEach((b,j)=>b.classList.toggle('activeEl',i===j))
}
function formulaTool(){
 popup('化学式拆解',`<div class="row libnav">${button('元素周期表','elements()')}${button('化学式拆解','formulaTool()','on')}</div>
 <p>输入一个化学式，区分大小写。支持括号和数字下标，不加系数、电荷或结晶水分隔点。</p>
 <input id="formulaText" aria-label="化学式" maxlength="40" value="Ca(OH)2" oninput="showFormula()" autocomplete="off" spellcheck="false"><div class="row examples">${['H2O','Ca(OH)2','Al2(SO4)3','NaHCO3','CO2','C6H12O6'].map(f=>button(f,"$('#formulaText').value='"+f+"';showFormula()")).join('')}</div>
 <div id="counts"></div>`,'big');showFormula()
}
function parseFormula(txt,steps=[]){
 const text=txt.trim().replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).replaceAll('（','(').replaceAll('）',')')
 let index=0
 const readNum=()=>{
 const m=text.slice(index).match(/^\d+/)
 if(!m)return 1
 if(m[0].startsWith('0')||m[0].length>3)throw Error('下标请使用 1 至 999。')
 index+=m[0].length;return Number(m[0])
 }
 function block(depth){
 const counts={}
 if(depth>4)throw Error('括号层数过多。')
 while(index<text.length&&text[index]!==')'){
 let unit
 const from=index,isGroup=text[index]==='('
 if(isGroup){
 index++;unit=block(depth+1)
 if(text[index++]!==')')throw Error('少了右括号。')
 }else{
 const symbol=text.slice(index).match(/^[A-Z][a-z]?/)?.[0]
 if(!symbol||!Object.hasOwn(elMap,symbol))throw Error('第 '+(index+1)+' 个字符附近无法识别，请检查元素符号和大小写。')
 index+=symbol.length;unit={[symbol]:1}
 }
 const f=readNum()
 if(isGroup&&f>1)steps.push(text.slice(from,index)+' → '+Object.entries(unit).map(([s,v])=>s+' '+v+' × '+f+' ＝ '+v*f).join('，'))
 for(const [s,v] of Object.entries(unit)){counts[s]=(counts[s]||0)+v*f;if(counts[s]>1e9)throw Error("原子数过大，请输入较简单的化学式。")}
 }
 if(!depth&&text[index]===')')throw Error('右括号多了。')
 if(!Object.keys(counts).length)throw Error('请输入完整的化学式。')
 return counts
 }
 const data=block(0)
 if(index!==text.length)throw Error('右括号多了。')
 return data
}
function showFormula(){
 const out=$('#counts')
 try{
 const steps=[],data=Object.entries(parseFormula($('#formulaText').value,steps))
 const m=data.reduce((a,[s,n])=>a+weights[s]*n,0)
 out.innerHTML=(steps.length?'<div class="mathNote"><b>括号外的下标要乘到组内每一种原子</b><br>'+steps.join('<br>')+'</div>':'')+'<div class="scroll"><table><tr><td>元素</td><td>原子数</td><td>质量贡献</td><td>质量分数</td></tr>'+data.map(([s,n])=>'<tr><td>'+elementsData[elMap[s]][0]+' '+s+'</td><td>'+n+'</td><td>'+(weights[s]?weights[s]+' × '+n+' ＝ '+weights[s]*n:'—')+'</td><td>'+(m?fmt(weights[s]*n*100/m)+'%':'—')+'</td></tr>').join('')+'</table></div><p>'+data.length+' 种元素 · '+(m?'相对原子质量总和 '+m:'部分相对原子质量未收录，仅显示组成')+'。按所写化学式统计，不判断物质是否实际存在。</p>'
 }catch(e){out.textContent=e.message}
}
function intro(){
 let step=0
 const prompts=[
 ['空气舱需要一扇透明的观察窗，选哪种材料？',['透明玻璃','普通钢板','木板'],'玻璃透光，能让我们观察舱内。材料的性质决定用途。'],
 ['导线的外皮需要绝缘，选哪一种？',['绝缘橡胶','裸铜丝','铝箔'],'铜、铝会导电，绝缘橡胶适合用作外皮。'],
 ['设备设计完成，怎样检验换材料是否更好？',['保持条件相同，比较多次测试结果','只听广告','只挑最好的一次'],'证据能帮你检验猜想。接下来跟着小沫，从变化和性质开始探险。']
 ]
 function show(){
 const [q,opts,why]=prompts[step]
 popup('绪言 · 化学使世界变得更加绚丽多彩','<h3>修建云岛实验室　'+(step+1)+' / 3</h3><p>'+q+'</p><div class="row introChoices">'+shuffle(opts).map(o=>button(o,'')).join('')+'</div><p id="introReply" role="status"></p><div id="introNext"></div>')
 modal.querySelectorAll('.introChoices button').forEach(b=>b.onclick=()=>{
 if(b.textContent!==opts[0]){$('#introReply').textContent='想想材料的性质和使用条件，再试一次。';b.disabled=true;return}
 modal.querySelectorAll('.introChoices button').forEach(e=>e.disabled=true);b.className='done';play([540,780]);$('#introReply').textContent=why
 $('#introNext').innerHTML=button(step===2?'进入第一关':'下一步','','gold')
 $('#introNext button').onclick=()=>++step===3?start(0):show()
 })
 }
 show()
}
