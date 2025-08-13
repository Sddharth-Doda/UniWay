// simple Express server with MongoDB and a seed option
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const Location = require("./models/Location");
const locationsRouter = require("./routes/locations");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI;

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");

    // API routes
    app.use("/api/locations", locationsRouter);

    // seed endpoint (useful for initial population)
    app.get("/api/seed", async (req, res) => {
      try {
        const dataPath = path.join(__dirname, "data", "seedLocations.json");
        const content = fs.readFileSync(dataPath, "utf8");
        const items = JSON.parse(content);
        await Location.deleteMany({});
        const created = await Location.insertMany(items);
        res.json({ createdCount: created.length });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });

    // optional: simple health route
    app.get("/api/health", (req, res) => res.json({ status: "ok" }));

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

// If run with --seed, seed and exit
if (process.argv.includes("--seed")) {
  (async () => {
    try {
      await mongoose.connect(MONGO_URI);
      const data = JSON.parse(fs.readFileSync(path.join(__dirname, "data", "seedLocations.json"), "utf8"));
      await Location.deleteMany({});
      await Location.insertMany(data);
      console.log("Seeded locations");
      process.exit(0);
    } catch (err) {
      console.error(err);
      process.exit(1);
    }
  })();
} else {
  start();
}
