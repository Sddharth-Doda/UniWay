const express = require("express");
const router = express.Router();
const Location = require("../models/Location");

// GET /api/locations
router.get("/ping", (req, res) => {
  res.json({ status: "API is running 🚀" });
});

router.get("/", async (req, res) => {
  try {
    const locations = await Location.find().sort({ name: 1 });
    res.json(locations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/locations
router.post("/", async (req, res) => {
  try {
    const { name, category, description, lat, lng } = req.body;
    const loc = new Location({ name, category, description, lat, lng });
    await loc.save();
    res.status(201).json(loc);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
