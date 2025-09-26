// Full Recipe Data Array (based on your dish list)
const recipes = [
  // Breakfast
  {
    id: 1,
    title: "Masala Dosa",
    category: "Main Course",
    difficulty: "Medium",
    image: "masaladosa.jpg",
    description: "Crispy fermented rice crepes with spiced potato filling.",
    calories: 350,
    time: "30 min",
    allergens: ["Gluten", "Dairy"],
    steps: [
      { title: "Prepare Batter", detail: "Soak and grind rice and lentils, ferment overnight.", icon: "fa-bowl-food" },
      { title: "Prepare Potato Filling", detail: "Cook potatoes with mustard seeds and spices.", icon: "fa-pepper-hot" },
      { title: "Cook Dosa", detail: "Spread batter on griddle, add filling, and cook till crispy.", icon: "fa-fire" }
    ]
  },
  {
    id: 2,
    title: "Puri",
    category: "Main Course",
    difficulty: "Medium",
    image: "puri.jpg",
    description: "Deep fried wheat flour bread, golden and puffed.",
    calories: 400,
    time: "25 min",
    allergens: ["Gluten"],
    steps: [
      { title: "Prepare Dough", detail: "Mix wheat flour with water and knead soft dough.", icon: "fa-flour" },
      { title: "Roll Puris", detail: "Roll dough into small circles.", icon: "fa-circle" },
      { title: "Deep Fry", detail: "Fry rolled dough in hot oil until puffed and golden.", icon: "fa-fryer" }
    ]
  },
  {
    id: 3,
    title: "Idli",
    category: "Main Course",
    difficulty: "Easy",
    image: "idli.jpg",
    description: "Soft steamed rice cakes, served with chutney and sambar.",
    calories: 250,
    time: "30 min",
    allergens: ["Gluten"],
    steps: [
      { title: "Prepare Batter", detail: "Soak rice and lentils, grind and ferment batter.", icon: "fa-bowl-food" },
      { title: "Steam Batter", detail: "Pour batter into moulds, steam till cooked.", icon: "fa-hot-tub" },
      { title: "Serve", detail: "Serve hot with chutney and sambar.", icon: "fa-utensils" }
    ]
  },

  // Lunch
  {
    id: 4,
    title: "Chapathi",
    category: "Main Course",
    difficulty: "Medium",
    image: "chapati.jpg",
    description: "Whole wheat unleavened flatbread, perfect for meals.",
    calories: 150,
    time: "20 min",
    allergens: ["Gluten"],
    steps: [
      { title: "Prepare Dough", detail: "Knead whole wheat flour with water into a soft dough.", icon: "fa-flour" },
      { title: "Roll Dough", detail: "Roll dough into thin rounds.", icon: "fa-circle" },
      { title: "Cook on Griddle", detail: "Cook on a hot pan till brown spots appear.", icon: "fa-fire" }
    ]
  },
  {
    id: 5,
    title: "Biryani",
    category: "Main Course",
    difficulty: "Hard",
    image: "biriyani.jpg",
    description: "Fragrant mixed rice with spices and meat or vegetables.",
    calories: 600,
    time: "60 min",
    allergens: [],
    steps: [
      { title: "Cook Rice", detail: "Cook basmati with saffron and spices.", icon: "fa-rice" },
      { title: "Prepare Masala", detail: "Cook meat/veggies with biryani spices.", icon: "fa-pepper-hot" },
      { title: "Layer & Cook", detail: "Layer cooked rice and masala and cook on dum.", icon: "fa-pot" }
    ]
  },
  {
    id: 6,
    title: "Curd Rice",
    category: "Main Course",
    difficulty: "Easy",
    image: "curdrice.jpg",
    description: "Creamy cooked rice mixed with yogurt and tempered spices.",
    calories: 280,
    time: "15 min",
    allergens: ["Dairy"],
    steps: [
      { title: "Cook Rice", detail: "Cook rice until soft and mushy.", icon: "fa-rice" },
      { title: "Mix Yogurt", detail: "Mix rice with yogurt and salt.", icon: "fa-glass-whiskey" },
      { title: "Prepare Tempering", detail: "Prepare mustard seed and curry leaf tempering; mix in.", icon: "fa-pepper-hot" }
    ]
  },

  // Dinner
  {
    id: 7,
    title: "Butter Naan",
    category: "Main Course",
    difficulty: "Medium",
    image: "butter-naan.jpg",
    description: "Soft leavened flatbread with butter, served hot.",
    calories: 300,
    time: "40 min",
    allergens: ["Gluten", "Dairy"],
    steps: [
      { title: "Make Dough", detail: "Knead dough with flour and yeast.", icon: "fa-flour" },
      { title: "Cook on Tandoor", detail: "Cook naan on high heat till puffed and golden.", icon: "fa-fire" },
      { title: "Brush Butter", detail: "Brush warm naan with melted butter.", icon: "fa-wine-glass" }
    ]
  },
  {
    id: 8,
    title: "Paneer Butter Masala",
    category: "Main Course",
    difficulty: "Medium",
    image: "panner.webp",
    description: "Paneer cubes cooked in creamy tomato gravy.",
    calories: 420,
    time: "40 min",
    allergens: ["Dairy"],
    steps: [
      { title: "Cook Gravy", detail: "Prepare tomato-based creamy gravy.", icon: "fa-blender" },
      { title: "Add Paneer", detail: "Add paneer cubes and simmer.", icon: "fa-cheese" },
      { title: "Serve", detail: "Serve hot with naan or rice.", icon: "fa-plate-wheat" }
    ]
  },
  {
    id: 9,
    title: "Vegetable Noodles",
    category: "Main Course",
    difficulty: "Easy",
    image: "noodles.webp",
    description: "Stir-fried noodles with mixed vegetables and sauces.",
    calories: 350,
    time: "25 min",
    allergens: ["Gluten"],
    steps: [
      { title: "Cook Noodles", detail: "Boil and drain noodles.", icon: "fa-utensils" },
      { title: "Stir Fry Veggies", detail: "Sauté mixed vegetables with garlic and sauces.", icon: "fa-pepper-hot" },
      { title: "Combine", detail: "Mix noodles with vegetables and stir fry.", icon: "fa-fire" }
    ]
  },

  // Snacks
  {
    id: 10,
    title: "Samosa",
    category: "Snack",
    difficulty: "Medium",
    image: "samosa.webp",
    description: "Fried pastry filled with spiced potatoes and peas.",
    calories: 400,
    time: "45 min",
    allergens: ["Gluten"],
    steps: [
      { title: "Make Filling", detail: "Cook potatoes with peas and spices.", icon: "fa-pepper-hot" },
      { title: "Prepare Dough", detail: "Make dough and roll into circles.", icon: "fa-flour" },
      { title: "Deep Fry", detail: "Fill, fold and deep fry samosas till crisp.", icon: "fa-fryer" }
    ]
  },
  {
    id: 11,
    title: "Vegetable Sandwich",
    category: "Snack",
    difficulty: "Easy",
    image: "sanwich.webp",
    description: "Fresh vegetable sandwich with mint chutney and cheese.",
    calories: 290,
    time: "15 min",
    allergens: ["Gluten", "Dairy"],
    steps: [
      { title: "Toast Bread", detail: "Toast bread slices until golden.", icon: "fa-bread-slice" },
      { title: "Assemble", detail: "Layer veggies, chutney and cheese.", icon: "fa-leaf" },
      { title: "Serve", detail: "Cut sandwich and serve fresh.", icon: "fa-utensils" }
    ]
  },
  {
    id: 12,
    title: "Cucumber Salad",
    category: "Snack",
    difficulty: "Easy",
    image: "salad.webp",
    description: "Fresh cucumber salad with lemon and chaat masala.",
    calories: 150,
    time: "10 min",
    allergens: [],
    steps: [
      { title: "Chop Cucumbers", detail: "Slice cucumbers into thin rounds.", icon: "fa-carrot" },
      { title: "Mix Dressing", detail: "Mix lemon juice, salt and chaat masala.", icon: "fa-utensils" },
      { title: "Toss & Serve", detail: "Toss cucumbers in dressing and serve cool.", icon: "fa-leaf" }
    ]
  },

  // Sweets
  {
    id: 13,
    title: "Gulab Jamun",
    category: "Dessert",
    difficulty: "Medium",
    image: "gulab.webp",
    description: "Soft fried balls soaked in sweet rose-flavored syrup.",
    calories: 480,
    time: "40 min",
    allergens: ["Dairy", "Gluten"],
    steps: [
      { title: "Prepare Dough", detail: "Make dough from milk powder and flour.", icon: "fa-egg" },
      { title: "Deep Fry", detail: "Fry dough balls until golden brown.", icon: "fa-fryer" },
      { title: "Soak in Syrup", detail: "Soak fried balls in rose syrup.", icon: "fa-wine-glass" }
    ]
  },
  {
    id: 14,
    title: "Payasam",
    category: "Dessert",
    difficulty: "Medium",
    image: "payasam.webp",
    description: "Sweet creamy rice and milk pudding flavored with cardamom.",
    calories: 350,
    time: "45 min",
    allergens: ["Dairy"],
    steps: [
      { title: "Cook Rice", detail: "Cook rice in milk.", icon: "fa-rice" },
      { title: "Add Sugar & Cardamom", detail: "Simmer with sugar and cardamom.", icon: "fa-pepper-hot" },
      { title: "Garnish & Serve", detail: "Add cashews and raisins on top and serve.", icon: "fa-nut" }
    ]
  },
  {
    id: 15,
    title: "Rasmalai",
    category: "Dessert",
    difficulty: "Medium",
    image: "samosa.webp",
    description: "Soft cottage cheese patties soaked in saffron milk.",
    calories: 400,
    time: "60 min",
    allergens: ["Dairy"],
    steps: [
      { title: "Prepare Patties", detail: "Make soft cheese patties.", icon: "fa-cheese" },
      { title: "Prepare Saffron Milk", detail: "Boil milk with saffron and sugar.", icon: "fa-hot-tub" },
      { title: "Soak & Serve", detail: "Soak patties and chill before serving.", icon: "fa-snowflake" }
    ]
  },
];

