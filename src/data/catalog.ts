export type CategoryKey = 'portraits' | 'classic';
export type OlfactoryFamily = 'woody' | 'floral' | 'spicy' | 'fresh';
export type ProductBadge = 'BEST' | 'NEW' | 'LIMITED' | 'SOLD OUT';

export interface ProductEdition {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  chineseName: string;
  subtitle: string;
  collectionTag: string;
  category: CategoryKey;
  isBest: boolean;
  badge?: ProductBadge;
  soldOut?: boolean;
  volumeLabel: string;
  price: number;
  image?: string;
  svgMotif?: 'constance' | 'clara' | 'luna' | 'empressa' | 'quercus' | 'discovery';
  galleryImages: string[];
  editions: ProductEdition[];
  notes: {
    top: string;
    heart: string;
    base: string;
  };
  olfactoryTags: OlfactoryFamily[];
  story: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'accent' | 'primary' | 'inverse';
  priceLabel: string;
  description: string;
  image: string;
  notes: OlfactoryFamily[];
  chips: { label: string; productId?: string }[];
  ctaLabel: string;
  actionType: 'storefront-portraits' | 'storefront-classic' | 'add-discovery';
  discoveryProductId?: string;
}

export interface CartItem {
  productId: string;
  editionId: string;
  editionLabel: string;
  name: string;
  chineseSubtitle: string;
  collectionTag: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  svgMotif?: Product['svgMotif'];
}

export interface MemberProfile {
  name: string;
  initial: string;
  tier: string;
  memberId: string;
  points: number;
  couponsCount: number;
  email: string;
  phone: string;
  address: string;
  preferences: string[];
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  status: string;
  productId: string;
  title: string;
  total: number;
  image?: string;
  svgMotif?: Product['svgMotif'];
}

export interface VoucherItem {
  code: string;
  title: string;
  desc: string;
  expiry: string;
}

export const IMAGES = {
  heroPortraits: '/src/assets/images/hero_portraits_banner_1796808760475.jpg',
  storyPortraits: '/src/assets/images/collection_portraits_story_1796808758814.jpg',
  storyClassic: '/src/assets/images/collection_classic_story_1796808760713.jpg',
  lordGeorge: '/src/assets/images/perfume_lord_george_1796808760057.jpg',
  duchessRose: '/src/assets/images/perfume_duchess_rose_1796808760191.jpg',
  halfeti: '/src/assets/images/perfume_halfeti_1796808760824.jpg',
};

