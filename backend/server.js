const http = require('node:http');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

const frontend = path.join(__dirname, '..', 'frontend');
const pages = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/style.css': ['style.css', 'text/css; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
};

const server = http.createServer(async (request, response) => {
  const pathname = request.url.split('?')[0];
  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' }).end('Method not allowed');
    return;
  }
  if (pathname === '/api/hello') {
    response.writeHead(200, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'Hello from the backend!' }));
    return;
  }
  if (!Object.hasOwn(pages, pathname)) {
    response.writeHead(404).end('Not found');
    return;
  }
  const [filename, contentType] = pages[pathname];
  try {
    const body = await readFile(path.join(frontend, filename));
    response.writeHead(200, { 'Content-Type': contentType }).end(body);
  } catch (error) {
    const status = error.code === 'ENOENT' ? 404 : 500;
    response.writeHead(status).end(status === 404 ? 'Page not found' : 'Unable to load page');
  }
});

server.listen(Number(process.env.PORT ?? 3100), '127.0.0.1', () => {
  console.log(`Demo running at http://127.0.0.1:${server.address().port}`);
});
