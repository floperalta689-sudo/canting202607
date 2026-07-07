import Image from "next/image";
import SiteHeader from "./SiteHeader";
import EtherBackground from "./components/EtherBackground";
import HeroShowcase from "./components/HeroShowcase";
import BorderGlow from "./components/BorderGlow";
import SiteFooter from "./components/SiteFooter";
import MenuCategoryDialogGrid from "./components/MenuCategoryDialogGrid";

const menuHighlights = [
  {
    name: "Hearth-Roasted Ribeye",
    note: "Creekstone beef, ember butter, charred scallion, smoked marrow jus",
    price: "$58"
  },
  {
    name: "Cedar Plank King Salmon",
    note: "Applewood smoke, sorghum glaze, fennel pollen, preserved lemon",
    price: "$42"
  },
  {
    name: "Autumn Corn Agnolotti",
    note: "Brown butter, toasted pecan, parmesan fonduta, garden herbs",
    price: "$31"
  }
];

const menuCategories = [
  {
    href: "#starters",
    name: "Starters",
    detail: "Seafood, salads, and hearth-kissed first plates",
    image: "/images/menu/smoked-oysters.jpg"
  },
  {
    href: "#mains",
    name: "Mains",
    detail: "Prime beef, coastal fish, and seasonal pastas",
    image: "/images/menu/maple-pork-chop.jpg"
  },
  {
    href: "#desserts",
    name: "Desserts",
    detail: "House pastry, orchard fruit, and after-dinner pours",
    image: "/images/menu/bourbon-pecan-sundae.jpg"
  },
  {
    href: "#cocktails",
    name: "Cocktails",
    detail: "American whiskey, botanical gin, and zero-proof builds",
    image: "/images/menu/ember-old-fashioned.jpg"
  }
];

const recommendedDishes = [
  {
    category: "Chef Recommends",
    name: "Smoked Oyster Rockefeller",
    note: "Yaquina Bay oysters, spinach cream, absinthe crumb, lemon",
    price: "$24",
    href: "#starters",
    image: "/images/menu/smoked-oysters.jpg"
  },
  {
    category: "House Favorite",
    name: "Maple-Brined Pork Chop",
    note: "Cider jus, braised greens, mustard seed, hearth apples",
    price: "$46",
    href: "#mains",
    image: "/images/menu/maple-pork-chop.jpg"
  },
  {
    category: "Limited Tonight",
    name: "Coal-Roasted Duck Breast",
    note: "Sour cherry, toasted farro, black pepper gastrique",
    price: "$52",
    href: "#mains",
    image: "/images/menu/maple-pork-chop.jpg"
  },
  {
    category: "Sweet Finish",
    name: "Bourbon Pecan Sundae",
    note: "Brown butter ice cream, cocoa nib, warm caramel",
    price: "$16",
    href: "#desserts",
    image: "/images/menu/bourbon-pecan-sundae.jpg"
  }
];

