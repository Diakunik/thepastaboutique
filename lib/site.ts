export const SITE_URL = "https://thepastaboutique.com";
export const SITE_NAME = "The Pasta Boutique";

export type CategorySlug = "pasta" | "knives" | "ovens" | "boards" | "care";

export type ArticleMeta = {
  file: string;
  slug: string;
  number: string;
  category: CategorySlug;
  extraCategories: CategorySlug[];
  image: string;
  imageAlt: string;
  caption: string;
  sketch: string;
  featured?: boolean;
};

export const CATEGORIES: Record<
  CategorySlug,
  {
    slug: CategorySlug;
    name: string;
    nav: string;
    description: string;
    intro: string;
    sketch: string;
    sketchAlt: string;
  }
> = {
  pasta: {
    slug: "pasta",
    name: "Pasta Machines",
    nav: "Pasta",
    description: "Manual rollers, electric extruders, stand-mixer attachments and machine care.",
    intro:
      "This section is for the machines that roll and cut fresh pasta at home. We compare manual rollers, electric extruders and stand-mixer attachments on the specifications their makers publish: sheet width, thickness settings, included cutters and the shapes each machine can make. You will also find the head-to-heads between the Marcato Atlas 150 and the Imperia, the Atlas 150 and the Atlas 180, the Atlas 150 and the KitchenAid pasta attachment, and a pasta board with mattarello versus a machine, plus notes on KitchenAid attachments, wooden pasta boards, chitarra cutters, corzetti stamps, gnocchi boards, ravioli molds and pasta cutter wheels. If you already know the pasta you want on the plate, the [Equipment Finder](/finder/) narrows the same models by shape, setup and how much control you want over the sheet.",
    sketch: "/sketches/01-pasta-machine.webp",
    sketchAlt: "Ink sketch of a hand-crank pasta machine",
  },
  knives: {
    slug: "knives",
    name: "Cutlery & Knives",
    nav: "Knives",
    description: "Chef's knives, knife traditions, cutting boards and knife care.",
    intro:
      "This section covers the knives used for Italian cooking and pasta prep, from a single chef's knife for the soffritto to a bread knife and a mezzaluna for herbs. The guides compare German, French, Japanese and Italian blades on steel, hardness, weight and the care each maker specifies, including dedicated head-to-heads for the ZWILLING Pro versus the Wüsthof Classic, the Victorinox Fibrox versus the Wüsthof Classic, and the Wüsthof Classic versus the Classic Ikon. Cutting boards sit here as well, because a thin edge lasts only as long as the surface it meets. Once you have a shortlist, the [Equipment Finder](/finder/) lets you compare up to three models side by side on official specifications, in US or European units.",
    sketch: "/sketches/04-chef-knife.webp",
    sketchAlt: "Ink sketch of a chef knife and rosemary",
  },
  ovens: {
    slug: "ovens",
    name: "Pizza & Home Ovens",
    nav: "Ovens",
    description: "Pizza ovens, countertop ovens, built-in ovens and pizza oven care.",
    intro:
      "This section covers pizza ovens and the kitchen ovens that share a home cook's week: outdoor gas and electric pizza ovens, indoor countertop pizza ovens, countertop convection ovens and built-in ovens. Each guide uses official manufacturer figures for heat, capacity, fuel, placement and the pizza or dish a model can take. Indoor pizza and everyday baking often meet on the same counter, so the guides point across those choices where it helps. The [Equipment Finder](/finder/) can put up to three ovens side by side if you already have a shortlist.",
    sketch: "/sketches/06-pizza-oven-peel.webp",
    sketchAlt: "Ink sketch of a domed pizza oven and peel",
  },
  boards: {
    slug: "boards",
    name: "Boards & Pasta Tools",
    nav: "Boards",
    description: "Cutting boards, wooden pasta boards (spianatoia) and board care.",
    intro:
      "This section is about the boards that sit under a knife or under a rolling pin, and the hand tools that work on those boards. We compare end-grain and edge-grain cutting boards, Japanese hinoki and soft boards for delicate edges, and wooden pasta boards, or spianatoia, used to roll sfoglia by hand. Dedicated guides cover chitarra pasta cutters, Ligurian corzetti stamps, gnocchi and garganelli boards, ravioli molds and pasta cutter wheels, and set end grain against edge grain, and a pasta board with mattarello against a pasta machine. Size, thickness, wood, weight and the maker's care notes decide most of the choice. A pasta board and a cutting board are not the same object, and the guides keep that distinction clear. To compare boards on official specifications, use the [Equipment Finder](/finder/).",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
    sketchAlt: "Ink sketch of a wooden board and rolling pin",
  },
  care: {
    slug: "care",
    name: "Care Guides",
    nav: "Care Guides",
    description: "Practical care guides checked against the manufacturers' own manuals.",
    intro:
      "This section holds the care guides that keep equipment in use for years: cleaning a pasta machine without water, seasoning and oiling a wooden board, sharpening Japanese kitchen knives, and seasoning and cleaning a home pizza oven. Each guide follows the manufacturers' own manuals rather than generic kitchen advice. They sit beside the buying guides they support, so a reader who has chosen a machine, knife, board or oven can look after it properly. If you are still choosing, start with the [Equipment Finder](/finder/) or the matching buying guide.",
    sketch: "/sketches/05-whetstone-sharpening.webp",
    sketchAlt: "Ink sketch of a knife on a whetstone",
  },
};

