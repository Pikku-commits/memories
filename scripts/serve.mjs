import http from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve(process.argv[2]==='dist'?'dist':'.');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.mp3':'audio/mpeg','.woff2':'font/woff2','.ttf':'font/ttf','.svg':'image/svg+xml'};
http.createServer(async(req,res)=>{
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const dest=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
    if(!dest.startsWith(root+path.sep))throw Error();
    const meta=await stat(dest);if(!meta.isFile())throw Error();
    res.writeHead(200,{'Content-Type':types[path.extname(dest)]||'application/octet-stream','Content-Length':meta.size});
    createReadStream(dest).pipe(res);
  }catch{res.writeHead(404);res.end();}
}).listen(Number(process.env.PORT)||5173,'127.0.0.1',()=>console.log('Open http://localhost:'+(process.env.PORT||5173)));
