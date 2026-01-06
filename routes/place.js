const { validatePlaceMiddleware } = require("../middleware/place.js");
const { setPixel } = require("../state/board.js");
const PALETTE = require("../colors.js");
const express = require("express");
const placeRouter = express.Router();

const COOLDOWN_MS = 10*1000;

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

module.exports = placeRouter;
