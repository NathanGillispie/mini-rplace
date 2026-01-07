import { validatePlaceMiddleware } from "../middleware/place.js"
import { setPixel } from "../state/board.js"
import { PALETTE, COOLDOWN_MS } from "../constants.js"
import express from "express"
import { broadcast } from "../websocket.js"



const router = express.Router();
export default router;

router.post("/", validatePlaceMiddleware, (req, res)=>{
  // get validated data
  const { index, color } = req.body;

  // rate limiting
  const now = Date.now();
  if (now - req.session.lastPlacement < COOLDOWN_MS) {
    return res.status(429).json({ error: "RATE_LIMITED" });
  }

  req.session.lastPlacement = now;

  // update state
  setPixel(index, color);

  // notify all clients
  broadcast({
    type: "PIXEL_UPDATE",
    index,
    color
  });

  res.status(201).json({ message: "Pixel set successfully." });
});
