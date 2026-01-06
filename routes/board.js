const { getBoard } = require("../state/board.js");
const PALETTE = require("../colors.js");
const express = require("express");
const boardRouter = express.Router();

const COOLDOWN_MS = 10*1000;

boardRouter.get('/', (req, res)=>{
  res.json({
    pixels: getBoard(),
    palette: PALETTE,
    cooldownMs: COOLDOWN_MS
  });
});

module.exports = boardRouter;
