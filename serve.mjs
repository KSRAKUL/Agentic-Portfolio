// Shows the finished website on this computer. Run: node serve.mjs, then open http://localhost:4321
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain' }
const root = path.resolve('site')
http.createServer((q, a) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0])), code = 200
  if (!f.startsWith(root)) f = root
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html')
  if (!fs.existsSync(f)) { f = path.join(root, '404.html'); code = 404 }
  const t = type[path.extname(f)] || 'application/octet-stream', zip = /text|svg/.test(t)
  a.writeHead(code, { 'Content-Type': t, ...(zip && { 'Content-Encoding': 'gzip' }) })
  const b = fs.readFileSync(f); a.end(zip ? zlib.gzipSync(b) : b)
}).listen(4321, '127.0.0.1', () => console.log('http://localhost:4321'))