// Mapping font awesome icon classes to the icon names used in steps
const ICON_MAP = {
  "fa-fire": "fas fa-fire",
  "fa-bowl-food": "fas fa-bowl-food",
  "fa-pepper-hot": "fas fa-pepper-hot",
  "fa-flour": "fas fa-flour",
  "fa-circle": "far fa-circle",
  "fa-fryer": "fas fa-fryer",
  "fa-hot-tub": "fas fa-hot-tub",
  "fa-utensils": "fas fa-utensils",
  "fa-rice": "fas fa-rice",
  "fa-peas": "fas fa-peas",
  "fa-wine-glass": "fas fa-wine-glass-alt",
  "fa-blender": "fas fa-blender",
  "fa-cheese": "fas fa-cheese",
  "fa-bread-slice": "fas fa-bread-slice",
  "fa-leaf": "fas fa-leaf",
  "fa-seedling": "fas fa-seedling",
  "fa-carrot": "fas fa-carrot",
  "fa-egg": "fas fa-egg",
  "fa-nut": "fas fa-nut",
  "fa-snowflake": "fas fa-snowflake",
};

// Store last screen for back navigation
let lastScreen = "screen-main";

// Function to handle screen transitions
function gotoScreen(screenId) {
  lastScreen = $(".screen.show").attr("id");
  $(".screen").removeClass("show").addClass("hide");
  setTimeout(() => {
    $(".screen").hide();
    $("#" + screenId).show().removeClass("hide").addClass("show");
  }, 650);
}

