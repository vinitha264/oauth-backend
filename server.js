/*const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");

dotenv.config();
require("./config/passport"); 
const connectDB = require("./config/db");
connectDB();

const app = express();


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || "secretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,      
    maxAge: 24 * 60 * 60 * 1000, 
    sameSite: "lax",  
  }
}));


app.use(passport.initialize());
app.use(passport.session());

app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/user"));

app.get("/test", (req, res) => {
  res.send("Backend is working ✅");
});
 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));*/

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

// ✅ CORS FIX (Allow both local + deployed frontend)
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://oauth-frontend.vercel.app"  // ⬅️ replace with your real Vercel URL
  ],
  credentials: true,
}));

app.use(express.json());

// ✅ TRUST PROXY (IMPORTANT for Render)
app.set("trust proxy", 1);

// ✅ SESSION FIX FOR PRODUCTION
app.use(session({
  secret: process.env.SESSION_SECRET || "secretkey",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
  }
}));

app.use(passport.initialize());
app.use(passport.session());

// ✅ Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/user", require("./routes/user"));

// ✅ Root Route (So Render won't show default page)
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

app.get("/test", (req, res) => {
  res.send("Backend is working ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
