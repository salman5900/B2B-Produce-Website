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
    "grade": "Wholesale Grade A",
    "defaultPackUnit": "Carton",
    "packSpec": "15 kg Open-Top Carton",
    "unitPriceAed": 4.85,
    "moq": "20 Cartons",
    "moqNumeric": 20,
    "seasonality": "Peak Dec–Apr · Cold-Room Stock",
    "storageTemp": "4–7 °C",
    "summary": "Fresh Oranges supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/valencia-orange.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Navel Orange",
        "origin": "Egypt",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Navel Orange supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/valencia-orange.webp"
      },
      {
        "name": "Orange Valencia",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Orange Valencia supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "origin": "UAE · GCC · Egypt · Turkey · India",
    "grade": "Fresh Table Eggs",
    "defaultPackUnit": "Carton",
    "packSpec": "360-Egg Master Carton (12 Trays)",
    "unitPriceAed": null,
    "moq": "10 Cartons",
    "moqNumeric": 10,
    "seasonality": "Daily Fresh Farm Dispatch",
    "storageTemp": "4–8 °C",
    "summary": "Quality wholesale table eggs sourced from UAE, GCC countries, Egypt, Turkey, and India — packed carefully for hotels, bakeries, restaurants, and retail shelves.",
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
    "summary": "Fresh Apples supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/green-apple.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Apple Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Apple Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-apple.webp"
      },
      {
        "name": "Apple Royal Gala",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Apple Royal Gala supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-gala-apple.webp"
      },
      {
        "name": "Apple Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Apple Red supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Pineapples supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/sweet-pineapple.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Pineapple Philippines",
        "origin": "Philippines",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Pineapple Philippines supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/sweet-pineapple.webp"
      },
      {
        "name": "Baby Pineapple",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Baby Pineapple supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/sweet-pineapple.webp"
      },
      {
        "name": "Pineapple Baby Peeled",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Pineapple Baby Peeled supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Coconuts supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/coconut-tender.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Coconut Tender",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Coconut Tender supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/coconut-tender.webp"
      },
      {
        "name": "Coco Thump Tender Coconut",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Coco Thump Tender Coconut supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/coconut-tender.webp"
      },
      {
        "name": "Coconut Dry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Coconut Dry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Figs supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Bananas supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/cavendish-banana.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Fresh Selects Banana Rasakadali",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Fresh Selects Banana Rasakadali supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cavendish-banana.webp"
      },
      {
        "name": "Banana",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Banana supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cavendish-banana.webp"
      },
      {
        "name": "Banana Green India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Banana Green India supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Grapefruit supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Grapes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/red-grapes.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Grapes Red Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Grapes Red Seedless supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-grapes.webp"
      },
      {
        "name": "Grape Mount White Grapes Premium",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Grape Mount White Grapes Premium supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Grapes Green Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Grapes Green Seedless supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Grapes White Seedless",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Grapes White Seedless supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Kiwi supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/green-kiwi.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Kiwi",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Kiwi supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-kiwi.webp"
      },
      {
        "name": "Kiwi Golden",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Kiwi Golden supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-kiwi.webp"
      },
      {
        "name": "Kiwi Zespri Sungold",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Kiwi Zespri Sungold supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Lemons supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Limes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/green-lime.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Lime Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Lime Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-lime.webp"
      },
      {
        "name": "Lime India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Lime India supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Mandarin supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Mangoes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/alphonso-mango.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Mango Raw for Cooking",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mango Raw for Cooking supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mango Baby supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Fruit Cuts",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mango Fruit Cuts supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/alphonso-mango.webp"
      },
      {
        "name": "Mango Palmer",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mango Palmer supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Melons supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/cantaloupe-melon.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Melon Rock/Cantaloupe",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Melon Rock/Cantaloupe supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cantaloupe-melon.webp"
      },
      {
        "name": "Melon Sweet",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Melon Sweet supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cantaloupe-melon.webp"
      },
      {
        "name": "Elite Rock Melon",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Elite Rock Melon supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Papaya supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Pears supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Plums supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Sweet Potato supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cherry Tomatoes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/cherry-tomato.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Tomato Cherry Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Tomato Cherry Red supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cherry-tomato.webp"
      },
      {
        "name": "Organic Cherry Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Cherry Tomato supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Watermelon supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Basil supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Green Beans supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Beetroot supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/beetroot-radish.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Beetroots",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Beetroots supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/beetroot-radish.webp"
      },
      {
        "name": "Beetroots Cooked",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Beetroots Cooked supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/beetroot-radish.webp"
      },
      {
        "name": "Organic Beetroot",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Beetroot supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Bitter Gourd supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Broccoli supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/emerald-broccoli.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Broccoli",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Broccoli supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/emerald-broccoli.webp"
      },
      {
        "name": "Tenderstem Broccoli/Broccolini",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Tenderstem Broccoli/Broccolini supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cabbage supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Capsicum (Bell Peppers) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/hero-tri-peppers.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Capsicum Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Capsicum Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Mix",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Capsicum Mix supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Capsicum Red supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Capsicum Yellow supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Capsicum Peppers Mix Colour",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Capsicum Peppers Mix Colour supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/hero-tri-peppers.webp"
      },
      {
        "name": "Organic Capsicum Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Capsicum Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Carrots supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/fresh-carrot.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Carrot Australia",
        "origin": "Australia",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Carrot Australia supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Baby Carrots Peeled",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Baby Carrots Peeled supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Carrot China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Carrot China supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/fresh-carrot.webp"
      },
      {
        "name": "Carrots",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Carrots supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cauliflower supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Celery supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Chillies supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/green-chilli.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Chilli Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Chilli Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-chilli.webp"
      },
      {
        "name": "Chilli Red Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Chilli Red Baby supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/bell-pepper.webp"
      },
      {
        "name": "Organic Green Chilli",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Green Chilli supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cucumbers supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/dutch-cucumber.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Cucumber",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Cucumber supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/dutch-cucumber.webp"
      },
      {
        "name": "Cucumber Snack",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Cucumber Snack supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/dutch-cucumber.webp"
      },
      {
        "name": "Organic Cucumber",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Cucumber supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Curry Leaves supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Drumstick supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Eggplant supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/purple-eggplant.webp",
    "featured": true,
    "variantItems": [
      {
        "name": "Eggplant",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Eggplant supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Aranya Farms Organic Eggplant Big",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Aranya Farms Organic Eggplant Big supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Eggplant Round Big",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Eggplant Round Big supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/purple-eggplant.webp"
      },
      {
        "name": "Organic Eggplant Small",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Eggplant Small supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Garlic supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/garlic.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Garlic China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Garlic China supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/garlic.webp"
      },
      {
        "name": "Garlic",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Garlic supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/garlic.webp"
      },
      {
        "name": "Garlic India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Garlic India supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Ginger supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/ginger-garlic.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Ginger China",
        "origin": "China",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Ginger China supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/ginger-garlic.webp"
      },
      {
        "name": "Ginger india",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Ginger india supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Lettuce supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/crisp-romaine.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Iceberg Lettuce",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Iceberg Lettuce supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/crisp-romaine.webp"
      },
      {
        "name": "Lettuce Romaine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Lettuce Romaine supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Baby Marrow (Koosa) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/baby-marrow.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Koosa Baby Marrow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Koosa Baby Marrow supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/baby-marrow.webp"
      },
      {
        "name": "Aranya Farms Marrow Koosa",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Aranya Farms Marrow Koosa supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Mushrooms supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/mushrooms.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Mushroom Enoki",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mushroom Enoki supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/mushrooms.webp"
      },
      {
        "name": "Mushroom White Shimeji",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mushroom White Shimeji supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Mushroom Button White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mushroom Button White supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Mushroom Oyster",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Mushroom Oyster supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Okra supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/okra.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Okra",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Okra supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/okra.webp"
      },
      {
        "name": "Organic Okra",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Okra supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Onions supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/red-onion.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Onion Brown/Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Onion Brown/Yellow supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Onion Red supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion Shallot",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Onion Shallot supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-onion.webp"
      },
      {
        "name": "Onion White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Onion White supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Potatoes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/potato.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Potato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Potato supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Baby",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Potato Baby supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Spunta",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Potato Spunta supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/potato.webp"
      },
      {
        "name": "Potato Idaho/Russet",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Potato Idaho/Russet supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Radish supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/red-radish.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Radish White",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Radish White supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/green-grapes.webp"
      },
      {
        "name": "Red Radish",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Red Radish supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/red-radish.webp"
      },
      {
        "name": "Organic Radish Red",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Radish Red supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Rosemary supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Sweet Corn supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/sweet-corn.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Sweet Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Sweet Corn supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Sweet Yellow Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Sweet Yellow Corn supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Baby Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Baby Corn supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/sweet-corn.webp"
      },
      {
        "name": "Organic Sweet Corn",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Sweet Corn supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Tomatoes supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/vine-tomato.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Tomato Round",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Tomato Round supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Elite Tomato Bunch",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Elite Tomato Bunch supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Organic Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Organic Tomato supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Tomato",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Tomato supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/vine-tomato.webp"
      },
      {
        "name": "Tomato Vine Bunch",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Tomato Vine Bunch supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Wild Rocket supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Zucchini supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/zucchini.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Zucchini Green",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Zucchini Green supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/zucchini.webp"
      },
      {
        "name": "Elite Zucchini Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Elite Zucchini Yellow supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Blackberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/blackberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Blackberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Blackberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/blackberry.webp"
      },
      {
        "name": "Driscoll's Blackberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Driscoll's Blackberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cherries supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/cherries.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Cherry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cherries.webp"
      },
      {
        "name": "Elite Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Elite Cherry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/cherries.webp"
      },
      {
        "name": "Fresh Routes Cherry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Fresh Routes Cherry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Custard Apple supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Dragon Fruit supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/dragon-fruit.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Dragon Fruit",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Dragon Fruit supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/dragon-fruit.webp"
      },
      {
        "name": "Dragon Fruit Yellow",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Dragon Fruit Yellow supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Blueberries supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/blueberries.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Blueberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Driscoll's Blueberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/blueberries.webp"
      },
      {
        "name": "Elite Blueberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Elite Blueberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Raspberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/raspberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Raspberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Driscoll's Raspberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/raspberry.webp"
      },
      {
        "name": "Raspberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Raspberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Strawberries supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/fresh-strawberry.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Driscoll's Strawberry",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Driscoll's Strawberry supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/fresh-strawberry.webp"
      },
      {
        "name": "Strawberries South African",
        "origin": "South Africa",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Strawberries South African supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/fresh-strawberry.webp"
      },
      {
        "name": "Strawberry Imported",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Strawberry Imported supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Peaches & Nectarines supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/peaches.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Fresh Routes Nectarine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Fresh Routes Nectarine supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/peaches.webp"
      },
      {
        "name": "Fresh Routes Peaches",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Fresh Routes Peaches supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/peaches.webp"
      },
      {
        "name": "Peach Nectarine",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Peach Nectarine supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Yellow Dates supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Granadilla supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Guava supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
    "image": "/assets/produce/guava.webp",
    "featured": false,
    "variantItems": [
      {
        "name": "Guava",
        "origin": "Al Aweer Wholesale",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Guava supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
        "image": "/assets/produce/guava.webp"
      },
      {
        "name": "Guava India",
        "origin": "India",
        "grade": "Wholesale Grade A",
        "summary": "Fresh Guava India supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Mangosteen supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Passion Fruit supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Pomegranate supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Red Currant supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Apricot supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Taro Root (Aravi) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Baby Asparagus supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Banana Leaves supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Cluster Beans (Gawar) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Bottle Gourd supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Brussels Sprouts supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Chestnuts supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Chives supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Clementine supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Gooseberry (Amla) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Jackfruit supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Leeks supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Lychee supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Parsley supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Persimmon (Kaki) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Pumpkin supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Sage supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Sweet Tamarind supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Tarragon (Herb) supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
    "summary": "Fresh Fresh Thyme supplied daily from Al Aweer Central Market for hotels, restaurants, catering kitchens, and retail shelves.",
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
