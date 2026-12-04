const http=require('http'),fs=require('fs'),{WebSocketServer}=require('ws');
const server=http.createServer((q,r)=>{r.setHeader('Content-Type','text/html');r.end(fs.readFileSync('index.html'))});
const wss=new WebSocketServer({server});
let n=0; const peers=new Map();
wss.on('connection',ws=>{
  const id=++n; peers.set(id,ws);
  ws.send(JSON.stringify({type:'welcome',id,peers:[...peers.keys()].filter(k=>k!==id)}));
  ws.on('message',m=>{const d=JSON.parse(m); d.from=id; const t=peers.get(d.to); if(t) t.send(JSON.stringify(d));});
  ws.on('close',()=>{peers.delete(id); peers.forEach(p=>p.send(JSON.stringify({type:'left',id})));});
});
server.listen(3000,()=>console.log('http://localhost:3000'));