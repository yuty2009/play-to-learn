// Share the hub server so navigation works on all local ports.
const server = require('../preview.cjs')
if (require.main === module) {
  server.listen(Number(process.env.PORT || 4174),'127.0.0.1',()=>{
    console.log('时空奇旅 · http://127.0.0.1:'+server.address().port+'/chrono-atlas/')
  })
}
module.exports=server