const signatureDishes = [
  {
    type: "Steak",
    name: "Ember-Grilled Ribeye",
    subtitle: "Open-Fire Steak",
    description: "A thick-cut ribeye grilled over open flame, finished with smoky bone marrow jus.",
    ingredients: "Prime ribeye, ember butter, bone marrow jus, charred scallion",
    price: "$58",
    tag: "Chef's Choice",
    image: "/images/menu/signatures/ember-grilled-ribeye.jpg"
  },
  {
    type: "Burger",
    name: "Maple Bacon Hearth Burger",
    subtitle: "House-Ground Burger",
    description: "A juicy house-ground beef burger layered with maple bacon and aged cheddar.",
    ingredients: "Beef patty, maple bacon, aged cheddar, brioche, house pickles",
    price: "$28",
    tag: "Popular",
    image: "/images/menu/signatures/maple-bacon-hearth-burger.jpg"
  },
  {
    type: "Seafood",
    name: "Cedar Plank Salmon",
    subtitle: "Cedar-Roasted Seafood",
    description: "Wild salmon slow-roasted on cedar with gentle smoke, citrus, and herb brightness.",
    ingredients: "King salmon, cedar plank, fennel, lemon, sorghum glaze",
    price: "$42",
    tag: "Seasonal",
    image: "/images/menu/signatures/cedar-plank-salmon.jpg"
  },
  {
    type: "Pasta",
    name: "Wild Mushroom Campanelle",
    subtitle: "Wild Mushroom Pasta",
    description: "Handmade campanelle folded through wild mushroom cream, parmesan, and black truffle.",
    ingredients: "Campanelle, wild mushrooms, parmesan, thyme, black truffle",
    price: "$34",
    tag: "New",
    image: "/images/menu/signatures/wild-mushroom-campanelle.jpg"
  },
  {
    type: "Salad",
    name: "Charred Beet & Goat Cheese Salad",
    subtitle: "Hearth-Kissed Salad",
    description: "Charred beets meet goat cheese, toasted hazelnut, greens, and citrus vinaigrette.",
    ingredients: "Beets, goat cheese, hazelnut, winter greens, citrus vinaigrette",
    price: "$18",
    tag: "Light Choice",
    image: "/images/menu/signatures/charred-beet-goat-cheese-salad.jpg"
  },
  {
    type: "Soup",
    name: "Smoked Corn Chowder",
    subtitle: "Smoked Cream Chowder",
    description: "Sweet corn and smoked cream simmered into a warm, polished American chowder.",
    ingredients: "Sweet corn, smoked cream, potato, chive, crispy shallot",
    price: "$16",
    tag: "Comfort",
    image: "/images/menu/signatures/smoked-corn-chowder.jpg"
  },
  {
    type: "Dessert",
    name: "Bourbon Pecan Sundae",
    subtitle: "Bourbon Caramel Dessert",
    description: "Brown butter ice cream with bourbon caramel, toasted pecan, and cocoa nib.",
    ingredients: "Brown butter ice cream, pecan, bourbon caramel, cocoa nib",
    price: "$16",
    tag: "Guest Favorite",
    image: "/images/menu/signatures/bourbon-pecan-sundae.jpg"
  },
  {
    type: "Signature Cocktail",
    name: "The Ember Old Fashioned",
    subtitle: "Smoked Maple Cocktail",
    description: "Bourbon and smoked maple build a rounded old fashioned with orange bitters.",
    ingredients: "Bourbon, smoked maple, orange bitters, orange peel",
    price: "$18",
    tag: "Signature",
    image: "/images/menu/signatures/ember-old-fashioned.jpg"
  }
];

