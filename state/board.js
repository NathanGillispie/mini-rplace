const PALETTE = require("../colors.js");
const w = PALETTE.white;

const board = {
  pixels: [w, w, w, w]
};

function getBoard() {
  return [...board.pixels];
}

function setPixel(index, color) {
  board.pixels[index] = color;
  console.log("New board:", board.pixels);
}

exports.getBoard = getBoard;
exports.setPixel = setPixel;
