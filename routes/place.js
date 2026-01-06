import { validatePlaceMiddleware } from "../middleware/place.js"
import { setPixel } from "../state/board.js"
import { PALETTE, COOLDOWN_MS } from "../constants.js";
import express from "express"

const placeRouter = express.Router();
export default placeRouter;

placeRouter.post("/", validatePlaceMiddleware, (req, res)=>{
  const now = Date.now();

  console.log("POST req.session:",req.session);

  if (now - req.session.lastPlacement < COOLDOWN_MS) {
    return res.status(429).json({ error: "RATE_LIMITED" });
  }

  req.session.lastPlacement = now;

  const { index, color } = req.body;
  setPixel(index, color);
  res.status(201).json({ message: "Pixel set successfully." });
});
