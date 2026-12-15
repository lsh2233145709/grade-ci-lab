const http = require('http');
const port = process.env.PORT || 3200;
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true }));
  } else {
    res.writeHead(404);
    res.end('not found');
  }
});
server.listen(port, () => {
  console.log(`server listen on ${port}`);
});
