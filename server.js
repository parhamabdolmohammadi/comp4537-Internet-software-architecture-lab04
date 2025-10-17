const http = require('http');
const GetServer = require('./get');
const PostServer = require('./post');
const { SERVER_MESSAGES } = require('./module/lang/en');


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
          console.log(SERVER_MESSAGES.HELLO_LOG);
          this.postHandler.handlePostRequest(req, res);
        } else {
          this.getHandler.handleGetRequest(req, res);
        }
      } else {
        res.statusCode = 405;
        res.end(SERVER_MESSAGES.METHOD_NOT_ALLOWED);
      }
    });

    const PORT = process.env.PORT || this.port;
    server.listen(PORT, () => {
      console.log(SERVER_MESSAGES.SERVER_RUNNING(PORT));
    });
  }
}

new Server(3000).start();
