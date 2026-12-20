const http = require('http');
const fs = require('fs');
const path = require('path');

const pages = new Map([
  ['/', 'index.html'],
  ['/about', 'about.html'],
  ['/contact', 'contact.html']
]);

http.createServer((req, res) => {
  console.log(req.method, req.url);
  const pathname = req.url.split('?')[0];
  const isCss = pathname === '/style.css';
  const found = isCss || pages.has(pathname);

  if (found && req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    return res.end();
  }

  const file = isCss
    ? path.join(__dirname, 'public', 'style.css')
    : path.join(__dirname, 'views', pages.get(pathname) || '404.html');

  fs.readFile(file, (error, content) => {
    if (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Unable to read the requested file.');
    }

    const type = isCss ? 'text/css' : 'text/html';
    res.writeHead(found ? 200 : 404, { 'Content-Type': type + '; charset=utf-8' });
    res.end(content);
  });
}).listen(3000, () => {
  console.log('Fitness Log is running at http://localhost:3000');
});
