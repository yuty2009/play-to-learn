// Share the hub server so navigation works on all local ports.
const server = require('../preview.cjs')
if (require.main === module) {
  server.listen(Number(process.env.PORT || 4176),'127.0.0.1',()=>{
    console.log('英语快线 · http://127.0.0.1:'+server.address().port+'/english-express/')
  })
}
module.exports=server
