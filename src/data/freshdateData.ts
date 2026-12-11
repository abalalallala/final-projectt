export type StorageZone = "refrigerated" | "frozen";
export type FoodCategory = "Staples" | "Produce" | "Protein" | "Drinks & Condiments";

export interface FridgeItem {
  id: string;
  name: string;
  category: FoodCategory;
  emoji: string;
  zone: StorageZone;
  servings: number;
  daysLeft: number;
  shelfLifeDays: number;
  frozenShelfLifeDays: number;
  dateAdded: string;
  expirationDate: string;
  storageTip: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  category: FoodCategory;
  emoji: string;
  recommendedZone: StorageZone;
  defaultShelfLifeRefrigerated: number;
  defaultShelfLifeFrozen: number;
  dateAdded: string;
  expirationDate: string;
  storageGuide: string;
}

export interface Recipe {
  id: string;
  title: string;
  time: string;
  difficulty: string;
  emoji: string;
  mealType: "Breakfast" | "Lunch" | "Dinner";
  ingredients: {
    id: string;
    name: string;
    emoji: string;
    servingsUsed: number;
  }[];
  steps: {
    title: string;
    description: string;
  }[];
}

export type MealSlotStatus = "planned" | "cooked" | "dining_out";

export interface MealSlot {
  mealType: "Breakfast" | "Lunch" | "Dinner";
  status: MealSlotStatus;
  recipeId: string;
  itemsPreview: { name: string; emoji: string }[];
}

export interface DaySchedule {
  date: string; // "01" .. "31"
  dayName: string; // "Sun" .. "Sat"
  meals: {
    Breakfast: MealSlot;
    Lunch: MealSlot;
    Dinner: MealSlot;
  };
}

export interface SuggestedBaseItem {
  id: string;
  name: string;
  fridgeMatchKey: string;
  category: "Staples" | "Produce" | "Protein" | "Drinks & Condiments";
  emoji: string;
  recommendedZone: StorageZone;
  shelfLifeDays: number;
  defaultBuyServings: number;
  unit: string;
}

// Current date anchor: December 11, 2026 (Friday)
export const APP_TODAY = { year: 2026, month: 12, day: 11 } as const;

