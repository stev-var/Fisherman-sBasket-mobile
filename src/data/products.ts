export type Category = 'all' | 'daily' | 'premium' | 'shellfish';

export interface Product {
  id: string;
  name: string;
  localName: string;
  price: number;
  unit: string;
  category: Category;
  description: string;
  imageUrl: string;
  cleaningOptions: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'neymeen',
    name: 'Seer Fish / Neymeen',
    localName: 'നെയ്മീൻ',
    price: 850,
    unit: 'kg',
    category: 'premium',
    description: 'Highly esteemed Neymeen steaks. Meaty, succulent, and bursting with rich marine flavours. Best pan-seared with hot local spices or slow-cooked in a tangy coconut gravy.',
    imageUrl: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Steaks / Slices', 'Whole', 'Cleaned & Cut'],
  },
  {
    id: 'karimeen',
    name: 'Pearl Spot / Karimeen',
    localName: 'കരിമീൻ',
    price: 450,
    unit: 'kg',
    category: 'daily',
    description: 'Succulent Karimeen, famous for its sweet, delicate white meat. Marinate with a heavy coat of bird\'s eye chili paste, wrap in banana leaves, and pan-grill to absolute perfection!',
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Whole (With Grill Marks)', 'Cleaned & Gutted'],
  },
  {
    id: 'avoli',
    name: 'Black Pomfret / Avoli',
    localName: 'ആവോലി',
    price: 650,
    unit: 'kg',
    category: 'premium',
    description: 'Delicate, buttery-soft Black Pomfret steaks. Its rich, flaky flesh absorbs spices beautifully. Best served crispy-fried or simmered in a creamy, golden turmeric sauce.',
    imageUrl: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Steaks / Slices', 'Whole Cleaned', 'Cleaned & Cut'],
  },
  {
    id: 'chemmeen',
    name: 'Prawns / Chemmeen',
    localName: 'ചെമ്മീൻ',
    price: 420,
    unit: '500g',
    category: 'shellfish',
    description: 'Plump, sweet Chemmeen prawns. Peeled, deveined, and ready to snap. Sauté with garlic, curry leaves, and cracked black pepper for a mouth-watering roast.',
    imageUrl: 'https://images.unsplash.com/photo-1559737607-3578909a3636?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Peeled & Deveined', 'Shell On (Headless)', 'Whole'],
  },
  {
    id: 'ayala',
    name: 'Indian Mackerel / Ayala',
    localName: 'അയല',
    price: 280,
    unit: 'kg',
    category: 'daily',
    description: 'Spicy Ayala, packed with healthy fats and robust marine taste. Shallow-fry with red chili flakes and ginger, or prepare a hot Kudampuli curry to get those taste buds tingling!',
    imageUrl: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Whole Cleaned (with slits)', 'Cleaned & Cut', 'Whole'],
  },
  {
    id: 'mathi',
    name: 'Sardines / Mathi',
    localName: 'മത്തി / ചാള',
    price: 180,
    unit: 'kg',
    category: 'daily',
    description: 'Crispy Mathi fry is a true comfort food. These tiny, oily fish are packed with rich juices and deep flavour. Best heavily spiced and fried to a golden crunch.',
    imageUrl: 'https://images.unsplash.com/photo-1598511757337-fe2cad935836?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Cleaned & Gutted', 'Whole'],
  },
  {
    id: 'koonthal',
    name: 'Squid / Koonthal',
    localName: 'കൂന്തൽ',
    price: 380,
    unit: '500g',
    category: 'shellfish',
    description: 'Tender Koonthal rings, mildly sweet and perfectly textured. Sauté with caramelized onions, crushed fresh coconut, and local spices to create a spicy dry roast.',
    imageUrl: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Rings', 'Cleaned Tubes', 'Whole Cleaned'],
  },
  {
    id: 'kora',
    name: 'Indian Salmon / Kora',
    localName: 'കോര',
    price: 550,
    unit: 'kg',
    category: 'premium',
    description: 'Premium Kora steaks, featuring juicy, flaky layers that melt in your mouth. Rich in natural oils. Excellent for a light pan-sear, grill, or classic malabar curry.',
    imageUrl: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&auto=format&fit=crop&q=80',
    cleaningOptions: ['Steaks / Slices', 'Whole Cleaned', 'Cleaned & Cut'],
  }
];
