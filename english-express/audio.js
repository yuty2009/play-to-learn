'use strict'
// All recordings stay in this page's memory. No speech recognition or upload.
const voice=(()=>{
 const engine=window.speechSynthesis
 let utter,watch,button,token=0,recorder,stream,recordTimer,blobURL,session=0
 function cancel(){
  token++
  clearTimeout(watch)
  if(utter)engine?.cancel()
  utter=null
  if(button)button.classList.remove('speaking')
  button=null
 }
 function say(text,el,slow=false,onFailure){
  if(recorder?.state==='recording'){notify('先停止录音，再播放示范。');return}
  const audio=document.querySelector('#myAudio')
  if(audio)audio.pause()
  cancel()
  const t=token
  const fail=()=>{
   if(t!==token)return
   cancel()
   if(onFailure)onFailure()
   notify('没有可用的英语朗读，请看文字或请老师领读。')
  }
  if(!engine||!window.SpeechSynthesisUtterance){fail();return}
  try{
   utter=new SpeechSynthesisUtterance(text)
   const en=engine.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang))
   const v=en.find(v=>v.localService&&v.lang==='en-US')||en.find(v=>v.localService)||en[0]
   if(v)utter.voice=v
   utter.lang=v?.lang||'en-US'
   utter.rate=slow?.66:.9
   button=el
   el?.classList.add('speaking')
   watch=setTimeout(fail,4800)
   utter.onstart=()=>{if(t===token)clearTimeout(watch)}
   utter.onend=()=>{if(t===token){clearTimeout(watch);el?.classList.remove('speaking');button=null;utter=null;token++}}
   utter.onerror=fail
   engine.speak(utter)
  }catch{fail()}
 }
 function stopMic(){
  clearTimeout(recordTimer)
  if(recorder?.state==='recording')recorder.stop()
  stream?.getTracks().forEach(track=>track.stop())
  stream=null
 }
 function clean(){
  session++;cancel();stopMic()
  if(blobURL)URL.revokeObjectURL(blobURL)
  blobURL=null
  recorder=null
  const btn=document.querySelector('#record'),audio=document.querySelector('#myAudio')
  if(btn){btn.disabled=false;btn.textContent='录音对比'}
  if(audio){audio.pause();audio.removeAttribute('src');audio.hidden=true;audio.load()}
  const status=document.querySelector('#recordStatus')
  if(status)status.textContent=''
 }
 function bindRecorder(){
  const btn=$('#record'),audio=$('#myAudio'),status=$('#recordStatus')
  if(!btn)return
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
   btn.hidden=true;status.textContent='这台设备暂不支持录音，可以直接跟读。';return
  }
  audio.onplay=cancel
  btn.onclick=async()=>{
   if(recorder?.state==='recording'){stopMic();return}
   const t=++session
   cancel();audio.pause();btn.disabled=true
   status.textContent='请在浏览器中允许使用麦克风。'
   try{
    const mic=await navigator.mediaDevices.getUserMedia({audio:true})
    if(t!==session){mic.getTracks().forEach(track=>track.stop());return}
    stream=mic
    recorder=new MediaRecorder(mic)
    const pieces=[]
    recorder.ondataavailable=e=>{if(e.data.size)pieces.push(e.data)}
    recorder.onstop=()=>{
     if(t!==session)return
     stopMic()
     if(blobURL)URL.revokeObjectURL(blobURL)
     blobURL=URL.createObjectURL(new Blob(pieces,{type:recorder.mimeType}))
     audio.src=blobURL;audio.hidden=false
     btn.textContent='重新录音';btn.disabled=false
     status.textContent='听一听，哪一个词还可以说得更清楚？'
    }
    recorder.start()
    audio.hidden=true;btn.textContent='停止录音';btn.disabled=false
    status.textContent='正在录音，最多 30 秒。'
    recordTimer=setTimeout(stopMic,30000)
   }catch{
    if(t!==session)return
    stopMic();btn.disabled=false;status.textContent='未能使用麦克风，可以直接跟读，无需录音。'
   }
  }
 }
 engine?.getVoices()
 return {say,cancel,clean,bindRecorder}
})()
