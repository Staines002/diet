import { useState, useEffect, useRef } from "react";

// ── FOOD DATABASE ──────────────────────────────────────────────────────────────
const FOODS = {
  "Weight Loss": {
    breakfast: [
      { name: "Greek Yogurt Parfait", cal: 320, protein: 22, carbs: 38, fat: 8, fiber: 4, emoji: "🥣", time: "5 min", tags: ["High Protein", "Low Fat"] },
      { name: "Veggie Omelette", cal: 280, protein: 18, carbs: 6, fat: 18, fiber: 2, emoji: "🍳", time: "10 min", tags: ["Keto-Friendly", "Low Carb"] },
      { name: "Overnight Oats", cal: 350, protein: 14, carbs: 52, fat: 9, fiber: 7, emoji: "🌾", time: "5 min", tags: ["High Fiber", "Meal Prep"] },
      { name: "Spinach Egg White Scramble", cal: 220, protein: 24, carbs: 5, fat: 10, fiber: 2, emoji: "🥬", time: "8 min", tags: ["Very Low Cal", "High Protein"] },
      { name: "Chia Berry Smoothie Bowl", cal: 290, protein: 12, carbs: 42, fat: 9, fiber: 11, emoji: "🫐", time: "5 min", tags: ["High Fiber", "Antioxidants"] },
    ],
    lunch: [
      { name: "Grilled Chicken Salad", cal: 420, protein: 38, carbs: 22, fat: 14, fiber: 5, emoji: "🥗", time: "15 min", tags: ["High Protein", "Low Carb"] },
      { name: "Turkey Lettuce Wraps", cal: 360, protein: 32, carbs: 18, fat: 12, fiber: 3, emoji: "🥬", time: "10 min", tags: ["Low Carb", "Fresh"] },
      { name: "Quinoa Buddha Bowl", cal: 480, protein: 20, carbs: 58, fat: 16, fiber: 8, emoji: "🍱", time: "20 min", tags: ["High Fiber", "Balanced"] },
      { name: "Tuna Avocado Lettuce Cups", cal: 380, protein: 34, carbs: 10, fat: 22, fiber: 4, emoji: "🥑", time: "8 min", tags: ["Omega-3", "Keto-Friendly"] },
      { name: "Lemon Herb Chicken Soup", cal: 340, protein: 30, carbs: 24, fat: 10, fiber: 4, emoji: "🍲", time: "25 min", tags: ["Anti-Inflammatory", "Warming"] },
    ],
    dinner: [
      { name: "Baked Salmon + Broccoli", cal: 520, protein: 44, carbs: 18, fat: 26, fiber: 5, emoji: "🐟", time: "25 min", tags: ["Omega-3", "Low Carb"] },
      { name: "Zucchini Noodles + Turkey", cal: 440, protein: 36, carbs: 22, fat: 18, fiber: 4, emoji: "🍝", time: "20 min", tags: ["Low Carb", "High Protein"] },
      { name: "Cauliflower Fried Rice", cal: 390, protein: 28, carbs: 32, fat: 14, fiber: 6, emoji: "🥦", time: "20 min", tags: ["Low Carb", "High Fiber"] },
      { name: "Grilled White Fish + Asparagus", cal: 360, protein: 42, carbs: 12, fat: 12, fiber: 4, emoji: "🌿", time: "20 min", tags: ["Very Lean", "Keto-Friendly"] },
      { name: "Turkey Meatball Zoodles", cal: 420, protein: 38, carbs: 18, fat: 20, fiber: 4, emoji: "🍜", time: "25 min", tags: ["Low Carb", "Comfort Food"] },
    ],
    snacks: [
      { name: "Apple + Almond Butter", cal: 180, protein: 4, carbs: 22, fat: 9, fiber: 4, emoji: "🍎", time: "2 min", tags: ["Fiber", "Healthy Fat"] },
      { name: "Hummus + Veggie Sticks", cal: 150, protein: 6, carbs: 18, fat: 7, fiber: 4, emoji: "🥕", time: "5 min", tags: ["Plant-Based", "Fiber"] },
      { name: "Hard Boiled Eggs", cal: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, emoji: "🥚", time: "10 min", tags: ["Portable", "High Protein"] },
      { name: "Edamame (Steamed)", cal: 120, protein: 11, carbs: 9, fat: 5, fiber: 4, emoji: "🟢", time: "5 min", tags: ["Plant Protein", "Fiber"] },
    ],
  },
  "Muscle Gain": {
    breakfast: [
      { name: "Protein Pancakes", cal: 520, protein: 38, carbs: 52, fat: 12, fiber: 3, emoji: "🥞", time: "15 min", tags: ["High Protein", "Pre-Workout"] },
      { name: "Egg & Sweet Potato Bowl", cal: 580, protein: 32, carbs: 62, fat: 18, fiber: 6, emoji: "🍠", time: "20 min", tags: ["Complex Carbs", "Balanced"] },
      { name: "Smoothie Bowl + Granola", cal: 620, protein: 28, carbs: 78, fat: 16, fiber: 7, emoji: "🍓", time: "10 min", tags: ["Energy Dense", "Antioxidants"] },
      { name: "4-Egg Omelette + Whole Toast", cal: 560, protein: 36, carbs: 40, fat: 22, fiber: 3, emoji: "🍳", time: "12 min", tags: ["Classic Bulk", "Filling"] },
      { name: "Oatmeal Protein Bowl", cal: 540, protein: 34, carbs: 66, fat: 12, fiber: 8, emoji: "🌾", time: "10 min", tags: ["Slow Release", "High Fiber"] },
    ],
    lunch: [
      { name: "Chicken Rice Power Bowl", cal: 680, protein: 52, carbs: 72, fat: 14, fiber: 5, emoji: "🍗", time: "25 min", tags: ["Classic Bulk", "High Protein"] },
      { name: "Tuna Pasta Salad", cal: 640, protein: 44, carbs: 66, fat: 16, fiber: 4, emoji: "🍝", time: "20 min", tags: ["Balanced Macro", "Omega-3"] },
      { name: "Lean Beef Stir Fry", cal: 720, protein: 48, carbs: 62, fat: 22, fiber: 4, emoji: "🥩", time: "25 min", tags: ["Iron Rich", "Energy Dense"] },
      { name: "Turkey & Avocado Sandwich", cal: 660, protein: 42, carbs: 58, fat: 22, fiber: 6, emoji: "🥪", time: "10 min", tags: ["Quick", "Balanced"] },
      { name: "Salmon Grain Bowl", cal: 700, protein: 46, carbs: 68, fat: 24, fiber: 7, emoji: "🐟", time: "20 min", tags: ["Omega-3", "Anti-Inflammatory"] },
    ],
    dinner: [
      { name: "Steak + Sweet Potato", cal: 780, protein: 56, carbs: 58, fat: 26, fiber: 6, emoji: "🥩", time: "30 min", tags: ["Iron Rich", "Post-Workout"] },
      { name: "Salmon + Brown Rice", cal: 720, protein: 48, carbs: 64, fat: 24, fiber: 5, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Classic"] },
      { name: "Chicken Curry + Quinoa", cal: 760, protein: 52, carbs: 68, fat: 22, fiber: 7, emoji: "🍛", time: "35 min", tags: ["Anti-Inflammatory", "Protein Rich"] },
      { name: "Ground Turkey Pasta Bake", cal: 800, protein: 54, carbs: 76, fat: 20, fiber: 5, emoji: "🍝", time: "35 min", tags: ["Comfort Bulk", "Easy Prep"] },
      { name: "Chicken Stir Fry + Noodles", cal: 740, protein: 50, carbs: 70, fat: 20, fiber: 4, emoji: "🥢", time: "20 min", tags: ["Quick", "High Protein"] },
    ],
    snacks: [
      { name: "Cottage Cheese + Berries", cal: 220, protein: 18, carbs: 22, fat: 4, fiber: 2, emoji: "🫐", time: "2 min", tags: ["Casein", "Pre-Sleep"] },
      { name: "Protein Shake + Banana", cal: 280, protein: 26, carbs: 36, fat: 5, fiber: 3, emoji: "🍌", time: "5 min", tags: ["Post-Workout", "Fast Absorb"] },
      { name: "Peanut Butter Rice Cakes", cal: 240, protein: 8, carbs: 28, fat: 12, fiber: 2, emoji: "🍘", time: "2 min", tags: ["Quick Energy", "Easy"] },
      { name: "Tuna + Crackers", cal: 200, protein: 22, carbs: 14, fat: 6, fiber: 1, emoji: "🐟", time: "3 min", tags: ["High Protein", "Portable"] },
    ],
  },
  "Maintenance": {
    breakfast: [
      { name: "Avocado Toast + Egg", cal: 420, protein: 18, carbs: 42, fat: 22, fiber: 7, emoji: "🥑", time: "10 min", tags: ["Balanced", "Healthy Fat"] },
      { name: "Fruit Salad + Yogurt", cal: 380, protein: 14, carbs: 58, fat: 8, fiber: 5, emoji: "🍇", time: "5 min", tags: ["Refreshing", "Vitamins"] },
      { name: "Whole Grain Porridge", cal: 400, protein: 12, carbs: 68, fat: 9, fiber: 8, emoji: "🫙", time: "10 min", tags: ["Slow Release", "High Fiber"] },
      { name: "Veggie Frittata Slice", cal: 360, protein: 20, carbs: 28, fat: 18, fiber: 3, emoji: "🥘", time: "5 min", tags: ["Meal Prep", "Balanced"] },
    ],
    lunch: [
      { name: "Mediterranean Wrap", cal: 560, protein: 28, carbs: 54, fat: 22, fiber: 5, emoji: "🫔", time: "15 min", tags: ["Heart Healthy", "Balanced"] },
      { name: "Lentil Soup + Bread", cal: 480, protein: 22, carbs: 72, fat: 10, fiber: 12, emoji: "🍲", time: "30 min", tags: ["Plant-Based", "Iron Rich"] },
      { name: "Grilled Veggie Panini", cal: 520, protein: 20, carbs: 62, fat: 18, fiber: 5, emoji: "🥪", time: "15 min", tags: ["Vegetarian", "Filling"] },
      { name: "Soba Noodle Salad", cal: 500, protein: 18, carbs: 66, fat: 14, fiber: 6, emoji: "🍜", time: "15 min", tags: ["Japanese", "Light"] },
    ],
    dinner: [
      { name: "Pasta Primavera", cal: 580, protein: 22, carbs: 82, fat: 16, fiber: 7, emoji: "🍝", time: "25 min", tags: ["Vegetarian", "Comforting"] },
      { name: "Grilled Chicken Tacos", cal: 620, protein: 36, carbs: 64, fat: 20, fiber: 5, emoji: "🌮", time: "20 min", tags: ["Mexican", "Balanced"] },
      { name: "Vegetable Curry + Rice", cal: 560, protein: 18, carbs: 78, fat: 16, fiber: 9, emoji: "🍛", time: "30 min", tags: ["Vegan", "Anti-Inflammatory"] },
      { name: "Baked Cod + Roast Veg", cal: 500, protein: 38, carbs: 44, fat: 14, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Light", "Omega-3"] },
    ],
    snacks: [
      { name: "Mixed Nuts + Dried Fruit", cal: 200, protein: 6, carbs: 22, fat: 12, fiber: 3, emoji: "🥜", time: "1 min", tags: ["Portable", "Energy"] },
      { name: "Dark Chocolate + Berries", cal: 180, protein: 3, carbs: 26, fat: 9, fiber: 3, emoji: "🍫", time: "1 min", tags: ["Antioxidants", "Treat"] },
      { name: "Cheese + Whole Grain Crackers", cal: 210, protein: 8, carbs: 20, fat: 12, fiber: 2, emoji: "🧀", time: "2 min", tags: ["Calcium", "Satisfying"] },
    ],
  },
  "Diabetes Management": {
    breakfast: [
      { name: "Egg White Omelette", cal: 240, protein: 20, carbs: 8, fat: 12, fiber: 2, emoji: "🍳", time: "10 min", tags: ["Low GI", "High Protein"] },
      { name: "Chia Seed Pudding", cal: 280, protein: 12, carbs: 28, fat: 14, fiber: 10, emoji: "🫙", time: "5 min", tags: ["Low GI", "High Fiber"] },
      { name: "Spinach Smoothie", cal: 260, protein: 14, carbs: 30, fat: 8, fiber: 5, emoji: "🥬", time: "5 min", tags: ["Low GI", "Nutrient Dense"] },
      { name: "Steel-Cut Oats + Cinnamon", cal: 290, protein: 10, carbs: 44, fat: 6, fiber: 8, emoji: "🌾", time: "15 min", tags: ["Low GI", "Blood Sugar"] },
    ],
    lunch: [
      { name: "Grilled Fish Salad", cal: 380, protein: 36, carbs: 18, fat: 14, fiber: 5, emoji: "🐟", time: "15 min", tags: ["Low GI", "Omega-3"] },
      { name: "Chickpea & Veg Soup", cal: 340, protein: 18, carbs: 42, fat: 8, fiber: 10, emoji: "🍲", time: "25 min", tags: ["Low GI", "High Fiber"] },
      { name: "Turkey & Avocado Bowl", cal: 420, protein: 32, carbs: 28, fat: 20, fiber: 8, emoji: "🥑", time: "10 min", tags: ["Low Carb", "Healthy Fat"] },
      { name: "Barley Vegetable Bowl", cal: 360, protein: 14, carbs: 52, fat: 8, fiber: 12, emoji: "🌾", time: "20 min", tags: ["Very Low GI", "Heart Healthy"] },
    ],
    dinner: [
      { name: "Steamed Cod + Broccoli", cal: 380, protein: 42, carbs: 16, fat: 12, fiber: 5, emoji: "🥦", time: "20 min", tags: ["Low GI", "Very Lean"] },
      { name: "Tofu Stir Fry + Cauliflower Rice", cal: 360, protein: 24, carbs: 28, fat: 14, fiber: 7, emoji: "🥢", time: "20 min", tags: ["Low GI", "Plant-Based"] },
      { name: "Baked Chicken + Asparagus", cal: 420, protein: 44, carbs: 14, fat: 16, fiber: 4, emoji: "🌿", time: "30 min", tags: ["Low Carb", "High Protein"] },
      { name: "Lentil Dal + Spinach", cal: 400, protein: 22, carbs: 48, fat: 10, fiber: 14, emoji: "🍛", time: "30 min", tags: ["Very Low GI", "Iron Rich"] },
    ],
    snacks: [
      { name: "Celery + Almond Butter", cal: 130, protein: 4, carbs: 8, fat: 10, fiber: 2, emoji: "🥜", time: "2 min", tags: ["Low GI", "Healthy Fat"] },
      { name: "Hard Boiled Eggs", cal: 140, protein: 12, carbs: 1, fat: 10, fiber: 0, emoji: "🥚", time: "10 min", tags: ["Zero Carb", "Portable"] },
      { name: "Walnuts + Cucumber Slices", cal: 150, protein: 4, carbs: 6, fat: 13, fiber: 2, emoji: "🥒", time: "3 min", tags: ["Anti-Inflammatory", "Low GI"] },
    ],
  },
  "Heart Health": {
    breakfast: [
      { name: "Oatmeal + Flaxseed + Berries", cal: 380, protein: 12, carbs: 58, fat: 12, fiber: 10, emoji: "🫙", time: "10 min", tags: ["Heart Healthy", "Omega-3"] },
      { name: "Smoked Salmon Rye Toast", cal: 360, protein: 22, carbs: 34, fat: 14, fiber: 4, emoji: "🐟", time: "5 min", tags: ["Omega-3", "Heart Healthy"] },
      { name: "Walnut Banana Smoothie", cal: 340, protein: 10, carbs: 48, fat: 14, fiber: 5, emoji: "🥛", time: "5 min", tags: ["Omega-3", "Potassium"] },
      { name: "Avocado + Tomato Toast", cal: 360, protein: 10, carbs: 40, fat: 18, fiber: 9, emoji: "🥑", time: "8 min", tags: ["Monounsaturated Fat", "Lycopene"] },
    ],
    lunch: [
      { name: "Mediterranean Tuna Bowl", cal: 480, protein: 38, carbs: 38, fat: 18, fiber: 7, emoji: "🥗", time: "10 min", tags: ["Heart Healthy", "Omega-3"] },
      { name: "Lentil & Spinach Stew", cal: 420, protein: 22, carbs: 54, fat: 8, fiber: 14, emoji: "🍲", time: "30 min", tags: ["Plant-Based", "Iron Rich"] },
      { name: "Grilled Sardine Salad", cal: 400, protein: 34, carbs: 18, fat: 20, fiber: 5, emoji: "🐟", time: "10 min", tags: ["Very High Omega-3", "Calcium"] },
      { name: "Whole Grain Veggie Wrap", cal: 460, protein: 18, carbs: 58, fat: 14, fiber: 9, emoji: "🫔", time: "10 min", tags: ["Fiber Rich", "Low Sat Fat"] },
    ],
    dinner: [
      { name: "Baked Salmon + Quinoa", cal: 580, protein: 44, carbs: 48, fat: 22, fiber: 6, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Complete Protein"] },
      { name: "Garlic Shrimp + Vegetables", cal: 420, protein: 38, carbs: 28, fat: 14, fiber: 6, emoji: "🦐", time: "20 min", tags: ["Low Fat", "Heart Healthy"] },
      { name: "Chickpea Tomato Bake", cal: 460, protein: 20, carbs: 58, fat: 12, fiber: 12, emoji: "🍅", time: "35 min", tags: ["Plant-Based", "Lycopene"] },
      { name: "Trout + Roasted Beets", cal: 500, protein: 40, carbs: 36, fat: 18, fiber: 7, emoji: "🌿", time: "35 min", tags: ["Omega-3", "Nitrates"] },
    ],
    snacks: [
      { name: "Walnuts + Dark Chocolate", cal: 200, protein: 5, carbs: 14, fat: 15, fiber: 3, emoji: "🍫", time: "1 min", tags: ["Omega-3", "Antioxidants"] },
      { name: "Pomegranate Seeds", cal: 130, protein: 2, carbs: 28, fat: 2, fiber: 4, emoji: "🔴", time: "2 min", tags: ["Antioxidants", "Blood Pressure"] },
      { name: "Flaxseed Crackers + Hummus", cal: 160, protein: 6, carbs: 16, fat: 9, fiber: 5, emoji: "🟤", time: "2 min", tags: ["Omega-3", "Plant Protein"] },
    ],
  },
  "Plant-Based Performance": {
    breakfast: [
      { name: "Tofu Scramble + Toast", cal: 440, protein: 26, carbs: 44, fat: 16, fiber: 6, emoji: "🥬", time: "15 min", tags: ["Vegan", "Complete Protein"] },
      { name: "Hemp Seed Smoothie Bowl", cal: 480, protein: 24, carbs: 58, fat: 18, fiber: 8, emoji: "🍓", time: "10 min", tags: ["Vegan", "Omega-3"] },
      { name: "Tempeh Breakfast Wrap", cal: 520, protein: 30, carbs: 52, fat: 18, fiber: 7, emoji: "🌯", time: "15 min", tags: ["Fermented", "Probiotic"] },
      { name: "Pea Protein Oatmeal", cal: 460, protein: 28, carbs: 60, fat: 10, fiber: 9, emoji: "🌾", time: "10 min", tags: ["Plant Protein", "Fiber"] },
    ],
    lunch: [
      { name: "Chickpea Buddha Bowl", cal: 560, protein: 24, carbs: 72, fat: 16, fiber: 14, emoji: "🍱", time: "20 min", tags: ["Vegan", "Complete"] },
      { name: "Tempeh Rice Bowl", cal: 600, protein: 32, carbs: 68, fat: 18, fiber: 8, emoji: "🥢", time: "25 min", tags: ["Fermented", "High Protein"] },
      { name: "Black Bean Tacos", cal: 540, protein: 22, carbs: 76, fat: 14, fiber: 14, emoji: "🌮", time: "15 min", tags: ["Vegan", "Iron Rich"] },
      { name: "Quinoa Edamame Salad", cal: 520, protein: 26, carbs: 62, fat: 14, fiber: 10, emoji: "🥗", time: "15 min", tags: ["Complete Protein", "Vegan"] },
    ],
    dinner: [
      { name: "Lentil Bolognese + Pasta", cal: 580, protein: 28, carbs: 84, fat: 12, fiber: 14, emoji: "🍝", time: "35 min", tags: ["Iron Rich", "High Fiber"] },
      { name: "Seitan Stir Fry + Rice", cal: 560, protein: 42, carbs: 62, fat: 12, fiber: 6, emoji: "🥢", time: "25 min", tags: ["Very High Protein", "Vegan"] },
      { name: "Chickpea Coconut Curry", cal: 540, protein: 20, carbs: 68, fat: 18, fiber: 12, emoji: "🍛", time: "30 min", tags: ["Vegan", "Anti-Inflammatory"] },
      { name: "Stuffed Bell Peppers (Quinoa)", cal: 500, protein: 20, carbs: 66, fat: 14, fiber: 10, emoji: "🫑", time: "40 min", tags: ["Colorful", "Nutrient Dense"] },
    ],
    snacks: [
      { name: "Roasted Chickpeas", cal: 150, protein: 8, carbs: 20, fat: 4, fiber: 6, emoji: "🟡", time: "5 min", tags: ["Crunchy", "High Fiber"] },
      { name: "Almond Butter + Apple", cal: 190, protein: 5, carbs: 24, fat: 10, fiber: 5, emoji: "🍎", time: "2 min", tags: ["Vegan", "Fiber"] },
      { name: "Energy Bliss Balls", cal: 180, protein: 6, carbs: 22, fat: 8, fiber: 4, emoji: "🟤", time: "Prep", tags: ["Dates", "Portable"] },
    ],
  },
  "Senior Vitality": {
    breakfast: [
      { name: "Soft Scrambled Eggs + Toast", cal: 360, protein: 18, carbs: 36, fat: 14, fiber: 3, emoji: "🍳", time: "10 min", tags: ["Soft", "Easy Digest"] },
      { name: "Warm Porridge + Banana", cal: 380, protein: 10, carbs: 68, fat: 8, fiber: 7, emoji: "🍌", time: "10 min", tags: ["Easy Digest", "Potassium"] },
      { name: "Yogurt + Stewed Fruit", cal: 300, protein: 14, carbs: 46, fat: 6, fiber: 4, emoji: "🍑", time: "5 min", tags: ["Probiotic", "Bone Health"] },
      { name: "Soft Whole Grain Pancakes", cal: 400, protein: 16, carbs: 58, fat: 10, fiber: 5, emoji: "🥞", time: "15 min", tags: ["Calcium Fortified", "Soft"] },
    ],
    lunch: [
      { name: "Chicken Vegetable Soup", cal: 380, protein: 30, carbs: 32, fat: 12, fiber: 5, emoji: "🍲", time: "20 min", tags: ["Easy Chew", "Warming"] },
      { name: "Soft Lentil Stew + Bread", cal: 420, protein: 20, carbs: 56, fat: 10, fiber: 10, emoji: "🍛", time: "25 min", tags: ["Iron Rich", "Easy Digest"] },
      { name: "Tuna Salad Sandwich", cal: 400, protein: 28, carbs: 38, fat: 14, fiber: 4, emoji: "🥪", time: "8 min", tags: ["Omega-3", "Easy"] },
      { name: "Vegetable Frittata", cal: 360, protein: 22, carbs: 18, fat: 20, fiber: 4, emoji: "🥘", time: "20 min", tags: ["Calcium", "Vitamin D"] },
    ],
    dinner: [
      { name: "Baked Salmon + Soft Veg", cal: 480, protein: 38, carbs: 28, fat: 22, fiber: 6, emoji: "🐟", time: "25 min", tags: ["Omega-3", "Vitamin D"] },
      { name: "Slow Cooked Chicken", cal: 440, protein: 40, carbs: 20, fat: 18, fiber: 4, emoji: "🍗", time: "30 min", tags: ["Tender", "Easy Chew"] },
      { name: "Bean & Vegetable Casserole", cal: 400, protein: 18, carbs: 52, fat: 10, fiber: 12, emoji: "🫘", time: "35 min", tags: ["High Fiber", "Plant-Based"] },
      { name: "Poached Cod + Mashed Potato", cal: 420, protein: 36, carbs: 40, fat: 10, fiber: 4, emoji: "🐟", time: "25 min", tags: ["Soft", "Easy Digest"] },
    ],
    snacks: [
      { name: "Yogurt + Honey", cal: 160, protein: 10, carbs: 24, fat: 3, fiber: 0, emoji: "🍯", time: "1 min", tags: ["Probiotic", "Calcium"] },
      { name: "Banana + Peanut Butter", cal: 200, protein: 6, carbs: 28, fat: 8, fiber: 3, emoji: "🍌", time: "2 min", tags: ["Potassium", "Soft"] },
      { name: "Warm Milk + Almonds", cal: 180, protein: 8, carbs: 14, fat: 10, fiber: 1, emoji: "🥛", time: "3 min", tags: ["Calcium", "Pre-Sleep"] },
    ],
  },
  "Athletic Endurance": {
    breakfast: [
      { name: "Carb Load Oatmeal Bowl", cal: 620, protein: 22, carbs: 96, fat: 14, fiber: 8, emoji: "🌾", time: "10 min", tags: ["Pre-Race", "Carb Load"] },
      { name: "Banana Pancake Stack", cal: 680, protein: 20, carbs: 104, fat: 16, fiber: 6, emoji: "🥞", time: "20 min", tags: ["Carb Load", "Energy Dense"] },
      { name: "Bagel + Nut Butter + Banana", cal: 600, protein: 18, carbs: 92, fat: 14, fiber: 5, emoji: "🥯", time: "5 min", tags: ["Pre-Workout", "Quick"] },
      { name: "Rice Porridge + Sweet Potato", cal: 580, protein: 16, carbs: 98, fat: 8, fiber: 6, emoji: "🍠", time: "15 min", tags: ["Slow Release", "Carb Load"] },
    ],
    lunch: [
      { name: "Pasta Chicken Power Bowl", cal: 780, protein: 50, carbs: 90, fat: 16, fiber: 6, emoji: "🍝", time: "25 min", tags: ["Carb + Protein", "Recovery"] },
      { name: "Brown Rice + Salmon + Veg", cal: 720, protein: 46, carbs: 78, fat: 20, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Recovery"] },
      { name: "Baked Potato + Tuna + Salad", cal: 640, protein: 40, carbs: 72, fat: 14, fiber: 8, emoji: "🥔", time: "15 min", tags: ["Post-Workout", "Balanced"] },
      { name: "Chicken Burrito Bowl", cal: 760, protein: 52, carbs: 82, fat: 18, fiber: 10, emoji: "🌯", time: "20 min", tags: ["Recovery Meal", "Complete"] },
    ],
    dinner: [
      { name: "Pasta + Beef Bolognese", cal: 820, protein: 50, carbs: 92, fat: 22, fiber: 6, emoji: "🍝", time: "35 min", tags: ["Carb Load", "Protein Repair"] },
      { name: "Chicken + Quinoa + Roast Veg", cal: 760, protein: 54, carbs: 76, fat: 20, fiber: 8, emoji: "🍗", time: "35 min", tags: ["Complete Recovery", "Balanced"] },
      { name: "Salmon + Sweet Potato Mash", cal: 740, protein: 46, carbs: 72, fat: 24, fiber: 7, emoji: "🐟", time: "30 min", tags: ["Omega-3", "Glycogen Replenish"] },
      { name: "Beef Stir Fry + Noodles", cal: 800, protein: 52, carbs: 84, fat: 22, fiber: 5, emoji: "🥢", time: "25 min", tags: ["Iron Rich", "Energy Dense"] },
    ],
    snacks: [
      { name: "Banana + Dates + Almonds", cal: 280, protein: 6, carbs: 46, fat: 10, fiber: 5, emoji: "🍌", time: "2 min", tags: ["Fast Energy", "Natural Sugar"] },
      { name: "Rice Cake + Honey", cal: 160, protein: 2, carbs: 32, fat: 2, fiber: 1, emoji: "🍯", time: "1 min", tags: ["Pre-Run", "Easily Digestible"] },
      { name: "Chocolate Milk", cal: 220, protein: 8, carbs: 34, fat: 6, fiber: 0, emoji: "🥛", time: "1 min", tags: ["Recovery Drink", "Classic"] },
    ],
  },
};

const WATER_TIP = [
  "Drink a glass of water before each meal to aid digestion and control appetite.",
  "Carry a 750ml water bottle and aim to refill it twice daily.",
  "Herbal teas count toward hydration — try green tea for metabolism support.",
  "Add lemon or cucumber to water for extra antioxidants.",
  "Your urine should be pale yellow — that's your hydration check.",
];

const GOAL_INFO = {
  "Weight Loss": { icon: "🔥", desc: "Caloric deficit with high protein to preserve muscle", color: "#f97316" },
  "Muscle Gain": { icon: "💪", desc: "Caloric surplus with high protein & complex carbs", color: "#6366f1" },
  "Maintenance": { icon: "⚖️", desc: "Balanced macros matched to your energy output", color: "#14b8a6" },
  "Diabetes Management": { icon: "🩺", desc: "Low GI foods to support stable blood sugar", color: "#0ea5e9" },
  "Heart Health": { icon: "❤️", desc: "Omega-3 rich, low saturated fat, high fiber", color: "#ec4899" },
  "Plant-Based Performance": { icon: "🌱", desc: "Complete plant proteins for peak athletic output", color: "#22c55e" },
  "Senior Vitality": { icon: "🌟", desc: "Nutrient-dense, easy to digest, bone & brain support", color: "#a855f7" },
  "Athletic Endurance": { icon: "⚡", desc: "High-carb fueling for training & race day performance", color: "#eab308" },
};

// ── THEME ──────────────────────────────────────────────────────────────────────
const T = {
  bg: "#0d1117",
  surface: "#161b22",
  card: "#1c2330",
  border: "#30363d",
  borderLight: "#21262d",
  accent: "#00d4aa",
  accentDark: "#00a887",
  accentGlow: "rgba(0,212,170,0.15)",
  gold: "#f0b429",
  goldGlow: "rgba(240,180,41,0.15)",
  text: "#e6edf3",
  textMuted: "#8b949e",
  textFaint: "#484f58",
  red: "#ff6b6b",
  blue: "#58a6ff",
  purple: "#bc8cff",
};

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; background: ${T.bg}; color: ${T.text}; }
  .nutriai { font-family: 'Inter', sans-serif; min-height: 100vh; background: ${T.bg}; color: ${T.text}; }
  .sg { font-family: 'Space Grotesk', sans-serif; }
  input:focus, button:focus { outline: none; }
  button { font-family: 'Inter', sans-serif; cursor: pointer; transition: all 0.18s; }
  input { font-family: 'Inter', sans-serif; }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes bounce { 0%,80%,100% { transform:translateY(0); } 40% { transform:translateY(-5px); } }
  @keyframes shimmer { 0% { background-position: -200% center; } 100% { background-position: 200% center; } }
  @keyframes glow { 0%,100% { box-shadow: 0 0 8px rgba(0,212,170,0.2); } 50% { box-shadow: 0 0 20px rgba(0,212,170,0.5); } }
  .fade-up { animation: fadeUp 0.45s ease both; }
  .glow-btn:hover { box-shadow: 0 0 24px rgba(0,212,170,0.4) !important; transform: translateY(-1px); }
  .card-hover:hover { background: #202836 !important; border-color: ${T.accent} !important; transform: translateY(-2px); transition: all 0.2s; }
  .tag { display:inline-flex; align-items:center; padding:2px 8px; border-radius:99px; font-size:10px; font-weight:600; letter-spacing:0.3px; }
`;

// ── COMPONENTS ─────────────────────────────────────────────────────────────────
function NutrientBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 12 }}>
        <span style={{ fontWeight: 600, color: T.textMuted, textTransform: "uppercase", letterSpacing: 0.8 }}>{label}</span>
        <span style={{ fontWeight: 600, color }}>{value}g <span style={{ color: T.textFaint }}>/ {max}g</span></span>
      </div>
      <div style={{ background: T.borderLight, borderRadius: 99, height: 5, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${color}88, ${color})`, borderRadius: 99, transition: "width 1s cubic-bezier(.4,0,.2,1)" }} />
      </div>
    </div>
  );
}

