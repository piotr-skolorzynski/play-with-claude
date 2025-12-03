let currentMood = null;

// Mood configurations with emojis
const moods = [
  {
    name: "happy",
    label: "Happy 😊",
    color: "bg-yellow-400 hover:bg-yellow-500",
  },
  {
    name: "comfort",
    label: "Comfort 🛋️",
    color: "bg-blue-400 hover:bg-blue-500",
  },
  {
    name: "energetic",
    label: "Energetic ⚡",
    color: "bg-green-400 hover:bg-green-500",
  },
  {
    name: "relaxed",
    label: "Relaxed 🧘",
    color: "bg-teal-400 hover:bg-teal-500",
  },
  {
    name: "adventurous",
    label: "Adventurous 🌍",
    color: "bg-orange-400 hover:bg-orange-500",
  },
  { name: "cozy", label: "Cozy 🕯️", color: "bg-red-400 hover:bg-red-500" },
];

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  renderMoodButtons();
  setupEventListeners();
});

// Render mood selection buttons
function renderMoodButtons() {
  const moodButtonsContainer = document.getElementById("moodButtons");
  moodButtonsContainer.innerHTML = moods
    .map(
      (mood) => `
        <button 
            class="mood-btn ${mood.color} text-white font-semibold py-4 px-6 rounded-lg text-lg shadow-md"
            data-mood="${mood.name}"
        >
            ${mood.label}
        </button>
    `
    )
    .join("");
}

// Setup event listeners
function setupEventListeners() {
  // Mood button clicks
  document.getElementById("moodButtons").addEventListener("click", (e) => {
    if (e.target.classList.contains("mood-btn")) {
      const mood = e.target.dataset.mood;
      selectMood(mood);
    }
  });

  // New recipe button
  document.getElementById("newRecipeBtn").addEventListener("click", () => {
    if (currentMood) {
      fetchRecipe(currentMood);
    }
  });
}

// Handle mood selection
async function selectMood(mood) {
  currentMood = mood;
  showLoading();
  await fetchRecipe(mood);
}

// Fetch recipe from API
async function fetchRecipe(mood) {
  try {
    showLoading();
    const response = await fetch(
      `http://localhost:3000/api/recipe/${encodeURIComponent(mood)}`
    );
    const data = await response.json();

    if (data.error) {
      showError(data.error);
      return;
    }

    displayRecipe(data.recipe);
  } catch (error) {
    console.error("Error fetching recipe:", error);
    showError("Failed to fetch recipe. Please try again.");
  }
}

// Display recipe
function displayRecipe(recipe) {
  hideLoading();

  const recipeSection = document.getElementById("recipeSection");
  const recipeContent = document.getElementById("recipeContent");

  recipeContent.innerHTML = `
        <div class="mb-6">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">${
              recipe.name
            }</h3>
            <p class="text-gray-600 text-lg mb-4">${recipe.description}</p>
        </div>
        
        <div class="grid md:grid-cols-2 gap-6">
            <div>
                <h4 class="text-xl font-semibold text-purple-700 mb-3">Ingredients</h4>
                <ul class="list-disc list-inside space-y-2 text-gray-700">
                    ${recipe.ingredients
                      .split(",")
                      .map((ing) => `<li>${ing.trim()}</li>`)
                      .join("")}
                </ul>
            </div>
            
            <div>
                <h4 class="text-xl font-semibold text-purple-700 mb-3">Instructions</h4>
                <div class="space-y-2 text-gray-700 whitespace-pre-line">
                    ${recipe.instructions}
                </div>
            </div>
        </div>
    `;

  recipeSection.classList.remove("hidden");

  // Scroll to recipe
  recipeSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// Show loading state
function showLoading() {
  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("recipeSection").classList.add("hidden");
}

// Hide loading state
function hideLoading() {
  document.getElementById("loading").classList.add("hidden");
}

// Show error message
function showError(message) {
  hideLoading();
  const recipeSection = document.getElementById("recipeSection");
  const recipeContent = document.getElementById("recipeContent");

  recipeContent.innerHTML = `
        <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p class="font-semibold">Error</p>
            <p>${message}</p>
        </div>
    `;

  recipeSection.classList.remove("hidden");
}
