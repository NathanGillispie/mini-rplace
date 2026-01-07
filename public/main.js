console.log("Hello world!");

/**
 * Returns promise fulfilled by object with keys: ["palette", "pixels", "cooldownMs"]
 */
function pullBoard() {
  return fetch("/api/board").then((response) => {
    if (!response.ok) throw new Error("GET /api/board not successful!");
    return response.json();
  }).catch(console.error);
}

function pushPixels(index, color) {
  return fetch("/api/place", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      index,
      color
    })
  }).then((response) => {
    if (!response.ok) throw new Error("POST /api/place not successful!");
    return response.json();
  });
}

function updatePixels(index, color) {
  pixels[index] = color;
}

function getRandomColor() {
  const colors = Object.values(palette);
  return colors.at(Math.floor(Math.random() * colors.length));
}

// Initial load of pixels
let { palette, pixels, cooldownMs } = await pullBoard();

let ws;
try {
  ws = new WebSocket(`ws://${location.host}`);
} catch (e) {
  console.error(e);
  ws = new WebSocket(`wss://${location.host}`);
}

ws.onmessage = (event) => {
  const message = JSON.parse(event.data);

  switch (message.type) {
    case "BOARD_STATE":
      console.log("WS recieved BOARD_STATE:", message.pixels);
      // set board
      pixels = message.pixels;
      break;
    case "PIXEL_UPDATE":
      console.log("WS recieved PIXEL_UPDATE:", message);
      updatePixels(message.index, message.color);
      break;
  }
};

// TESTING SETTING PIXELS
document.addEventListener("click", (e) => {
  pushPixels(0, getRandomColor()).then((response)=>{
    console.log("Response to setting pixels:", response);
  }).catch(console.error);
});
