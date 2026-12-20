// Constant horizontal velocity and free fall in the absence of air drag.
// World units in metres and seconds. 1 m = 7 SVG units, g = 10 m/s².
let flight,raf
function stopRescue(){cancelAnimationFrame(raf);flight=null}
function rescue(round=1,points=0){
 cleanup();view='rescue';document.body.className='playing'
 const v=[6,8,10,10,12][round-1],t=[2,2,2.5,3,3][round-1]
 flight={x:0,round,points,v,t,target:65+5*Math.floor(Math.random()*6),phase:'ready',drop:null,airtime:0,paused:false}
 main.innerHTML=`<div class="board rescue">
 <div class="top row">${button(ic('back')+'地图','home()','paper')}${button('乐园','arcade()','paper')}<div class="trail">海上救援　${round} / 5</div><div class="coins">${ic('star')} ${points} 分</div>${tools()}</div>
 <section id="desk"><div class="flightInfo row"><strong>航速 ${v} m/s</strong><strong>下落用时 ${t} s</strong><strong>平台 ${flight.target} m</strong><strong id="distance">位置 0 m</strong></div>
 <svg id="flightSky" viewBox="0 0 800 530" aria-label="直升机从左向右匀速飞行，向浮台投送补给">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#68cef9"/><stop offset="1" stop-color="#fffad8"/></linearGradient><clipPath id="window"><circle cx="14" cy="-41" r="25"/></clipPath></defs>
 ${box(0,0,800,530,'url(#sky)',0,'none')+dot(660,88,55,'#fff4b2','none')+many(6,i=>group(46+i*145,65+(i*97%211),dot(0,0,18,W,'none')+dot(27,-3,27,W,'none')+dot(53,4,16,W,'none')+box(-13,0,78,18,W,8,'none')))+path('M0 421V313L55 280 87 315 105 299 210 409 277 381 380 414 553 357 638 399 800 249V440Z','#85ccbd','none')+box(0,419,800,115,'#168ec4',0,'none')+many(24,i=>line(i*34,429+i%3*7,i*34+13,429+i%3*7,'#83e7eb',3))}
 ${group(50+7*flight.target,419,box(-36,-2,72,23,'#ff873a',6)+box(-35,-6,70,12,Y,4)+line(0,-6,0,-59)+path('M0 -58L36 -47 0 -35Z',R)+dot(0,-5,8,W,R))}
 ${group(0,0,grid(50,470,10,70,10)).replaceAll(D,W)+label(775,496,'m',W)}
 <g id="track"></g><g id="craft">${path('M-17 -52L-78 -62 -96 -93 -110 -92 -98 -49 -15 -31Z','#f87643')+line(-12,-71,-12,-90,D,6)+line(-80,-90,52,-90,D,6)+box(-51,-75,103,62,Y,31)+dot(14,-41,25,'#acf4ff')}
<image href="cat.png" x="-11" y="-63" width="50" height="50" clip-path="url(#window)"/>${line(-30,-20,-38,-7,D,4)+line(20,-15,25,-7,D,4)+line(-46,-7,40,-7,D,5)+dot(-32,-46,8,R)}</g>
 <g id="parcel">${cargo(0,0,27)}</g></svg>
 <div id="aim"></div><div class="flightActions row"><div id="message" role="status">让补给箱落在黄色平台上。离机后它仍以原来的水平速度前进。</div>
 ${button('原理','flightHelp()','help')}${button('暂停','pauseFlight()','pause')}${button('起飞','flyAction()','gold fly')}</div></section></div>`
 renderFlight()
}
function flightHelp(){
 if(!flight.paused&&flight.phase==='moving')pauseFlight()
 popup('为什么要提前投放？','<p>忽略空气阻力，箱子离开飞机后保持水平速度，同时受重力向下加速。提前量等于航速乘下落时间。</p><p>例如航速 8 m/s、下降 2 s，箱子会再前进 16 m。若平台在 70 m，就在 54 m 处投放。</p><p>这是拓展模型。取 g＝10 N/kg，下落高度 h＝½gt²。投放前暂停，可用滑块定位到整米处，也可按每次 0.1 s 单步前进。平台中心左右 5 m 内算命中。</p>'+button('返回','modal.close()','gold'))
}
function renderFlight(){
 const f=flight,x=50+7*f.x,y=413-35*f.t*f.t
 $('#craft').setAttribute('transform','translate('+x+' '+(y-2)+')')
 $('#parcel').setAttribute('transform','translate('+x+' '+(y+35*f.airtime**2)+')')
 if($('#aim input'))$('#aim input').value=Math.round(f.x)
 $('#distance').textContent='位置 '+f.x.toFixed(1)+' m'
 $('#track').innerHTML=(f.drop===null?line(x,y,x,467,D,2,'5 7'):many(1+Math.floor(f.airtime*8),i=>dot(50+(f.drop+f.v*i/8)*7,y+35*(i/8)**2,3,W,D)))
}
function flyAction(){
 const f=flight
 if(f.phase==='end')return rescue(f.round===5?1:f.round+1,f.round===5?0:f.points)
 if(f.phase==='ready'){
 f.phase='moving';f.prev=performance.now()
 $('.fly').textContent='投放！'
 $('#message').textContent='点投放或按空格。可暂停，用滑块定位到整米处。'
 raf=requestAnimationFrame(tickFlight)
 }else if(f.drop===null){
 f.drop=f.x;$('.fly').disabled=true;$('.fly').textContent='下落中'
 play([550,420,300],.14)
 if(f.paused)pauseFlight()
 }
}
function pauseFlight(){
 const f=flight
 if(f.phase!=='moving')return toast('先按起飞。')
 f.paused=!f.paused;$('.pause').textContent=f.paused?'继续':'暂停'
 if(f.paused)$('.pause').insertAdjacentHTML('beforebegin',button('＋0.1 s','advanceFlight(.1)','stepFlight'))
 else $('.stepFlight')?.remove()
 $('#aim').innerHTML=f.paused&&f.drop===null?'<label>定位练习 <input aria-label="暂停定位（米）" type="range" min="0" max="100" value="'+Math.round(f.x)+'" oninput="flight.x=Number(this.value);renderFlight()"> 100 m</label>':''
}
function tickFlight(now){
 const f=flight
 if(!f||f.phase!=='moving')return
 if(!f.paused&&!document.hidden&&!modal.open)advanceFlight(Math.min((now-f.prev)/1000,.06))
 f.prev=now
 if(f.phase==='moving')raf=requestAnimationFrame(tickFlight)
}
function advanceFlight(dt){
 const f=flight
 if(f.drop!==null)dt=Math.min(dt,f.t-f.airtime)
 f.x+=f.v*dt
 if(f.drop!==null)f.airtime+=dt
 if(f.drop===null&&f.x>102){f.x=0;$('#message').textContent='错过了！飞机已折返，再试一次。'}
 renderFlight()
 if(f.airtime>=f.t-1e-7){
 const error=f.x-f.target,hit=Math.abs(error)<=5,pts=hit?Math.max(50,100-Math.round(Math.abs(error)*10)):0
 f.points+=pts;f.phase='end'
 $('.rescue .coins').innerHTML=ic('star')+f.points+' 分'
 $('.stepFlight')?.remove();$('.pause').remove();$('.fly').disabled=false;$('.fly').textContent=f.round===5?'再来一局':'下一次救援'
 play(hit?[523,659,784,1046]:[330,220],.16)
 $('#message').textContent=(hit?'命中！＋'+pts+' 分':error<0?'投早了':'投晚了')+'。落点 '+f.x.toFixed(1)+' m，偏差 '+Math.abs(error).toFixed(1)+' m。瞄准中心应在 '+f.target+' − '+f.v+' × '+f.t+' ＝ '+(f.target-f.t*f.v)+' m 处投放。'
 if(f.round===5){
 if(!teacher){state.record=Math.max(state.record,f.points);save()}
 $('#message').textContent+=' 本局共 '+f.points+' 分。'
 }
 }
}
document.addEventListener('keydown',e=>{
 if(view!=='rescue'||modal.open||e.repeat)return
 if(e.code==='Space'){e.preventDefault();if(!$('.fly').disabled)flyAction()}
 if(e.key==='Escape')home()
})
