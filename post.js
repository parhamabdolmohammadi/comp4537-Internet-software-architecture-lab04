const url = require('url');
const fs = require('fs');
const path = require('path');
const { POST_MESSAGES } = require('./module/lang/en');

class PostServer {
  handlePostRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    res.setHeader('Content-Type', 'text/html');

    if (pathname.startsWith('/writeFile')) {
      const FILE_PATH = path.join(__dirname, 'file.txt');
      const text = query.text;

      if (!text) {
        res.statusCode = 400;
        res.end(POST_MESSAGES.MISSING_TEXT);
        return;
      }

      fs.appendFile(FILE_PATH, text + "\n", (err) => {
        if (err) {
          res.statusCode = 500;
          res.end(POST_MESSAGES.WRITE_ERROR(err));
        } else {
          res.statusCode = 200;
          res.end(POST_MESSAGES.WRITE_SUCCESS(text));
        }
      });
    }

    else if (pathname.startsWith('/readFile')) {
      const fileName = pathname.split('/')[2];
      const FILE_PATH = path.join(__dirname, fileName);

      fs.readFile(FILE_PATH, 'utf8', (err, data) => {
        if (err) {
          res.statusCode = 404;
          res.end(POST_MESSAGES.FILE_NOT_FOUND(fileName));
        } else {
          res.statusCode = 200;
          res.end(POST_MESSAGES.FILE_CONTENT(data));
        }
      });
    }

    else {
      res.statusCode = 404;
      res.end(POST_MESSAGES.ENDPOINT_NOT_FOUND);
    }
  }
}

module.exports = PostServer;