const menuSections = [
  {
    id: "starters",
    label: "Starters",
    image: "/images/menu/smoked-oysters.jpg",
    items: [
      ["Smoked Oyster Rockefeller", "$24", "Yaquina Bay oysters, spinach cream, absinthe crumb"],
      ["Charred Beet Salad", "$18", "Whipped goat cheese, hazelnut, smoked citrus vinaigrette"],
      ["Wood-Fired Cornbread", "$14", "Cultured honey butter, sea salt, pickled jalapeno"],
      ["Blue Crab Toast", "$22", "Crab salad, celery leaf, preserved lemon, grilled milk bread"],
      ["Ember Carrots", "$17", "Coal-roasted carrots, sorghum glaze, yogurt, pistachio"],
      ["Crispy Potato Pave", "$16", "Layered Yukon gold potato, garlic aioli, chive"],
      ["Hearth Shrimp", "$23", "Wild shrimp, chili butter, grilled lemon, parsley crumb"]
    ]
  },
  {
    id: "mains",
    label: "Mains",
    image: "/images/menu/maple-pork-chop.jpg",
    items: [
      ["Maple-Brined Pork Chop", "$46", "Cider jus, braised greens, hearth apples"],
      ["Coal-Roasted Duck Breast", "$52", "Sour cherry, toasted farro, black pepper gastrique"],
      ["Hearth-Roasted Ribeye", "$58", "Ember butter, charred scallion, smoked marrow jus"],
      ["Cedar Plank King Salmon", "$42", "Sorghum glaze, fennel pollen, preserved lemon"],
      ["Short Rib Pot Pie", "$39", "Red wine braise, root vegetables, black pepper pastry"],
      ["Roasted Half Chicken", "$36", "Herb jus, crispy skin, smoked potatoes, charred lemon"],
      ["Mushroom Barley Risotto", "$34", "Forest mushrooms, barley, parmesan, thyme"]
    ]
  },
  {
    id: "desserts",
    label: "Desserts",
    image: "/images/menu/bourbon-pecan-sundae.jpg",
    items: [
      ["Bourbon Pecan Sundae", "$16", "Brown butter ice cream, cocoa nib, warm caramel"],
      ["Apple Cider Doughnuts", "$14", "Cinnamon sugar, malted creme anglaise"],
      ["Chocolate Chess Tart", "$15", "Black walnut, creme fraiche, espresso salt"],
      ["Buttermilk Panna Cotta", "$15", "Pear, honeycomb, bay leaf syrup"],
      ["Smoked Maple Cheesecake", "$16", "Graham crust, smoked maple, cranberry compote"],
      ["Banana Bourbon Pudding", "$14", "Vanilla custard, bourbon caramel, wafer crumble"],
      ["Honey Cornmeal Cake", "$15", "Citrus curd, toasted almond, creme fraiche"]
    ]
  },
  {
    id: "cocktails",
    label: "Cocktails",
    image: "/images/menu/ember-old-fashioned.jpg",
    items: [
      ["The Ember Old Fashioned", "$18", "Bourbon, smoked maple, orange bitters"],
      ["Willow Martini", "$17", "Botanical gin, dry vermouth, preserved lemon oil"],
      ["Hearthside Spritz", "$15", "Aperitivo, sparkling wine, grapefruit, rosemary"],
      ["Juniper Orchard", "$12", "Zero-proof spirit, pear, lemon, thyme"],
      ["Black Walnut Manhattan", "$19", "Rye whiskey, sweet vermouth, black walnut bitters"],
      ["Fireside Negroni", "$17", "Gin, bitter aperitivo, sweet vermouth, orange smoke"],
      ["Maple Sour", "$16", "Bourbon, lemon, maple, egg white, Angostura"]
    ]
  }
];