// Show the list of recipes on main screen with filtering
function showRecipes(recipesToShow) {
  $("#recipe-list").empty();
  if (recipesToShow.length === 0) {
    $("#recipe-list").html('<div class="col-12"><div class="alert alert-warning">No recipes found!</div></div>');
    return;
  }
  recipesToShow.forEach(recipe => {
    $("#recipe-list").append(`
      <div class="col-md-6 col-lg-4">
        <div class="card classy-animated-card" onclick="showRecipeDetail(${recipe.id}, true)">
          <img src="${recipe.image}" class="card-img-top" alt="${recipe.title}">
          <div class="card-body">
            <h5 class="card-title">${recipe.title}</h5>
            <p class="card-text">${recipe.description}</p>
            <span class="badge badge-classy mr-1"><i class="fas fa-fire"></i> ${recipe.calories} kcal</span>
            <span class="badge badge-primary mr-1"><i class="fas fa-clock"></i> ${recipe.time}</span>
            <span class="badge badge-pill badge-warning mr-1">${recipe.category}</span>
            <span class="badge badge-pill badge-info">${recipe.difficulty}</span>
            <div style="font-size: 0.97em; color: #c97171; margin-top: 5px;">
              Allergens: ${recipe.allergens.join(", ")}
            </div>
          </div>
        </div>
      </div>
    `);
  });
}

