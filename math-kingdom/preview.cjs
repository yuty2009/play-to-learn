// Share the hub server so navigation works on all local ports.
const server = require('../preview.cjs')
if (require.main === module) {
  server.listen(Number(process.env.PORT || 4175),'127.0.0.1',()=>{
    console.log('数学王国 · http://127.0.0.1:'+server.address().port+'/math-kingdom/')
  })
}
module.exports=server