export const PRODUCTS: Product[] = [
  {
    id: 'lord-george',
    name: 'The Tragedy of Lord George',
    shortName: 'Lord George',
    chineseName: '喬治勳爵（公鹿）',
    subtitle: '喬治勳爵的悲劇淡香精（公鹿）· 75ml',
    collectionTag: 'THE PORTRAITS',
    category: 'portraits',
    isBest: true,
    badge: 'BEST',
    volumeLabel: '75ml',
    price: 295,
    image: IMAGES.lordGeorge,
    galleryImages: [IMAGES.lordGeorge, IMAGES.storyPortraits, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '75ml 經典單瓶', price: 295 },
      { id: 'giftbox', label: '75ml 燙金禮盒', price: 335 },
    ],
    notes: {
      top: '陳年白蘭地 Brandy',
      heart: '經典剃鬚皂 Shaving Soap',
      base: '零陵香豆 · 琥珀木',
    },
    olfactoryTags: ['woody'],
    story: '展現維多利亞莊園男主人的沉穩威嚴與紳士風度，白蘭地酒香交織溫潤木質與剃鬚皂氣息。',
  },
  {
    id: 'duchess-rose',
    name: 'The Coveted Duchess Rose',
    shortName: 'Duchess Rose',
    chineseName: '蘿絲公爵夫人（狐狸）',
    subtitle: '令人垂涎的蘿絲公爵夫人淡香精（狐狸）· 75ml',
    collectionTag: 'THE PORTRAITS',
    category: 'portraits',
    isBest: true,
    badge: 'BEST',
    volumeLabel: '75ml',
    price: 295,
    image: IMAGES.duchessRose,
    galleryImages: [IMAGES.duchessRose, IMAGES.storyPortraits, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '75ml 經典單瓶', price: 295 },
      { id: 'giftbox', label: '75ml 燙金禮盒', price: 335 },
    ],
    notes: {
      top: '義大利甜橘 Mandarin',
      heart: '大馬士革玫瑰 Rose',
      base: '麝香木 Musk & Woods',
    },
    olfactoryTags: ['floral'],
    story: '甜美卻帶刺的年輕公爵夫人，在清冽柑橘襯托下綻放出令人難以抗拒的馥郁玫瑰芬芳。',
  },
  {
    id: 'changing-constance',
    name: 'Changing Constance',
    shortName: 'Changing Constance',
    chineseName: '善變的康斯坦絲',
    subtitle: '善變的康斯坦絲淡香精（羚羊）· 75ml',
    collectionTag: 'THE PORTRAITS',
    category: 'portraits',
    isBest: false,
    badge: 'NEW',
    volumeLabel: '75ml',
    price: 295,
    svgMotif: 'constance',
    galleryImages: [IMAGES.storyPortraits, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '75ml 經典單瓶', price: 295 },
      { id: 'giftbox', label: '75ml 燙金禮盒', price: 335 },
    ],
    notes: {
      top: '小荳蔻 · 甜椒 Pimento',
      heart: '海鹽焦糖 Salted Caramel',
      base: '煙草 · 喀什米爾木',
    },
    olfactoryTags: ['spicy', 'woody'],
    story: '不受傳統束縛的新時代女性化身，辛香荳蔻與鹹甜焦糖碰撞出大膽迷人的現代東方木質調。',
  },
  {
    id: 'clandestine-clara',
    name: 'Clandestine Clara',
    shortName: 'Clandestine Clara',
    chineseName: '秘密的克拉拉',
    subtitle: '秘密的克拉拉淡香精（孔雀）· 75ml',
    collectionTag: 'THE PORTRAITS',
    category: 'portraits',
    isBest: false,
    volumeLabel: '75ml',
    price: 295,
    svgMotif: 'clara',
    galleryImages: [IMAGES.storyPortraits, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '75ml 經典單瓶', price: 295 },
      { id: 'giftbox', label: '75ml 燙金禮盒', price: 335 },
    ],
    notes: {
      top: '蘭姆酒 · 香草 Vanilla',
      heart: '肉桂 · 麝香 Cinnamon',
      base: '廣藿香 · 琥珀木',
    },
    olfactoryTags: ['spicy', 'woody'],
    story: '神秘大膽、深夜出沒的伯爵紅顏知己，以陳年蘭姆酒與暖辛肉桂描繪極致誘惑。',
  },
  {
    id: 'halfeti',
    name: 'Halfeti Eau de Parfum',
    shortName: 'Halfeti EDP',
    chineseName: '黑玫瑰與沉香',
    subtitle: '黑玫瑰沉香淡香精 · 100ml',
    collectionTag: 'TRADE ROUTES',
    category: 'classic',
    isBest: true,
    badge: 'BEST',
    volumeLabel: '100ml',
    price: 265,
    image: IMAGES.halfeti,
    galleryImages: [IMAGES.halfeti, IMAGES.storyClassic, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '100ml 經典單瓶', price: 265 },
      { id: 'giftbox', label: '100ml 緞帶禮盒', price: 295 },
    ],
    notes: {
      top: '葡萄柚 · 佛手柑 · 番紅花',
      heart: '土耳其黑玫瑰 · 肉荳蔻',
      base: '沉香 Oud · 皮革 · 檀香',
    },
    olfactoryTags: ['woody', 'spicy', 'floral'],
    story: '靈感源自幼發拉底河畔珍稀黑玫瑰，結合珍貴番紅花與深邃沉香，成就倫敦貿易路線代表作。',
  },
  {
    id: 'luna-edt',
    name: 'Luna Eau de Toilette',
    shortName: 'Luna EDT',
    chineseName: '月亮女神淡香水',
    subtitle: '月亮女神淡香水 · 100ml',
    collectionTag: 'BRITISH TALES',
    category: 'classic',
    isBest: true,
    badge: 'BEST',
    volumeLabel: '100ml',
    price: 225,
    svgMotif: 'luna',
    galleryImages: [IMAGES.storyClassic, IMAGES.heroPortraits],
    editions: [
      { id: 'classic', label: '100ml 經典單瓶', price: 225 },
      { id: 'giftbox', label: '100ml 緞帶禮盒', price: 255 },
    ],
    notes: {
      top: '苦橙 · 西西里檸檬',
      heart: '玫瑰花瓣 · 茉莉 · 杜松子',
      base: '冷杉香脂 · 龍涎香',
    },
    olfactoryTags: ['floral', 'fresh'],
    story: '宛如銀白月光灑落靜謐夜空，清新苦橙引出空靈玫瑰與冷杉木質，純淨且詩意流轉。',
  },
  {
    id: 'empressa-edp',
    name: 'Empressa Eau de Parfum',
    shortName: 'Empressa EDP',
    chineseName: '廣藿之匣淡香精',
    subtitle: '廣藿之匣淡香精 · 100ml',
    collectionTag: 'TRADE ROUTES',
    category: 'classic',
    isBest: false,
    badge: 'LIMITED',
    volumeLabel: '100ml',
    price: 265,
    svgMotif: 'empressa',
    galleryImages: [IMAGES.storyClassic, IMAGES.halfeti],
    editions: [
      { id: 'classic', label: '100ml 經典單瓶', price: 265 },
      { id: 'giftbox', label: '100ml 緞帶禮盒', price: 295 },
    ],
    notes: {
      top: '血橙 · 佛手柑 · 蜜桃',
      heart: '大馬士革玫瑰 · 天竺葵',
      base: '廣藿香 · 可可豆 · 琥珀',
    },
    olfactoryTags: ['floral', 'spicy'],
    story: '獻給遠洋絲綢與珍珠貿易的華貴頌歌，多汁血橙蜜桃緩緩沉入絲絨可可與廣藿香底蘊。',
  },
  {
    id: 'quercus-cologne',
    name: 'Quercus Cologne',
    shortName: 'Quercus Cologne',
    chineseName: '皇家橡樹古龍水',
    subtitle: '皇家橡樹古龍水 · 100ml',
    collectionTag: 'BRITISH TALES',
    category: 'classic',
    isBest: false,
    badge: 'SOLD OUT',
    soldOut: true,
    volumeLabel: '100ml',
    price: 195,
    svgMotif: 'quercus',
    galleryImages: [IMAGES.storyClassic],
    editions: [
      { id: 'classic', label: '100ml 經典單瓶', price: 195 },
      { id: 'giftbox', label: '100ml 緞帶禮盒', price: 225 },
    ],
    notes: {
      top: '檸檬 · 萊姆 · 柑橘',
      heart: '茉莉 · 鈴蘭 · 小荳蔻',
      base: '橡樹苔 · 檀香木 · 琥珀',
    },
    olfactoryTags: ['fresh', 'woody'],
    story: '取名自英國皇室象徵橡樹，晨露般青檸果香揉合經典柑苔木質，俐落雋永。',
  },
];