export function formatDateFromToday(offsetDays: number): string {
  const d = new Date(
    Date.UTC(APP_TODAY.year, APP_TODAY.month - 1, APP_TODAY.day)
  );
  d.setUTCDate(d.getUTCDate() + offsetDays);
  const yy = String(d.getUTCFullYear()).slice(-2);
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(d.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

// Realistic 7 total servings in My Fridge for 1 diner (anchored to 2026-12-11)
export const INITIAL_FRIDGE_ITEMS: FridgeItem[] = [
  {
    id: "milk",
    name: "Milk",
    category: "Drinks & Condiments",
    emoji: "🥛",
    zone: "refrigerated",
    servings: 2,
    daysLeft: 1,
    shelfLifeDays: 7,
    frozenShelfLifeDays: 30,
    dateAdded: formatDateFromToday(-6),
    expirationDate: formatDateFromToday(1), // 26-12-12
    storageTip: "Keep on the middle shelf at 3°C away from the fridge door.",
  },
  {
    id: "steamed-bun",
    name: "Steamed Bun",
    category: "Staples",
    emoji: "🥟",
    zone: "refrigerated",
    servings: 1,
    daysLeft: 2,
    shelfLifeDays: 4,
    frozenShelfLifeDays: 60,
    dateAdded: formatDateFromToday(-2),
    expirationDate: formatDateFromToday(2), // 26-12-13
    storageTip: "Seal in an airtight bag; transfer to freezer if keeping past 48h.",
  },
  {
    id: "potatoes",
    name: "Potatoes",
    category: "Staples",
    emoji: "🥔",
    zone: "refrigerated",
    servings: 2,
    daysLeft: 4,
    shelfLifeDays: 10,
    frozenShelfLifeDays: 90,
    dateAdded: formatDateFromToday(-6),
    expirationDate: formatDateFromToday(4), // 26-12-15
    storageTip: "Store in a breathable paper bag in the low-humidity drawer.",
  },
  {
    id: "steak",
    name: "Steak",
    category: "Protein",
    emoji: "🥩",
    zone: "frozen",
    servings: 1,
    daysLeft: 150,
    shelfLifeDays: 3,
    frozenShelfLifeDays: 180,
    dateAdded: formatDateFromToday(-30),
    expirationDate: formatDateFromToday(150), // 27-05-10
    storageTip: "Thaw in the refrigerator 12 hours before cooking.",
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "Drinks & Condiments",
    emoji: "🍨",
    zone: "frozen",
    servings: 1,
    daysLeft: 180,
    shelfLifeDays: 1,
    frozenShelfLifeDays: 180,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(180), // 27-06-09
    storageTip: "Store at the back of the freezer where temperature stays steady.",
  },
];

// Matches Screen #3 (Recent Entries — anchored to 2026-12-11)
export const RECENT_ENTRIES: CatalogItem[] = [
  {
    id: "rec-milk",
    name: "Milk",
    category: "Drinks & Condiments",
    emoji: "🥛",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 7,
    defaultShelfLifeFrozen: 30,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(7),
    storageGuide: "Store on the middle interior shelf at 3°C.",
  },
  {
    id: "rec-blueberries",
    name: "Blueberries",
    category: "Produce",
    emoji: "🫐",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 5,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(60),
    storageGuide: "Freeze unwashed in a sealed container.",
  },
  {
    id: "rec-eggs",
    name: "Eggs",
    category: "Protein",
    emoji: "🥚",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 21,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(21),
    storageGuide: "Keep pointed-end down inside the carton.",
  },
  {
    id: "rec-dumplings",
    name: "Dumplings",
    category: "Staples",
    emoji: "🥟",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 120,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(120),
    storageGuide: "Keep sealed in the freezer at -18°C.",
  },
  {
    id: "rec-steak",
    name: "Steak",
    category: "Protein",
    emoji: "🥩",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 3,
    defaultShelfLifeFrozen: 150,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(150),
    storageGuide: "Refrigerate if cooking within 3 days, otherwise freeze.",
  },
  {
    id: "rec-icecream",
    name: "Ice Cream",
    category: "Drinks & Condiments",
    emoji: "🍨",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 1,
    defaultShelfLifeFrozen: 180,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(180),
    storageGuide: "Keep in the deepest part of the freezer.",
  },
  {
    id: "rec-sushi",
    name: "Sushi",
    category: "Staples",
    emoji: "🍣",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 1,
    defaultShelfLifeFrozen: 14,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(1),
    storageGuide: "Consume within 24 hours while chilled at 3°C.",
  },
  {
    id: "rec-rice",
    name: "Cooked Rice",
    category: "Staples",
    emoji: "🍚",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 30,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(30),
    storageGuide: "Portion and freeze warm rice; microwave 2 min before eating.",
  },
  {
    id: "rec-chicken",
    name: "Chicken",
    category: "Protein",
    emoji: "🍗",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 120,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(2),
    storageGuide: "Store on the lowest refrigerator shelf or freeze in portions.",
  },
];

// Matches Screen #6 (Manual Entry — anchored to 2026-12-11)
export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "cat-bread",
    name: "Bread",
    category: "Staples",
    emoji: "🍞",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 4,
    defaultShelfLifeFrozen: 45,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(45),
    storageGuide: "Freeze sliced bread to prevent drying out, and toast straight from frozen.",
  },
  {
    id: "cat-corn",
    name: "Corn",
    category: "Staples",
    emoji: "🌽",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 5,
    defaultShelfLifeFrozen: 90,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(5),
    storageGuide: "Keep husks intact in the crisper drawer to retain sweetness.",
  },
  {
    id: "cat-potato",
    name: "Potatoes",
    category: "Staples",
    emoji: "🥔",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 10,
    defaultShelfLifeFrozen: 90,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(10),
    storageGuide: "Store in a cool, dark paper bag away from onions.",
  },
  {
    id: "cat-eggs",
    name: "Eggs",
    category: "Protein",
    emoji: "🥚",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 21,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(21),
    storageGuide: "Store pointed-end down inside the original carton.",
  },
  {
    id: "cat-steak",
    name: "Steak",
    category: "Protein",
    emoji: "🥩",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 3,
    defaultShelfLifeFrozen: 150,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(3),
    storageGuide: "Cook within 3 days if refrigerated, or freeze tightly wrapped.",
  },
  {
    id: "cat-chicken",
    name: "Chicken",
    category: "Protein",
    emoji: "🍗",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 120,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(2),
    storageGuide: "Store raw poultry on the lowest fridge shelf in a sealed box.",
  },
  {
    id: "cat-broccoli",
    name: "Broccoli",
    category: "Produce",
    emoji: "🥦",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 5,
    defaultShelfLifeFrozen: 90,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(5),
    storageGuide: "Wrap loosely in a damp paper towel in the crisper drawer.",
  },
  {
    id: "cat-mushroom",
    name: "Mushrooms",
    category: "Produce",
    emoji: "🍄",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 4,
    defaultShelfLifeFrozen: 45,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(4),
    storageGuide: "Keep unwashed in a brown paper bag to absorb moisture.",
  },
  {
    id: "cat-cabbage",
    name: "Cabbage",
    category: "Produce",
    emoji: "🥬",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 14,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(14),
    storageGuide: "Keep whole until needed; wrap cut edges with cling film.",
  },
  {
    id: "cat-blueberries",
    name: "Blueberries",
    category: "Produce",
    emoji: "🫐",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 5,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(5),
    storageGuide: "Store unwashed in a breathable container lined with paper towel.",
  },
  {
    id: "cat-tomatoes",
    name: "Tomatoes",
    category: "Produce",
    emoji: "🍅",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 7,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(7),
    storageGuide: "Keep stem-side down in the crisper once fully ripe.",
  },
  {
    id: "cat-rice",
    name: "Cooked Rice",
    category: "Staples",
    emoji: "🍚",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 30,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(30),
    storageGuide: "Portion and freeze warm rice; reheat 2 min before serving.",
  },
  {
    id: "cat-dumplings",
    name: "Dumplings",
    category: "Staples",
    emoji: "🥟",
    recommendedZone: "frozen",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 120,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(120),
    storageGuide: "Keep sealed in the freezer at -18°C.",
  },
  {
    id: "cat-salmon",
    name: "Salmon",
    category: "Protein",
    emoji: "🐟",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 2,
    defaultShelfLifeFrozen: 90,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(2),
    storageGuide: "Store on the coldest shelf or freeze tightly wrapped.",
  },
  {
    id: "cat-tofu",
    name: "Tofu",
    category: "Protein",
    emoji: "🧈",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 5,
    defaultShelfLifeFrozen: 90,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(5),
    storageGuide: "Submerge opened tofu in fresh water and change daily.",
  },
  {
    id: "cat-milk",
    name: "Milk",
    category: "Drinks & Condiments",
    emoji: "🥛",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 7,
    defaultShelfLifeFrozen: 30,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(7),
    storageGuide: "Keep on the middle interior shelf at 3°C away from the door.",
  },
  {
    id: "cat-yogurt",
    name: "Greek Yogurt",
    category: "Drinks & Condiments",
    emoji: "🥣",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 14,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(14),
    storageGuide: "Keep tightly sealed at 3–4°C and use a clean spoon.",
  },
  {
    id: "cat-juice",
    name: "Orange Juice",
    category: "Drinks & Condiments",
    emoji: "🧃",
    recommendedZone: "refrigerated",
    defaultShelfLifeRefrigerated: 7,
    defaultShelfLifeFrozen: 60,
    dateAdded: formatDateFromToday(0),
    expirationDate: formatDateFromToday(7),
    storageGuide: "Keep chilled and finish within 5–7 days after opening.",
  },
];

