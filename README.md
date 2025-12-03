# Mood Recipe Recommender 🍳

A simple web application that recommends recipes based on your current mood!

## Features

- Select from 6 different moods (Happy, Comfort, Energetic, Relaxed, Adventurous, Cozy)
- Get personalized recipe recommendations
- Request a new recipe if you don't like the current one
- Beautiful, modern UI with Tailwind CSS

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Open your browser and navigate to:

```
http://localhost:3000
```

## Tech Stack

- **Backend**: Express.js
- **Database**: SQLite3
- **Frontend**: HTML, CSS (Tailwind), JavaScript

## How It Works

1. The app displays 6 mood options
2. Click on a mood to get a recipe recommendation
3. View the recipe with ingredients and instructions
4. Click "Get Another Recipe" to get a different recipe for the same mood

The database is automatically initialized and seeded with sample recipes on first run.