// Filter recipes as per input fields
function filterRecipes() {
  let search = $("#searchBox").val().toLowerCase();
  let category = $("#categoryFilter").val();
  let difficulty = $("#difficultyFilter").val();
  let filtered = recipes.filter(recipe => {
    return (
      (recipe.title.toLowerCase().includes(search) || recipe.description.toLowerCase().includes(search)) &&
      (category ? recipe.category === category : true) &&
      (difficulty ? recipe.difficulty === difficulty : true)
    );
  });
  showRecipes(filtered);
}

// Render timetable data
const weekTimetable = [
  { day: "Monday", breakfast: 1, lunch: 4, dinner: 7 },
  { day: "Tuesday", breakfast: 2, lunch: 5, dinner: 8 },
  { day: "Wednesday", breakfast: 3, lunch: 6, dinner: 9 },
  { day: "Thursday", breakfast: 1, lunch: 4, dinner: 7 },
  { day: "Friday", breakfast: 2, lunch: 5, dinner: 8 },
  { day: "Saturday", breakfast: 3, lunch: 6, dinner: 9 },
  { day: "Sunday", breakfast: 1, lunch: 5, dinner: 7 }
];

// Helper to get linked title for timetable
function getRecipeTitleLink(recipeId) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) return "";
  return `<a class="timetable-recipe-link" onclick="showRecipeDetail(${recipeId}, true)">${recipe.title}</a>`;
}

// Render timetable table body
function renderTimetable() {
  let html = "";
  weekTimetable.forEach(row => {
    html += `<tr>
      <td>${row.day}</td>
      <td>${getRecipeTitleLink(row.breakfast)}</td>
      <td>${getRecipeTitleLink(row.lunch)}</td>
      <td>${getRecipeTitleLink(row.dinner)}</td>
    </tr>`;
  });
  $("#timetable-body").html(html);
}

// Show recipe detailed view
function showRecipeDetail(recipeId, moveScreen = false) {
  const recipe = recipes.find(r => r.id === recipeId);
  if (!recipe) {
    $("#recipe-detail").html("<div class='alert alert-danger'>Recipe not found!</div>");
    return;
  }

  // Compose timeline steps html
  let timelineHtml = '<div class="timeline">';
  recipe.steps.forEach((step, idx) => {
    const iconClass = ICON_MAP[step.icon] || "fas fa-star";
    timelineHtml += `
      <div class="timeline-step" onclick="expandStep(${idx})">
        <i class="${iconClass}"></i>
        <div class="timeline-step-title">${step.title}</div>
      </div>
      <div class="timeline-step-detail" id="step-detail-${idx}">
        <b>${step.title}:</b> ${step.detail}
      </div>
    `;
  });
  timelineHtml += '</div>';

  $("#recipe-detail").html(`
    <div class="card mb-3">
      <img src="${recipe.image}" class="card-img-top" alt="${recipe.title}">
      <div class="card-body">
        <h2 style="font-family:'Playfair Display';">${recipe.title}</h2>
        <p><span class="badge badge-classy"><i class="fas fa-fire"></i> ${recipe.calories} kcal</span>
        <span class="badge badge-primary"><iclass="fas fa-clock"></i> ${recipe.time}</span></p>
        <p><strong>Category:</strong> ${recipe.category} | <strong>Difficulty:</strong> ${recipe.difficulty}</p>
        <p><b>Allergens:</b> ${recipe.allergens.join(", ")}</p>
        <p>${recipe.description}</p>
        <hr>
        <h4 class="mt-4 mb-2">Preparation Steps</h4>
        ${timelineHtml}
      </div>
    </div>
  `);
  $(".timeline-step-detail").hide();
  if (moveScreen) gotoScreen('screen-detail');
}

// Expand timeline step detail
function expandStep(step) {
  $(".timeline-step-detail").hide();
  $("#step-detail-" + step).fadeIn();
}

window.showRecipeDetail = showRecipeDetail;
window.expandStep = expandStep;

// Event handlers
$("#searchBox, #categoryFilter, #difficultyFilter").on("input change", filterRecipes);

// Initial render
showRecipes(recipes);
renderTimetable();
