const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Server is running\n');
});

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});

// Handle GET request to "/"
server.on('request', (req, res) => {
    if (req.method === 'GET' && req.url === '/') {
        res.end('GET request received\n');
    }
});