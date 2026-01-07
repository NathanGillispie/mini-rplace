console.log("Hello world!");

let selectedColor;

/**
 * Returns promise fulfilled by object with keys: ["palette", "pixels", "cooldownMs"]
 */
function pullBoard() {
  return fetch("/api/board").then((response) => {
    if (!response.ok) throw new Error("GET /api/board not successful!");
    return response.json();
  }).catch(console.error);
}

function pushPixel(index, color) {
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

function setPaletteElements(palette) {
  const container = document.querySelector(".palette");
  Object.entries(palette).forEach(([key, value]) => {
    const swatch = document.createElement("div");
    swatch.className = "color-swatch";
    swatch.style.cssText = `--i:${key};`;
    swatch.style.backgroundColor = value;
    swatch.addEventListener("click", () => {
      selectedColor = value;
      const selectedEls = document.querySelectorAll(".color-swatch.selected");
      selectedEls.forEach(el => {
        el.classList.remove("selected");
      });
      swatch.classList.add("selected");
      console.log("selected color:", value);
    });
    container.appendChild(swatch); 
  });
}

/**
 * Called on board updates. To update pixel colors use updatePixels.
 */
function setPixelColors(pixels) {
  const p = document.querySelectorAll(".pixel");
  for (let i = 0; i < p.length; i++) {
    p[i].style.backgroundColor = pixels[i];
  }
}

/**
 *  Called only at the start.
 */
function addPixelListeners() {
  const p = document.querySelectorAll(".pixel");
  for (let i = 0; i < p.length; i++) {
    p[i].addEventListener("click", () => {
      if (selectedColor == null) return;
      if (selectedColor === pixels[i]) return;
      pushPixel(i, selectedColor);
    });
  }
}

function updatePixels(index, color) {
  pixels[index] = color;
  document.querySelector(".pixel-grid").children[index].style.backgroundColor = color;
}

function getRandomColor() {
  const colors = Object.values(palette);
  return colors.at(Math.floor(Math.random() * colors.length));
}

// Initial load of pixels
let { palette, pixels, cooldownMs } = await pullBoard();
setPaletteElements(palette);
setPixelColors(pixels);
addPixelListeners();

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
      setPixelColors(pixels);
      break;
    case "PIXEL_UPDATE":
      console.log("WS recieved PIXEL_UPDATE:", message);
      updatePixels(message.index, message.color);
      break;
  }
};

const toggleBtn = document.getElementById("toggle-info");
const infoPanel = document.getElementById("info-panel");

toggleBtn.addEventListener("click", () => {
  infoPanel.classList.toggle("collapsed");
});

