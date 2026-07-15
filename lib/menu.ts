export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number; // CHF
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    name: "Brot",
    items: [
      {
        id: "zuercher-brot",
        name: "Zürcher Brot",
        description:
          "Our signature loaf — half white, half wheat flour, baked dark and crusty every morning.",
        price: 5.5,
      },
      {
        id: "butterzopf",
        name: "Butterzopf",
        description:
          "Traditional braided Sunday bread with butter and milk, soft crumb and glossy crust.",
        price: 7.8,
      },
      {
        id: "sauerteig",
        name: "Sauerteigbrot",
        description:
          "Slow-fermented sourdough, 24 hours of rest for a deep, tangy flavour.",
        price: 8.5,
      },
      {
        id: "ruchbrot",
        name: "Ruchbrot",
        description:
          "Rustic Swiss dark-flour bread with a thick crust — the everyday classic.",
        price: 4.9,
      },
    ],
  },
  {
    name: "Gipfeli & Gebäck",
    items: [
      {
        id: "buttergipfeli",
        name: "Buttergipfeli",
        description: "Flaky Swiss croissant made with pure Emmentaler butter.",
        price: 2.2,
      },
      {
        id: "laugengipfeli",
        name: "Laugengipfeli",
        description: "Pretzel-style croissant with a shiny lye crust and coarse salt.",
        price: 2.4,
      },
      {
        id: "schoggigipfeli",
        name: "Schoggigipfeli",
        description: "Buttergipfeli filled with dark Swiss chocolate.",
        price: 2.9,
      },
      {
        id: "nussschnecke",
        name: "Nussschnecke",
        description: "Swirled pastry with hazelnut filling and a light sugar glaze.",
        price: 4.2,
      },
    ],
  },
  {
    name: "Süsses",
    items: [
      {
        id: "luxemburgerli-box",
        name: "Mini-Macarons (6er Box)",
        description:
          "Six airy macarons — vanilla, chocolate, raspberry, pistachio, caramel, lemon.",
        price: 12.5,
      },
      {
        id: "nusstorte",
        name: "Bündner Nusstorte (Stück)",
        description:
          "Caramelised walnut tart from the Grisons, a slice of alpine tradition.",
        price: 5.8,
      },
      {
        id: "carac",
        name: "Carac",
        description:
          "Chocolate ganache tartlet with the iconic bright-green fondant glaze.",
        price: 4.5,
      },
      {
        id: "apfelstrudel",
        name: "Apfelwähe (Stück)",
        description: "Swiss apple tart with custard on a thin buttery base.",
        price: 4.8,
      },
    ],
  },
  {
    name: "Sandwiches",
    items: [
      {
        id: "sandwich-schinken",
        name: "Schinken-Sandwich",
        description: "Farmer's ham, butter and pickles on fresh Pariserbrot.",
        price: 6.5,
      },
      {
        id: "sandwich-brie",
        name: "Brie & Feigen-Sandwich",
        description: "Creamy brie with fig mustard and rocket on Ruchbrot.",
        price: 7.2,
      },
      {
        id: "sandwich-lachs",
        name: "Lachs-Sandwich",
        description: "Smoked salmon, cream cheese, dill and cucumber on Zopf.",
        price: 8.9,
      },
    ],
  },
];

export const chf = (n: number) => `CHF ${n.toFixed(2)}`;
