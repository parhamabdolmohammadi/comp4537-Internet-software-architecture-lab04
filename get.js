const url = require('url');
const DateUtils = require('./module/utils');
const lang = require('./module/lang/en');

class GetServer {
    handleGetRequest(req, res) {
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
}

module.exports = GetServer;
