import http from 'http';

const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'GET' && req.url === '/health') {
        res.statusCode = 200;
        res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
        } else if (req.method === 'GET' && req.url === '/users') {
        res.statusCode = 200;
        res.end(JSON.stringify([{ id: 1, name: "Alex" }]));
        } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Not found" }));
        }
        });

server.listen(3000, () => {
    console.log('Server is running on port 3000');
});