export const ARTICLES: ArticleMeta[] = [
  {
    file: "01-best-pasta-machines-for-home-cooks.md",
    slug: "best-pasta-machines-for-home-cooks",
    number: "01",
    category: "pasta",
    extraCategories: [],
    image: "/images/web/art-01-pasta-machines.jpg",
    imageAlt: "Fresh pasta sheet passing through the rollers of a manual pasta machine",
    caption: '"Home Made Pasta" by Nan Palmero, CC BY 2.0, via Wikimedia Commons.',
    sketch: "/sketches/01-pasta-machine.webp",
    featured: true,
  },
  {
    file: "02-marcato-atlas-150-vs-imperia.md",
    slug: "marcato-atlas-150-vs-imperia",
    number: "02",
    category: "pasta",
    extraCategories: [],
    image: "/images/web/art-02-marcato-vs-imperia.jpg",
    imageAlt: "Fresh tagliatelle ribbons on a wooden surface in natural window light",
    caption: "Fresh tagliatelle ribbons on wood. Editorial photograph.",
    sketch: "/sketches/01-pasta-machine.webp",
  },
  {
    file: "03-best-kitchenaid-pasta-attachments.md",
    slug: "best-kitchenaid-pasta-attachments",
    number: "03",
    category: "pasta",
    extraCategories: [],
    image: "/images/web/art-03-kitchenaid-pasta.jpg",
    imageAlt: "Dough being kneaded in the bowl of a stand mixer",
    caption: "Dough kneaded in a stand-mixer bowl. Atmospheric image, not a product shot.",
    sketch: "/sketches/01-pasta-machine.webp",
    featured: true,
  },
  {
    file: "04-best-kitchen-knives-for-italian-cooking.md",
    slug: "best-kitchen-knives-for-italian-cooking",
    number: "04",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-04-italian-cutlery.jpg",
    imageAlt: "Chef's knife slicing an onion on a wooden cutting board",
    caption: "A chef's knife at work on a wooden board. Editorial photograph.",
    sketch: "/sketches/04-chef-knife.webp",
    featured: true,
  },
  {
    file: "05-best-japanese-chef-knives.md",
    slug: "best-japanese-chef-knives",
    number: "05",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-05-japanese-knives.jpg",
    imageAlt: "Hammered santoku knife on a wooden board against a dark stone background",
    caption: "A Japanese kitchen knife on a wooden board. Editorial photograph.",
    sketch: "/sketches/04-chef-knife.webp",
  },
  {
    file: "06-german-vs-french-chef-knives.md",
    slug: "german-vs-french-vs-japanese-chef-knives",
    number: "06",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-06-german-french-knives.jpg",
    imageAlt: "Western chef's knife slicing a tomato on a wooden board",
    caption: "A western chef's knife in prep. Editorial photograph, not a named brand.",
    sketch: "/sketches/04-chef-knife.webp",
  },
  {
    file: "07-best-home-pizza-ovens.md",
    slug: "best-home-pizza-ovens",
    number: "07",
    category: "ovens",
    extraCategories: [],
    image: "/images/web/art-07-home-pizza-ovens.jpg",
    imageAlt: "Pizza baking on the stone deck of a traditional oven",
    caption: "Pizza baking on a stone deck. Editorial photograph.",
    sketch: "/sketches/06-pizza-oven-peel.webp",
  },
  {
    file: "08-ooni-vs-gozney-pizza-oven.md",
    slug: "ooni-vs-gozney-pizza-oven",
    number: "08",
    category: "ovens",
    extraCategories: [],
    image: "/images/web/art-08-ooni-vs-gozney.jpg",
    imageAlt: "Pizza on a perforated metal peel at the mouth of a flame-lit stone oven",
    caption: "A pizza at the mouth of a flame-lit stone oven. Editorial photograph, not a specific Ooni or Gozney model.",
    sketch: "/sketches/06-pizza-oven-peel.webp",
  },
  {
    file: "09-best-countertop-convection-ovens.md",
    slug: "best-countertop-convection-ovens",
    number: "09",
    category: "ovens",
    extraCategories: [],
    image: "/images/web/art-09-countertop-oven.jpg",
    imageAlt: "Countertop toaster oven on a kitchen counter with wooden utensils",
    caption: '"Oven listrik" by Myeyes.picture, CC BY-SA 4.0, via Wikimedia Commons. Resized to 1600 px.',
    sketch: "/sketches/08-kitchen-oven.webp",
  },
  {
    file: "10-best-built-in-kitchen-ovens.md",
    slug: "best-built-in-kitchen-ovens",
    number: "10",
    category: "ovens",
    extraCategories: [],
    image: "/images/web/art-10-builtin-oven.jpg",
    imageAlt: "Bread loaf baking on parchment inside an oven",
    caption: "Bread baking inside an oven. Atmospheric image; the oven exterior is not shown.",
    sketch: "/sketches/08-kitchen-oven.webp",
  },
  {
    file: "11-best-cutting-boards-for-knives.md",
    slug: "best-cutting-boards-for-knives",
    number: "11",
    category: "boards",
    extraCategories: ["knives"],
    image: "/images/web/art-11-cutting-boards.jpg",
    imageAlt: "End-grain wooden board with a chef's knife, tomatoes and cucumber",
    caption: "An end-grain wooden board with a chef's knife. Editorial photograph.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "12-best-wooden-pasta-boards-spianatoia.md",
    slug: "best-wooden-pasta-boards-spianatoia",
    number: "12",
    category: "boards",
    extraCategories: ["pasta"],
    image: "/images/web/art-12-spianatoia-board.jpg",
    imageAlt: "Dough on a floured wooden board",
    caption: "Dough on a floured wooden board. Editorial photograph.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "13-how-to-clean-and-maintain-a-pasta-machine.md",
    slug: "how-to-clean-and-maintain-a-pasta-machine",
    number: "13",
    category: "care",
    extraCategories: ["pasta"],
    image: "/images/web/cat-pasta-machines.jpg",
    imageAlt: "Manual pasta machine rolling a sheet of dough",
    caption: "A manual pasta machine rolling dough. Editorial photograph.",
    sketch: "/sketches/01-pasta-machine.webp",
  },
  {
    file: "14-how-to-care-for-and-season-a-wooden-cutting-board.md",
    slug: "how-to-care-for-and-season-a-wooden-cutting-board",
    number: "14",
    category: "care",
    extraCategories: ["boards"],
    image: "/images/web/art-11-cutting-boards.jpg",
    imageAlt: "Wooden cutting board with a chef's knife and fresh vegetables",
    caption: "A wooden cutting board ready for daily care. Editorial photograph.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "15-how-to-sharpen-and-care-for-japanese-kitchen-knives.md",
    slug: "how-to-sharpen-and-care-for-japanese-kitchen-knives",
    number: "15",
    category: "care",
    extraCategories: ["knives"],
    image: "/images/web/art-15-whetstone-sharpening.jpg",
    imageAlt: "Hands sharpening a kitchen knife on a Japanese water stone",
    caption: '"Whetstone Knife Sharpening, 2015-(01)" by Didriks, CC BY 2.0, via Wikimedia Commons.',
    sketch: "/sketches/05-whetstone-sharpening.webp",
  },
  {
    file: "16-how-to-season-and-clean-a-home-pizza-oven.md",
    slug: "how-to-season-and-clean-a-home-pizza-oven",
    number: "16",
    category: "care",
    extraCategories: ["ovens"],
    image: "/images/web/art-16-pizza-oven-care.jpg",
    imageAlt: "Baked pizza on a metal peel in front of a wood-fired oven",
    caption: "A baked pizza on a peel in front of a wood-fired oven. Editorial photograph, not a specific branded model.",
    sketch: "/sketches/06-pizza-oven-peel.webp",
  },
  {
    file: "17-marcato-atlas-150-vs-kitchenaid-pasta-attachment.md",
    slug: "marcato-atlas-150-vs-kitchenaid-pasta-attachment",
    number: "17",
    category: "pasta",
    extraCategories: [],
    image: "/images/web/art-03-kitchenaid-pasta.jpg",
    imageAlt: "Dough being kneaded in the bowl of a stand mixer",
    caption: "Dough kneaded in a stand-mixer bowl. Atmospheric image, not a product shot.",
    sketch: "/sketches/01-pasta-machine.webp",
  },
  {
    file: "18-zwilling-pro-vs-wusthof-classic.md",
    slug: "zwilling-pro-vs-wusthof-classic",
    number: "18",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-06-german-french-knives.jpg",
    imageAlt: "Western chef's knife slicing a tomato on a wooden board",
    caption: "A western chef's knife in prep. Editorial photograph, not a named brand.",
    sketch: "/sketches/04-chef-knife.webp",
  },
  {
    file: "19-victorinox-fibrox-vs-wusthof-classic.md",
    slug: "victorinox-fibrox-vs-wusthof-classic",
    number: "19",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-04-italian-cutlery.jpg",
    imageAlt: "Chef's knife slicing an onion on a wooden cutting board",
    caption: "A chef's knife at work on a wooden board. Editorial photograph.",
    sketch: "/sketches/04-chef-knife.webp",
  },
  {
    file: "20-end-grain-vs-edge-grain-cutting-board.md",
    slug: "end-grain-vs-edge-grain-cutting-board",
    number: "20",
    category: "boards",
    extraCategories: ["knives"],
    image: "/images/web/art-11-cutting-boards.jpg",
    imageAlt: "End-grain wooden board with a chef's knife, tomatoes and cucumber",
    caption: "An end-grain wooden board with a chef's knife. Editorial photograph.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "21-pasta-board-or-pasta-machine.md",
    slug: "pasta-board-or-pasta-machine",
    number: "21",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/art-12-spianatoia-board.jpg",
    imageAlt: "Dough on a floured wooden board",
    caption: "Dough on a floured wooden board. Editorial photograph.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "22-best-chitarra-pasta-cutter.md",
    slug: "best-chitarra-pasta-cutter",
    number: "22",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/art-02-marcato-vs-imperia.jpg",
    imageAlt: "Fresh tagliatelle ribbons on a wooden surface in natural window light",
    caption: "Fresh pasta ribbons on wood. Editorial photograph, not a specific chitarra model.",
    sketch: "/sketches/02-fresh-tagliatelle.webp",
  },
  {
    file: "23-best-corzetti-stamp.md",
    slug: "best-corzetti-stamp",
    number: "23",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/art-12-spianatoia-board.jpg",
    imageAlt: "Dough on a floured wooden board",
    caption: "Dough on a floured wooden board. Editorial photograph, not a specific corzetti stamp.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "24-marcato-atlas-150-vs-atlas-180.md",
    slug: "marcato-atlas-150-vs-atlas-180",
    number: "24",
    category: "pasta",
    extraCategories: [],
    image: "/images/web/art-01-pasta-machines.jpg",
    imageAlt: "Fresh pasta sheet passing through the rollers of a manual pasta machine",
    caption: "A manual pasta machine rolling a sheet. Editorial photograph, not a specific Atlas 150 or Atlas 180 unit.",
    sketch: "/sketches/01-pasta-machine.webp",
  },
  {
    file: "25-best-gnocchi-board-garganelli.md",
    slug: "best-gnocchi-board-garganelli",
    number: "25",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/art-12-spianatoia-board.jpg",
    imageAlt: "Dough on a floured wooden board",
    caption: "Dough on a floured wooden board. Editorial photograph, not a specific gnocchi board.",
    sketch: "/sketches/07-cutting-board-mattarello.webp",
  },
  {
    file: "26-wusthof-classic-vs-classic-ikon.md",
    slug: "wusthof-classic-vs-classic-ikon",
    number: "26",
    category: "knives",
    extraCategories: [],
    image: "/images/web/art-06-german-french-knives.jpg",
    imageAlt: "Western chef's knife slicing a tomato on a wooden board",
    caption: "A western chef's knife in prep. Editorial photograph, not a named brand.",
    sketch: "/sketches/04-chef-knife.webp",
  },
  {
    file: "27-best-ravioli-mold.md",
    slug: "best-ravioli-mold",
    number: "27",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/cat-pasta-tools.jpg",
    imageAlt: "Handmade pasta tools on a wooden work surface",
    caption: "Pasta tools on a wooden work surface. Editorial photograph, not a specific ravioli mold.",
    sketch: "/sketches/03-ravioli-pastry-wheel.webp",
  },
  {
    file: "28-best-pasta-cutter-wheel.md",
    slug: "best-pasta-cutter-wheel",
    number: "28",
    category: "pasta",
    extraCategories: ["boards"],
    image: "/images/web/cat-pasta-tools-alt-mattarello.jpg",
    imageAlt: "Wooden rolling pin and pasta tools on a work surface",
    caption: "Pasta tools beside a rolling pin. Editorial photograph, not a specific cutter wheel.",
    sketch: "/sketches/03-ravioli-pastry-wheel.webp",
  },
];

