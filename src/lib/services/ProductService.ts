export interface Product {
  name: string;
  price: number;
  originalPrice: number;
  discount: string;
  description?: string;
  category: "FRAGRANCES" | "APPARELS";
  slug: string;
}

const rawData = {
  "store": "OSATA, NOIDA",
  "location": "sector-10 Noida, C-61 first floor osata designers, 201301, NOIDA, UTTAR PRADESH",
  "contact": { "email": "info@osata.in", "phone": "7827120033" },
  "categories": {
    "FRAGRANCES": [
      { "name": "SENSE", "price": 1450, "originalPrice": 12500, "discount": "88% OFF", "description": "Introducing Sense by Osata Perfumes—a luxurious fragrance that captures the essence of sweetness in a captivating blend. This premium scent intertwines the crispness of fresh apples with the rich, golden allure of honey, creating a harmonious bouquet that delights the senses. Each spritz envelops you in a warm embrace, reminiscent of sun-drenched orchards and honeyed afternoons. Infused with delicate floral notes and subtle hints of spice, Sense evolves on the skin, revealing layers of complexity and sophistication." },
      { "name": "VENNOM", "price": 1199, "originalPrice": 12500, "discount": "90% OFF", "description": "Introducing OSATA VENNOM PERFUME, a captivating fragrance that embodies sophistication and allure. This exquisite scent is a harmonious blend of dark amber and ginger lily. The journey begins with a vibrant burst of fresh ginger lily, awakening the senses and evoking confidence and charm. As the fragrance unfolds, the rich depth of dark amber wraps you in warmth." },
      { "name": "KILLER", "price": 1250, "originalPrice": 12500, "discount": "90% OFF", "description": "Introducing OSATA KILLER PERFUME, a stunning fragrance that redefines elegance and allure. Crafted for the premium segment, this captivating scent features the lush essence of mature roses combined with fresh petals, creating a bouquet that is both timeless and intoxicating." },
      { "name": "ATOMIC", "price": 1490, "originalPrice": 12500, "discount": "88% OFF", "description": "Introducing OSATA ATOMIC PERFUME, a revolutionary fragrance that captures the raw essence of nature in a bold and sophisticated way. Designed for the premium segment, this unique scent is crafted from the invigorating freshness of coal air, blended with natural elements like sand." },
      { "name": "GENTLER", "price": 1252, "originalPrice": 12500, "discount": "90% OFF", "description": "Introducing OSATA GENTLER PERFUME, a sophisticated fragrance crafted exclusively for the discerning gentleman. This premium scent is a unique blend of rich tobacco leaves and a special menthol infusion, creating a refreshing and refined experience." },
      { "name": "DARLING", "price": 1499, "originalPrice": 12500, "discount": "88% OFF", "description": "Introducing OSATA Darling perfume is a sweet and charming floral fragrance that captures the beauty of fresh, blooming flowers. It opens with a soft sweetness that feels light, pleasant, and instantly uplifting." },
      { "name": "STATUS", "price": 1499, "originalPrice": 12500, "discount": "88% OFF", "description": "Introducing Status by Osata, a fragrance that captures the essence of ambition and elegance. Made for those who lead, not follow, this perfume is a perfect harmony of bold character and smooth sophistication." },
      { "name": "FEELS", "price": 1350, "originalPrice": 12500, "discount": "89% OFF", "description": "Introducing Feels by Osata, a fragrance where sweetness meets refined elegance. Its soft, luxurious aroma gently unfolds, leaving a trail of warmth, confidence, and effortless charm." },
      { "name": "FAME", "price": 1270, "originalPrice": 12500, "discount": "90% OFF", "description": "INTRODUCING OSATA FAME is made for those who don't follow trends — they create them. With a powerful blend of fresh, spicy, and woody notes, this fragrance delivers confidence in every spray." },
      { "name": "PASSION", "price": 1489, "originalPrice": 12500, "discount": "88% OFF", "description": "INTRODUCING OSATA PASSION – Ignite Your Senses. Unleash the power of emotion with OSATA PASSION, a fragrance that captures intensity, desire, and confidence. It opens with a fresh and vibrant burst that instantly awakens your senses." }
    ],
    "APPARELS": [
      { "name": "ARTICLE - WHO ARE YOU??", "price": 1176, "originalPrice": 5200, "discount": "77% OFF" },
      { "name": "ARTICLE - MR.HANDSOME", "price": 1152, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - YOU ARE THE ONE", "price": 1456, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - SWEET HEART", "price": 1287, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - FEEL ME", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - WORK HARD", "price": 1462, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - ROSE FOR YOU", "price": 1239, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - KILL IT", "price": 1257, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - MARK YOURSELF", "price": 1119, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - BREATH", "price": 1245, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - DEAR DARLING", "price": 1242, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - THE GANGSTER", "price": 1456, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - DONT TOUCH ME", "price": 1456, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - SENSATIONS", "price": 1045, "originalPrice": 5200, "discount": "80% OFF" },
      { "name": "ARTICLE - STILL LOOKS BETTER", "price": 1636, "originalPrice": 5200, "discount": "69% OFF" },
      { "name": "ARTICLE - NOTHING IS IMPOSIBLE", "price": 1232, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - TOP OF THE WORLD", "price": 1198, "originalPrice": 5200, "discount": "77% OFF" },
      { "name": "ARTICLE - PURE FELLINGS", "price": 1457, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - VERY LOVELY", "price": 1459, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - ENVIROMENT", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - WAKE UP", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - SOMETHING TO DO", "price": 1402, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - PLEASE LOVE ME", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - FEELINGS FOR YOU", "price": 1294, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - KISS ME", "price": 1112, "originalPrice": 5200, "discount": "79% OFF" },
      { "name": "ARTICLE - SMASH IT", "price": 1459, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - REAL LOVE", "price": 1279, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - WHEN YOU TOUCH ME", "price": 1462, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - FUTURE", "price": 1467, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - YOU ARE ON THE TOP", "price": 1247, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - I AM REBELIOUS", "price": 1465, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - HOLD MY HAND", "price": 1249, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - THE ENEMY", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - NEVER DEFEAT", "price": 1562, "originalPrice": 5200, "discount": "70% OFF" },
      { "name": "ARTICLE - UNFORGATABLE", "price": 1452, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - FIRE", "price": 1236, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - BLAST", "price": 1452, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - ALWAYS HIGH", "price": 1246, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - FOREVER US", "price": 1247, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - THAT NIGHT", "price": 1459, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - THE PREDATOR", "price": 1426, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - BEYOND LIMITS", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - CHASING DREAMS", "price": 1134, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - RISING ABOVE", "price": 1321, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - NEVER BACK DOWN", "price": 1325, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - LOVE BEYOND WORDS", "price": 1452, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - INNER FIRE", "price": 1243, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - WHY FEELINGS MATTER?", "price": 1236, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - FEARLESS MIND", "price": 1452, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - THE BOND THAT NEVER BREAKS", "price": 1354, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - A DANGEROUS MINDSET", "price": 1328, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - THE POWER WITHIN YOU", "price": 1324, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - BEHIND THE SPOTLIGHT", "price": 1132, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - BUILT DIFFERENT", "price": 1134, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - THE JOURNEY WITHIN YOURSELF", "price": 1457, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - MY HEART BEATS FOR YOU", "price": 1365, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - ADDICTED TO THE PAIN", "price": 1254, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - LOVE FEELS LIKE HOME", "price": 1398, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - LESSONS LIFE TEACHES", "price": 1432, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - DISCOVERING YOUR TRUE SELF", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - PATIENCE HAS LIMITS", "price": 1367, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - CROWNED BY DESTINY", "price": 1367, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - SUCCESS IS A CHOICE", "price": 1359, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - LEGEND'S DON'T COMPETE", "price": 1287, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - STRENGHT BEHIND THE SMILE", "price": 1134, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - LOST IN YOU, SWEETHEART", "price": 1164, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - DARK DESIRES", "price": 1397, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - SMILING BECAUSE OF YOU", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - TRUST IS DANGEROUS", "price": 1287, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - WHEN SILENCE SPEAKS LOUDER", "price": 1397, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - WILD HEARTS, DANGEROUS MINDS", "price": 1135, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - TASTE OF LUXUARY", "price": 1328, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - FAME VS REALITY", "price": 1154, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - NO COMPETITION, ONLY DOMINATION", "price": 1157, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - YOUR TIME WILL COME", "price": 1458, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - JUST YOU AND ME", "price": 1354, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - FEELINGS THAT DESTROY", "price": 1118, "originalPrice": 5200, "discount": "79% OFF" },
      { "name": "ARTICLE - WITH YOU, EVERYTHING GLOWS", "price": 1164, "originalPrice": 5200, "discount": "78% OFF" },
      { "name": "ARTICLE - BROKEN TO BRAVE", "price": 1222, "originalPrice": 5200, "discount": "77% OFF" },
      { "name": "ARTICLE - RISE AND SHINE", "price": 1297, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - HEART VS MIND", "price": 1234, "originalPrice": 5200, "discount": "76% OFF" },
      { "name": "ARTICLE - POWER, WEALTH AND RESPECT", "price": 1421, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - SPOTLIGHT STORIES", "price": 1432, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - RISE OF THE GOAT", "price": 1324, "originalPrice": 5200, "discount": "75% OFF" },
      { "name": "ARTICLE - KEEP MOVING FORWARD", "price": 1427, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - IN YOUR LOVE, I FOUND MYSELF", "price": 1328, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - CHAOS IN MY HEART", "price": 1358, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - MY FOREVER STARTS WITH YOU", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - INFINITE LIKE AN ATOM", "price": 1427, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - SOFT HEARTS WIN", "price": 1368, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - NO MERCY", "price": 1364, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - I DON'T FOLLOW, I LEAD", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - REMEMBER THE NAME", "price": 1427, "originalPrice": 5200, "discount": "73% OFF" },
      { "name": "ARTICLE - BUILT TO RULE", "price": 1498, "originalPrice": 5200, "discount": "71% OFF" },
      { "name": "ARTICLE - DISCIPLINE SHAPES DESTINY", "price": 1457, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - ALWAYS YOURS", "price": 1368, "originalPrice": 5200, "discount": "74% OFF" },
      { "name": "ARTICLE - MESS WITH ME, REGRET IT", "price": 1438, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - THE HEART SPEAKS WHERE WORDS FAIL", "price": 1459, "originalPrice": 5200, "discount": "72% OFF" },
      { "name": "ARTICLE - ENERGY PACKED BEYOND LIMITS", "price": 1116, "originalPrice": 5200, "discount": "79% OFF" },
      { "name": "ARTICLE - LEGACY OVER EVERYTHING", "price": 1288, "originalPrice": 5200, "discount": "75% OFF" }
    ]
  }
};

const createSlug = (name: string) => name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');

const allProducts: Product[] = [
  ...rawData.categories.FRAGRANCES.map(p => ({ ...p, category: "FRAGRANCES" as const, slug: createSlug(p.name) })),
  ...rawData.categories.APPARELS.map(p => ({ ...p, category: "APPARELS" as const, slug: createSlug(p.name) }))
];

export const ProductService = {
  /**
   * Fetch all available products
   */
  async getAllProducts(): Promise<Product[]> {
    return Promise.resolve(allProducts);
  },

  /**
   * Fetch a product by its unique slug
   */
  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return Promise.resolve(allProducts.find(p => p.slug === slug));
  },

  /**
   * Fetch products belonging to a specific category
   */
  async getProductsByCategory(category: "FRAGRANCES" | "APPARELS"): Promise<Product[]> {
    return Promise.resolve(allProducts.filter(p => p.category === category));
  },

  /**
   * Fetch similar products (Mock logic: returns 4 products from same category)
   */
  async getSimilarProducts(product: Product, limit = 4): Promise<Product[]> {
    const similar = allProducts
      .filter(p => p.category === product.category && p.slug !== product.slug)
      .sort(() => 0.5 - Math.random()) // Shuffle
      .slice(0, limit);
    return Promise.resolve(similar);
  },

  /**
   * Resolves the product image path.
   * Phase 1: Local /public path. Phase 2: CDN URL.
   */
  getProductImage(productName: string): string {
    return `/product-images/${productName}.png`;
  },

  /**
   * Returns a handcrafted 2-letter abbreviation for every product.
   * Used as the aesthetic fallback when a product image is missing.
   */
  getProductAbbr(productName: string): string {
    const map: Record<string, string> = {
      // Fragrances
      "SENSE": "SE", "VENNOM": "VE", "KILLER": "KI", "ATOMIC": "AT",
      "GENTLER": "GE", "DARLING": "DA", "STATUS": "ST", "FEELS": "FE",
      "FAME": "FA", "PASSION": "PA",
      // Apparels
      "ARTICLE - WHO ARE YOU??": "WA", "ARTICLE - MR.HANDSOME": "MH",
      "ARTICLE - YOU ARE THE ONE": "YA", "ARTICLE - SWEET HEART": "SH",
      "ARTICLE - FEEL ME": "FM", "ARTICLE - WORK HARD": "WH",
      "ARTICLE - ROSE FOR YOU": "RF", "ARTICLE - KILL IT": "KI",
      "ARTICLE - MARK YOURSELF": "MY", "ARTICLE - BREATH": "BR",
      "ARTICLE - DEAR DARLING": "DD", "ARTICLE - THE GANGSTER": "TG",
      "ARTICLE - DONT TOUCH ME": "DT", "ARTICLE - SENSATIONS": "SN",
      "ARTICLE - STILL LOOKS BETTER": "SL", "ARTICLE - NOTHING IS IMPOSIBLE": "NI",
      "ARTICLE - TOP OF THE WORLD": "TW", "ARTICLE - PURE FELLINGS": "PF",
      "ARTICLE - VERY LOVELY": "VL", "ARTICLE - ENVIROMENT": "EV",
      "ARTICLE - WAKE UP": "WU", "ARTICLE - SOMETHING TO DO": "SD",
      "ARTICLE - PLEASE LOVE ME": "PL", "ARTICLE - FEELINGS FOR YOU": "FY",
      "ARTICLE - KISS ME": "KM", "ARTICLE - SMASH IT": "SI",
      "ARTICLE - REAL LOVE": "RL", "ARTICLE - WHEN YOU TOUCH ME": "WT",
      "ARTICLE - FUTURE": "FU", "ARTICLE - YOU ARE ON THE TOP": "YT",
      "ARTICLE - I AM REBELIOUS": "IR", "ARTICLE - HOLD MY HAND": "HH",
      "ARTICLE - THE ENEMY": "TE", "ARTICLE - NEVER DEFEAT": "ND",
      "ARTICLE - UNFORGATABLE": "UF", "ARTICLE - FIRE": "FI",
      "ARTICLE - BLAST": "BL", "ARTICLE - ALWAYS HIGH": "AH",
      "ARTICLE - FOREVER US": "FU", "ARTICLE - THAT NIGHT": "TN",
      "ARTICLE - THE PREDATOR": "TP", "ARTICLE - BEYOND LIMITS": "BL",
      "ARTICLE - CHASING DREAMS": "CD", "ARTICLE - RISING ABOVE": "RA",
      "ARTICLE - NEVER BACK DOWN": "NB", "ARTICLE - LOVE BEYOND WORDS": "LB",
      "ARTICLE - INNER FIRE": "IF", "ARTICLE - WHY FEELINGS MATTER?": "WF",
      "ARTICLE - FEARLESS MIND": "FM", "ARTICLE - THE BOND THAT NEVER BREAKS": "TB",
      "ARTICLE - A DANGEROUS MINDSET": "DM", "ARTICLE - THE POWER WITHIN YOU": "PW",
      "ARTICLE - BEHIND THE SPOTLIGHT": "BS", "ARTICLE - BUILT DIFFERENT": "BD",
      "ARTICLE - THE JOURNEY WITHIN YOURSELF": "JW", "ARTICLE - MY HEART BEATS FOR YOU": "HB",
      "ARTICLE - ADDICTED TO THE PAIN": "AP", "ARTICLE - LOVE FEELS LIKE HOME": "LH",
      "ARTICLE - LESSONS LIFE TEACHES": "LL", "ARTICLE - DISCOVERING YOUR TRUE SELF": "DY",
      "ARTICLE - PATIENCE HAS LIMITS": "PH", "ARTICLE - CROWNED BY DESTINY": "CB",
      "ARTICLE - SUCCESS IS A CHOICE": "SC", "ARTICLE - LEGEND'S DON'T COMPETE": "LD",
      "ARTICLE - STRENGHT BEHIND THE SMILE": "SB", "ARTICLE - LOST IN YOU, SWEETHEART": "LY",
      "ARTICLE - DARK DESIRES": "DD", "ARTICLE - SMILING BECAUSE OF YOU": "SB",
      "ARTICLE - TRUST IS DANGEROUS": "TD", "ARTICLE - WHEN SILENCE SPEAKS LOUDER": "WS",
      "ARTICLE - WILD HEARTS, DANGEROUS MINDS": "WD", "ARTICLE - TASTE OF LUXUARY": "TL",
      "ARTICLE - FAME VS REALITY": "FR", "ARTICLE - NO COMPETITION, ONLY DOMINATION": "NC",
      "ARTICLE - YOUR TIME WILL COME": "YC", "ARTICLE - JUST YOU AND ME": "JY",
      "ARTICLE - FEELINGS THAT DESTROY": "FD", "ARTICLE - WITH YOU, EVERYTHING GLOWS": "WE",
      "ARTICLE - BROKEN TO BRAVE": "BB", "ARTICLE - RISE AND SHINE": "RS",
      "ARTICLE - HEART VS MIND": "HM", "ARTICLE - POWER, WEALTH AND RESPECT": "PW",
      "ARTICLE - SPOTLIGHT STORIES": "SS", "ARTICLE - RISE OF THE GOAT": "RG",
      "ARTICLE - KEEP MOVING FORWARD": "KF", "ARTICLE - IN YOUR LOVE, I FOUND MYSELF": "IL",
      "ARTICLE - CHAOS IN MY HEART": "CH", "ARTICLE - MY FOREVER STARTS WITH YOU": "MF",
      "ARTICLE - INFINITE LIKE AN ATOM": "IA", "ARTICLE - SOFT HEARTS WIN": "SW",
      "ARTICLE - NO MERCY": "NM", "ARTICLE - I DON'T FOLLOW, I LEAD": "IL",
      "ARTICLE - REMEMBER THE NAME": "RN", "ARTICLE - BUILT TO RULE": "BR",
      "ARTICLE - DISCIPLINE SHAPES DESTINY": "DS", "ARTICLE - ALWAYS YOURS": "AY",
      "ARTICLE - MESS WITH ME, REGRET IT": "MW", "ARTICLE - THE HEART SPEAKS WHERE WORDS FAIL": "HS",
      "ARTICLE - ENERGY PACKED BEYOND LIMITS": "EP", "ARTICLE - LEGACY OVER EVERYTHING": "LE",
    };
    return (map[productName] ?? productName.replace(/[^A-Z]/g, "").slice(0, 2)) || "OS";
  }
};