const experiences = [
  "Chef's hearth counter",
  "Private cellar dinners",
  "Seasonal tasting menu",
  "Late-evening cocktail service"
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#15120d] text-[#f8efe1]">
      <SiteHeader />

      <section id="top" className="relative min-h-screen">
        <Image
          src="/images/restaurant-hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-end gap-10 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:pb-12">
          <div className="max-w-3xl lg:pb-10">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-12 bg-[#d6a66a]" />
              <p className="text-sm font-semibold text-[#f7ead4]/84">Portland, Oregon</p>
            </div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.42em] text-[#d6a66a]">
              Modern American Hearth Cooking
            </p>
            <h1 className="max-w-3xl text-6xl font-black uppercase leading-[0.82] text-[#fff7ea] sm:text-8xl lg:text-[7.2rem] xl:text-[8.6rem]">
              <span className="block">Willow</span>
              <span className="block">& Ember</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[#f7ead4]/82 sm:text-lg">
              Seasonal Northwest ingredients, open-fire technique, polished service, and
              a dining room designed for lingering.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/reservations"
                className="rounded-full bg-[#d6a66a] px-7 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-[#17120d] transition hover:bg-[#f8efe1] hover:text-[#9c642e]"
              >
                Book a Table
              </a>
              <a
                href="/menu"
                className="rounded-full border border-[#f6ead6]/35 px-7 py-4 text-center text-xs font-bold uppercase tracking-[0.22em] text-[#f6ead6] transition hover:border-[#d6a66a] hover:bg-[#d6a66a] hover:text-[#17120d]"
              >
                Explore Menu
              </a>
            </div>
          </div>

          <HeroShowcase />
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#15120d] px-5 py-16 sm:px-8 lg:px-10">
        <EtherBackground />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(214,166,106,0.22),transparent_28rem),linear-gradient(180deg,rgba(21,18,13,0.2),#15120d_88%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-6 border-y border-[#f6ead6]/16 bg-[#15120d]/28 px-5 py-8 text-[#f7ead4] shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur-md md:grid-cols-4">
          <InfoBlock label="Address" value="1287 Maple Street, Portland, OR" />
          <InfoBlock label="Dinner" value="Tue-Sun, 5:00 PM-10:30 PM" />
          <InfoBlock label="Bar" value="Until midnight, Friday & Saturday" />
          <InfoBlock label="Phone" value="+1 (503) 555-0182" />
        </div>
      </section>

      <section id="menu" className="relative overflow-hidden bg-[#efe7d8] px-5 py-20 text-[#17120d] sm:px-8 lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(214,166,106,0.28),transparent_28rem),radial-gradient(circle_at_82%_22%,rgba(156,100,46,0.16),transparent_26rem),linear-gradient(180deg,rgba(239,231,216,0.98),rgba(239,231,216,0.94))]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#9c642e]">
                The Menu
              </p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
                Built around smoke, season, and restraint.
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-[#4c4033] lg:justify-self-end">
              Our kitchen starts with Oregon farms, coastal seafood, whole-animal
              butchery, and a live-fire hearth. Plates are composed, generous, and
              unmistakably American.
            </p>
          </div>

          <MenuCategoryDialogGrid categories={menuCategories} />

          <section id="recommendations" className="mt-16">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#9c642e]">
                  Recommended
                </p>
                <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Guest favorites this season.
                </h3>
              </div>
              <a
                href="#mains"
                className="text-sm font-bold uppercase tracking-[0.22em] text-[#9c642e] hover:text-[#17120d]"
              >
                Jump to mains
              </a>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {recommendedDishes.map((item) => (
                <BorderGlow
                  key={item.name}
                  className="rounded-[1.35rem] transition hover:-translate-y-1"
                  backgroundColor="#17120d"
                  borderRadius={22}
                  glowColor="38 78 72"
                  glowRadius={42}
                  glowIntensity={1}
                  edgeSensitivity={24}
                  coneSpread={28}
                  animated={item.name === "Smoked Oyster Rockefeller"}
                  colors={["#D6A66A", "#F8EFE1", "#9C642E"]}
                  fillOpacity={0.26}
                >
                  <a href={item.href} className="group block overflow-hidden rounded-[1.35rem] text-[#f8efe1]">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#17120d]/72 to-transparent" />
                    </div>
                    <div className="p-7">
                      <div className="flex items-start justify-between gap-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a66a]">
                            {item.category}
                          </p>
                          <h3 className="mt-4 text-2xl font-semibold">{item.name}</h3>
                        </div>
                        <span className="font-semibold text-[#d6a66a]">{item.price}</span>
                      </div>
                      <p className="mt-5 leading-7 text-[#f7ead4]/72">{item.note}</p>
                      <span className="mt-5 inline-flex text-sm font-bold text-[#d6a66a] group-hover:text-[#f8efe1]">
                        View category
                      </span>
                    </div>
                  </a>
                </BorderGlow>
              ))}
            </div>
          </section>

          <section id="signature-dishes" className="mt-16">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#9c642e]">
                  Signature Plates
                </p>
                <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  Eight house signatures with modern American depth.
                </h3>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-[#4c4033] lg:justify-self-end">
                From hearth-grilled steak to a polished old fashioned, these dishes
                show the richer side of Willow & Ember without drifting into fast
                casual territory.
              </p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {signatureDishes.map((item) => (
                <article
                  key={item.name}
                  className="group overflow-hidden border border-[#cbbca6] bg-[#f8f1e6] shadow-[0_18px_50px_rgba(43,31,20,0.08)] transition hover:-translate-y-1 hover:border-[#9c642e] hover:shadow-[0_24px_70px_rgba(43,31,20,0.14)]"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute left-4 top-4 rounded-full bg-[#17120d]/76 px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#f8efe1] backdrop-blur-md">
                      {item.tag}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#9c642e]">
                        {item.type}
                      </p>
                      <span className="font-semibold text-[#9c642e]">{item.price}</span>
                    </div>
                    <h4 className="mt-3 text-2xl font-semibold leading-tight">{item.name}</h4>
                    <p className="mt-1 text-base font-semibold text-[#4c4033]">
                      {item.subtitle}
                    </p>
                    <p className="mt-4 leading-7 text-[#594a3c]">{item.description}</p>
                    <p className="mt-4 border-t border-[#cbbca6] pt-4 text-sm leading-6 text-[#6a5746]">
                      <span className="font-bold text-[#9c642e]">Main ingredients: </span>
                      {item.ingredients}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {menuHighlights.map((item) => (
              <article
                key={item.name}
                className="border border-[#cbbca6] bg-[#f8f1e6] p-7 shadow-[0_18px_50px_rgba(43,31,20,0.08)]"
              >
                <div className="flex items-start justify-between gap-5">
                  <h3 className="text-2xl font-semibold">{item.name}</h3>
                  <span className="font-semibold text-[#9c642e]">{item.price}</span>
                </div>
                <p className="mt-5 leading-7 text-[#594a3c]">{item.note}</p>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-2">
            {menuSections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 overflow-hidden border border-[#cbbca6] bg-[#f8f1e6]"
              >
                <div className="relative h-56">
                  <Image
                    src={section.image}
                    alt={`${section.label} dishes`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17120d]/76 via-transparent to-transparent" />
                  <h3 className="absolute bottom-5 left-6 text-3xl font-semibold text-[#f8efe1]">
                    {section.label}
                  </h3>
                </div>
                <div className="flex items-center justify-end border-b border-[#cbbca6] px-7 py-4">
                  <a
                    href="#menu"
                    className="text-xs font-bold uppercase tracking-[0.22em] text-[#9c642e] hover:text-[#17120d]"
                  >
                    All categories
                  </a>
                </div>
                <div className="grid gap-5 p-7">
                  {section.items.map(([name, price, note]) => (
                    <div key={name} className="grid gap-2">
                      <div className="flex items-start justify-between gap-5">
                        <h4 className="text-xl font-semibold">{name}</h4>
                        <span className="font-semibold text-[#9c642e]">{price}</span>
                      </div>
                      <p className="leading-7 text-[#594a3c]">{note}</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="story" className="bg-[#efe7d8] px-5 pb-24 text-[#17120d] sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="border-l border-[#b98547] pl-7">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#9c642e]">
              Our Point of View
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              Fine dining warmth without the formal distance.
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-[#4c4033]">
              Willow & Ember pairs the precision of a tasting-menu kitchen with the
              ease of a neighborhood supper house. The room is intimate, the wine list
              is deeply American with Old World anchors, and every service moves at
              the pace of the table.
            </p>
          </div>

          <div className="bg-[#17120d] p-8 text-[#f8efe1]">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#d6a66a]">
              Experiences
            </p>
            <div className="mt-7 grid gap-4">
              {experiences.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-b border-[#f6ead6]/14 pb-4"
                >
                  <span className="text-lg">{item}</span>
                  <span className="text-[#d6a66a]">{String(index + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="private-dining"
        className="bg-[#15120d] px-5 py-20 text-[#f8efe1] sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#d6a66a]">
              Private Dining
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
              A cellar room for milestone dinners, board evenings, and celebrations.
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Feature title="The Cellar" text="Seats up to 28 with a dedicated service team and optional wine pairing." />
            <Feature title="Full Buyout" text="Custom menus, welcome cocktails, and pacing tailored to the event." />
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#d6a66a]">
        {label}
      </p>
      <p className="mt-3 text-base leading-7 text-[#f7ead4]/84">{value}</p>
    </div>
  );
}

function Feature({ title, text }: { title: string; text: string }) {
  return (
    <article className="border border-[#f6ead6]/16 bg-[#f6ead6]/6 p-7">
      <h3 className="text-2xl font-semibold">{title}</h3>
      <p className="mt-4 leading-7 text-[#f7ead4]/72">{text}</p>
    </article>
  );
}
