const express = require("express");
const cors = require("cors");
const path = require("path");
const { initDatabase, getRecipeByMood, getMoods } = require("./database");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let db;

// Initialize database on server start
initDatabase()
  .then((database) => {
    db = database;
    console.log("Database initialized successfully");
  })
  .catch((err) => {
    console.error("Database initialization error:", err);
    process.exit(1);
  });

// API Routes

// Get all available moods
app.get("/api/moods", async (req, res) => {
  try {
    const moods = await getMoods(db);
    res.json({ moods });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch moods" });
  }
});

// Get a recipe by mood
app.get("/api/recipe/:mood", async (req, res) => {
  try {
    const { mood } = req.params;
    const recipe = await getRecipeByMood(db, mood);

    if (!recipe) {
      return res.status(404).json({ error: "No recipe found for this mood" });
    }

    res.json({ recipe });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch recipe" });
  }
});

// Serve the main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
