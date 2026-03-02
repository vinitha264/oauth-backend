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

// ✅ Trust proxy (VERY IMPORTANT for Render)
app.set("trust proxy", 1);

// ✅ CORS Configuration (Frontend URL ONLY)
app.use(
  cors({
    origin: process.env.CLIENT_URL, // frontend URL from env
    credentials: true,
  })
);

app.use(express.json());

// ✅ Session Configuration
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secretkey",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: true,      // REQUIRED for HTTPS (Render)
      sameSite: "none",  // REQUIRED for cross-site cookies
      maxAge: 24 * 60 * 60 * 1000,
    },
  })
);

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

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});