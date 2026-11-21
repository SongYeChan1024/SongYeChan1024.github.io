import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.env.PORT || 4179);
const clients = new Set();
const mime = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.png':'image/png', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.json':'application/json', '.ico':'image/x-icon' };
const reload = '<script>const updates=new EventSource("/__dev/events");updates.onmessage=()=>location.reload();</script>';
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  if(url.pathname === '/__dev/events') {
    res.writeHead(200, {'Content-Type':'text/event-stream','Cache-Control':'no-cache','Connection':'keep-alive'});
    res.write(': connected\n\n'); clients.add(res); req.on('close',()=>clients.delete(res)); return;
  }
  try {
    const pathname=decodeURIComponent(url.pathname);
    const file=path.resolve(root, '.'+pathname, pathname.endsWith('/')?'index.html':'');
    if(!file.startsWith(root+path.sep) || pathname.split('/').some(p=>p.startsWith('.'))) {res.writeHead(403);res.end();return;}
    if(!(await stat(file)).isFile()) throw new Error('not a file');
    let body=await readFile(file);const extension=path.extname(file);
    if(extension==='.html')body=Buffer.from(body.toString().replace('</body>',reload+'</body>'));
    res.writeHead(200,{'Content-Type':mime[extension]||'application/octet-stream','Cache-Control':'no-store'});res.end(body);
  } catch {res.writeHead(404,{'Content-Type':'text/plain'});res.end('Not found');}
});
let timer;
const watcher=watch(root,{recursive:true},(_,name)=>{if(!name||name.startsWith('.git')||name.startsWith('tools'))return;clearTimeout(timer);timer=setTimeout(()=>clients.forEach(c=>c.write('data: reload\n\n')),220);});
server.listen(port,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:'+port+' (auto reload enabled)'));
process.on('SIGINT',()=>{watcher.close();clients.forEach(c=>c.end());server.close();});