function FoodCard({ item, onRate, rated, idx }) {
  return (
    <div className="card-hover" style={{
      background: T.card, borderRadius: 14, padding: 16, marginBottom: 10,
      border: `1px solid ${T.border}`, cursor: "default", animation: `fadeUp 0.4s ${idx * 0.06}s ease both`,
    }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <div style={{ fontSize: 28, width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center", background: T.surface, borderRadius: 12, flexShrink: 0, border: `1px solid ${T.border}` }}>{item.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
            <div>
              <div className="sg" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{item.name}</div>
              <div style={{ fontSize: 11, color: T.textMuted, marginTop: 2 }}>⏱ {item.time}</div>
            </div>
            <div style={{ background: `${T.accent}18`, color: T.accent, fontWeight: 700, fontSize: 12, borderRadius: 8, padding: "3px 10px", flexShrink: 0, border: `1px solid ${T.accent}33` }}>{item.cal} kcal</div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
            {[["P", item.protein, "#ff6b6b"], ["C", item.carbs, "#f0b429"], ["F", item.fat, "#58a6ff"], ["Fiber", item.fiber, "#00d4aa"]].map(([l, v, c]) => (
              <div key={l} style={{ background: `${c}15`, color: c, borderRadius: 6, padding: "2px 7px", fontSize: 11, fontWeight: 600 }}>{l}: {v}g</div>
            ))}
          </div>
          {item.tags && (
            <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
              {item.tags.map(t => (
                <span key={t} className="tag" style={{ background: `${T.accent}12`, color: T.accent, border: `1px solid ${T.accent}25` }}>{t}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${T.borderLight}`, alignItems: "center" }}>
        <span style={{ fontSize: 11, color: T.textFaint, flex: 1 }}>Rate this meal:</span>
        {[["👍", 1], ["👎", -1]].map(([em, val]) => (
          <button key={em} onClick={() => onRate && onRate(val)} style={{
            border: `1px solid ${rated === val ? (val > 0 ? T.accent : T.red) : T.border}`,
            background: rated === val ? (val > 0 ? `${T.accent}20` : `${T.red}20`) : T.surface,
            borderRadius: 8, padding: "4px 12px", fontSize: 14,
          }}>{em}</button>
        ))}
      </div>
    </div>
  );
}

function MealSection({ title, icon, items, onRate, ratings }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={() => setOpen(o => !o)} style={{
        display: "flex", alignItems: "center", gap: 10, background: "none", border: "none",
        width: "100%", marginBottom: open ? 12 : 0, padding: "6px 0",
      }}>
        <span style={{ fontSize: 16, width: 34, height: 34, background: T.card, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${T.border}` }}>{icon}</span>
        <span className="sg" style={{ fontWeight: 700, fontSize: 14, color: T.text }}>{title}</span>
        <div style={{ flex: 1, height: 1, background: T.borderLight, marginLeft: 4 }} />
        <span style={{ fontSize: 14, color: T.accent, transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
      </button>
      {open && items.map((item, i) => item && (
        <FoodCard key={i} item={item} idx={i} rated={ratings?.[item.name]} onRate={v => onRate(item.name, v)} />
      ))}
    </div>
  );
}

function StatCard({ icon, label, val, sub, color }) {
  return (
    <div style={{ background: T.card, borderRadius: 12, padding: "14px 10px", textAlign: "center", border: `1px solid ${T.border}` }}>
      <div style={{ fontSize: 18, marginBottom: 2 }}>{icon}</div>
      <div className="sg" style={{ fontWeight: 800, fontSize: 16, color: color || T.accent }}>{val}</div>
      <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginTop: 1 }}>{label}</div>
      {sub && <div style={{ fontSize: 10, color: T.textFaint, marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function WaterTracker() {
  const [cups, setCups] = useState(0);
  const goal = 8;
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text }}>💧 Daily Water Tracker</span>
        <span style={{ fontSize: 12, color: T.accent, fontWeight: 600 }}>{cups}/{goal} cups</span>
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
        {Array.from({ length: goal }).map((_, i) => (
          <div key={i} onClick={() => setCups(i + 1)} style={{ flex: 1, height: 28, borderRadius: 6, cursor: "pointer", transition: "all 0.2s", background: i < cups ? "#58a6ff" : T.borderLight, border: `1px solid ${i < cups ? "#58a6ff" : T.border}` }} />
        ))}
      </div>
      <div style={{ fontSize: 11, color: T.textMuted }}>{WATER_TIP[cups % WATER_TIP.length]}</div>
    </div>
  );
}

function MacroDonut({ cal, protein, carbs, fat }) {
  const total = protein * 4 + carbs * 4 + fat * 9;
  const p = total > 0 ? Math.round((protein * 4 / total) * 100) : 0;
  const c = total > 0 ? Math.round((carbs * 4 / total) * 100) : 0;
  const f = 100 - p - c;
  const r = 42, cx = 60, cy = 60, stroke = 12;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const segs = [
    { pct: p, color: "#ff6b6b", label: "Protein" },
    { pct: c, color: "#f0b429", label: "Carbs" },
    { pct: Math.max(0, f), color: "#58a6ff", label: "Fat" },
  ];
  return (
    <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginBottom: 16 }}>
      <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 12 }}>📊 Macro Split</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <svg width={120} height={120} viewBox="0 0 120 120">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={T.borderLight} strokeWidth={stroke} />
          {segs.map((s, i) => {
            const dash = (s.pct / 100) * circ;
            const el = (
              <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={s.color} strokeWidth={stroke}
                strokeDasharray={`${dash} ${circ}`} strokeDashoffset={-offset} strokeLinecap="round"
                transform={`rotate(-90 ${cx} ${cy})`} />
            );
            offset += dash;
            return el;
          })}
          <text x={cx} y={cy - 4} textAnchor="middle" fill={T.text} fontSize={16} fontWeight={700} fontFamily="Space Grotesk">{cal}</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill={T.textMuted} fontSize={9}>kcal</text>
        </svg>
        <div style={{ flex: 1 }}>
          {segs.map(s => (
            <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <div style={{ width: 10, height: 10, borderRadius: 3, background: s.color, flexShrink: 0 }} />
              <div style={{ flex: 1, fontSize: 12, color: T.textMuted }}>{s.label}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: s.color }}>{s.pct}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ───────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState("onboard");
  const [profile, setProfile] = useState({ name: "", age: "", weight: "", height: "", goal: "", diet: "", activity: "", gender: "Male" });
  const [plan, setPlan] = useState(null);
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [waterDay] = useState(new Date().toLocaleDateString());
  const chatRef = useRef(null);

  const goals = Object.keys(GOAL_INFO);
  const diets = ["Omnivore", "Vegetarian", "Vegan", "Keto", "Mediterranean", "Paleo", "Gluten-Free"];
  const activities = ["Sedentary", "Light", "Moderate", "Active", "Very Active"];
  const genders = ["Male", "Female"];

  const actMult = { Sedentary: 1.2, Light: 1.375, Moderate: 1.55, Active: 1.725, "Very Active": 1.9 };

  const bmr = profile.age && profile.weight && profile.height
    ? profile.gender === "Female"
      ? Math.round((10 * +profile.weight) + (6.25 * +profile.height) - (5 * +profile.age) - 161)
      : Math.round((10 * +profile.weight) + (6.25 * +profile.height) - (5 * +profile.age) + 5)
    : 0;

  const tdee = bmr ? Math.round(bmr * (actMult[profile.activity] || 1.55)) : 0;
  const bmi = profile.weight && profile.height ? (profile.weight / ((profile.height / 100) ** 2)).toFixed(1) : null;
  const bmiCategory = bmi ? (bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese") : "";

  const targetCal = goal => {
    if (goal === "Weight Loss") return Math.round(tdee * 0.8);
    if (goal === "Muscle Gain" || goal === "Athletic Endurance") return Math.round(tdee * 1.12);
    if (goal === "Diabetes Management" || goal === "Heart Health") return Math.round(tdee * 0.95);
    return tdee;
  };

  const generatePlan = () => {
    setLoading(true);
    setTimeout(() => {
      const foodSet = FOODS[profile.goal] || FOODS["Maintenance"];
      const pick = arr => arr[Math.floor(Math.random() * arr.length)];
      const snacks = [...foodSet.snacks];
      const s1 = pick(snacks);
      const s2 = pick(snacks.filter(s => s.name !== s1.name) || snacks);
      setPlan({ breakfast: pick(foodSet.breakfast), lunch: pick(foodSet.lunch), dinner: pick(foodSet.dinner), snack1: s1, snack2: s2 });
      setRatings({});
      setLoading(false);
      setStep("plan");
    }, 2400);
  };

  const totalNutrients = plan ? (() => {
    const meals = [plan.breakfast, plan.lunch, plan.dinner, plan.snack1, plan.snack2].filter(Boolean);
    return { cal: meals.reduce((s, m) => s + m.cal, 0), protein: meals.reduce((s, m) => s + m.protein, 0), carbs: meals.reduce((s, m) => s + m.carbs, 0), fat: meals.reduce((s, m) => s + m.fat, 0), fiber: meals.reduce((s, m) => s + (m.fiber || 0), 0) };
  })() : null;

  const sendChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput;
    setChatInput("");
    const newHistory = [...chatHistory, { role: "user", content: userMsg }];
    setChatHistory(newHistory);
    setChatLoading(true);
    try {
      const goalInfo = GOAL_INFO[profile.goal];
      const systemPrompt = `You are NutriAI, a world-class AI dietitian and nutrition coach. You are warm, scientific, and empathetic.

USER PROFILE:
- Name: ${profile.name || "User"}, Age: ${profile.age}y, Gender: ${profile.gender}
- Weight: ${profile.weight}kg, Height: ${profile.height}cm
- BMI: ${bmi} (${bmiCategory}), BMR: ${bmr} kcal, TDEE: ${tdee} kcal
- Goal: ${profile.goal} — ${goalInfo?.desc || ""}
- Diet Type: ${profile.diet}, Activity: ${profile.activity}
- Target Calories: ${targetCal(profile.goal)} kcal/day

TODAY'S MEAL PLAN:
- Breakfast: ${plan?.breakfast?.name || "none"} (${plan?.breakfast?.cal || 0} kcal, P:${plan?.breakfast?.protein || 0}g)
- Lunch: ${plan?.lunch?.name || "none"} (${plan?.lunch?.cal || 0} kcal, P:${plan?.lunch?.protein || 0}g)
- Dinner: ${plan?.dinner?.name || "none"} (${plan?.dinner?.cal || 0} kcal, P:${plan?.dinner?.protein || 0}g)
- Snacks: ${plan?.snack1?.name || "none"}, ${plan?.snack2?.name || "none"}
- Daily Totals: ${totalNutrients?.cal || 0} kcal, Protein: ${totalNutrients?.protein || 0}g, Carbs: ${totalNutrients?.carbs || 0}g, Fat: ${totalNutrients?.fat || 0}g, Fiber: ${totalNutrients?.fiber || 0}g

MEAL RATINGS: ${Object.entries(ratings).map(([f, v]) => `${f}: ${v > 0 ? "liked" : "disliked"}`).join(", ") || "none yet"}

INSTRUCTIONS:
- Be personalized — use the user's name, goal, and data
- Give concise, actionable answers (3-5 sentences max unless a detailed plan is requested)
- Reference their actual meal plan when relevant
- Use metric units
- Never give medical diagnoses or replace professional medical advice
- Add one specific tip or insight per response
- Format with emojis for readability when appropriate`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: systemPrompt,
          messages: newHistory.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await response.json();
      const reply = data.content?.map(c => c.text || "").join("") || "I'm having trouble responding right now. Please try again!";
      setChatHistory(h => [...h, { role: "assistant", content: reply }]);
    } catch {
      setChatHistory(h => [...h, { role: "assistant", content: "Connection issue — please try again!" }]);
    }
    setChatLoading(false);
    setTimeout(() => chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" }), 100);
  };

  const handleRating = (food, val) => setRatings(r => ({ ...r, [food]: val }));
  const filled = profile.name && profile.age && profile.weight && profile.height && profile.goal && profile.diet && profile.activity;

  // ── ONBOARDING ──────────────────────────────────────────────────────────────
  if (step === "onboard") return (
    <>
      <style>{styles}</style>
      <div className="nutriai" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "32px 16px", background: `radial-gradient(ellipse at 20% 20%, ${T.accentGlow} 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, ${T.goldGlow} 0%, transparent 50%), ${T.bg}` }}>
        <div style={{ width: "100%", maxWidth: 560 }}>
          <div className="fade-up" style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 72, height: 72, borderRadius: 20, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 16px", boxShadow: `0 0 32px ${T.accentGlow}` }}>🥗</div>
            <h1 className="sg" style={{ fontSize: 34, fontWeight: 800, color: T.text, letterSpacing: -1 }}>NutriAI <span style={{ color: T.accent }}>Pro</span></h1>
            <p style={{ color: T.textMuted, marginTop: 8, fontSize: 14 }}>Your intelligent nutrition & meal planning companion</p>
            <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
              {["8 Goal Plans", "AI Dietitian Chat", "Smart Analytics", "Water Tracker"].map(t => (
                <span key={t} style={{ background: `${T.accent}15`, color: T.accent, borderRadius: 99, padding: "4px 12px", fontSize: 11, fontWeight: 600, border: `1px solid ${T.accent}30` }}>{t}</span>
              ))}
            </div>
          </div>

          <div style={{ background: T.surface, borderRadius: 24, padding: 28, border: `1px solid ${T.border}`, boxShadow: `0 24px 64px rgba(0,0,0,0.4)` }}>
            <h2 className="sg" style={{ fontWeight: 700, fontSize: 16, color: T.text, marginBottom: 20 }}>Build Your Profile</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[["Name", "name", "text", "Your name"], ["Age (yrs)", "age", "number", "e.g. 28"],
                ["Weight (kg)", "weight", "number", "e.g. 72"], ["Height (cm)", "height", "number", "e.g. 170"]
              ].map(([label, key, type, ph]) => (
                <div key={key}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 6 }}>{label}</label>
                  <input type={type} placeholder={ph} value={profile[key]}
                    onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))}
                    style={{ width: "100%", borderRadius: 10, border: `1.5px solid ${T.border}`, padding: "10px 12px", fontSize: 14, background: T.card, color: T.text, transition: "border 0.2s" }}
                    onFocus={e => e.target.style.borderColor = T.accent}
                    onBlur={e => e.target.style.borderColor = T.border}
                  />
                </div>
              ))}
            </div>

            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Gender</label>
              <div style={{ display: "flex", gap: 8 }}>
                {genders.map(g => (
                  <button key={g} onClick={() => setProfile(p => ({ ...p, gender: g }))} style={{ flex: 1, padding: "8px", borderRadius: 9, border: `1.5px solid ${profile.gender === g ? T.accent : T.border}`, background: profile.gender === g ? `${T.accent}18` : T.card, color: profile.gender === g ? T.accent : T.textMuted, fontSize: 13, fontWeight: 600 }}>{g}</button>
                ))}
              </div>
            </div>

            {/* Goal selector */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>Health Goal</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {goals.map(g => {
                  const info = GOAL_INFO[g];
                  const active = profile.goal === g;
                  return (
                    <button key={g} onClick={() => setProfile(p => ({ ...p, goal: g }))} style={{ padding: "10px 12px", borderRadius: 10, border: `1.5px solid ${active ? info.color : T.border}`, background: active ? `${info.color}15` : T.card, color: active ? info.color : T.textMuted, fontSize: 12, fontWeight: 600, textAlign: "left", display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{info.icon}</span>
                      <span style={{ lineHeight: 1.3 }}>{g}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {[["Dietary Type", "diet", diets], ["Activity Level", "activity", activities]].map(([label, key, opts]) => (
              <div key={key} style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 11, fontWeight: 600, color: T.textMuted, letterSpacing: 0.8, textTransform: "uppercase", display: "block", marginBottom: 8 }}>{label}</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {opts.map(opt => (
                    <button key={opt} onClick={() => setProfile(p => ({ ...p, [key]: opt }))} style={{ padding: "7px 12px", borderRadius: 9, border: `1.5px solid ${profile[key] === opt ? T.accent : T.border}`, background: profile[key] === opt ? `${T.accent}18` : T.card, color: profile[key] === opt ? T.accent : T.textMuted, fontSize: 12, fontWeight: 600 }}>{opt}</button>
                  ))}
                </div>
              </div>
            ))}

            {bmi && (
              <div style={{ background: T.card, borderRadius: 12, padding: "14px 16px", marginBottom: 18, border: `1px solid ${T.accent}30` }}>
                <div style={{ fontSize: 11, color: T.accent, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>📊 Your Metrics</div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {[["BMI", `${bmi}`, bmiCategory], ["BMR", `${bmr}`, "kcal/day base"], ["TDEE", `${tdee}`, "kcal/day total"], ["Target", `${targetCal(profile.goal)}`, "kcal/day goal"]].map(([l, v, s]) => (
                    <div key={l}>
                      <div style={{ fontSize: 10, color: T.textFaint, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{l}</div>
                      <div className="sg" style={{ fontSize: 18, fontWeight: 800, color: T.accent }}>{v}</div>
                      <div style={{ fontSize: 10, color: T.textMuted }}>{s}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button className="glow-btn" onClick={generatePlan} disabled={!filled} style={{ width: "100%", padding: 14, borderRadius: 14, border: "none", background: filled ? `linear-gradient(135deg, ${T.accent}, ${T.accentDark})` : T.borderLight, color: filled ? "#0d1117" : T.textFaint, fontSize: 15, fontWeight: 800, boxShadow: filled ? `0 8px 24px ${T.accentGlow}` : "none", fontFamily: "'Space Grotesk', sans-serif", letterSpacing: 0.3 }}>
              {filled ? "✨ Generate My AI Meal Plan" : "Complete your profile above"}
            </button>
          </div>
        </div>
      </div>
    </>
  );

  // ── LOADING ─────────────────────────────────────────────────────────────────
  if (loading) return (
    <>
      <style>{styles}</style>
      <div className="nutriai" style={{ display: "flex", alignItems: "center", justifyContent: "center", background: `radial-gradient(ellipse at center, ${T.accentGlow} 0%, transparent 60%), ${T.bg}` }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 80, height: 80, borderRadius: 24, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, margin: "0 auto 24px", animation: "spin 3s linear infinite" }}>🥗</div>
          <h2 className="sg" style={{ color: T.text, fontWeight: 800, fontSize: 22, marginBottom: 8 }}>Crafting your plan…</h2>
          {["Analysing your health profile...", `Processing ${profile.goal} parameters...`, "Optimising macro ratios...", "Personalising meal selections..."].map((msg, i) => (
            <div key={i} style={{ color: T.accent, fontSize: 13, padding: "5px 0", animation: `fadeUp 0.5s ${i * 0.4}s both`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <span style={{ color: T.accentDark }}>✓</span> {msg}
            </div>
          ))}
        </div>
      </div>
    </>
  );

  // ── PLAN VIEW ────────────────────────────────────────────────────────────────
  if (step === "plan" && plan) {
    const goalInfo = GOAL_INFO[profile.goal];
    return (
      <>
        <style>{styles}</style>
        <div className="nutriai">
          {/* Header */}
          <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 20px", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)" }}>
            <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>🥗</div>
              <div>
                <div className="sg" style={{ fontWeight: 800, fontSize: 15, color: T.text }}>NutriAI Pro</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>{profile.name ? `${profile.name}'s ` : ""}{profile.goal} Plan</div>
              </div>
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <button onClick={() => setStep("chat")} style={{ background: `${T.accent}15`, border: `1px solid ${T.accent}40`, color: T.accent, borderRadius: 9, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>💬 AI Chat</button>
                <button onClick={() => setStep("onboard")} style={{ background: T.card, border: `1px solid ${T.border}`, color: T.textMuted, borderRadius: 9, padding: "6px 12px", fontSize: 12, fontWeight: 600 }}>↩ Edit</button>
              </div>
            </div>
          </div>

          <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px 16px" }}>
            {/* Goal banner */}
            <div style={{ background: `linear-gradient(135deg, ${goalInfo.color}15, ${goalInfo.color}08)`, borderRadius: 14, padding: "14px 18px", border: `1px solid ${goalInfo.color}30`, marginBottom: 20, display: "flex", alignItems: "center", gap: 12 }} className="fade-up">
              <span style={{ fontSize: 28 }}>{goalInfo.icon}</span>
              <div>
                <div className="sg" style={{ fontWeight: 700, color: goalInfo.color, fontSize: 15 }}>{profile.goal}</div>
                <div style={{ fontSize: 12, color: T.textMuted, marginTop: 2 }}>{goalInfo.desc}</div>
              </div>
              <div style={{ marginLeft: "auto", textAlign: "right" }}>
                <div className="sg" style={{ fontWeight: 800, fontSize: 18, color: T.accent }}>{targetCal(profile.goal)}</div>
                <div style={{ fontSize: 11, color: T.textMuted }}>kcal target</div>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 18 }} className="fade-up">
              <StatCard icon="🔥" label="Calories" val={totalNutrients.cal} />
              <StatCard icon="💪" label="Protein" val={`${totalNutrients.protein}g`} color="#ff6b6b" />
              <StatCard icon="⚡" label="Carbs" val={`${totalNutrients.carbs}g`} color="#f0b429" />
              <StatCard icon="🥑" label="Fat" val={`${totalNutrients.fat}g`} color="#58a6ff" />
            </div>

            {/* Macro donut */}
            <MacroDonut {...totalNutrients} />

            {/* Nutrient bars */}
            <div style={{ background: T.card, borderRadius: 14, padding: "16px 18px", marginBottom: 16, border: `1px solid ${T.border}` }}>
              <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 14 }}>📈 Nutritional Coverage</div>
              <NutrientBar label="Protein" value={totalNutrients.protein} max={profile.goal === "Muscle Gain" || profile.goal === "Athletic Endurance" ? 200 : 130} color="#ff6b6b" />
              <NutrientBar label="Carbohydrates" value={totalNutrients.carbs} max={profile.goal === "Athletic Endurance" ? 400 : 300} color="#f0b429" />
              <NutrientBar label="Fat" value={totalNutrients.fat} max={100} color="#58a6ff" />
              <NutrientBar label="Fiber" value={totalNutrients.fiber} max={38} color="#00d4aa" />
            </div>

            {/* Water tracker */}
            <WaterTracker />

            {/* Meal sections */}
            {[["🌅 Breakfast", "🌅", [plan.breakfast]], ["☀️ Lunch", "☀️", [plan.lunch]], ["🌙 Dinner", "🌙", [plan.dinner]], ["🍎 Snacks", "🍎", [plan.snack1, plan.snack2].filter(Boolean)]].map(([title, icon, items]) => (
              <MealSection key={title} title={title} icon={icon} items={items} ratings={ratings} onRate={handleRating} />
            ))}

            {/* Ratings summary */}
            {Object.keys(ratings).length > 0 && (
              <div style={{ background: `${T.accent}10`, borderRadius: 12, padding: "12px 16px", border: `1px solid ${T.accent}30`, marginBottom: 16 }}>
                <div className="sg" style={{ fontWeight: 700, color: T.accent, fontSize: 13, marginBottom: 4 }}>🤖 Feedback captured — AI will adapt your next plan!</div>
                <div style={{ fontSize: 12, color: T.textMuted }}>{Object.entries(ratings).map(([f, v]) => `${f}: ${v > 0 ? "👍" : "👎"}`).join("  ·  ")}</div>
              </div>
            )}

            {/* Regen button */}
            <button className="glow-btn" onClick={generatePlan} style={{ width: "100%", marginTop: 4, padding: 14, borderRadius: 14, border: "none", background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#0d1117", fontSize: 14, fontWeight: 800, boxShadow: `0 8px 24px ${T.accentGlow}`, fontFamily: "'Space Grotesk', sans-serif" }}>
              🔄 Regenerate Plan
            </button>

            {/* BMI info card */}
            {bmi && (
              <div style={{ background: T.card, borderRadius: 14, padding: "14px 16px", border: `1px solid ${T.border}`, marginTop: 16 }}>
                <div className="sg" style={{ fontWeight: 700, fontSize: 13, color: T.text, marginBottom: 10 }}>👤 Profile Summary</div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10 }}>
                  {[["BMI", `${bmi} (${bmiCategory})`], ["BMR", `${bmr} kcal`], ["TDEE", `${tdee} kcal`]].map(([l, v]) => (
                    <div key={l} style={{ textAlign: "center" }}>
                      <div style={{ fontSize: 10, color: T.textFaint, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.8 }}>{l}</div>
                      <div className="sg" style={{ fontSize: 13, fontWeight: 700, color: T.gold, marginTop: 2 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  // ── CHAT VIEW ────────────────────────────────────────────────────────────────
  if (step === "chat") {
    const quickQ = [
      "What should I eat before a workout?",
      "Why is protein so important for my goal?",
      "Can you suggest a healthy swap for my dinner?",
      "How much water should I drink today?",
      "What are the best foods for my goal?",
      "How can I manage my cravings?",
    ];
    return (
      <>
        <style>{styles}</style>
        <div className="nutriai" style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🤖</div>
            <div>
              <div className="sg" style={{ fontWeight: 800, fontSize: 15, color: T.text }}>NutriAI Dietitian</div>
              <div style={{ fontSize: 11, color: T.accent }}>● Powered by Claude · Context-Aware</div>
            </div>
            <button onClick={() => setStep("plan")} style={{ marginLeft: "auto", background: T.card, border: `1px solid ${T.border}`, color: T.textMuted, borderRadius: 9, padding: "6px 14px", fontSize: 12, fontWeight: 600 }}>← Meal Plan</button>
          </div>

          {chatHistory.length === 0 && (
            <div style={{ padding: "16px 20px 0" }}>
              <div style={{ background: T.surface, borderRadius: 16, padding: "16px 18px", border: `1px solid ${T.border}` }}>
                <div style={{ fontSize: 20, marginBottom: 8 }}>👋</div>
                <div className="sg" style={{ fontWeight: 700, color: T.text, marginBottom: 4 }}>Hi{profile.name ? ` ${profile.name}` : ""}! Ask me anything.</div>
                <div style={{ color: T.textMuted, fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>I know your full profile, goal ({profile.goal}), and today's meals — ask me anything nutrition-related!</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {quickQ.map(q => (
                    <button key={q} onClick={() => setChatInput(q)} style={{ background: T.card, color: T.accent, border: `1px solid ${T.accent}30`, borderRadius: 9, padding: "6px 10px", fontSize: 11, fontWeight: 600 }}>{q}</button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={chatRef} className="scrollbar-hide" style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
            {chatHistory.map((msg, i) => (
              <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", marginBottom: 12 }}>
                {msg.role === "assistant" && <div style={{ fontSize: 22, marginRight: 8, alignSelf: "flex-end", marginBottom: 2 }}>🤖</div>}
                <div style={{ maxWidth: "78%", padding: "11px 15px", borderRadius: 16, background: msg.role === "user" ? `linear-gradient(135deg, ${T.accent}, ${T.accentDark})` : T.card, color: msg.role === "user" ? "#0d1117" : T.text, fontSize: 14, lineHeight: 1.65, border: msg.role === "assistant" ? `1px solid ${T.border}` : "none", borderBottomRightRadius: msg.role === "user" ? 4 : 16, borderBottomLeftRadius: msg.role === "assistant" ? 4 : 16 }}>
                  {msg.content}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ fontSize: 22 }}>🤖</div>
                <div style={{ background: T.card, borderRadius: 16, borderBottomLeftRadius: 4, padding: "12px 16px", border: `1px solid ${T.border}` }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    {[0, 1, 2].map(i => <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: T.accent, animation: `bounce 1.2s ${i * 0.2}s infinite` }} />)}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div style={{ padding: "12px 20px 20px", background: T.surface, borderTop: `1px solid ${T.border}` }}>
            <div style={{ display: "flex", gap: 10 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} placeholder="Ask your AI dietitian anything..."
                style={{ flex: 1, borderRadius: 12, border: `1.5px solid ${T.border}`, padding: "11px 14px", fontSize: 14, background: T.card, color: T.text, transition: "border 0.2s" }}
                onFocus={e => e.target.style.borderColor = T.accent}
                onBlur={e => e.target.style.borderColor = T.border}
              />
              <button onClick={sendChat} disabled={chatLoading || !chatInput.trim()} style={{ background: `linear-gradient(135deg, ${T.accent}, ${T.accentDark})`, color: "#0d1117", border: "none", borderRadius: 12, padding: "11px 18px", fontSize: 18, boxShadow: `0 4px 14px ${T.accentGlow}`, opacity: (chatLoading || !chatInput.trim()) ? 0.4 : 1 }}>➤</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
}
