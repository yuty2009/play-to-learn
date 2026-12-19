// Pointer positions are mapped into each SVG's native coordinates (including letterboxing).
const dragLab={
 ruler:(x)=>[0,(x-38)/72],
 relative:(x)=>[1,(x-80)/50],
 speed:(x)=>[1,(x-50)/(6*values[0])],
 average:(x)=>[0,(x-233)/11.8],
 echo:x=>[0,(x-65)/310],sonar:x=>[0,(x-65)/310],
 temp:x=>[0,(x-290)/10],
 melt:x=>[0,(x-58)/38],boil:x=>[0,(x-58)/38],
 shadow:x=>[0,(x-230)/4],
 mirror:(x,y)=>[0,Math.atan2(Math.abs(x-290),205-y)*180/Math.PI],
 refract:(x,y)=>[0,Math.atan2(Math.abs(x-290),130-y)*180/Math.PI],
 image:(x,y)=>x<290?[1,(201-y)/6]:[0,(x-290)/6],
 lens:x=>[1,Math.abs(x-280)/8],
 focus:x=>x<290?[0,(290-x)/6]:[1,(x-290)/6],
 scope:x=>[1,(x-70)/8],
 balance:x=>[1,(x-205)/34],
 spring:x=>[0,(x-150)/42],
 balanceF:x=>[0,(x-336)/8],net:x=>[0,(x-336)/8],
 hydro:(x,y)=>[1,(y-54)/22],
 air:(x,y)=>[0,(208-y)/.23],
 weigh:(x,y)=>[0,(y-89)/.13],
 arch:(x,y)=>[1,(y-26)*600/110],
 float:(x,y)=>[0,(y-14)/10],
 work:x=>[1,(x-50)/60],
 energy:(x,y)=>[0,10-(y-22)/17.9],
 lever:x=>[0,(x-290)/11],scale:x=>[0,(x-290)/11],
 charge:x=>[1,(x-106)/72],
 resist:x=>[0,(x-45)/95],rheo:x=>[0,(x-90)/4],
 ohm:x=>[0,(x-71)/56],targetI:x=>[0,(x-71)/56],
 ammeter:(x,y)=>[1,(Math.atan2(x-290,218-y)*180/Math.PI+60)/200],
 voltmeter:(x,y)=>[1,(Math.atan2(x-290,218-y)*180/Math.PI+60)/40]
}
function attachHands(){
 const f=$('#figure'),mapper=dragLab[current.model]
 if(!mapper)return
 f.className='movable'
 const special={ruler:'拖动红线移动木条切口',focus:'左半边移动物体，右半边移动光屏',image:'左半边调高度，右半边调距离',relative:'拖动红船改变观察时刻',balance:'左右拖动游码',refract:'在水面以上拖动入射光源',mirror:'拖动上方的入射光源',weigh:'拖动物块的上边缘',arch:'拖动物块的上边缘',float:'拖动物块上边缘改变质量',hydro:'上下拖动黄色探头',rheo:'左右拖动滑片',ammeter:'点刻度设置你的读数',voltmeter:'点刻度设置你的读数'}
 const prompt=special[current.model]||'可在图中拖动，或用下方按钮微调'
 f.title=prompt;say(prompt+'。')
 let axis
 function update(e){
 const svgEl=f.querySelector('svg'),pt=svgEl.createSVGPoint()
 pt.x=e.clientX;pt.y=e.clientY
 const {x,y}=pt.matrixTransform(svgEl.getScreenCTM().inverse())
 const [i,value]=mapper(x,y)
 if(axis!==undefined&&axis!==i)return
 axis=i
 const {min,max,step}=model.controls[i],next=fmt(Math.max(min,Math.min(max,min+Math.round((value-min)/step)*step)))
 if(values[i]!==next)change(i,next)
 }
 f.onpointerdown=e=>{if(e.button!==0||!e.isPrimary)return;axis=undefined;f.setPointerCapture(e.pointerId);update(e)}
 f.onpointermove=e=>{if(f.hasPointerCapture(e.pointerId))update(e)}
}
function cloak(){
 const activity=$('.activity')
 const hide=activity.classList.toggle('conceal')
 $('#curtain').textContent=hide?'看结果':'先预测'
 if(hide)say('先预测接下来会发生什么，再点“看结果”。')
 else say('把看到的变化和预测对照，找出原因。')
}
function worksheet(){
 const {name,code,qs,book}=current
 const m=model
 document.querySelectorAll("#worksheet").forEach(el=>el.remove())
 const form=document.createElement('article')
 form.id='worksheet'
 const cells=m.tiles?shuffle(m.tiles.map((t,i)=>m.order?t[0]:t[1])).map((s,i)=>'<li>'+s+'</li>').join(''):''
 const randomQs=qs.map(([q,...rest],i)=>'<div class="prompt"><b>'+(i+1)+'. '+q+'</b><div>'+shuffle(rest.slice(0,3)).map((s,i)=>'　'+'ABC'[i]+'. '+s).join('　')+'</div><div class="writing">理由</div></div>').join('')
 const tableHead=m.tiles?'':m.controls.map(c=>'<td>'+c.t+(c.u?'（'+c.u+'）':'')+'</td>').join('')
 form.innerHTML=`<header>物理奇航　/　${book}　/　${code}　　　　　　　 姓名 ____________　组别 _______</header>
 <h1>${name}</h1><h3>一　${m.title}</h3><p>${m.goal}</p>
 ${m.tiles?`<div class="onPaper">${m.order?'':'<ol>'+m.tiles.map(t=>'<li>'+t[0]+'</li>').join('')+'</ol>'}<ol type="A">${cells}</ol></div><div class="writing">${m.order?'顺序':'配对'}</div>`:`<div class="onPaper">${svg(m.run(...m.controls.map(c=>c.val))[0])}<div>预测改变哪一个量会影响结果？<div class="writing"></div><div class="writing"></div></div></div>
 <h3>二　记录三次尝试</h3><table><tr><td>次数</td>${tableHead}<td>观察与数据</td></tr>${many(3,i=>'<tr><td>'+(i+1)+'</td>'+many(m.controls.length+1,()=>'<td></td>')+'</tr>')}</table>`}
 <h3>${m.tiles?'二':'三'}　用证据解释</h3><div class="writing">我发现</div><div class="writing">依据是</div>
 <h3>${m.tiles?'三':'四'}　换个情境</h3>${randomQs}
 <footer>${current.practice?'实践任务请结合课堂材料验证，记录改进前后的差异。':'用文字或算式说明你的判断，计算时注明单位。'}　·　物理奇航</footer>`
 document.body.append(form)
 window.addEventListener('afterprint',()=>form.remove(),{once:true})
 window.print()
}
