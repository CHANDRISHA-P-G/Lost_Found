// console.js
// Entry point for Lost and Found Application (Node.js backend)

// Load environment variables
require("dotenv").config();

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());

// Routes (adjust paths as per your repo structure)
const lostRoutes = require("./routes/lostRoutes");
const foundRoutes = require("./routes/foundRoutes");

// Base route
app.get("/", (req, res) => {
  res.send("🚀 Lost and Found API is running...");
});

// Use routes
app.use("/api/lost", lostRoutes);
app.use("/api/found", foundRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
