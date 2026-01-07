import { WebSocketServer } from "ws"
import sessions from "./state/sessions.js"
import { parse } from "cookie"
import { getBoard } from "./state/board.js"

let wss;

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

    socket.send(JSON.stringify({
      type: "BOARD_STATE",
      pixels: getBoard()
    }));

    socket.on("message", (data) => {
      console.log("ws message:", data);
    });

    socket.on("close", () => {
      console.log("ws close");
    });

  });
}

export function broadcast(message) {
  if (!wss) return;

  const payload = JSON.stringify(message);
  console.log("Broadcasting over websockets:", payload);

  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(payload);
    }
  }
}