export const STATIC_ROUTES = [
  "/",
  "/finder/",
  "/comparisons/",
  "/about/",
  "/editorial-standards/",
  "/affiliate-disclosure/",
  "/privacy-policy/",
  "/cookie-policy/",
  "/contact/",
  "/category/pasta/",
  "/category/knives/",
  "/category/ovens/",
  "/category/boards/",
  "/category/care/",
  ...ARTICLES.map((article) => `/articles/${article.slug}/`),
];

export const LEGACY_REDIRECTS: Record<string, string> = {
  "/pasta-machines/": "/category/pasta/",
  "/cutlery/": "/category/knives/",
  "/cookware/": "/category/ovens/",
  "/pasta-tools/": "/category/boards/",
  "/ingredients/": "/",
  "/gifts/": "/about/",
  "/pasta-machines/best-pasta-machines-for-home-cooks/": "/articles/best-pasta-machines-for-home-cooks/",
  "/pasta-machines/marcato-atlas-150-vs-imperia/": "/articles/marcato-atlas-150-vs-imperia/",
  "/pasta-machines/best-kitchenaid-pasta-attachments/": "/articles/best-kitchenaid-pasta-attachments/",
  "/pasta-machines/how-to-clean-and-maintain-a-pasta-machine/": "/articles/how-to-clean-and-maintain-a-pasta-machine/",
  "/cutlery/best-kitchen-knives-for-italian-cooking/": "/articles/best-kitchen-knives-for-italian-cooking/",
  "/cutlery/best-japanese-chef-knives/": "/articles/best-japanese-chef-knives/",
  "/cutlery/german-vs-french-vs-japanese-chef-knives/": "/articles/german-vs-french-vs-japanese-chef-knives/",
  "/cutlery/best-cutting-boards-for-knives/": "/articles/best-cutting-boards-for-knives/",
  "/cutlery/how-to-care-for-and-season-a-wooden-cutting-board/": "/articles/how-to-care-for-and-season-a-wooden-cutting-board/",
  "/cutlery/how-to-sharpen-and-care-for-japanese-kitchen-knives/": "/articles/how-to-sharpen-and-care-for-japanese-kitchen-knives/",
  "/cookware/best-home-pizza-ovens/": "/articles/best-home-pizza-ovens/",
  "/cookware/ooni-vs-gozney-pizza-oven/": "/articles/ooni-vs-gozney-pizza-oven/",
  "/cookware/best-countertop-convection-ovens/": "/articles/best-countertop-convection-ovens/",
  "/cookware/best-built-in-kitchen-ovens/": "/articles/best-built-in-kitchen-ovens/",
  "/cookware/how-to-season-and-clean-a-home-pizza-oven/": "/articles/how-to-season-and-clean-a-home-pizza-oven/",
  "/pasta-tools/best-wooden-pasta-boards-spianatoia/": "/articles/best-wooden-pasta-boards-spianatoia/",
};

export function articlePath(slug: string) {
  return `/articles/${slug}/`;
}

export function categoryPath(slug: CategorySlug) {
  return `/category/${slug}/`;
}

export function articlesInCategory(slug: CategorySlug) {
  return ARTICLES.filter(
    (article) => article.category === slug || article.extraCategories.includes(slug),
  );
}