// Additional alternative ingredients users can pick when clicking "+ Other" in Recipes
export const ALTERNATIVE_INGREDIENTS = [
  { id: "eggs", name: "Eggs", emoji: "🥚", servingsUsed: 1 },
  { id: "corn", name: "Corn", emoji: "🌽", servingsUsed: 1 },
  { id: "broccoli", name: "Broccoli", emoji: "🥦", servingsUsed: 1 },
  { id: "chicken", name: "Chicken", emoji: "🍗", servingsUsed: 1 },
  { id: "tofu", name: "Tofu", emoji: "🧈", servingsUsed: 1 },
  { id: "tomato", name: "Tomato", emoji: "🍅", servingsUsed: 1 },
  { id: "mushroom", name: "Mushroom", emoji: "🍄", servingsUsed: 1 },
  { id: "spinach", name: "Spinach", emoji: "🥬", servingsUsed: 1 },
];

// Recipes across Breakfast, Lunch, Dinner
export const RECIPES: Recipe[] = [
  // LUNCH RECIPES
  {
    id: "pan-seared-steak",
    title: "Pan-seared steak",
    time: "20min",
    difficulty: "Easy to make",
    emoji: "🥩",
    mealType: "Lunch",
    ingredients: [
      { id: "steak", name: "Steak", emoji: "🥩", servingsUsed: 1 },
      { id: "potatoes", name: "Potatoes", emoji: "🥔", servingsUsed: 1 },
      { id: "garlic", name: "Garlic", emoji: "🧄", servingsUsed: 1 },
      { id: "pepper", name: "Pepper", emoji: "🧂", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Thaw",
        description:
          "Bring the steak to room temperature for 20 minutes and pat dry with paper towels.",
      },
      {
        title: "Season",
        description:
          "Season both sides generously with sea salt and freshly ground black pepper.",
      },
      {
        title: "Preheat the Pan",
        description:
          "Heat a heavy skillet over high heat until smoking, then add cooking oil.",
      },
      {
        title: "Pan-sear",
        description:
          "Sear for 2–3 minutes per side until a deep golden-brown crust forms.",
      },
      {
        title: "Add Butter & Aromatics",
        description:
          "Add butter, crushed garlic, and rosemary, basting the melted butter over the steak.",
      },
      {
        title: "Rest the Steak",
        description:
          "Let rest on a warm plate for 5 minutes before slicing and serving.",
      },
    ],
  },
  {
    id: "potato-chicken-stew",
    title: "Braised Chicken",
    time: "25min",
    difficulty: "Easy to make",
    emoji: "🍲",
    mealType: "Lunch",
    ingredients: [
      { id: "potatoes", name: "Potatoes", emoji: "🥔", servingsUsed: 1 },
      { id: "chicken", name: "Chicken", emoji: "🍗", servingsUsed: 1 },
      { id: "garlic", name: "Garlic", emoji: "🧄", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Prep Ingredients",
        description: "Cut potatoes and chicken into bite-sized chunks.",
      },
      {
        title: "Sear Aromatics",
        description: "Sauté garlic and chicken in a hot pan until lightly golden.",
      },
      {
        title: "Simmer with Potatoes",
        description: "Add potatoes and water; cover and simmer 15 minutes.",
      },
    ],
  },
  {
    id: "veggie-salad-bowl",
    title: "Broccoli Egg Salad",
    time: "12min",
    difficulty: "Easy to make",
    emoji: "🥗",
    mealType: "Lunch",
    ingredients: [
      { id: "broccoli", name: "Broccoli", emoji: "🥦", servingsUsed: 1 },
      { id: "eggs", name: "Eggs", emoji: "🥚", servingsUsed: 1 },
      { id: "corn", name: "Corn", emoji: "🌽", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Blanch Broccoli",
        description: "Boil broccoli florets in salted water for 2 minutes until bright green.",
      },
      {
        title: "Toss & Season",
        description: "Toss warm florets with olive oil, boiled egg, and sweet corn.",
      },
    ],
  },
  // BREAKFAST RECIPES
  {
    id: "milk-bun-set",
    title: "Steamed Bun & Milk",
    time: "8min",
    difficulty: "Easy to make",
    emoji: "🥟",
    mealType: "Breakfast",
    ingredients: [
      { id: "steamed-bun", name: "Bun", emoji: "🥟", servingsUsed: 1 },
      { id: "milk", name: "Milk", emoji: "🥛", servingsUsed: 1 },
      { id: "blueberries", name: "Berries", emoji: "🫐", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Steam the Bun",
        description: "Steam the refrigerated bun over boiling water for 5 minutes until fluffy.",
      },
      {
        title: "Warm the Milk",
        description: "Heat fresh milk gently to 60°C and serve with blueberries.",
      },
    ],
  },
  {
    id: "blueberry-milk-bowl",
    title: "Berry Milk Smoothie",
    time: "5min",
    difficulty: "Easy to make",
    emoji: "🫐",
    mealType: "Breakfast",
    ingredients: [
      { id: "milk", name: "Milk", emoji: "🥛", servingsUsed: 1 },
      { id: "blueberries", name: "Berries", emoji: "🫐", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Blend Ingredients",
        description: "Blend cold milk and frozen blueberries for 45 seconds until smooth.",
      },
    ],
  },
  {
    id: "crispy-hash-breakfast",
    title: "Crispy Potato Hash",
    time: "15min",
    difficulty: "Easy to make",
    emoji: "🥔",
    mealType: "Breakfast",
    ingredients: [
      { id: "potatoes", name: "Potatoes", emoji: "🥔", servingsUsed: 1 },
      { id: "eggs", name: "Eggs", emoji: "🥚", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Dice & Pan-Fry",
        description: "Dice potatoes finely and pan-fry in oil for 10 minutes until golden crisp.",
      },
    ],
  },
  // DINNER RECIPES
  {
    id: "pan-fried-dumplings",
    title: "Crispy Dumplings",
    time: "15min",
    difficulty: "Easy to make",
    emoji: "🥟",
    mealType: "Dinner",
    ingredients: [
      { id: "dumplings", name: "Dumplings", emoji: "🥟", servingsUsed: 1 },
      { id: "garlic", name: "Garlic", emoji: "🧄", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Sear Base",
        description: "Place frozen dumplings in an oiled pan over medium heat for 2 minutes.",
      },
      {
        title: "Steam with Lid",
        description: "Add 1/4 cup water, cover, and steam for 6 minutes until cooked through.",
      },
    ],
  },
  {
    id: "garlic-steak-bites",
    title: "Garlic Steak Bites",
    time: "18min",
    difficulty: "Easy to make",
    emoji: "🥩",
    mealType: "Dinner",
    ingredients: [
      { id: "steak", name: "Steak", emoji: "🥩", servingsUsed: 1 },
      { id: "garlic", name: "Garlic", emoji: "🧄", servingsUsed: 1 },
      { id: "broccoli", name: "Broccoli", emoji: "🥦", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Cube & Sear",
        description: "Cut steak into bite-sized cubes and sear on high heat with garlic butter.",
      },
    ],
  },
  {
    id: "roast-potato-dinner",
    title: "Herbed Roast Potato",
    time: "20min",
    difficulty: "Easy to make",
    emoji: "🥔",
    mealType: "Dinner",
    ingredients: [
      { id: "potatoes", name: "Potatoes", emoji: "🥔", servingsUsed: 1 },
      { id: "garlic", name: "Garlic", emoji: "🧄", servingsUsed: 1 },
    ],
    steps: [
      {
        title: "Roast Wedges",
        description: "Toss potato wedges with crushed garlic and roast until crispy.",
      },
    ],
  },
];

