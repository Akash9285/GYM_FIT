// server.js
import express from "express";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Fix dirname for ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/gymUsers")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema (updated according to your join form)
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  phone: String,
  plan: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

// Routes
app.get("/", (req, res) => res.render("home"));
app.get("/about", (req, res) => res.render("about"));
app.get("/services", (req, res) => res.render("services"));
app.get("/join", (req, res) => res.render("join"));

// Join Form POST Route
app.post("/join", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    // Pass name to success page
    res.render("success", { name: req.body.name });

  } catch (err) {
    res.send("Error: " + err);
  }
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});