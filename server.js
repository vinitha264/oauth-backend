const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");

dotenv.config();
require("./config/passport");
const connectDB = require("./config/db");
connectDB();

const app = express();

// ✅ CORS FIX (Use CLIENT_URL from .env)
app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));

app.use(express.json());

app.set("trust proxy", 1);

app.use(session({
  secret: process.env.SESSION_SECRET || "secretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: true,          // always true for Render + Vercel
    sameSite: "none",      // required for cross-site cookies
    maxAge: 24 * 60 * 60 * 1000,
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// ✅ Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/user"));

// ✅ Root Route
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

app.get("/test", (req, res) => {
  res.send("Backend is working ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));