// Full 31-day December 2026 schedule (Dec 1, 2026 = Tue; Current week Sun 06–Sat 12 has 2 absences: Tue 08 & Sat 12)
export const INITIAL_WEEK_SCHEDULE: DaySchedule[] = Array.from(
  { length: 31 },
  (_, idx) => {
    const dayNum = idx + 1;
    const date = String(dayNum).padStart(2, "0");
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dec1Weekday = 2; // December 1, 2026 is Tuesday
    const dayName = dayNames[(dec1Weekday + idx) % 7];
    const isGatheringDinner =
      date === "03" || date === "08" || date === "12" || date === "19" || date === "25";

    return {
      date,
      dayName,
      meals: {
        Breakfast: {
          mealType: "Breakfast",
          status: "planned",
          recipeId: "milk-bun-set",
          itemsPreview: [
            { name: "Steamed Bun", emoji: "🥟" },
            { name: "Milk", emoji: "🥛" },
            { name: "Banana", emoji: "🍌" },
          ],
        },
        Lunch: {
          mealType: "Lunch",
          status: "planned",
          recipeId: "pan-seared-steak",
          itemsPreview: [
            { name: "Pan-seared steak", emoji: "🥩" },
            { name: "Potatoes", emoji: "🥔" },
            { name: "Broccoli", emoji: "🥦" },
          ],
        },
        Dinner: {
          mealType: "Dinner",
          status: isGatheringDinner ? "dining_out" : "planned",
          recipeId: "pan-fried-dumplings",
          itemsPreview: [
            { name: "Dumplings", emoji: "🥟" },
            { name: "Blueberries", emoji: "🫐" },
            { name: "Ice Cream", emoji: "🍨" },
          ],
        },
      },
    };
  }
);

