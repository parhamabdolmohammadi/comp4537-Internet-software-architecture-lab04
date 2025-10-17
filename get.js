const url = require('url');
const DateUtils = require('./module/utils');
const { GET_MESSAGES } = require('./module/lang/en');
class GetServer {
  handleGetRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const query = parsedUrl.query;

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');

    if (query.name) {
      const message = GET_MESSAGES.GREETING.replace('%NAME%', query.name);
      res.end(GET_MESSAGES.GREETING_TEMPLATE(message, DateUtils.getDate()));
    } else {
      res.end(GET_MESSAGES.HELLO_WORLD);
    }
  }
}

module.exports = GetServer;
