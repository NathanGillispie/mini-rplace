const PALETTE = require("../colors.js");

function validatePlaceMiddleware(req, res, next) {
  const { index, color } = req.body;
  const errors = [];

  if (index == null) errors.push("`index` is required.");
  if (color == null) errors.push("`color` is required.");

  if (!Number.isInteger(index)) errors.push("`index` must be an integer.");
  if ((index < 0) || (index > 3)) errors.push("`index` must be in [0-3].");

  if (typeof color !== "string") errors.push("`color` must be a string.");
  if (!Object.values(PALETTE).includes(color)) errors.push("`color` invalid!");

  if (errors.length > 0) {
    return res.status(400).json({ error: "INVALID_INPUT", errors });
  }

  next();
}

exports.validatePlaceMiddleware = validatePlaceMiddleware;
