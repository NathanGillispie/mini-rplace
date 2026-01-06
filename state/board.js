import { PALETTE } from "../constants.js"
const w = PALETTE.white;

const board = {
  pixels: [w, w, w, w]
};

export function getBoard() {
  return [...board.pixels];
}

export function setPixel(index, color) {
  board.pixels[index] = color;
  console.log("New board:", board.pixels);
}
