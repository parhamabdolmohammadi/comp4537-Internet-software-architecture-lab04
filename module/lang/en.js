


const POST_MESSAGES = {
  MISSING_TEXT: '<h3>Missing query parameter: text</h3>',
  WRITE_SUCCESS: (text) => `<h3>Text "${text}" appended to file.txt</h3>`,
  WRITE_ERROR: (err) => `<h3>Error writing to file: ${err}</h3>`,
  FILE_NOT_FOUND: (fileName) => `<h3>404: File not found (${fileName})</h3>`,
  FILE_CONTENT: (data) => `<p>${data}</p>`,
  ENDPOINT_NOT_FOUND: '<h3>404: Endpoint not found</h3>',
};



const GET_MESSAGES = {
  GREETING: "Hello %NAME%, What a beautiful day. Server current date and time is",
  HELLO_WORLD: '<h1>Hello, World!</h1>',
  GREETING_TEMPLATE: (message, date) => `<h1 style="color:blue">${message} ${date}</h1>`
};


const SERVER_MESSAGES = {
  HELLO_LOG: 'hello',
  METHOD_NOT_ALLOWED: '<h3>405: Method Not Allowed</h3>',
  SERVER_RUNNING: (port) => `Server running at http://localhost:${port}/`
};

module.exports = {
  POST_MESSAGES,
  GET_MESSAGES,
  SERVER_MESSAGES
};