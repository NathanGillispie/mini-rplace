const crypto = require("crypto");
const cookieParser = require("cookie-parser");

const sessions = new Map();

module.exports = sessions;
