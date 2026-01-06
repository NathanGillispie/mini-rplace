const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();

app.use(express.json());
app.use(cookieParser());

// Middleware goes here
const { sessionMiddleware } = require("./middleware/session.js");
app.use(sessionMiddleware);

// IMPORTANT: routes go after middleware
const boardRouter = require("./routes/board.js");
const placeRouter = require("./routes/place.js");
app.use("/api/board", boardRouter);
app.use("/api/place", placeRouter);

// Serving HTML from public
app.use(express.static("public"));

module.exports = app;
