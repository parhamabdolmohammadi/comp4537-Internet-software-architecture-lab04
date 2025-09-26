const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

class FileServer {
    constructor(port) {
        this.port = port;
    }

    start() {
        const server = http.createServer((req, res) => {
            const parsedUrl = url.parse(req.url, true);
            const pathname = parsedUrl.pathname;
            const query = parsedUrl.query;

            res.setHeader('Content-Type', 'text/html');

            if (pathname === '/writeFile') {
                const FILE_PATH = path.join(__dirname, 'file.txt');
                const text = query.text;

                if (!text) {
                    res.statusCode = 400;
                    res.end("<h3>Missing query parameter: text</h3>");
                    return;
                }

                fs.appendFile(FILE_PATH, text + "\n", (err) => {
                    if (err) {
                        res.statusCode = 500;
                        res.end(`<h3>Error writing to file: ${err}</h3>`);
                    } else {
                        res.statusCode = 200;
                        res.end(`<h3>Text "${text}" appended to file.txt</h3>`);
                    }
                });
            }

            else if (pathname.startsWith('/readFile')) {
                const fileName = pathname.split('/')[2];
                const FILE_PATH = path.join(__dirname, fileName);

                fs.readFile(FILE_PATH, 'utf8', (err, data) => {
                    if (err) {
                        res.statusCode = 404;
                        res.end(`<h3>404: File not found (${fileName})</h3>`);
                    } else {
                        res.statusCode = 200;
                        res.end(`<p>${data}</p>`);
                    }
                });
            }

            else {
                res.statusCode = 404;
                res.end("<h3>404: Endpoint not found</h3>");
            }
        });

        server.listen(this.port, () => {
            console.log(`Server running at http://localhost:${this.port}/`);
        });
    }
}

new FileServer(3000).start();
