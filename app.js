import express from "express"
import cookieParser from "cookie-parser"

const app = express();
export default app;

app.use(express.json());
app.use(cookieParser());

// Middleware goes here
import { sessionMiddleware } from "./middleware/session.js"
app.use(sessionMiddleware);

// IMPORTANT: routes go after middleware
import boardRouter from "./routes/board.js"
import placeRouter from "./routes/place.js"
app.use("/api/board", boardRouter);
app.use("/api/place", placeRouter);

// Serving HTML from public
app.use(express.static("public"));
