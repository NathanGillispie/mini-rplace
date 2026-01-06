import http from "http"
import app from "./app.js"
import { setupWebSocket } from "./websocket.js"

const port = process.env.PORT || 10000;
const server = http.createServer(app);
server.keepAliveTimeout = 120 * 1000;
server.headersTimeout = 120 * 1000;

// attach websocket
setupWebSocket(server);

server.listen(port, () => {
  console.log(`App listening on port ${port}!`);
})

