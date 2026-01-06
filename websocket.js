const { WebSocketServer } = require("ws");
const sessions = require("./state/sessions.js");
const { parse } = require("cookie");
const { getBoard } = require("./state/board.js");

let wss;

function setupWebSocket(server) {
  wss = new WebSocketServer({ server });

  wss.on("connection", (socket, request) => {
    const cookies = parse(request.headers.cookie || "");
    const sid = cookies.sid;

    if (!sid || !sessions.has(sid)) {
      socket.close();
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

exports.setupWebSocket = setupWebSocket;