export const DISCOVERY_PRODUCTS: Record<string, Product> = {
  'portraits-discovery': {
    id: 'portraits-discovery',
    name: 'Portraits Discovery Set',
    shortName: 'Portraits 10×2ml 探索禮盒',
    chineseName: 'Portraits 獸首 10×2ml 探索禮盒',
    subtitle: '獸首肖像系列 10 入精選試香組 · 10 × 2ml',
    collectionTag: 'DISCOVERY SETS',
    category: 'portraits',
    isBest: true,
    badge: 'NEW',
    volumeLabel: '10 × 2ml',
    price: 55,
    svgMotif: 'discovery',
    galleryImages: [IMAGES.storyPortraits, IMAGES.heroPortraits],
    editions: [{ id: 'set', label: '10 × 2ml 探索禮盒', price: 55 }],
    notes: {
      top: '白蘭地 · 苦橙 · 小荳蔻',
      heart: '大馬士革玫瑰 · 海鹽焦糖',
      base: '琥珀木 · 零陵香豆 · 檀香',
    },
    olfactoryTags: ['woody', 'floral', 'spicy'],
    story: '一次收藏十款獸首莊園經典角色，隨盒附贈等值正貨折抵券。',
  },
  'potions-discovery': {
    id: 'potions-discovery',
    name: 'Potions & Remedies Discovery',
    shortName: 'Potions & Remedies 探索組',
    chineseName: 'Potions & Remedies 煉金藥劑探索組',
    subtitle: '煉金藥劑系列精選試香組 · 5 × 2ml',
    collectionTag: 'POTIONS & REMEDIES',
    category: 'classic',
    isBest: false,
    badge: 'NEW',
    volumeLabel: '5 × 2ml',
    price: 45,
    image: IMAGES.heroPortraits,
    galleryImages: [IMAGES.heroPortraits, IMAGES.storyClassic],
    editions: [{ id: 'set', label: '5 × 2ml 藥劑試香組', price: 45 }],
    notes: {
      top: '薰衣草 · 苦橙葉 · 鼠尾草',
      heart: '乳香 · 天竺葵 · 荳蔻',
      base: '雪松木 · 香根草 · 癒創木',
    },
    olfactoryTags: ['fresh', 'woody'],
    story: '靈感源自創辦人秘密藥房配方，五款舒緩身心草本煉金香氣一次體驗。',
  },
};

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'portraits',
    title: 'Portraits 獸首肖像系列',
    badge: 'SIGNATURE',
    badgeVariant: 'accent',
    priceLabel: '$295 USD',
    description:
      '以維多利亞時期英國貴族莊園為舞台，每款香氣皆化身為一位莊園人物，搭配手工雕琢的黃銅獸首瓶蓋，展現馥郁且極具戲劇張力的英倫風格。',
    image: IMAGES.storyPortraits,
    notes: ['woody', 'floral'],
    chips: [
      { label: '公鹿 · 喬治勳爵', productId: 'lord-george' },
      { label: '狐狸 · 蘿絲公爵夫人', productId: 'duchess-rose' },
      { label: '羚羊 · 康斯坦絲', productId: 'changing-constance' },
    ],
    ctaLabel: '瀏覽獸首全系列 (4)',
    actionType: 'storefront-portraits',
  },
  {
    id: 'trade-routes',
    title: 'Trade Routes 貿易路線系列',
    badge: 'BEST SELLER',
    badgeVariant: 'primary',
    priceLabel: '$265 USD',
    description:
      '重現 19 世紀倫敦東印度碼頭的繁華盛景，將來自黎凡特的黑玫瑰、番紅花、沉香與可可廣藿香融合為深邃奢華的異國香料篇章。',
    image: IMAGES.halfeti,
    notes: ['woody', 'spicy', 'floral'],
    chips: [
      { label: 'Halfeti 黑玫瑰沉香', productId: 'halfeti' },
      { label: 'Empressa 廣藿之匣', productId: 'empressa-edp' },
      { label: 'Cairo 開羅', productId: 'halfeti' },
    ],
    ctaLabel: '探索貿易路線系列',
    actionType: 'storefront-classic',
  },
  {
    id: 'british-tales',
    title: 'British Tales 經典英倫系列',
    badge: 'EST. 1870',
    badgeVariant: 'inverse',
    priceLabel: '$195–$225',
    description:
      '承襲自 1870 年創立以來的英倫理容室與花園傳統，標誌性羅緞蝴蝶結瓶身盛裝月光花香、苦橙與優雅柑苔調，日常穿戴純淨迷人。',
    image: IMAGES.storyClassic,
    notes: ['floral', 'fresh'],
    chips: [
      { label: 'Luna 月亮女神', productId: 'luna-edt' },
      { label: 'Quercus 皇家橡樹', productId: 'quercus-cologne' },
      { label: 'Blenheim Bouquet', productId: 'luna-edt' },
    ],
    ctaLabel: '探索經典英倫系列',
    actionType: 'storefront-classic',
  },
  {
    id: 'potions-remedies',
    title: 'Potions & Remedies 煉金藥劑',
    badge: 'NEW',
    badgeVariant: 'accent',
    priceLabel: '$255 USD',
    description:
      '靈感源自創辦人 William Penhaligon 的秘密藥房配方，嚴選薰衣草、鼠尾草與乳香等療癒草本，打造舒緩身心的現代煉金香氛。',
    image: IMAGES.heroPortraits,
    notes: ['fresh', 'woody'],
    chips: [
      { label: 'A Balm of Calm 寧靜', productId: 'luna-edt' },
      { label: 'Eau the Audacity 勇氣', productId: 'changing-constance' },
    ],
    ctaLabel: '加入煉金藥劑試香組',
    actionType: 'add-discovery',
    discoveryProductId: 'potions-discovery',
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    productId: 'lord-george',
    editionId: 'classic',
    editionLabel: '75ml',
    name: 'The Tragedy of Lord George',
    chineseSubtitle: '喬治勳爵（公鹿）· 75ml',
    collectionTag: 'PORTRAITS',
    unitPrice: 295,
    quantity: 1,
    image: IMAGES.lordGeorge,
  },
  {
    productId: 'halfeti',
    editionId: 'classic',
    editionLabel: '100ml',
    name: 'Halfeti Eau de Parfum',
    chineseSubtitle: '黑玫瑰與沉香 · 100ml',
    collectionTag: 'TRADE ROUTES',
    unitPrice: 265,
    quantity: 1,
    image: IMAGES.halfeti,
  },
];

