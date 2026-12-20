// Run from the science-isles directory with Node.js. Only --images requires FFmpeg.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')
const subjects = ['physics', 'chemistry', 'biology']
const args = process.argv.slice(2)
const selected = args.filter(x => x !== '--images')
if (selected.some(x => !subjects.includes(x))) {
  throw Error('用法：node publish.cjs [physics|chemistry|biology] [--images]')
}

function convert(dir, source, target, width, quality) {
  const options = width ? ['-vf', 'scale=' + width + ':-2:flags=lanczos'] : []
  execFileSync('ffmpeg', ['-loglevel', 'error', '-i', source, ...options,
    '-frames:v', '1', '-c:v', 'libwebp', '-quality', String(quality), '-y', target],
    {cwd: dir, windowsHide: true})
}

for (const subject of selected.length ? new Set(selected) : subjects) {
  const dir = path.join(__dirname, subject)
  const read = file => fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n')
  const mascot = subject === 'physics' ? 'cat.png' : 'fox.png'
  const assets = [
    ['sea.png', 'map.webp', 0, 88], ['portrait.png', 'portrait.webp', 0, 88],
    ['sea.png', 'cover.webp', 880, 82], [mascot, 'guide.webp', 480, 90]
  ]
  for (const [src, out, width, quality] of assets) {
    if (args.includes('--images')) convert(dir, src, out, width, quality)
    if (!fs.existsSync(path.join(dir, out))) throw Error('图片缺失，请运行 node publish.cjs --images')
  }

  require(path.join(dir, 'check.cjs'))
  require(path.join(dir, 'build.cjs'))
  // A file:// image taints the score canvas. Embed the small mascot once for PNG export.
  const guide = fs.readFileSync(path.join(dir, 'guide.webp')).toString('base64')
  const page = read('source.html')
    .replace('<link rel="icon" href="' + mascot + '">', () =>
      '<link rel="icon" href="guide.webp"><script>const guideURL="data:image/webp;base64,' + guide + '"</script>')
    .replace('</head>', process.env.EDU_PLAYER_IDS === 'server' ? '<meta name="server-player-id"></head>' : '</head>')
    .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, file) => '<style>' + read(file) + '</style>')
    .replace(/<script src="([^"]+)"><\/script>/g, (_, file) => '<script>\n' + read(file) + '\n</script>')
    .replaceAll('url(sea.png)', 'url(map.webp)')
    .replaceAll('url(portrait.png)', 'url(portrait.webp)')
    .replaceAll('"' + mascot + '"', '"${guideURL}"')
  if (page.includes('<script src=') || page.includes('rel="stylesheet"') || !page.includes('class="logo"')) {
    throw Error(subject + ' 页面结构异常，请核对 source.html')
  }
  fs.writeFileSync(path.join(dir, 'index.html'), page)
  console.log(subject + '/index.html')
}
