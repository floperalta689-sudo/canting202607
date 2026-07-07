export const restaurantInfo = {
  name: "Willow & Ember",
  address: "1287 Maple Street, Portland, Oregon 97205",
  phone: "+1 (503) 555-0182",
  email: "reservations@willowember.example",
  hours: [
    "Brunch: Sat-Sun, 10:00 AM-2:30 PM",
    "Dinner: Tue-Sun, 5:00 PM-10:30 PM",
    "Bar: Fri-Sat until midnight"
  ]
};

export const menuGroups = [
  {
    title: "Brunch",
    intro: "Weekend plates built around the hearth, local eggs, and quiet morning cocktails.",
    items: [
      ["Smoked Trout Benedict", "Poached eggs, lemon hollandaise, charred sourdough, dill", "$24"],
      ["Cornmeal Griddle Cakes", "Bourbon maple, whipped cultured butter, toasted pecan", "$18"],
      ["Hearth Breakfast", "Two eggs, applewood bacon, skillet potatoes, grilled tomato", "$22"],
      ["Crab & Sweet Corn Omelet", "Dungeness crab, corn, fines herbes, aged cheddar", "$26"],
      ["Smoked Maple Bacon Hash", "Potato, onion, sunny egg, ember ketchup", "$21"],
      ["Citrus Brioche French Toast", "Orange custard, vanilla cream, candied pecan", "$19"]
    ]
  },
  {
    title: "Dinner",
    intro: "Prime cuts, coastal seafood, vegetables from Oregon farms, and live-fire technique.",
    items: [
      ["Smoked Oyster Rockefeller", "Yaquina Bay oysters, spinach cream, absinthe crumb", "$24"],
      ["Maple-Brined Pork Chop", "Cider jus, braised greens, hearth apples", "$46"],
      ["Cedar Plank King Salmon", "Sorghum glaze, fennel pollen, preserved lemon", "$42"],
      ["Hearth-Roasted Ribeye", "Ember butter, charred scallion, smoked marrow jus", "$58"],
      ["Autumn Corn Agnolotti", "Brown butter, toasted pecan, parmesan fonduta", "$31"],
      ["Blue Crab Toast", "Celery leaf, preserved lemon, grilled milk bread", "$22"],
      ["Ember Carrots", "Sorghum glaze, yogurt, pistachio, mint", "$17"],
      ["Short Rib Pot Pie", "Red wine braise, root vegetables, black pepper pastry", "$39"],
      ["Roasted Half Chicken", "Herb jus, crispy skin, smoked potatoes, charred lemon", "$36"],
      ["Mushroom Barley Risotto", "Forest mushrooms, barley, parmesan, thyme, black truffle", "$34"]
    ]
  },
  {
    title: "Desserts",
    intro: "Warm, nostalgic American desserts with polished pastry technique.",
    items: [
      ["Bourbon Pecan Sundae", "Brown butter ice cream, cocoa nib, warm caramel", "$16"],
      ["Apple Cider Doughnuts", "Cinnamon sugar, malted creme anglaise", "$14"],
      ["Chocolate Chess Tart", "Black walnut, creme fraiche, espresso salt", "$15"],
      ["Buttermilk Panna Cotta", "Pear, honeycomb, bay leaf syrup", "$15"],
      ["Smoked Maple Cheesecake", "Graham crust, smoked maple, cranberry compote", "$16"],
      ["Banana Bourbon Pudding", "Vanilla custard, bourbon caramel, wafer crumble", "$14"],
      ["Honey Cornmeal Cake", "Citrus curd, toasted almond, creme fraiche", "$15"]
    ]
  },
  {
    title: "Cocktails",
    intro: "Bourbon, botanical gin, American aperitifs, and zero-proof builds.",
    items: [
      ["The Ember Old Fashioned", "Bourbon, smoked maple, orange bitters", "$18"],
      ["Willow Martini", "Botanical gin, dry vermouth, preserved lemon oil", "$17"],
      ["Hearthside Spritz", "Aperitivo, sparkling wine, grapefruit, rosemary", "$15"],
      ["Juniper Orchard", "Zero-proof spirit, pear, lemon, thyme", "$12"],
      ["Black Walnut Manhattan", "Rye whiskey, sweet vermouth, black walnut bitters", "$19"],
      ["Fireside Negroni", "Gin, bitter aperitivo, sweet vermouth, orange smoke", "$17"],
      ["Maple Sour", "Bourbon, lemon, maple, egg white, Angostura", "$16"]
    ]
  },
  {
    title: "Wine",
    intro: "A cellar focused on Oregon, California, Burgundy, and small grower Champagne.",
    items: [
      ["Willamette Valley Pinot Noir", "Red cherry, forest floor, silk tannin", "$18 / $72"],
      ["Sonoma Coast Chardonnay", "Citrus, brioche, mineral finish", "$17 / $68"],
      ["Grower Champagne", "Brut, chalk, orchard fruit, fine bead", "$24 / $118"],
      ["Napa Cabernet Sauvignon", "Blackcurrant, cedar, structured finish", "$22 / $92"]
    ]
  }
];

