const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const dbPath = path.join(__dirname, "recipes.db");

// Initialize database and create tables
function initDatabase() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }
      console.log("Connected to SQLite database");
    });

    // Create recipes table
    db.serialize(() => {
      db.run(
        `CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        mood TEXT NOT NULL,
        description TEXT,
        ingredients TEXT NOT NULL,
        instructions TEXT NOT NULL,
        image_url TEXT
      )`,
        (err) => {
          if (err) {
            reject(err);
            return;
          }
        }
      );

      // Check if recipes exist, if not, seed the database
      db.get("SELECT COUNT(*) as count FROM recipes", (err, row) => {
        if (err) {
          reject(err);
          return;
        }

        if (row.count === 0) {
          seedDatabase(db)
            .then(() => resolve(db))
            .catch(reject);
        } else {
          resolve(db);
        }
      });
    });
  });
}

// Seed database with sample recipes
function seedDatabase(db) {
  return new Promise((resolve, reject) => {
    const recipes = [
      // Happy mood recipes
      {
        name: "Chocolate Chip Cookies",
        mood: "happy",
        description: "Classic homemade cookies that bring joy to any day",
        ingredients:
          "2 cups flour, 1 cup butter, 1 cup sugar, 2 eggs, 1 tsp vanilla, 2 cups chocolate chips",
        instructions:
          "1. Mix butter and sugar. 2. Add eggs and vanilla. 3. Mix in flour. 4. Add chocolate chips. 5. Bake at 375°F for 10-12 minutes.",
        image_url: "",
      },
      {
        name: "Rainbow Smoothie Bowl",
        mood: "happy",
        description: "A vibrant and colorful bowl that brightens your day",
        ingredients:
          "1 banana, 1 cup frozen berries, 1/2 cup yogurt, granola, fresh fruits for topping",
        instructions:
          "1. Blend banana, berries, and yogurt. 2. Pour into bowl. 3. Top with granola and fresh fruits. 4. Enjoy!",
        image_url: "",
      },

      // Comfort mood recipes
      {
        name: "Mac and Cheese",
        mood: "comfort",
        description: "Creamy, cheesy comfort food that warms the soul",
        ingredients:
          "1 lb pasta, 2 cups cheddar cheese, 2 cups milk, 3 tbsp butter, 3 tbsp flour, salt, pepper",
        instructions:
          "1. Cook pasta. 2. Make roux with butter and flour. 3. Add milk and cheese. 4. Mix with pasta. 5. Bake at 350°F for 20 minutes.",
        image_url: "",
      },
      {
        name: "Chicken Noodle Soup",
        mood: "comfort",
        description: "Hearty soup that feels like a warm hug",
        ingredients:
          "2 chicken breasts, 4 cups chicken broth, 2 cups noodles, 1 onion, 2 carrots, 2 celery stalks, herbs",
        instructions:
          "1. Cook chicken in broth. 2. Add vegetables. 3. Add noodles. 4. Simmer for 20 minutes. 5. Season and serve.",
        image_url: "",
      },

      // Energetic mood recipes
      {
        name: "Protein Power Bowl",
        mood: "energetic",
        description: "Fuel your body with this protein-packed meal",
        ingredients:
          "1 cup quinoa, 1 chicken breast, 1 cup black beans, avocado, spinach, olive oil, lemon",
        instructions:
          "1. Cook quinoa. 2. Grill chicken. 3. Assemble bowl with quinoa, chicken, beans, and vegetables. 4. Drizzle with olive oil and lemon.",
        image_url: "",
      },
      {
        name: "Green Energy Smoothie",
        mood: "energetic",
        description: "A refreshing boost of natural energy",
        ingredients:
          "1 banana, 1 cup spinach, 1/2 cup pineapple, 1 tbsp chia seeds, 1 cup coconut water",
        instructions:
          "1. Blend all ingredients until smooth. 2. Pour into glass. 3. Enjoy immediately for maximum energy!",
        image_url: "",
      },

      // Relaxed mood recipes
      {
        name: "Herbal Tea and Scones",
        mood: "relaxed",
        description: "A peaceful moment with warm tea and fresh scones",
        ingredients:
          "2 cups flour, 1/3 cup butter, 1/2 cup milk, 2 tsp baking powder, your favorite herbal tea",
        instructions:
          "1. Mix dry ingredients. 2. Cut in butter. 3. Add milk. 4. Shape and bake at 400°F for 12 minutes. 5. Serve with warm tea.",
        image_url: "",
      },
      {
        name: "Mediterranean Salad",
        mood: "relaxed",
        description: "Light and refreshing, perfect for a calm moment",
        ingredients:
          "Mixed greens, cherry tomatoes, cucumber, olives, feta cheese, olive oil, lemon, herbs",
        instructions:
          "1. Wash and chop vegetables. 2. Arrange on plate. 3. Add feta and olives. 4. Drizzle with olive oil and lemon. 5. Toss gently.",
        image_url: "",
      },

      // Adventurous mood recipes
      {
        name: "Spicy Thai Curry",
        mood: "adventurous",
        description: "Bold flavors that take your taste buds on an adventure",
        ingredients:
          "1 can coconut milk, 2 tbsp curry paste, 1 lb chicken, vegetables, fish sauce, lime, basil",
        instructions:
          "1. Heat curry paste. 2. Add coconut milk. 3. Add chicken and vegetables. 4. Simmer 20 minutes. 5. Season with fish sauce, lime, and basil.",
        image_url: "",
      },
      {
        name: "Sushi Bowl",
        mood: "adventurous",
        description: "Explore Japanese flavors in an easy-to-make bowl",
        ingredients:
          "1 cup sushi rice, salmon or tuna, avocado, cucumber, nori, soy sauce, wasabi, pickled ginger",
        instructions:
          "1. Cook and season rice. 2. Slice fish and vegetables. 3. Arrange in bowl. 4. Add nori strips. 5. Serve with soy sauce, wasabi, and ginger.",
        image_url: "",
      },

      // Cozy mood recipes
      {
        name: "Beef Stew",
        mood: "cozy",
        description: "Rich and hearty, perfect for a cozy evening",
        ingredients:
          "1 lb beef, 4 cups beef broth, potatoes, carrots, onions, herbs, red wine",
        instructions:
          "1. Brown beef. 2. Add vegetables and broth. 3. Add wine. 4. Simmer for 2 hours. 5. Season and serve hot.",
        image_url: "",
      },
      {
        name: "Hot Chocolate with Marshmallows",
        mood: "cozy",
        description: "Warm, sweet, and perfect for snuggling up",
        ingredients:
          "2 cups milk, 2 tbsp cocoa powder, 2 tbsp sugar, vanilla, marshmallows",
        instructions:
          "1. Heat milk. 2. Whisk in cocoa and sugar. 3. Add vanilla. 4. Pour into mug. 5. Top with marshmallows.",
        image_url: "",
      },
      {
        name: "Banana Bread",
        mood: "happy",
        description: "Sweet and moist, a classic treat that brings smiles",
        ingredients:
          "3 ripe bananas, 1/3 cup butter, 1 cup sugar, 1 egg, 1 tsp vanilla, 1 tsp baking soda, 1 1/2 cups flour, pinch of salt",
        instructions:
          "1. Mash bananas. 2. Mix with melted butter and sugar. 3. Add egg and vanilla. 4. Mix in dry ingredients. 5. Bake at 350°F for 60 minutes.",
        image_url: "",
      },
      {
        name: "Fruit Tart",
        mood: "happy",
        description: "Beautiful and delicious, a celebration on a plate",
        ingredients:
          "1 pie crust, 1 cup custard, assorted fresh fruits, apricot jam for glaze",
        instructions:
          "1. Bake pie crust. 2. Fill with custard. 3. Arrange fresh fruits on top. 4. Brush with warmed apricot jam. 5. Chill and serve.",
        image_url: "",
      },
      {
        name: "Ice Cream Sundae",
        mood: "happy",
        description: "A delightful treat that never fails to bring joy",
        ingredients:
          "Vanilla ice cream, chocolate sauce, whipped cream, cherries, nuts",
        instructions:
          "1. Scoop ice cream into bowl. 2. Drizzle with chocolate sauce. 3. Top with whipped cream. 4. Add cherry and nuts. 5. Enjoy immediately!",
        image_url: "",
      },
      {
        name: "Mashed Potatoes and Gravy",
        mood: "comfort",
        description: "Creamy and smooth, the ultimate comfort side dish",
        ingredients:
          "4 large potatoes, 1/2 cup butter, 1/2 cup milk, salt, pepper, gravy",
        instructions:
          "1. Boil potatoes until tender. 2. Drain and mash. 3. Add butter and milk. 4. Season with salt and pepper. 5. Serve with warm gravy.",
        image_url: "",
      },
      {
        name: "Grilled Cheese Sandwich",
        mood: "comfort",
        description: "Simple, warm, and always satisfying",
        ingredients: "2 slices bread, 2 slices cheddar cheese, 2 tbsp butter",
        instructions:
          "1. Butter one side of each bread slice. 2. Place cheese between bread. 3. Cook in pan until golden. 4. Flip and cook other side. 5. Serve hot.",
        image_url: "",
      },
      {
        name: "Lasagna",
        mood: "comfort",
        description: "Layered with love, a hearty Italian classic",
        ingredients:
          "Lasagna noodles, ground beef, ricotta cheese, mozzarella, marinara sauce, parmesan",
        instructions:
          "1. Cook noodles. 2. Brown beef and mix with sauce. 3. Layer noodles, meat, and cheeses. 4. Repeat layers. 5. Bake at 375°F for 45 minutes.",
        image_url: "",
      },
      {
        name: "Quinoa Salad Bowl",
        mood: "energetic",
        description:
          "Nutritious and energizing, packed with protein and vitamins",
        ingredients:
          "1 cup quinoa, chickpeas, bell peppers, red onion, feta cheese, lemon vinaigrette",
        instructions:
          "1. Cook quinoa and let cool. 2. Add chickpeas and vegetables. 3. Toss with vinaigrette. 4. Top with feta. 5. Serve chilled or at room temperature.",
        image_url: "",
      },
      {
        name: "Overnight Oats",
        mood: "energetic",
        description: "A quick and healthy start to your day",
        ingredients:
          "1/2 cup oats, 1/2 cup milk, 1/2 cup yogurt, berries, honey, chia seeds",
        instructions:
          "1. Mix oats, milk, and yogurt. 2. Add chia seeds. 3. Refrigerate overnight. 4. Top with berries and honey. 5. Enjoy cold in the morning.",
        image_url: "",
      },
      {
        name: "Trail Mix Energy Balls",
        mood: "energetic",
        description: "Perfect portable snacks for an active day",
        ingredients:
          "1 cup dates, 1/2 cup almonds, 1/2 cup cashews, 1/4 cup cocoa powder, coconut flakes",
        instructions:
          "1. Soak dates in warm water. 2. Blend with nuts and cocoa. 3. Form into balls. 4. Roll in coconut. 5. Refrigerate for 30 minutes.",
        image_url: "",
      },
      {
        name: "Caprese Salad",
        mood: "relaxed",
        description: "Simple elegance, fresh and light",
        ingredients:
          "Fresh mozzarella, ripe tomatoes, fresh basil, olive oil, balsamic vinegar, salt",
        instructions:
          "1. Slice mozzarella and tomatoes. 2. Arrange alternating slices. 3. Add fresh basil leaves. 4. Drizzle with olive oil and balsamic. 5. Season with salt.",
        image_url: "",
      },
      {
        name: "Avocado Toast",
        mood: "relaxed",
        description: "A peaceful breakfast that's both simple and satisfying",
        ingredients:
          "2 slices sourdough bread, 1 ripe avocado, lemon, salt, pepper, red pepper flakes",
        instructions:
          "1. Toast bread. 2. Mash avocado with lemon juice. 3. Spread on toast. 4. Season with salt, pepper, and red pepper flakes. 5. Enjoy immediately.",
        image_url: "",
      },
      {
        name: "Yogurt Parfait",
        mood: "relaxed",
        description: "Light layers of goodness for a calm moment",
        ingredients: "Greek yogurt, granola, fresh berries, honey",
        instructions:
          "1. Layer yogurt in glass. 2. Add granola. 3. Add berries. 4. Repeat layers. 5. Drizzle with honey.",
        image_url: "",
      },
      {
        name: "Korean Bibimbap",
        mood: "adventurous",
        description: "A colorful Korean rice bowl bursting with flavors",
        ingredients:
          "Rice, bulgogi beef, vegetables, fried egg, gochujang sauce, sesame oil",
        instructions:
          "1. Cook rice. 2. Prepare and cook vegetables. 3. Cook beef. 4. Fry egg. 5. Arrange in bowl and top with sauce.",
        image_url: "",
      },
      {
        name: "Tacos al Pastor",
        mood: "adventurous",
        description: "Spicy and flavorful Mexican street food",
        ingredients:
          "Pork, pineapple, onions, cilantro, corn tortillas, lime, salsa",
        instructions:
          "1. Marinate pork with spices. 2. Cook with pineapple. 3. Warm tortillas. 4. Fill with meat and toppings. 5. Serve with lime and salsa.",
        image_url: "",
      },
      {
        name: "Indian Butter Chicken",
        mood: "adventurous",
        description: "Rich and aromatic, a journey through Indian cuisine",
        ingredients:
          "Chicken, butter, tomatoes, cream, garam masala, ginger, garlic, fenugreek",
        instructions:
          "1. Marinate chicken in yogurt and spices. 2. Cook chicken. 3. Make tomato-based sauce. 4. Add cream and spices. 5. Simmer together and serve with rice.",
        image_url: "",
      },
      {
        name: "French Onion Soup",
        mood: "cozy",
        description: "Warm and rich, perfect for a cozy night in",
        ingredients:
          "Onions, butter, beef broth, white wine, baguette, gruyere cheese",
        instructions:
          "1. Caramelize onions in butter. 2. Add wine and broth. 3. Simmer for 30 minutes. 4. Top with bread and cheese. 5. Broil until cheese is bubbly.",
        image_url: "",
      },
      {
        name: "Apple Cinnamon Oatmeal",
        mood: "cozy",
        description: "Warm and spiced, like a hug in a bowl",
        ingredients:
          "1 cup oats, 2 cups milk, 1 apple, cinnamon, brown sugar, butter",
        instructions:
          "1. Cook oats in milk. 2. Dice and cook apple. 3. Add cinnamon and sugar. 4. Mix together. 5. Top with butter and more cinnamon.",
        image_url: "",
      },
      {
        name: "Shepherd's Pie",
        mood: "cozy",
        description: "A hearty classic that warms you from the inside out",
        ingredients:
          "Ground lamb or beef, vegetables, mashed potatoes, butter, cheese",
        instructions:
          "1. Cook meat with vegetables. 2. Make mashed potatoes. 3. Layer meat in dish. 4. Top with potatoes. 5. Bake at 400°F for 30 minutes.",
        image_url: "",
      },
    ];

    const stmt =
      db.prepare(`INSERT INTO recipes (name, mood, description, ingredients, instructions, image_url) 
                             VALUES (?, ?, ?, ?, ?, ?)`);

    recipes.forEach((recipe) => {
      stmt.run(
        recipe.name,
        recipe.mood,
        recipe.description,
        recipe.ingredients,
        recipe.instructions,
        recipe.image_url
      );
    });

    stmt.finalize((err) => {
      if (err) {
        reject(err);
      } else {
        console.log("Database seeded with recipes");
        resolve();
      }
    });
  });
}

// Get a random recipe by mood
function getRecipeByMood(db, mood) {
  return new Promise((resolve, reject) => {
    db.get(
      "SELECT * FROM recipes WHERE mood = ? ORDER BY RANDOM() LIMIT 1",
      [mood],
      (err, row) => {
        if (err) {
          reject(err);
        } else {
          resolve(row || null);
        }
      }
    );
  });
}

// Get all available moods
function getMoods(db) {
  return new Promise((resolve, reject) => {
    db.all("SELECT DISTINCT mood FROM recipes", (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows.map((row) => row.mood));
      }
    });
  });
}

module.exports = { initDatabase, getRecipeByMood, getMoods };