// Weekly Category Baseline Targets for 1 Diner (Realistic 15-18 home meals per week!)
// Total weekly baseline across all categories = 6 + 4 + 4 + 3 = 17 servings/week
export const CATEGORY_WEEKLY_TARGETS: Record<
  "Staples" | "Produce" | "Protein" | "Drinks & Condiments",
  number
> = {
  Staples: 6, // With 3 in fridge initially -> recommends buying ~2 srv
  Produce: 4, // With 0 in fridge initially -> recommends buying ~4 srv
  Protein: 3, // With 1 in fridge initially -> recommends buying ~2 srv
  "Drinks & Condiments": 4, // With 3 in fridge initially -> recommends buying ~1 bottle
};

// Swipable options per category in Suggested List (default 1 serving per card so totals stay realistic)
export const SUGGESTED_BASE_CATALOG: SuggestedBaseItem[] = [
  // 1. STAPLES (6 options to swipe)
  {
    id: "sug-bread",
    name: "Bread",
    fridgeMatchKey: "bread",
    category: "Staples",
    emoji: "🍞",
    recommendedZone: "frozen",
    shelfLifeDays: 45,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-corn",
    name: "Corn",
    fridgeMatchKey: "corn",
    category: "Staples",
    emoji: "🌽",
    recommendedZone: "refrigerated",
    shelfLifeDays: 5,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-potato",
    name: "Potatoes",
    fridgeMatchKey: "potatoes",
    category: "Staples",
    emoji: "🥔",
    recommendedZone: "refrigerated",
    shelfLifeDays: 10,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-rice",
    name: "Rice",
    fridgeMatchKey: "rice",
    category: "Staples",
    emoji: "🍚",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-noodles",
    name: "Noodles",
    fridgeMatchKey: "noodles",
    category: "Staples",
    emoji: "🍜",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-oats",
    name: "Oats",
    fridgeMatchKey: "oats",
    category: "Staples",
    emoji: "🥣",
    recommendedZone: "refrigerated",
    shelfLifeDays: 30,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // 2. PRODUCE (6 options to swipe)
  {
    id: "sug-broccoli",
    name: "Broccoli",
    fridgeMatchKey: "broccoli",
    category: "Produce",
    emoji: "🥦",
    recommendedZone: "refrigerated",
    shelfLifeDays: 5,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-carrots",
    name: "Carrots",
    fridgeMatchKey: "carrots",
    category: "Produce",
    emoji: "🥕",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-cabbage",
    name: "Cabbage",
    fridgeMatchKey: "cabbage",
    category: "Produce",
    emoji: "🥬",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-tomatoes",
    name: "Tomatoes",
    fridgeMatchKey: "tomato",
    category: "Produce",
    emoji: "🍅",
    recommendedZone: "refrigerated",
    shelfLifeDays: 6,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-mushrooms",
    name: "Mushrooms",
    fridgeMatchKey: "mushroom",
    category: "Produce",
    emoji: "🍄",
    recommendedZone: "refrigerated",
    shelfLifeDays: 4,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-avocado",
    name: "Avocado",
    fridgeMatchKey: "avocado",
    category: "Produce",
    emoji: "🥑",
    recommendedZone: "refrigerated",
    shelfLifeDays: 5,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // 3. PROTEIN (6 options to swipe)
  {
    id: "sug-eggs",
    name: "Eggs",
    fridgeMatchKey: "eggs",
    category: "Protein",
    emoji: "🥚",
    recommendedZone: "refrigerated",
    shelfLifeDays: 21,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-chicken",
    name: "Chicken",
    fridgeMatchKey: "chicken",
    category: "Protein",
    emoji: "🍗",
    recommendedZone: "refrigerated",
    shelfLifeDays: 2,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-steak",
    name: "Steak",
    fridgeMatchKey: "steak",
    category: "Protein",
    emoji: "🥩",
    recommendedZone: "frozen",
    shelfLifeDays: 150,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-salmon",
    name: "Salmon",
    fridgeMatchKey: "salmon",
    category: "Protein",
    emoji: "🐟",
    recommendedZone: "frozen",
    shelfLifeDays: 90,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-tofu",
    name: "Tofu",
    fridgeMatchKey: "tofu",
    category: "Protein",
    emoji: "🧈",
    recommendedZone: "refrigerated",
    shelfLifeDays: 5,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "sug-shrimp",
    name: "Shrimp",
    fridgeMatchKey: "shrimp",
    category: "Protein",
    emoji: "🦐",
    recommendedZone: "frozen",
    shelfLifeDays: 90,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // 4. DRINKS & CONDIMENTS (5 options to swipe)
  {
    id: "sug-milk",
    name: "Milk",
    fridgeMatchKey: "milk",
    category: "Drinks & Condiments",
    emoji: "🥛",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "sug-soy",
    name: "Soy Sauce",
    fridgeMatchKey: "soy",
    category: "Drinks & Condiments",
    emoji: "🍶",
    recommendedZone: "refrigerated",
    shelfLifeDays: 90,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "sug-oil",
    name: "Olive Oil",
    fridgeMatchKey: "oil",
    category: "Drinks & Condiments",
    emoji: "🫒",
    recommendedZone: "refrigerated",
    shelfLifeDays: 120,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "sug-oatmilk",
    name: "Oat Milk",
    fridgeMatchKey: "oatmilk",
    category: "Drinks & Condiments",
    emoji: "🧃",
    recommendedZone: "refrigerated",
    shelfLifeDays: 10,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "sug-yogurt",
    name: "Yogurt",
    fridgeMatchKey: "yogurt",
    category: "Drinks & Condiments",
    emoji: "🥣",
    recommendedZone: "refrigerated",
    shelfLifeDays: 10,
    defaultBuyServings: 1,
    unit: "bottle",
  },
];

// Extended grocery catalog for "Add to List" picker (triggered from the rightmost "+" card)
export const EXTRA_SUGGESTED_OPTIONS: SuggestedBaseItem[] = [
  // Staples
  {
    id: "ext-pasta",
    name: "Pasta",
    fridgeMatchKey: "pasta",
    category: "Staples",
    emoji: "🍝",
    recommendedZone: "refrigerated",
    shelfLifeDays: 30,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-bagel",
    name: "Bagels",
    fridgeMatchKey: "bagel",
    category: "Staples",
    emoji: "🥯",
    recommendedZone: "frozen",
    shelfLifeDays: 45,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-croissant",
    name: "Croissant",
    fridgeMatchKey: "croissant",
    category: "Staples",
    emoji: "🥐",
    recommendedZone: "refrigerated",
    shelfLifeDays: 3,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-sweetpotato",
    name: "Sweet Potato",
    fridgeMatchKey: "sweet potato",
    category: "Staples",
    emoji: "🍠",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-tortilla",
    name: "Tortillas",
    fridgeMatchKey: "tortilla",
    category: "Staples",
    emoji: "🫓",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-dumplings",
    name: "Dumplings",
    fridgeMatchKey: "dumpling",
    category: "Staples",
    emoji: "🥟",
    recommendedZone: "frozen",
    shelfLifeDays: 120,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // Produce
  {
    id: "ext-avocado",
    name: "Avocado",
    fridgeMatchKey: "avocado",
    category: "Produce",
    emoji: "🥑",
    recommendedZone: "refrigerated",
    shelfLifeDays: 4,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-mushrooms",
    name: "Mushrooms",
    fridgeMatchKey: "mushroom",
    category: "Produce",
    emoji: "🍄",
    recommendedZone: "refrigerated",
    shelfLifeDays: 4,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-strawberry",
    name: "Strawberries",
    fridgeMatchKey: "strawberr",
    category: "Produce",
    emoji: "🍓",
    recommendedZone: "refrigerated",
    shelfLifeDays: 4,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-banana",
    name: "Bananas",
    fridgeMatchKey: "banana",
    category: "Produce",
    emoji: "🍌",
    recommendedZone: "refrigerated",
    shelfLifeDays: 5,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-cucumber",
    name: "Cucumber",
    fridgeMatchKey: "cucumber",
    category: "Produce",
    emoji: "🥒",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-pepper",
    name: "Bell Pepper",
    fridgeMatchKey: "pepper",
    category: "Produce",
    emoji: "🫑",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-onion",
    name: "Onions",
    fridgeMatchKey: "onion",
    category: "Produce",
    emoji: "🧅",
    recommendedZone: "refrigerated",
    shelfLifeDays: 21,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-apple",
    name: "Apples",
    fridgeMatchKey: "apple",
    category: "Produce",
    emoji: "🍎",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-blueberries",
    name: "Blueberries",
    fridgeMatchKey: "blueberr",
    category: "Produce",
    emoji: "🫐",
    recommendedZone: "refrigerated",
    shelfLifeDays: 6,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // Protein
  {
    id: "ext-bacon",
    name: "Bacon",
    fridgeMatchKey: "bacon",
    category: "Protein",
    emoji: "🥓",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-cheese",
    name: "Cheese",
    fridgeMatchKey: "cheese",
    category: "Protein",
    emoji: "🧀",
    recommendedZone: "refrigerated",
    shelfLifeDays: 21,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-pork",
    name: "Pork",
    fridgeMatchKey: "pork",
    category: "Protein",
    emoji: "🍖",
    recommendedZone: "frozen",
    shelfLifeDays: 120,
    defaultBuyServings: 1,
    unit: "serving",
  },
  {
    id: "ext-beans",
    name: "Edamame",
    fridgeMatchKey: "edamame",
    category: "Protein",
    emoji: "🫛",
    recommendedZone: "frozen",
    shelfLifeDays: 90,
    defaultBuyServings: 1,
    unit: "serving",
  },

  // Drinks & Condiments
  {
    id: "ext-juice",
    name: "Orange Juice",
    fridgeMatchKey: "juice",
    category: "Drinks & Condiments",
    emoji: "🍊",
    recommendedZone: "refrigerated",
    shelfLifeDays: 7,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "ext-coffee",
    name: "Cold Brew",
    fridgeMatchKey: "coffee",
    category: "Drinks & Condiments",
    emoji: "☕",
    recommendedZone: "refrigerated",
    shelfLifeDays: 14,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "ext-butter",
    name: "Butter",
    fridgeMatchKey: "butter",
    category: "Drinks & Condiments",
    emoji: "🧈",
    recommendedZone: "refrigerated",
    shelfLifeDays: 30,
    defaultBuyServings: 1,
    unit: "bottle",
  },
  {
    id: "ext-honey",
    name: "Honey",
    fridgeMatchKey: "honey",
    category: "Drinks & Condiments",
    emoji: "🍯",
    recommendedZone: "refrigerated",
    shelfLifeDays: 180,
    defaultBuyServings: 1,
    unit: "bottle",
  },
];