export const INITIAL_MEMBER: MemberProfile = {
  name: '林雨晴 Evelyn Lin',
  initial: '林',
  tier: 'GOLD 金卡',
  memberId: 'PH-884920',
  points: 1450,
  couponsCount: 2,
  email: 'evelyn.lin@mayfair-club.tw',
  phone: '+886 912-345-678',
  address: '台北市大安區敦化南路二段 97 號 8 樓',
  preferences: ['木質琥珀調', '大馬士革玫瑰'],
};

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    orderNumber: '#PH-20261202',
    date: '2026-12-02',
    status: '國際空運中',
    productId: 'lord-george',
    title: 'The Tragedy of Lord George · 75ml',
    total: 295,
    image: IMAGES.lordGeorge,
  },
];

export const MEMBER_VOUCHERS: VoucherItem[] = [
  {
    code: 'MAYFAIR25',
    title: 'Gold 金卡專屬 $25 USD 禮遇券',
    desc: '單筆消費滿 $250 USD 即可折抵使用',
    expiry: '2027-03-31 到期',
  },
  {
    code: 'PORTRAIT-GIFT',
    title: '生日限定 · 雕刻服務與雙倍點數',
    desc: '購買任一 75ml / 100ml 香氛免費享瓶身專屬刻字',
    expiry: '2027-01-15 到期',
  },
];

export function findProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id) ?? DISCOVERY_PRODUCTS[id];
}
