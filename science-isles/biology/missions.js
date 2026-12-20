function puzzle(){
 tileOrder=shuffle(model.tiles.map((_,i)=>i))
 if(tileOrder.every((v,i)=>v===i))tileOrder.push(tileOrder.shift())
 paintTiles()
}
function paintTiles(){
 const {order,tiles}=model
 const opts=tileOrder.map(i=>button((!order&&linked.includes(i)?(i+1)+' · ':'')+tiles[i][order?0:1],'pickTile('+i+')',linked.includes(i)?'done':'')).join('')
 if(order){
 $('.activity').innerHTML='<div class="order">'+tiles.map((_,i)=>button((i+1)+'　'+(linked[i]===undefined?'…':tiles[linked[i]][0]),'undoTile('+i+')',linked[i]===undefined?'slot':'on')).join('')+'</div><div class="choices">'+opts+'</div>'
 }else{
 $('.activity').innerHTML='<div class="pairs"><div>'+tiles.map(([s],i)=>button((linked.includes(i)?(i+1)+' · ':'')+s,'selectLeft('+i+')',linked.includes(i)?'done':chosen===i?'on':'')).join('')+'</div><div>'+opts+'</div></div>'
 }
}
function undoTile(i){if(!cleared){linked.splice(i,1);paintTiles()}}
function selectLeft(i){if(!cleared&&!linked.includes(i)){chosen=i;paintTiles()}}
function pickTile(i){
 if(cleared||linked.includes(i))return
 if(!model.order){
 if(chosen<0)return say('先点左边的一张卡片。')
 if(chosen!==i)return fail('“'+model.tiles[chosen][0]+'”和“'+model.tiles[i][1]+'”不匹配。左卡仍选中，换一张右卡试试。')
 say('配对成功！'+model.tiles[i].join(' · '),'good')
 chosen=-1
 }
 linked.push(i);paintTiles();play([392+linked.length*82])
 if(!model.order&&linked.length===model.tiles.length)checkPuzzle()
}
function checkPuzzle(){
 if(linked.length!==model.tiles.length)return say('还有 '+(model.tiles.length-linked.length)+' 项待完成。')
 const err=linked.findIndex((v,i)=>v!==i)
 if(model.order&&err!==-1)return fail('从第 '+(err+1)+' 步开始需要调整，点上方已选的步骤可撤回。')
 win(model.order?'顺序正确，线索串起来了！':'所有线索都配对了！')
}
function quiz(){
 const q=current.qs[stage-1]
 roundQ=shuffle([1,2,3])
 const picture=current.model==='pond'&&stage===1?'<div class="pondReview" role="img" aria-label="池塘图。左右两片荷叶上各有一只青蛙，水中有鱼。">'+svg(pondPicture())+'</div>':''
 $('.activity').innerHTML=picture+'<div class="quiz">'+roundQ.map((n,i)=>button('<i>'+'ABC'[i]+'</i><span>'+q[n]+'</span>','choose('+i+')')).join('')+'</div>'
}
function showPondAction(){
 if(teacher||current.model!=='pond')return
 const button=$('#proceed button')
 if(button.getBoundingClientRect().bottom>innerHeight)button.scrollIntoView({block:'nearest'})
}
function choose(i){
 if(cleared||document.querySelectorAll('.quiz button')[i]?.disabled)return
 chosen=i
 document.querySelectorAll('.quiz button').forEach((e,j)=>e.classList.toggle('on',i===j))
 showPondAction()
}
function judge(){
 const key=current.id+':'+stage,q=current.qs[stage-1]
 if(!teacher&&chosen<0)return say('请先选择一个答案。')
 if(!teacher&&roundQ[chosen]!==1){
 if(!state.mistakes.includes(key))state.mistakes.push(key)
 save()
 const wrong=document.querySelectorAll('.quiz button')[chosen]
 wrong.className='wrong';wrong.disabled=true;chosen=-1
 return fail(q[4]+' 再选一次试试。')
 }
 if(!teacher&&!attempt)state.mistakes=state.mistakes.filter(k=>k!==key)
 document.querySelectorAll('.quiz button').forEach((e,i)=>{e.className=roundQ[i]===1?'done':chosen===i?'wrong':'';e.disabled=true})
 win(q[4]+(reviewing&&attempt?' 再独立答对一次，就能移出错题。':''))
}
function say(s,c=''){
 const f=$('#feedback');f.textContent=s;f.className=c
 if((c==='good'||c==='oops')&&f.getBoundingClientRect().bottom<0)toast(s)
}
function fail(s){attempt++;say(s,'oops');play([292,230],.13)}
function win(s){
 cleared=true
 if(!teacher){
 state.stars[current.id]=Math.max(stars(current),stage+1);save()
 $('#earned').innerHTML=starrow(stars(current))
 }
 say(s,'good');nextBtn();showPondAction();play([523,659,784],.13)
 const e=document.createElement('div');e.className='spark';e.innerHTML=many(8,i=>'<i style="--i:'+i+'">'+ic('star',24)+'</i>')
 $('#desk').append(e);setTimeout(()=>e.remove(),1000)
}
function finish(){
 const [prompt,reason]=reflections[current.code]
 const id=current.id,ls=part(current.island),master=total(ls)===ls.length*3
 const next=teacher?lessons[(id+1)%72]:nextLesson(id+1)
 const done=!teacher&&total()===216
 if(!teacher){state.last=next.id;save()}
 popup(teacher?'本节小结':done?'全地图满星！':master?'获得勋章 · '+islands[current.island][6]:'本站完成！',`<div class="finish"><img src="fox.png" alt="">${teacher?'':starrow(stars(current))}<h3>${current.code}　${current.name}</h3><div class="recall"><b>说一说</b> ${prompt}<details><summary>核对思路和知识点</summary><p>${reason}</p><p>${current.note}</p></details></div></div>
 <div class="row">${button('回到地图','home()')}${button('重新挑战','start('+id+')')}${social.shareButton()}${done?button('领取通关证书','diploma()','gold'):button('下一关 · '+next.name,'start('+next.id+')','gold')}</div>`)
 play([523,659,784,1046],.19)
}
document.addEventListener('keydown',e=>{
 if(e.repeat||modal.open||view!=='lesson'||e.target.tagName==='INPUT')return
 if(e.key==='Escape')home()
 if(stage&&'abcABC123'.includes(e.key))choose('abc123'.indexOf(e.key.toLowerCase())%3)
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#proceed button')?.click()}
})