export const imageAssets = {
  hero: "/images/restaurant-hero.jpg",
  chef: "/images/story/chef-kitchen.jpg",
  wine: "/images/story/wine-cellar.jpg",
  privateDining: "/images/story/private-dining-room.jpg",
  bar: "/images/story/bar-room.jpg",
  oysters: "/images/menu/smoked-oysters.jpg",
  pork: "/images/menu/maple-pork-chop.jpg",
  sundae: "/images/menu/bourbon-pecan-sundae.jpg",
  cocktail: "/images/menu/ember-old-fashioned.jpg"
};

export const categoryPages = [
  {
    id: "starters",
    title: "Starters",
    eyebrow: "First Plates",
    copy: "Bright seafood, vegetables, and hearth-baked starters to open the table.",
    image: imageAssets.oysters,
    items: [
      {
        slug: "smoked-oyster-rockefeller",
        name: "Smoked Oyster Rockefeller",
        description: "Yaquina Bay oysters baked with spinach cream, absinthe crumb, lemon zest, and tender herbs.",
        price: "$24",
        details: "A live-fire take on a classic American oyster preparation, finished with a fine crumb and just enough smoke."
      },
      {
        slug: "charred-beet-salad",
        name: "Charred Beet Salad",
        description: "Whipped goat cheese, hazelnut, smoked citrus vinaigrette, and winter greens.",
        price: "$18",
        details: "Earthy beets meet cool dairy, citrus, and toasted nuts for a clean, composed first course."
      },
      {
        slug: "wood-fired-cornbread",
        name: "Wood-Fired Cornbread",
        description: "Cultured honey butter, sea salt, pickled jalapeno, and ember-charred edges.",
        price: "$14",
        details: "Served warm from the hearth with a crisp edge and a soft, buttery center."
      },
      {
        slug: "blue-crab-toast",
        name: "Blue Crab Toast",
        description: "Dungeness-style crab salad, celery leaf, preserved lemon, grilled milk bread.",
        price: "$22",
        details: "Cool crab, bright citrus, and warm toast make a rich but lifted opening bite."
      },
      {
        slug: "ember-carrots",
        name: "Ember Carrots",
        description: "Coal-roasted carrots, sorghum glaze, yogurt, pistachio, mint.",
        price: "$17",
        details: "A vegetable plate with sweetness, smoke, and cool herbaceous contrast."
      },
      {
        slug: "crispy-potato-pave",
        name: "Crispy Potato Pave",
        description: "Layered Yukon gold potato, garlic aioli, chive, smoked salt.",
        price: "$16",
        details: "A precise, golden starter with a crisp exterior and buttery center."
      },
      {
        slug: "hearth-shrimp",
        name: "Hearth Shrimp",
        description: "Wild shrimp, chili butter, grilled lemon, parsley crumb.",
        price: "$23",
        details: "Fast-fired over the hearth and finished with bright lemon and rich butter."
      }
    ]
  },
  {
    id: "mains",
    title: "Mains",
    eyebrow: "From the Hearth",
    copy: "Prime cuts, coastal fish, seasonal pasta, and wood-fired American comfort.",
    image: imageAssets.pork,
    items: [
      {
        slug: "maple-brined-pork-chop",
        name: "Maple-Brined Pork Chop",
        description: "Cider jus, braised greens, mustard seed, hearth apples.",
        price: "$46",
        details: "Brined overnight for depth and tenderness, then roasted until caramelized at the bone."
      },
      {
        slug: "coal-roasted-duck-breast",
        name: "Coal-Roasted Duck Breast",
        description: "Sour cherry, toasted farro, black pepper gastrique.",
        price: "$52",
        details: "A rich, gently smoky duck course balanced with tart fruit and grains."
      },
      {
        slug: "hearth-roasted-ribeye",
        name: "Hearth-Roasted Ribeye",
        description: "Ember butter, charred scallion, smoked marrow jus.",
        price: "$58",
        details: "A signature steak with live-fire char, butter gloss, and a concentrated marrow sauce."
      },
      {
        slug: "cedar-plank-salmon",
        name: "Cedar Plank King Salmon",
        description: "Applewood smoke, sorghum glaze, fennel pollen, preserved lemon.",
        price: "$42",
        details: "Gently smoked and glazed for a polished seafood main with Northwest character."
      },
      {
        slug: "short-rib-pot-pie",
        name: "Short Rib Pot Pie",
        description: "Red wine braise, root vegetables, black pepper pastry, horseradish cream.",
        price: "$39",
        details: "A refined take on American comfort, slow-braised and finished under flaky pastry."
      },
      {
        slug: "roasted-half-chicken",
        name: "Roasted Half Chicken",
        description: "Herb jus, crispy skin, smoked potatoes, charred lemon.",
        price: "$36",
        details: "A simple American classic cooked with exacting technique and deep hearth flavor."
      },
      {
        slug: "mushroom-barley-risotto",
        name: "Mushroom Barley Risotto",
        description: "Forest mushrooms, barley, parmesan, thyme, black truffle.",
        price: "$34",
        details: "Earthy, creamy, and vegetable-forward with the texture of heritage grains."
      }
    ]
  },
  {
    id: "desserts",
    title: "Desserts",
    eyebrow: "Sweet Finish",
    copy: "Warm pastry, orchard fruit, chocolate, and nostalgic American desserts.",
    image: imageAssets.sundae,
    items: [
      {
        slug: "bourbon-pecan-sundae",
        name: "Bourbon Pecan Sundae",
        description: "Brown butter ice cream, cocoa nib, warm caramel.",
        price: "$16",
        details: "A cool, salty-sweet finish with deep brown butter and bourbon caramel notes."
      },
      {
        slug: "apple-cider-doughnuts",
        name: "Apple Cider Doughnuts",
        description: "Cinnamon sugar, malted creme anglaise.",
        price: "$14",
        details: "Fried to order and served warm with a nostalgic autumn profile."
      },
      {
        slug: "chocolate-chess-tart",
        name: "Chocolate Chess Tart",
        description: "Black walnut, creme fraiche, espresso salt.",
        price: "$15",
        details: "Dense chocolate custard with a bright cultured finish and roasted nut depth."
      },
      {
        slug: "buttermilk-panna-cotta",
        name: "Buttermilk Panna Cotta",
        description: "Pear, honeycomb, bay leaf syrup.",
        price: "$15",
        details: "Light, cultured, and aromatic, built around orchard fruit and herbal syrup."
      },
      {
        slug: "smoked-maple-cheesecake",
        name: "Smoked Maple Cheesecake",
        description: "Graham crust, smoked maple, cranberry compote.",
        price: "$16",
        details: "Classic cheesecake with a subtle smoke note and tart fruit balance."
      },
      {
        slug: "banana-bourbon-pudding",
        name: "Banana Bourbon Pudding",
        description: "Vanilla custard, bourbon caramel, wafer crumble, whipped cream.",
        price: "$14",
        details: "A familiar American dessert dressed up with warm bourbon caramel."
      },
      {
        slug: "honey-cornmeal-cake",
        name: "Honey Cornmeal Cake",
        description: "Citrus curd, toasted almond, creme fraiche.",
        price: "$15",
        details: "Tender cornmeal cake with bright citrus and a clean cultured finish."
      }
    ]
  },
  {
    id: "cocktails",
    title: "Cocktails",
    eyebrow: "Bar",
    copy: "Whiskey classics, botanical builds, aperitif cocktails, and zero-proof options.",
    image: imageAssets.cocktail,
    items: [
      {
        slug: "ember-old-fashioned",
        name: "The Ember Old Fashioned",
        description: "Bourbon, smoked maple, orange bitters.",
        price: "$18",
        details: "A house old fashioned with a warm maple backbone and restrained aromatic smoke."
      },
      {
        slug: "willow-martini",
        name: "Willow Martini",
        description: "Botanical gin, dry vermouth, preserved lemon oil.",
        price: "$17",
        details: "Clean, cold, and citrus-led with a savory preserved lemon finish."
      },
      {
        slug: "hearthside-spritz",
        name: "Hearthside Spritz",
        description: "Aperitivo, sparkling wine, grapefruit, rosemary.",
        price: "$15",
        details: "Bitter, bright, sparkling, and suited for the first hour at the bar."
      },
      {
        slug: "juniper-orchard",
        name: "Juniper Orchard",
        description: "Zero-proof spirit, pear, lemon, thyme.",
        price: "$12",
        details: "A structured non-alcoholic cocktail with orchard fruit and herbal lift."
      },
      {
        slug: "black-walnut-manhattan",
        name: "Black Walnut Manhattan",
        description: "Rye whiskey, sweet vermouth, black walnut bitters.",
        price: "$19",
        details: "A darker, nuttier Manhattan built for dessert or a slow nightcap."
      },
      {
        slug: "fireside-negroni",
        name: "Fireside Negroni",
        description: "Gin, bitter aperitivo, sweet vermouth, orange smoke.",
        price: "$17",
        details: "A bitter classic with a restrained aromatic smoke finish."
      },
      {
        slug: "maple-sour",
        name: "Maple Sour",
        description: "Bourbon, lemon, maple, egg white, Angostura.",
        price: "$16",
        details: "Silky, bright, and gently sweet with a polished foam cap."
      }
    ]
  }
];

export const galleryItems = [
  ["Dining Room", imageAssets.hero, "Evening service in the main dining room"],
  ["Chef's Hearth", imageAssets.chef, "Open kitchen and ember-fired plating"],
  ["Wine Cellar", imageAssets.wine, "Private tastings and cellar dinners"],
  ["Private Room", imageAssets.privateDining, "Intimate events with dedicated service"],
  ["Bar", imageAssets.bar, "Late-evening cocktails under warm brass light"],
  ["Oysters", imageAssets.oysters, "Smoked Oyster Rockefeller"],
  ["Pork Chop", imageAssets.pork, "Maple-brined pork chop with cider jus"],
  ["Dessert", imageAssets.sundae, "Bourbon pecan sundae"],
  ["Cocktail", imageAssets.cocktail, "The Ember Old Fashioned"]
];
