const http = require("http");
const app = require("./app.js");
const { setupWebSocket } = require("./websocket.js");

const port = process.env.PORT || 3001;
const server = http.createServer(app);

// attach websocket
setupWebSocket(server);

server.listen(port, () => {
  console.log(`App listening on port ${port}!`);
})
server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;

