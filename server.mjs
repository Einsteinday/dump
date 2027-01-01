import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.join(__dirname, 'dist')
const port = Number(process.env.PORT) || 8080

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const contentType = MIME_TYPES[ext] || 'application/octet-stream'
  const isImmutableAsset = filePath.includes(`${path.sep}assets${path.sep}`)
  const cacheControl =
    ext === '.html' || filePath.endsWith('sw.js')
      ? 'no-cache'
      : isImmutableAsset
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=3600'

  res.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
  })
  fs.createReadStream(filePath).pipe(res)
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0]
  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '')
  let filePath = path.join(distDir, safePath === '/' ? 'index.html' : safePath)

  if (!filePath.startsWith(distDir)) {
    res.writeHead(403)
    res.end('Forbidden')
    return
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      sendFile(res, filePath)
      return
    }
    const fallback = path.join(distDir, 'index.html')
    fs.stat(fallback, (fallbackErr) => {
      if (fallbackErr) {
        res.writeHead(404)
        res.end('Not Found')
        return
      }
      sendFile(res, fallback)
    })
  })
})

server.listen(port, '0.0.0.0', () => {
  console.log(`DUMP PWA listening on http://0.0.0.0:${port}`)
})
