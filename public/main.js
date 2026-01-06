console.log("Hello world!");

/**
 * Returns promise fulfilled by object with keys: ["palette", "pixels", "cooldownMs"]
 */
function getBoard() {
  return fetch("/api/board").then((response) => {
    if (!response.ok) throw new Error("GET /api/board not successful!");
    return response.json();
  }).catch(console.error);
}

function setPixels(index, color) {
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

function getRandomColor() {
  const colors = Object.values(palette);
  return colors.at(Math.floor(Math.random() * colors.length));
}

// Initial load of pixels
let { palette, pixels, cooldownMs } = await getBoard();

let ws;
try {
  ws = new WebSocket(`wss://${location.host}`);
} catch (e) {
  console.error(e);
  ws = new WebSocket(`ws://${location.host}`);
}

// TESTING SETTING PIXELS
document.addEventListener("click", (e) => {
  console.log("Setting pixel values");
  setPixels(0, getRandomColor()).then((response)=>{
    console.log("Response to setting pixels:", response);
  }).catch(console.error);
});
