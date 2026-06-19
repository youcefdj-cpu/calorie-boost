export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: 'honey' | 'nuts' | 'oats' | 'bio' | 'recipes';
  badges: string[];
  image: string;
  inStock: boolean;
  description: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export const products: Product[] = [
  {
    id: "1",
    slug: "assel-sedr",
    name: "عسل السدر",
    price: 1200,
    category: "honey",
    badges: ["الأكثر مبيعاً"],
    image: "/images/honey-sedr.jpg",
    inStock: true,
    description: "عسل السدر الأصلي 100%، غني بالعناصر الغذائية والفيتامينات. يتميز بطعمه الفريد وفوائده الصحية العديدة. مناسب لزيادة المناعة وتحسين الهضم."
  },
  {
    id: "2",
    slug: "assel-jerjir",
    name: "عسل الجرجير",
    price: 900,
    category: "honey",
    badges: [],
    image: "/images/honey-jerjir.jpg",
    inStock: true,
    description: "عسل الجرجير الطبيعي، مستخلص من زهور الجرجير البري. غني بمضادات الأكسدة ويساعد في تعزيز صحة الجسم."
  },
  {
    id: "3",
    slug: "assel-abyad",
    name: "عسل أبيض",
    price: 850,
    category: "honey",
    badges: ["جديد"],
    image: "/images/honey-white.jpg",
    inStock: true,
    description: "عسل أبيض نقي 100%، خفيف ولذيذ. مناسب للاستخدام اليومي مع المشروبات والحلويات."
  },
  {
    id: "4",
    slug: "mokassarat-mochakala",
    name: "مكسرات مشكلة",
    price: 1500,
    category: "nuts",
    badges: [],
    image: "/images/mixed-nuts.jpg",
    inStock: true,
    description: "تشكيلة فاخرة من المكسرات الطازجة: لوز، كاجو، جوز، فستق، وبندق. محمصة ومملحة بشكل مثالي."
  },
  {
    id: "5",
    slug: "choufane-tabii",
    name: "شوفان طبيعي",
    price: 600,
    category: "oats",
    badges: ["عضوي"],
    image: "/images/oats.jpg",
    inStock: true,
    description: "شوفان طبيعي عضوي 100%، غني بالألياف والبروتين. مثالي لوجبة فطور صحية ومغذية."
  },
  {
    id: "6",
    slug: "zite-argan",
    name: "زيت أركان عضوي",
    price: 1800,
    category: "bio",
    badges: ["عضوي"],
    image: "/images/argan-oil.jpg",
    inStock: true,
    description: "زيت أركان عضوي نقي 100%، معصور على البارد. غني بفيتامين E والأحماض الدهنية الأساسية."
  },
  {
    id: "7",
    slug: "wasfat-ziyadat-alwazn",
    name: "وصفة زيادة الوزن",
    price: 3500,
    category: "recipes",
    badges: [],
    image: "/images/weight-gain.jpg",
    inStock: true,
    description: "مجموعة متكاملة لزيادة الوزن بطريقة صحية. تحتوي على مكونات طبيعية وعالية القيمة الغذائية."
  },
  {
    id: "8",
    slug: "wasfat-tanhif-watakhsis",
    name: "وصفة تنحيف وتخسيس",
    price: 3200,
    category: "recipes",
    badges: [],
    image: "/images/weight-loss.jpg",
    inStock: true,
    description: "برنامج متكامل للتنحيف والتخسيس بمكونات طبيعية. يساعد في حرق الدهون وتحسين الأيض."
  }
];

export const categories = [
  { id: "honey", name: "عسل", icon: "Droplets" },
  { id: "nuts", name: "مكسرات", icon: "Nut" },
  { id: "oats", name: "شوفان", icon: "Wheat" },
  { id: "bio", name: "عضوي", icon: "Leaf" },
  { id: "recipes", name: "وصفات", icon: "ScrollText" },
];

export const categoryTranslations: Record<string, string> = {
  honey: "عسل",
  nuts: "مكسرات",
  oats: "شوفان",
  bio: "عضوي",
  recipes: "وصفات",
};
