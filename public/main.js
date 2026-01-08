let selectedColor;
let coolingDown = false;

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
  let i = 0;
  Object.entries(palette).forEach(([key, value]) => {
    const swatch = document.createElement("div");
    swatch.className = "color-swatch";
    swatch.style.cssText = `--i:${i++};`;
    swatch.style.backgroundColor = value;
    swatch.addEventListener("click", () => {
      selectedColor = value;
      const selectedEls = document.querySelectorAll(".color-swatch.selected");
      selectedEls.forEach(el => {
        el.classList.remove("selected");
      });
      swatch.classList.add("selected");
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
 *  Called every time pixel pushes successfully
 */
function restartCooldown() {
  coolingDown = true;
  setTimeout(()=>{
    coolingDown = false;
  }, cooldownMs);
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
      if (coolingDown) return;
      pushPixel(i, selectedColor).then(restartCooldown);
    });
    p[i].addEventListener("touchstart", ()=>{
      p[i].classList.add("pixel-active");
    });
    p[i].addEventListener("touchend", ()=>{
      p[i].classList.remove("pixel-active");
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

let ws = new WebSocket(`wss://${location.host}`);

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

