const http = require('http');
const GetServer = require('./get');
const PostServer = require('./post');

class Server {
    constructor(port) {
        this.port = port;
        this.getHandler = new GetServer();
        this.postHandler = new PostServer();
    }

    start() {
        const server = http.createServer((req, res) => {
            if (req.method === 'GET') {
                if (req.url.startsWith('/writeFile') || req.url.startsWith('/readFile')) {
                    console.log("hello")
                    this.postHandler.handlePostRequest(req, res);
                } else {
                    this.getHandler.handleGetRequest(req, res);
                }
            } else {
                res.statusCode = 405;
                res.end("<h3>405: Method Not Allowed</h3>");
            }
        });

        const PORT = process.env.PORT || this.port;
        server.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}/`);
        });
    }
}

new Server(3000).start();
