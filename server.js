const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const profileRoutes = require("./routes/profileRoutes");
const projectRoutes = require("./routes/projectRoutes");
const { searchBySkill } = require("./controllers/projectController");


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// API routes
app.use("/profile", profileRoutes);     // GET /profile
app.use("/projects", projectRoutes);    // GET /projects
app.get("/search", searchBySkill);      // GET /search?q=react

// connect DB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Mongo error:", err));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
