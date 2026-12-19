// 从三个离线单文件生成 GitHub Pages 轻量版。运行 node publish.cjs，需要 FFmpeg 的 libwebp 编码器。
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
for(const [folder,title,pet] of [['physics','物理奇航','cat'],['chemistry','化学奇境','fox'],['biology','生命奇旅','fox']]){
 if(process.argv[3]&&folder!==process.argv[3])continue
 const dest=path.join(__dirname,folder)
 const src=path.join(process.argv[2]||__dirname,title+'-单文件版.html')
 const raw=fs.readFileSync(src,'utf8')
 const assets=[...raw.matchAll(/installMap\('--(map|portrait)-art','([A-Za-z0-9+/=]+)'\)/g)]
 const mascot=raw.match(/const (?:cat|fox)URL="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)
 if(assets.length!==2||!mascot)throw Error('单文件结构发生变化，请核对资源标记')
 fs.mkdirSync(dest,{recursive:true})
 function encode(s,name,width,quality){
  const args=['-loglevel','error','-i','pipe:0']
  if(width)args.push('-vf','scale='+width+':-2:flags=lanczos')
  execFileSync('ffmpeg',[...args,'-frames:v','1','-c:v','libwebp','-quality',''+quality,'-y',path.join(dest,name+'.webp')],{input:Buffer.from(s,'base64'),windowsHide:true})
 }
 for(const [,name,b64] of assets)encode(b64,name,0,88)
 encode(assets[0][2],'cover',880,82)
 encode(mascot[1],'guide',480,90)
 const start=raw.indexOf('<script>\nfunction installMap(')
 const stop=raw.indexOf('</script>',start)
 if(start<0||stop<0)throw Error('不能定位内嵌图片')
 const app=(raw.slice(0,start)+'<link rel="icon" href="guide.webp"><script>const '+pet+'URL="guide.webp"</script>'+raw.slice(stop+9))
 .replace('</head>',process.env.EDU_PLAYER_IDS==='server'?'<meta name="server-player-id"></head>':'</head>')
 .replaceAll('var(--map-art)','url(map.webp)').replaceAll('var(--portrait-art)','url(portrait.webp)')
 .replace('<div class="logo">','<a href="../" aria-label="返回科学探险站" title="返回科学探险站" class="logo" style="text-decoration:none">')
 .replace(title+'</b></div>',title+'</b></a>')
 if(app.includes(';base64,')||!app.includes('href="../"')||!app.includes('</b></a>'))throw Error('生成失败')
 fs.writeFileSync(path.join(dest,'index.html'),app)
}
fs.writeFileSync(path.join(__dirname,'.nojekyll'),'')
