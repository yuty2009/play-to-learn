// Mirror the Pages project path on loopback.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const mime = {'.html':'text/html', '.css':'text/css', '.js':'text/javascript',
  '.webp':'image/webp', '.png':'image/png', '.svg':'image/svg+xml'}
const server = http.createServer((req,res) => {
  const pathName = req.url.split('?')[0]
  if (!pathName.startsWith('/english-express/')) return res.writeHead(404).end()
  const url = pathName.slice('/english-express'.length)
  const file = url.endsWith('/') ? url + 'index.html' : url
  const type = mime[path.extname(file)]
  if (!['GET','HEAD'].includes(req.method) || !type || !/^\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.[a-z]+$/i.test(file)) {
    res.writeHead(404).end()
    return
  }
  fs.readFile(path.join(__dirname,file), (err,data) => {
    if (err) return res.writeHead(404).end()
    res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'})
    res.end(data)
  })
})
if (require.main === module) {
  server.listen(Number(process.env.PORT || 4176),'127.0.0.1',()=>{
    console.log('英语快线 · http://127.0.0.1:'+server.address().port+'/english-express/')
  })
}
module.exports=server
