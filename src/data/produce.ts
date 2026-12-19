export type ProduceCategory = 'fruits' | 'vegetables' | 'eggs';

export type PackUnit = 'kg' | 'Crate' | 'Carton' | 'Pallet';

export interface ProduceVariant {
  name: string;
  origin?: string;
  grade?: string;
  summary?: string;
  image?: string;
}

export interface ProduceItem {
  id: string;
  itemNumber?: string | null;
  slug: string;
  name: string;
  category: ProduceCategory;
  origin: string;
  grade: string;
  defaultPackUnit: PackUnit;
  packSpec: string;
  unitPriceAed?: number | null;
  moq: string;
  moqNumeric: number;
  seasonality: string;
  storageTemp: string;
  summary: string;
  image: string;
  featured: boolean;
  variantItems?: ProduceVariant[];
}

export const PACK_UNITS: PackUnit[] = ['Carton', 'Crate', 'kg', 'Pallet'];

export const PRODUCE_ITEMS: ProduceItem[] = [
  {
    "id": "fr-10",
    "itemNumber": "347-Q",
    "slug": "oranges",
    "name": "Oranges",
    "category": "fruits",
    "origin": "Egypt",
    "grade": "Class 2 · Size 80 Count",
    "defaultPackUnit": "Carton",
    "packSpec": "15 kg Open-Top Carton",
    "unitPriceAed": 4.85,
    "moq": "20 Cartons",
    "moqNumeric": 20,
    "seasonality": "Peak Dec–Apr · Cold-Room Stock",
    "storageTemp": "4–7 °C",
    "summary": "Navel Orange supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/navel-orange.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Navel Orange",
        "origin": "Egypt",
        "grade": "Class 2 · Size 80 Count",
        "summary": "Navel Orange supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/navel-orange.webp"
      },
      {
        "name": "Orange Valencia",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Orange Valencia supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/valencia-orange.webp"
      }
    ]
  },
  {
    "id": "eg-01",
    "itemNumber": "EGG-360",
    "slug": "farm-fresh-table-eggs",
    "name": "Farm Fresh Table Eggs",
    "category": "eggs",
    "origin": "UAE / Regional Certified Farms",
    "grade": "Grade A · 30-Egg Pulp Tray",
    "defaultPackUnit": "Carton",
    "packSpec": "360-Egg Master Carton (12 Trays)",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Fresh Farm Dispatch",
    "storageTemp": "4–8 °C",
    "summary": "Clean, candled white and brown Grade A table eggs packed in cushioned 30-egg pulp trays inside 360-egg master cartons for hotels, bakeries, and supermarkets.",
    "image": "/assets/produce/farm-fresh-eggs.webp",
    "featured": true
  },
  {
    "id": "kn-002",
    "itemNumber": "407600",
    "slug": "apples",
    "name": "Apples",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 4.1,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Apple Green supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/green-apple.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Apple Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Apple Green supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-apple.webp"
      },
      {
        "name": "Apple Royal Gala",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Apple Royal Gala supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-gala-apple.webp"
      },
      {
        "name": "Apple Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Apple Red 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-gala-apple.webp"
      }
    ]
  },
  {
    "id": "kn-pine-01",
    "itemNumber": null,
    "slug": "pineapples",
    "name": "Pineapples",
    "category": "fruits",
    "origin": "Philippines",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "Standard Carton",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Sweet golden pineapples supplied fresh from Al Aweer Central Market in whole and peeled wholesale variations.",
    "image": "/assets/produce/sweet-pineapple.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Pineapple Philippines",
        "origin": "Philippines",
        "grade": "Wholesale Grade A",
        "summary": "Pineapple Philippines 1-1.25 kg (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-pineapple.webp"
      },
      {
        "name": "Baby Pineapple",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Baby Pineapple 400-600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-pineapple.webp"
      },
      {
        "name": "Pineapple Baby Peeled",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Pineapple Baby Peeled 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-pineapple.webp"
      }
    ]
  },
  {
    "id": "kn-045",
    "itemNumber": "10120373",
    "slug": "coconuts",
    "name": "Coconuts",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "1 pc",
    "unitPriceAed": 7.85,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Coconut Tender 1 pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/coconut-tender.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Coconut Tender",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Coconut Tender 1 pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/coconut-tender.webp"
      },
      {
        "name": "Coco Thump Tender Coconut",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Coco Thump Tender Coconut 1 pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/coconut-tender.webp"
      },
      {
        "name": "Coconut Dry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Coconut Dry (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/coconut-tender.webp"
      }
    ]
  },
  {
    "id": "kn-064",
    "itemNumber": "10120223",
    "slug": "figs",
    "name": "Figs",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "160 g",
    "unitPriceAed": 7.4,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Figs 160 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/figs.webp",
    "featured": true
  },
  {
    "id": "kn-068",
    "itemNumber": "407080",
    "slug": "bananas",
    "name": "Bananas",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 6.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Fresh Selects Banana Rasakadali 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cavendish-banana.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Fresh Selects Banana Rasakadali",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Selects Banana Rasakadali 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cavendish-banana.webp"
      },
      {
        "name": "Banana",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Banana 130-150 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cavendish-banana.webp"
      },
      {
        "name": "Banana Green India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Banana Green India 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cavendish-banana.webp"
      }
    ]
  },
  {
    "id": "kn-077",
    "itemNumber": "407234",
    "slug": "grapefruit",
    "name": "Grapefruit",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 1.95,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Grapefruit 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/grapefruit.webp",
    "featured": false
  },
  {
    "id": "kn-079",
    "itemNumber": "504755",
    "slug": "grapes",
    "name": "Grapes",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": 7.1,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Grapes Red Seedless 400 g to 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/red-grapes.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Grapes Red Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Grapes Red Seedless 400 g to 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-grapes.webp"
      },
      {
        "name": "Grape Mount White Grapes Premium",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Grape Mount White Grapes Premium 250-350 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Grapes Green Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Grapes Green Seedless 450g to 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Grapes White Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Grapes White Seedless 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      }
    ]
  },
  {
    "id": "kn-085",
    "itemNumber": "504759",
    "slug": "kiwi",
    "name": "Kiwi",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "500-600 g",
    "unitPriceAed": 3.7,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Kiwi supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/green-kiwi.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Kiwi",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Kiwi supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-kiwi.webp"
      },
      {
        "name": "Kiwi Golden",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Kiwi Golden 3 pcs supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-kiwi.webp"
      },
      {
        "name": "Kiwi Zespri Sungold",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Kiwi Zespri Sungold 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-kiwi.webp"
      }
    ]
  },
  {
    "id": "kn-091",
    "itemNumber": "10120247",
    "slug": "lemons",
    "name": "Lemons",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "200 g",
    "unitPriceAed": 1.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Lemon supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/lemon-lime.webp",
    "featured": true
  },
  {
    "id": "kn-095",
    "itemNumber": "18201",
    "slug": "limes",
    "name": "Limes",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "200-250 g",
    "unitPriceAed": 1.65,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Lime Green 200-250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/green-lime.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Lime Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Lime Green 200-250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-lime.webp"
      },
      {
        "name": "Lime India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Lime India 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-lime.webp"
      }
    ]
  },
  {
    "id": "kn-098",
    "itemNumber": "407996",
    "slug": "mandarin",
    "name": "Mandarin",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 - 500 g",
    "unitPriceAed": 4.55,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Mandarin supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/mandarin.webp",
    "featured": true
  },
  {
    "id": "kn-104",
    "itemNumber": "2509045790009",
    "slug": "mangoes",
    "name": "Mangoes",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-600 g",
    "unitPriceAed": 7.4,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Mango Raw for Cooking 400-600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/alphonso-mango.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Mango Raw for Cooking",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mango Raw for Cooking 400-600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mango Baby 250 g (2-3 pcs) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Fruit Cuts",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mango Fruit Cuts 200 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Palmer",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mango Palmer 400-600 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/alphonso-mango.webp"
      }
    ]
  },
  {
    "id": "kn-106",
    "itemNumber": "407488",
    "slug": "melons",
    "name": "Melons",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "900-1100 g (1 pc)",
    "unitPriceAed": 7.9,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Melon Rock/Cantaloupe Approx. 900-1100 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cantaloupe-melon.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Melon Rock/Cantaloupe",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Melon Rock/Cantaloupe Approx. 900-1100 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cantaloupe-melon.webp"
      },
      {
        "name": "Melon Sweet",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Melon Sweet 700-1100 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cantaloupe-melon.webp"
      },
      {
        "name": "Elite Rock Melon",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Elite Rock Melon 900 - 1500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cantaloupe-melon.webp"
      }
    ]
  },
  {
    "id": "kn-134",
    "itemNumber": "504830",
    "slug": "papaya",
    "name": "Papaya",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "500-700 g (1 pc)",
    "unitPriceAed": 12.8,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Papaya Solo 500-700 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/papaya.webp",
    "featured": true
  },
  {
    "id": "kn-138",
    "itemNumber": "408586",
    "slug": "pears",
    "name": "Pears",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 - 500 g",
    "unitPriceAed": 7.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Pears Rosemary/Vermont Beauty 400 - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/pears.webp",
    "featured": false
  },
  {
    "id": "kn-169",
    "itemNumber": "407435",
    "slug": "plums",
    "name": "Plums",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 9.75,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Plums Red/Black 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/plums.webp",
    "featured": false
  },
  {
    "id": "kn-147",
    "itemNumber": "504810",
    "slug": "sweet-potato",
    "name": "Sweet Potato",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "800-1000 g",
    "unitPriceAed": 6.7,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Potato Sweet Orange 800-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/sweet-potato.webp",
    "featured": false
  },
  {
    "id": "kn-162",
    "itemNumber": "6291106180404",
    "slug": "cherry-tomatoes",
    "name": "Cherry Tomatoes",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": 5.9,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Tomato Cherry Red 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cherry-tomato.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Tomato Cherry Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Tomato Cherry Red 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cherry-tomato.webp"
      },
      {
        "name": "Organic Cherry Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Cherry Tomato 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cherry-tomato.webp"
      }
    ]
  },
  {
    "id": "kn-166",
    "itemNumber": "10120313",
    "slug": "watermelon",
    "name": "Watermelon",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "kg",
    "packSpec": "6 - 8 kg",
    "unitPriceAed": 25.95,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Watermelon 6 - 8 kg x 1 pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/watermelon.webp",
    "featured": true
  },
  {
    "id": "kn-016",
    "itemNumber": "35122",
    "slug": "fresh-basil",
    "name": "Fresh Basil",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "20 g",
    "unitPriceAed": 1.9,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Basil Fresh 20 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/fresh-herbs.webp",
    "featured": false
  },
  {
    "id": "kn-017",
    "itemNumber": "407090",
    "slug": "green-beans",
    "name": "Green Beans",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "220 g",
    "unitPriceAed": 3.65,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Beans Green 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/green-beans.webp",
    "featured": false
  },
  {
    "id": "kn-018",
    "itemNumber": "2509026460006",
    "slug": "beetroot",
    "name": "Beetroot",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "800 - 1000 g",
    "unitPriceAed": 3.15,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Beetroots 800 - 1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/beetroot-radish.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Beetroots",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Beetroots 800 - 1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/beetroot-radish.webp"
      },
      {
        "name": "Beetroots Cooked",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Beetroots Cooked 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/beetroot-radish.webp"
      },
      {
        "name": "Organic Beetroot",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Beetroot 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/beetroot-radish.webp"
      }
    ]
  },
  {
    "id": "kn-020",
    "itemNumber": "10120347",
    "slug": "bitter-gourd",
    "name": "Bitter Gourd",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 2.95,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Bitter Gourd 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/bitter-gourd.webp",
    "featured": false
  },
  {
    "id": "kn-022",
    "itemNumber": "6297001575567",
    "slug": "broccoli",
    "name": "Broccoli",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "200 - 300 g",
    "unitPriceAed": 3.85,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Broccoli supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/emerald-broccoli.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Broccoli",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Broccoli supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/emerald-broccoli.webp"
      },
      {
        "name": "Tenderstem Broccoli/Broccolini",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Tenderstem Broccoli/Broccolini 200 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/emerald-broccoli.webp"
      }
    ]
  },
  {
    "id": "kn-025",
    "itemNumber": "10120079",
    "slug": "cabbage",
    "name": "Cabbage",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "1000 -1500 g",
    "unitPriceAed": 7.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Cabbage Round 1000 -1500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cauliflower-cabbage.webp",
    "featured": false
  },
  {
    "id": "kn-026",
    "itemNumber": "6291106184440",
    "slug": "capsicum--bell-peppers",
    "name": "Capsicum (Bell Peppers)",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 4.55,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Capsicum Green 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/hero-tri-peppers.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Capsicum Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Capsicum Green 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Mix",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Capsicum Mix 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Capsicum Red 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Capsicum Yellow 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Peppers Mix Colour",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Capsicum Peppers Mix Colour 400 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Organic Capsicum Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Capsicum Green 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      }
    ]
  },
  {
    "id": "kn-031",
    "itemNumber": "2509077900079",
    "slug": "carrots",
    "name": "Carrots",
    "category": "vegetables",
    "origin": "Australia",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 - 500 g",
    "unitPriceAed": 3.85,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Carrot Australia supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/fresh-carrot.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Carrot Australia",
        "origin": "Australia",
        "grade": "Wholesale Grade A",
        "summary": "Carrot Australia supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Baby Carrots Peeled",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Baby Carrots Peeled 340 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Carrot China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Carrot China 400 - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Carrots",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Carrots 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-carrot.webp"
      }
    ]
  },
  {
    "id": "kn-035",
    "itemNumber": "407135",
    "slug": "cauliflower",
    "name": "Cauliflower",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 - 600 g",
    "unitPriceAed": 3.7,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Cauliflower 400 - 600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cauliflower.webp",
    "featured": false
  },
  {
    "id": "kn-036",
    "itemNumber": "504735",
    "slug": "celery",
    "name": "Celery",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 3.25,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Celery 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/celery.webp",
    "featured": false
  },
  {
    "id": "kn-039",
    "itemNumber": "504741",
    "slug": "chillies",
    "name": "Chillies",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100 g",
    "unitPriceAed": 1.95,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Chilli Green supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/green-chilli.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Chilli Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Chilli Green supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-chilli.webp"
      },
      {
        "name": "Chilli Red Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Chilli Red Baby 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/bell-pepper.webp"
      },
      {
        "name": "Organic Green Chilli",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Green Chilli 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-chilli.webp"
      }
    ]
  },
  {
    "id": "kn-046",
    "itemNumber": "6294013904750",
    "slug": "cucumbers",
    "name": "Cucumbers",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 2.1,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Cucumber supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/dutch-cucumber.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Cucumber",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Cucumber supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/dutch-cucumber.webp"
      },
      {
        "name": "Cucumber Snack",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Cucumber Snack 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/dutch-cucumber.webp"
      },
      {
        "name": "Organic Cucumber",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Cucumber supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/dutch-cucumber.webp"
      }
    ]
  },
  {
    "id": "kn-049",
    "itemNumber": "10120094",
    "slug": "curry-leaves",
    "name": "Curry Leaves",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "50 g",
    "unitPriceAed": 1.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Curry Leaves 50 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/curry-leaves.webp",
    "featured": false
  },
  {
    "id": "kn-056",
    "itemNumber": "10120452",
    "slug": "drumstick",
    "name": "Drumstick",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": 4.6,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Drumstick 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/drumstick-veg.webp",
    "featured": false
  },
  {
    "id": "kn-057",
    "itemNumber": "6291106181166",
    "slug": "eggplant",
    "name": "Eggplant",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 3.9,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Eggplant 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/purple-eggplant.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Eggplant",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Eggplant 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Aranya Farms Organic Eggplant Big",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Aranya Farms Organic Eggplant Big 400-600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Eggplant Round Big",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Eggplant Round Big 450 - 550 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Organic Eggplant Small",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Eggplant Small 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/purple-eggplant.webp"
      }
    ]
  },
  {
    "id": "kn-071",
    "itemNumber": "504749",
    "slug": "garlic",
    "name": "Garlic",
    "category": "vegetables",
    "origin": "China",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "200 g",
    "unitPriceAed": 3.1,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Garlic China 200 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/garlic.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Garlic China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Garlic China 200 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/garlic.webp"
      },
      {
        "name": "Garlic",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Garlic 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/garlic.webp"
      },
      {
        "name": "Garlic India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Garlic India 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/garlic.webp"
      }
    ]
  },
  {
    "id": "kn-073",
    "itemNumber": "407222",
    "slug": "ginger",
    "name": "Ginger",
    "category": "vegetables",
    "origin": "China",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "220 g",
    "unitPriceAed": 2.55,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Ginger China 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/ginger-garlic.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Ginger China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Ginger China 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/ginger-garlic.webp"
      },
      {
        "name": "Ginger india",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Ginger india 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/ginger-garlic.webp"
      }
    ]
  },
  {
    "id": "kn-082",
    "itemNumber": "Rep12345679",
    "slug": "lettuce",
    "name": "Lettuce",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "350-500 g",
    "unitPriceAed": 3.55,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Iceberg Lettuce 350-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/crisp-romaine.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Iceberg Lettuce",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Iceberg Lettuce 350-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/crisp-romaine.webp"
      },
      {
        "name": "Lettuce Romaine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Lettuce Romaine 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/crisp-romaine.webp"
      }
    ]
  },
  {
    "id": "kn-088",
    "itemNumber": "407649",
    "slug": "baby-marrow--koosa",
    "name": "Baby Marrow (Koosa)",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": 4.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Koosa Baby Marrow 400 g - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/baby-marrow.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Koosa Baby Marrow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Koosa Baby Marrow 400 g - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/baby-marrow.webp"
      },
      {
        "name": "Aranya Farms Marrow Koosa",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Aranya Farms Marrow Koosa 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/baby-marrow.webp"
      }
    ]
  },
  {
    "id": "kn-109",
    "itemNumber": "725765459961",
    "slug": "mushrooms",
    "name": "Mushrooms",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100 g",
    "unitPriceAed": 4.45,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Mushroom Enoki - 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/mushrooms.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Mushroom Enoki",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mushroom Enoki - 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/mushrooms.webp"
      },
      {
        "name": "Mushroom White Shimeji",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mushroom White Shimeji - 150 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Mushroom Button White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mushroom Button White 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Mushroom Oyster",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Mushroom Oyster 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/mushrooms.webp"
      }
    ]
  },
  {
    "id": "kn-112",
    "itemNumber": "408293",
    "slug": "okra",
    "name": "Okra",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": 3.5,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Okra supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/okra.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Okra",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Okra supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/okra.webp"
      },
      {
        "name": "Organic Okra",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Okra 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/okra.webp"
      }
    ]
  },
  {
    "id": "kn-114",
    "itemNumber": "407374",
    "slug": "onions",
    "name": "Onions",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "900-1100 g",
    "unitPriceAed": 8.25,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Onion Brown/Yellow 900-1100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/red-onion.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Onion Brown/Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Onion Brown/Yellow 900-1100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Onion Red 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion Shallot",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Onion Shallot 180 g - 200 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Onion White 800 - 1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      }
    ]
  },
  {
    "id": "kn-143",
    "itemNumber": "2509043450004",
    "slug": "potatoes",
    "name": "Potatoes",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "900-1000 g",
    "unitPriceAed": 4.7,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Potato 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/potato.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Potato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Potato 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Potato Baby 220 g - 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Spunta",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Potato Spunta 800-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Idaho/Russet",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Potato Idaho/Russet 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/potato.webp"
      }
    ]
  },
  {
    "id": "kn-148",
    "itemNumber": "407616",
    "slug": "radish",
    "name": "Radish",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 2.65,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Radish White 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/red-radish.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Radish White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Radish White 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Red Radish",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Red Radish 300 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-radish.webp"
      },
      {
        "name": "Organic Radish Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Radish Red 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/red-radish.webp"
      }
    ]
  },
  {
    "id": "kn-152",
    "itemNumber": "6297001575222",
    "slug": "fresh-rosemary",
    "name": "Fresh Rosemary",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "30 g",
    "unitPriceAed": 2.8,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Rosemary 30 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/rosemary.webp",
    "featured": false
  },
  {
    "id": "kn-156",
    "itemNumber": "9334484000005",
    "slug": "sweet-corn",
    "name": "Sweet Corn",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": 4.15,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Sweet Corn 400 g - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/sweet-corn.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Sweet Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Sweet Corn 400 g - 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Sweet Yellow Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Sweet Yellow Corn (2 pcs) 700 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Baby Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Baby Corn 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Organic Sweet Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Sweet Corn 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/sweet-corn.webp"
      }
    ]
  },
  {
    "id": "kn-163",
    "itemNumber": "6291106184037",
    "slug": "tomatoes",
    "name": "Tomatoes",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": 2.8,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Tomato Round supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/vine-tomato.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Tomato Round",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Tomato Round supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Elite Tomato Bunch",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Elite Tomato Bunch 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Organic Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Organic Tomato 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Tomato 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Tomato Vine Bunch",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Tomato Vine Bunch 450 - 550 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/vine-tomato.webp"
      }
    ]
  },
  {
    "id": "kn-167",
    "itemNumber": "745178413725",
    "slug": "wild-rocket",
    "name": "Wild Rocket",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100 g",
    "unitPriceAed": 7.1,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Wild Rocket - 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/wild-rocket.webp",
    "featured": false
  },
  {
    "id": "kn-168",
    "itemNumber": "6291106181272",
    "slug": "zucchini",
    "name": "Zucchini",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": 4.55,
    "moq": "10 Packs",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Zucchini Green 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/zucchini.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Zucchini Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Zucchini Green 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/zucchini.webp"
      },
      {
        "name": "Elite Zucchini Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Elite Zucchini Yellow 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/zucchini.webp"
      }
    ]
  },
  {
    "id": "kn-021",
    "itemNumber": "6291106183894",
    "slug": "blackberry",
    "name": "Blackberry",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "125 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Blackberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/blackberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Blackberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Blackberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/blackberry.webp"
      },
      {
        "name": "Driscoll's Blackberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Driscoll's Blackberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/blackberry.webp"
      }
    ]
  },
  {
    "id": "kn-037",
    "itemNumber": "2016790000000",
    "slug": "cherries",
    "name": "Cherries",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Cherry 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cherries.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Cherry 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cherries.webp"
      },
      {
        "name": "Elite Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Elite Cherry 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cherries.webp"
      },
      {
        "name": "Fresh Routes Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Routes Cherry 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/cherries.webp"
      }
    ]
  },
  {
    "id": "kn-179",
    "itemNumber": "10120213",
    "slug": "custard-apple",
    "name": "Custard Apple",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-600 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Custard Apple 400-600 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/custard-apple.webp",
    "featured": false
  },
  {
    "id": "kn-050",
    "itemNumber": "504745",
    "slug": "dragon-fruit",
    "name": "Dragon Fruit",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "300-450 g (1 pc)",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Dragon Fruit 300-450 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/dragon-fruit.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Dragon Fruit",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Dragon Fruit 300-450 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/dragon-fruit.webp"
      },
      {
        "name": "Dragon Fruit Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Dragon Fruit Yellow 1 Pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/dragon-fruit.webp"
      }
    ]
  },
  {
    "id": "kn-053",
    "itemNumber": "715756300075",
    "slug": "blueberries",
    "name": "Blueberries",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "125 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Driscoll's Blueberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/blueberries.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Blueberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Driscoll's Blueberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/blueberries.webp"
      },
      {
        "name": "Elite Blueberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Elite Blueberry 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/blueberries.webp"
      }
    ]
  },
  {
    "id": "kn-054",
    "itemNumber": "8717496040084",
    "slug": "raspberry",
    "name": "Raspberry",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "125 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Driscoll's Raspberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/raspberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Raspberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Driscoll's Raspberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/raspberry.webp"
      },
      {
        "name": "Raspberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Raspberry 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/raspberry.webp"
      }
    ]
  },
  {
    "id": "kn-055",
    "itemNumber": "715756200092",
    "slug": "strawberries",
    "name": "Strawberries",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Driscoll's Strawberry 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/fresh-strawberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Strawberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Driscoll's Strawberry 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-strawberry.webp"
      },
      {
        "name": "Strawberries South African",
        "origin": "South Africa",
        "grade": "Wholesale Grade A",
        "summary": "Strawberries South African 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-strawberry.webp"
      },
      {
        "name": "Strawberry Imported",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Strawberry Imported 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/fresh-strawberry.webp"
      }
    ]
  },
  {
    "id": "kn-066",
    "itemNumber": "N123458",
    "slug": "peaches---nectarines",
    "name": "Peaches & Nectarines",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "500 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Fresh Routes Nectarine 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/peaches.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Fresh Routes Nectarine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Routes Nectarine 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/peaches.webp"
      },
      {
        "name": "Fresh Routes Peaches",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Routes Peaches 500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/peaches.webp"
      },
      {
        "name": "Peach Nectarine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Peach Nectarine 650 - 750 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/peaches.webp"
      }
    ]
  },
  {
    "id": "kn-069",
    "itemNumber": "2509290820001",
    "slug": "fresh-yellow-dates",
    "name": "Fresh Yellow Dates",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Fresh Yellow Dates 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/yellow-dates.webp",
    "featured": false
  },
  {
    "id": "kn-075",
    "itemNumber": "10120233",
    "slug": "granadilla",
    "name": "Granadilla",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100-150 g (1 pc)",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Granadillas 100-150 g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/granadilla.webp",
    "featured": false
  },
  {
    "id": "kn-081",
    "itemNumber": "407249",
    "slug": "guava",
    "name": "Guava",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "800 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Guava 800 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/guava.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Guava",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Guava 800 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/guava.webp"
      },
      {
        "name": "Guava India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Guava India 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
        "image": "/assets/produce/guava.webp"
      }
    ]
  },
  {
    "id": "kn-105",
    "itemNumber": "2023290000000",
    "slug": "mangosteen",
    "name": "Mangosteen",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Mangosteen 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/mangosteen.webp",
    "featured": false
  },
  {
    "id": "kn-136",
    "itemNumber": "ELMB2B47572",
    "slug": "passion-fruit",
    "name": "Passion Fruit",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "200 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Passion Fruit 200 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/passion-fruit.webp",
    "featured": false
  },
  {
    "id": "kn-142",
    "itemNumber": "2509078230046",
    "slug": "pomegranate",
    "name": "Pomegranate",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "900-1000 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Pomegranate Turkey/Egypt 900-1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/ruby-pomegranate.webp",
    "featured": false
  },
  {
    "id": "kn-150",
    "itemNumber": "504744",
    "slug": "red-currant",
    "name": "Red Currant",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "125 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "4–8 °C",
    "summary": "Red Currant 125 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/red-currant.webp",
    "featured": false
  },
  {
    "id": "kn-007",
    "itemNumber": "10120179",
    "slug": "apricot",
    "name": "Apricot",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Apricot 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/apricot.webp",
    "featured": false
  },
  {
    "id": "kn-173",
    "itemNumber": "10120181",
    "slug": "taro-root--aravi",
    "name": "Taro Root (Aravi)",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Aravi 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/taro-aravi.webp",
    "featured": false
  },
  {
    "id": "kn-010",
    "itemNumber": "504702",
    "slug": "baby-asparagus",
    "name": "Baby Asparagus",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Baby Asparagus 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/asparagus.webp",
    "featured": false
  },
  {
    "id": "kn-015",
    "itemNumber": "409027",
    "slug": "banana-leaves",
    "name": "Banana Leaves",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "1 pc",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Banana Leaves 1 pc supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/banana-leaves.webp",
    "featured": false
  },
  {
    "id": "kn-174",
    "itemNumber": "10120206",
    "slug": "cluster-beans--gawar",
    "name": "Cluster Beans (Gawar)",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Beans Gawar 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/cluster-beans.webp",
    "featured": false
  },
  {
    "id": "kn-175",
    "itemNumber": "407105",
    "slug": "bottle-gourd",
    "name": "Bottle Gourd",
    "category": "vegetables",
    "origin": "India",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "500 - 700 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Bottle Gourd India 500 - 700 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/bottle-gourd.webp",
    "featured": false
  },
  {
    "id": "kn-024",
    "itemNumber": "10120193",
    "slug": "brussels-sprouts",
    "name": "Brussels Sprouts",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Brussels Sprouts 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/brussels-sprouts.webp",
    "featured": false
  },
  {
    "id": "kn-038",
    "itemNumber": "42101",
    "slug": "chestnuts",
    "name": "Chestnuts",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Chestnut 400 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/chestnuts.webp",
    "featured": false
  },
  {
    "id": "kn-042",
    "itemNumber": "6297001575499",
    "slug": "fresh-chives",
    "name": "Fresh Chives",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "30 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Chives Kenya 30 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/chives.webp",
    "featured": false
  },
  {
    "id": "kn-171",
    "itemNumber": "112234566",
    "slug": "clementine",
    "name": "Clementine",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "900 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Clementine with Leaves 900 g -1000 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/clementine.webp",
    "featured": false
  },
  {
    "id": "kn-172",
    "itemNumber": "407646",
    "slug": "gooseberry--amla",
    "name": "Gooseberry (Amla)",
    "category": "fruits",
    "origin": "India",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Gooseberry Amla India 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/gooseberry-amla.webp",
    "featured": false
  },
  {
    "id": "kn-083",
    "itemNumber": "10120243",
    "slug": "jackfruit",
    "name": "Jackfruit",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Jackfruit Peeled 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/jackfruit.webp",
    "featured": false
  },
  {
    "id": "kn-089",
    "itemNumber": "10120246",
    "slug": "leeks",
    "name": "Leeks",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Leeks supplied fresh from Al Aweer Central Market in multiple wholesale pack variations for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/leeks.webp",
    "featured": false
  },
  {
    "id": "kn-097",
    "itemNumber": "6297698920237",
    "slug": "lychee",
    "name": "Lychee",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "250 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Lychee 250 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/lychee.webp",
    "featured": false
  },
  {
    "id": "kn-135",
    "itemNumber": "35471",
    "slug": "fresh-parsley",
    "name": "Fresh Parsley",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "100 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Parsley Fresh 100 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/parsley.webp",
    "featured": false
  },
  {
    "id": "kn-139",
    "itemNumber": "10120284",
    "slug": "persimmon--kaki",
    "name": "Persimmon (Kaki)",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400-500 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Persimmon Kaki Fruit 400-500 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/persimmon.webp",
    "featured": false
  },
  {
    "id": "kn-176",
    "itemNumber": "2509058030000",
    "slug": "pumpkin",
    "name": "Pumpkin",
    "category": "vegetables",
    "origin": "India",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "600-900g (1 pc)",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Pumpkin Red India 600-900g (1 pc) supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/pumpkin.webp",
    "featured": false
  },
  {
    "id": "kn-153",
    "itemNumber": "6297001575253",
    "slug": "fresh-sage",
    "name": "Fresh Sage",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "30 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Sage 30 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/sage.webp",
    "featured": false
  },
  {
    "id": "kn-170",
    "itemNumber": "10120155",
    "slug": "sweet-tamarind",
    "name": "Sweet Tamarind",
    "category": "fruits",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "400 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Tamarind Sweet 400 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/tamarind.webp",
    "featured": false
  },
  {
    "id": "kn-158",
    "itemNumber": "407535",
    "slug": "fresh-tarragon--herb",
    "name": "Fresh Tarragon (Herb)",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "20 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Tarragon Import 20 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/tarragon.webp",
    "featured": false
  },
  {
    "id": "kn-160",
    "itemNumber": "6297001575239",
    "slug": "fresh-thyme",
    "name": "Fresh Thyme",
    "category": "vegetables",
    "origin": "Al Aweer Wholesale",
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "30 g",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Al Aweer Stock",
    "storageTemp": "2–6 °C",
    "summary": "Thyme 30 g supplied fresh from Al Aweer Central Market for hotels, restaurants, supermarkets, and caterers.",
    "image": "/assets/produce/thyme.webp",
    "featured": false
  }
];

export const CATALOG_STATS = {
  total: PRODUCE_ITEMS.length,
  fruits: PRODUCE_ITEMS.filter((item) => item.category === 'fruits').length,
  vegetables: PRODUCE_ITEMS.filter((item) => item.category === 'vegetables').length,
  eggs: PRODUCE_ITEMS.filter((item) => item.category === 'eggs').length,
} as const;
