import { WebSocketServer } from "ws"
import sessions from "./state/sessions.js"
import { parse } from "cookie"
import { getBoard } from "./state/board.js"

let wss;

function heartbeat() {
  this.isAlive = true;
}

export function setupWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on("connection", (socket, request) => {
    const cookies = parse(request.headers.cookie || "");
    const sid = cookies.sid;

    if (!sid || !sessions.has(sid)) {
      socket.close(1008, "Invalid session.");
      return;
    }

    const session = sessions.get(sid);

    socket.isAlive = true;

    socket.on("close", () => {
      console.log("ws close");
    });

    socket.on("error", console.error)
    socket.on("pong", heartbeat)

    socket.send(JSON.stringify({
      type: "BOARD_STATE",
      pixels: getBoard()
    }));
  });

  const interval = setInterval(function ping() {
    let numActiveClients = 0;
    wss.clients.forEach(function each(ws) {
      // Close connections that failed to "pong" the previous ping
      if (ws.isAlive === false) return ws.terminate();

      ws.isAlive = false;
      ws.ping();
      numActiveClients++;
    });

    if (numActiveClients > 0) {
      console.log(`There are ${numActiveClients} active clients`);
    }

  }, 30000);

  wss.on("close", () => { clearInterval(interval) });
}

export function broadcast(message) {
  if (!wss) return;

  const payload = JSON.stringify(message);

  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(payload);
    }
  }
}

