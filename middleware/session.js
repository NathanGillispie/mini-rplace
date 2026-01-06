const crypto = require("crypto");
const sessions = require("../state/sessions.js");

function sessionMiddleware(req, res, next) {
  let sid = req.cookies.sid;

  if (!sid || !sessions.has(sid)) {
    // Create new session ID
    sid = crypto.randomUUID();

    sessions.set(sid, {
      lastPlacement: 0,
      createdAt: Date.now()
    });

    res.cookie("sid", sid, {
      httpOnly: true,
      SameSite: "Lax",
      secure: process.env.NODE_ENV === "production"
    });
  }

  req.sessionId = sid;
  req.session = sessions.get(sid);

  next();
}

exports.sessionMiddleware = sessionMiddleware;
