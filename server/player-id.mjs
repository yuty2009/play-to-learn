// Optional, stateless ID issuer for self-hosted builds. Bind only to loopback.
import {createServer} from 'node:http'
import {randomUUID} from 'node:crypto'

const server=createServer((req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  if(req.url!=='/science-isles/player-id')return res.writeHead(404).end('{}')
  if(req.method!=='POST')return res.writeHead(405,{Allow:'POST'}).end('{}')
  if(req.headers['transfer-encoding']||Number(req.headers['content-length']||0)!==0)
    return res.writeHead(400).end('{}')
  res.end(JSON.stringify({id:randomUUID()}))
})
server.listen(Number(process.env.PORT||8791),'127.0.0.1',()=>{
  console.log('Player ID endpoint on 127.0.0.1:'+server.address().port)
})
