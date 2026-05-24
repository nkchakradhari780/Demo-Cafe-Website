export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "pizza" | "coffee" | "drinks" | "dessert";
  tag?: string; // e.g., "Signature", "Chef Special"
  image: string; // fallback or generated images
}

export const menuItems: MenuItem[] = [
  {
    id: "pizza-1",
    name: "Truffle & Burrata Pizza",
    price: 28,
    description: "Charcoal wood-fired artisanal crust, cream of wild black truffles, fresh artisanal burrata cheese, baby arugula, wild organic honey drizzle, and gold dust.",
    category: "pizza",
    tag: "Signature",
    image: "/images/pizza.png"
  },
  {
    id: "pizza-2",
    name: "Prosciutto & Fig Royale",
    price: 26,
    description: "Aged Prosciutto di Parma, caramelized black mission figs, creamy gorgonzola dolce, fresh thyme, and a 25-year aged balsamic glaze float.",
    category: "pizza",
    tag: "Chef Special",
    image: "/images/pizza.png"
  },
  {
    id: "pizza-3",
    name: "Margherita Sublime",
    price: 22,
    description: "Sun-ripened heirloom cherry tomatoes, rich buffalo mozzarella, hand-torn sweet basil, cold-pressed olive oil, and organic sea salt.",
    category: "pizza",
    image: "/images/pizza.png"
  },
  {
    id: "pizza-4",
    name: "Smoked Salmon & Caviar",
    price: 36,
    description: "Crispy crust layered with premium cured salmon, crème fraîche, chopped organic chives, caper berries, and a luxurious scoop of black sturgeon caviar.",
    category: "pizza",
    tag: "Luxury Special",
    image: "/images/pizza.png"
  },
  {
    id: "coffee-1",
    name: "Pistachio Gelato Affogato",
    price: 12,
    description: "A double shot of single-origin espresso poured over hand-churned Sicilian pistachio gelato, topped with roasted Bronte pistachios and edible gold leaf.",
    category: "coffee",
    tag: "Signature",
    image: "/images/coffee.png"
  },
  {
    id: "coffee-2",
    name: "Rose Gold Matcha Latte",
    price: 9,
    description: "Ceremonial Uji matcha whisked with organic rosewater, steamed velvety oat milk, finished with organic dried rose petals and a shimmer of pink gold.",
    category: "coffee",
    image: "/images/coffee.png"
  },
  {
    id: "coffee-3",
    name: "Vanilla Bourbon Macchiato",
    price: 10,
    description: "Velvety microfoam over a rich espresso base, sweetened with hand-scraped Madagascar vanilla beans and non-alcoholic Kentucky bourbon reduction.",
    category: "coffee",
    image: "/images/coffee.png"
  },
  {
    id: "drinks-1",
    name: "L'Ambre Gold Spritz",
    price: 18,
    description: "Prestige champagne, golden vermouth, cold-pressed blood orange nectar, wild rosemary syrup, topped with sparkling water and luster dust.",
    category: "drinks",
    tag: "Signature",
    image: "/images/hero_ambiance.png"
  },
  {
    id: "drinks-2",
    name: "Smoked Sage Negroni",
    price: 17,
    description: "Dry botanical gin, Campari, sweet red vermouth, oak-barrel aged and served over a single crystal-clear ice sphere, smoked with fresh organic sage leaves.",
    category: "drinks",
    image: "/images/hero_ambiance.png"
  },
  {
    id: "drinks-3",
    name: "Peach Blossom Elixir",
    price: 16,
    description: "Vodka infused with organic white peaches, fresh lime juice, organic elderflower liqueur, and chilled pink hibiscus reduction.",
    category: "drinks",
    image: "/images/hero_ambiance.png"
  },
  {
    id: "dessert-1",
    name: "Grand Chocolate Soufflé",
    price: 16,
    description: "Warm, light dark chocolate soufflé made with 72% Valrhona chocolate, served with a pour-over of warm Grand Marnier orange liqueur chocolate sauce.",
    category: "dessert",
    tag: "Signature",
    image: "/images/dessert.png"
  },
  {
    id: "dessert-2",
    name: "Hazelnut Paris-Brest",
    price: 15,
    description: "Crisp golden choux pastry ring filled with smooth hazelnut praline mousseline cream, decorated with toasted hazelnuts and dynamic golden leaf flakes.",
    category: "dessert",
    tag: "Chef Special",
    image: "/images/dessert.png"
  },
  {
    id: "dessert-3",
    name: "Saffron Poached Pear Tart",
    price: 14,
    description: "Delicate tart crust, rich almond frangipane cream, topped with pears slowly poached in Persian saffron and vanilla syrup, glazed in gold luster.",
    category: "dessert",
    image: "/images/dessert.png"
  }
];
