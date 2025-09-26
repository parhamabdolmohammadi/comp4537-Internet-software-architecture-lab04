const http = require('http');
const url = require('url');
const DateUtils = require('./module/utils');
const lang = require('./module/lang/en');

class GetServer {
    constructor(port) {
        this.port = port;
    }

    handleRequest(req, res) {
        const parsedUrl = url.parse(req.url, true);
        const query = parsedUrl.query;

        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');

        if (query.name) {
            const message = lang.greeting.replace("%NAME%", query.name);
            res.end(`<h1 style="color:blue">${message} ${DateUtils.getDate()}</h1>`);
        } else {
            res.end('<h1>Hello, World!</h1>');
        }
    }

    start() {
        const server = http.createServer((req, res) => this.handleRequest(req, res));
        server.listen(this.port, () => {
            console.log(`Server running at http://localhost:${this.port}/`);
        });
    }
}


new GetServer(3000).start();
