import { getBoard } from "../state/board.js"
import { PALETTE, COOLDOWN_MS } from "../constants.js"
import express from "express"

const boardRouter = express.Router();
export default boardRouter;

boardRouter.get('/', (req, res)=>{
  res.json({
    pixels: getBoard(),
    palette: PALETTE,
    cooldownMs: COOLDOWN_MS
  });
});
