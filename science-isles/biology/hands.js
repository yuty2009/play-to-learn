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
 form.innerHTML=`<header>生命奇旅　/　${book}　/　${code}　　　　　　　 姓名 ____________　组别 _______</header>
 <h1>${name}</h1><h3>一　${m.title}</h3><p>${current.model==='pond'?'每种动物圈出一只，写下动物的名称和种数。':m.goal}</p>
 ${current.model==='pond'?`<div class="onPaper">${svg(pondPicture())}<div>动物的名称<div class="writing"></div><div class="writing">共　　　　种</div></div></div>
 <h3>二　选一种动物写记录</h3><p>看图日期 __________　观察地点　图中的池塘　　动物 __________</p>
 <div class="writing">它在图中哪里？</div><div class="writing">它有什么看得见的特征？</div>`:m.tiles?`<div class="onPaper">${m.order?'':'<ol>'+m.tiles.map(t=>'<li>'+t[0]+'</li>').join('')+'</ol>'}<ol type="A">${cells}</ol></div><div class="writing">${m.order?'顺序':'配对'}</div>`:`<div class="onPaper">${svg(m.run(...m.controls.map(c=>c.val))[0])}<div>先预测，再写下你的理由。<div class="writing"></div><div class="writing"></div></div></div>
 <h3>二　记录三次尝试</h3><table><tr><td>次数</td>${tableHead}<td>观察与数据</td></tr>${many(3,i=>'<tr><td>'+(i+1)+'</td>'+many(m.controls.length+1,()=>'<td></td>')+'</tr>')}</table>`}
 <h3>${m.tiles?'二':'三'}　用证据解释</h3>${current.model==='pond'?'<div class="writing">想比较图中两种动物，你想问什么？</div><div class="writing">看图中的什么地方能找到答案？</div>':'<div class="writing">我发现</div><div class="writing">依据是</div>'}
 <h3>${m.tiles?'三':'四'}　换个情境</h3>${randomQs}
 <footer>${current.practice?'根据模拟数据陈述结论，并说明还需要哪些证据。':'观察时尊重生命，图中模型只用于解释生物学现象。'}　·　生命奇旅</footer>`
 document.body.append(form)
 window.addEventListener('afterprint',()=>form.remove(),{once:true})
 window.print()
}
