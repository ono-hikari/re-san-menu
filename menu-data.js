/**
 * Re:San モバイルメニュー データファイル
 * --------------------------------------------------
 * 昼メニュー・夜メニュー・ドリンク・お酒をすべて収録しています。
 * 大盛り・特盛・テイクアウト容器代の設定もここで調整できます。
 */

window.RESAN_CONFIG = {
  shopName: {
    ja: "Re:San",
    en: "Re:San"
  },
  subtitle: {
    ja: "昼も夜も、ほっとひと息。喫茶・お食事・お酒メニュー",
    en: "Cafe, Meals & Evening Bar Menu"
  },
  hours: {
    enabled: false,
    ja: "",
    en: ""
  },
  wifi: {
    enabled: false,
    ssid: "",
    password: ""
  },
  notice: {
    ja: "ランチ・トーストメニューはすべてサラダ付きです。セットドリンク・セットデザートもお選びいただけます。20歳未満の方への酒類提供はお断りしております。",
    en: "All Lunch & Toast items include a salad and are eligible for Drink & Dessert Sets. Alcoholic beverages are served only to guests aged 20 and over."
  },
  featuredItemId: "omurice"
};

window.RESAN_PRICING = {
  containerFee: {
    food: 100,
    drink: 50
  },
  sizes: [
    {
      id: "regular",
      eatInExtra: 0,
      takeoutExtra: 0,
      label: { ja: "通常（並盛）", en: "Regular" }
    },
    {
      id: "large",
      eatInExtra: 150,
      takeoutExtra: 200,
      label: { ja: "大盛り", en: "Large" }
    },
    {
      id: "extra",
      eatInExtra: 300,
      takeoutExtra: 400,
      label: { ja: "特盛", en: "Extra Large" }
    }
  ]
};

window.RESAN_CATEGORIES = [
  { id: "all", label: { ja: "すべて", en: "All" } },
  { id: "lunch", label: { ja: "ランチ", en: "Lunch" } },
  { id: "toast", label: { ja: "トースト", en: "Toast" } },
  { id: "pizza", label: { ja: "ピザ", en: "Pizza" } },
  { id: "night", label: { ja: "夜メニュー", en: "Night" } },
  { id: "coffee", label: { ja: "珈琲", en: "Coffee" } },
  { id: "tea", label: { ja: "紅茶", en: "Tea" } },
  { id: "cocoa", label: { ja: "ココア", en: "Cocoa" } },
  { id: "softdrink", label: { ja: "ソフトドリンク", en: "Soft Drinks" } },
  { id: "float", label: { ja: "フロート・すもも", en: "Floats & Plum" } },
  { id: "dessert", label: { ja: "デザート", en: "Dessert" } },
  { id: "jelly", label: { ja: "コーヒーゼリー", en: "Coffee Jelly" } },
  { id: "cocktail", label: { ja: "カクテル", en: "Cocktails" } },
  { id: "alcohol", label: { ja: "アルコール", en: "Alcohol" } }
];

window.RESAN_SETS = {
  drinkBasePrice: 250,
  drinks: [
    { id: "coffee-ice", label: { ja: "コーヒー（アイス）", en: "Coffee (Iced)" } },
    { id: "coffee-hot", label: { ja: "コーヒー（ホット）", en: "Coffee (Hot)" } },
    { id: "tea-ice", label: { ja: "紅茶（アイス）", en: "Tea (Iced)" } },
    { id: "tea-hot", label: { ja: "紅茶（ホット）", en: "Tea (Hot)" } },
    { id: "orange", label: { ja: "オレンジジュース", en: "Orange Juice" } },
    { id: "greentea", label: { ja: "緑茶", en: "Green Tea" } },
    { id: "oolong", label: { ja: "烏龍茶", en: "Oolong Tea" } },
    { id: "milk-ice", label: { ja: "ミルク（アイス）", en: "Milk (Iced)" } },
    { id: "milk-hot", label: { ja: "ミルク（ホット）", en: "Milk (Hot)" } }
  ],
  drinkUpgrades: [
    {
      id: "none",
      extraPrice: 0,
      label: { ja: "通常セット（+¥250）", en: "Standard (+¥250)" }
    },
    {
      id: "ninas",
      extraPrice: 100,
      label: { ja: "ニナスのフレーバーティーに変更（+¥100）", en: "NINA'S Flavored Tea (+¥100)" }
    },
    {
      id: "no13",
      extraPrice: 350,
      label: { ja: "No13の珈琲豆に変更（+¥350）", en: "No13 Coffee Beans (+¥350)" }
    }
  ],
  desserts: [
    { id: "cream-soda", price: 550, label: { ja: "クリームソーダ", en: "Cream Soda" } },
    { id: "coffee-jelly", price: 500, label: { ja: "コーヒーゼリー", en: "Coffee Jelly" } },
    { id: "coffee-jelly-float", price: 550, label: { ja: "コーヒーゼリーフロート", en: "Coffee Jelly Float" } },
    { id: "pudding-parfait", price: 600, label: { ja: "プリンパフェ", en: "Pudding Parfait" } },
    { id: "pudding-only", price: 500, label: { ja: "プリン単品", en: "Custard Pudding Only" } },
    { id: "banana-parfait", price: 600, label: { ja: "バナナパフェ", en: "Banana Parfait" } }
  ]
};

window.RESAN_ITEMS = [
  // === Lunch Menu（サラダ付き・大盛/特盛可・テイクアウト可）===
  {
    id: "omurice",
    category: "lunch",
    name: { ja: "オムライス", en: "Omurice" },
    description: {
      ja: "バターを使用して炒めたチキンライスをふわふわの卵で包んだ当店の人気メニューです。",
      en: "Butter-sautéed chicken rice wrapped in a fluffy omelet—our popular house favorite."
    },
    price: 850,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: { ja: "人気メニュー", en: "Popular" },
    image: "images/omurice.jpg",
    icon: "omurice",
    soldOut: false
  },
  {
    id: "napolitan",
    category: "lunch",
    name: { ja: "ナポリタン", en: "Napolitan Spaghetti" },
    description: {
      ja: "たっぷりの濃厚ケチャップで炒めた昔ながらのボリューミーなナポリタン。",
      en: "Hearty old-fashioned Japanese ketchup spaghetti stir-fried to rich perfection."
    },
    price: 850,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/napolitan.jpg",
    icon: "napolitan",
    soldOut: false
  },
  {
    id: "curry-napolitan",
    category: "lunch",
    name: { ja: "カレーナポリタン", en: "Curry Napolitan" },
    description: {
      ja: "奥に潜むカレーの風味にいつもとは一味違うナポリタンをお召し上がりください。",
      en: "Our classic Napolitan elevated with a subtle, savory curry twist."
    },
    price: 950,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/curry-pasta.jpg",
    icon: "curry-pasta",
    soldOut: false
  },
  {
    id: "doria",
    category: "lunch",
    name: { ja: "ドリア", en: "Chicken Rice Doria" },
    description: {
      ja: "チキンライスの上にたっぷりのクリームソースと熱々のチーズ。",
      en: "Chicken rice baked with generous creamy white sauce and bubbling melted cheese."
    },
    price: 1100,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/doria.jpg",
    icon: "doria",
    soldOut: false
  },
  {
    id: "seafood-doria",
    category: "lunch",
    name: { ja: "シーフードドリア", en: "Seafood Doria" },
    description: {
      ja: "濃厚なクリームソースにチーズをのせオーブンで焼き上げた一品。魚介の旨味たっぷり！",
      en: "Oven-baked rich cream sauce and cheese packed with savory seafood flavor."
    },
    price: 1200,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/doria.jpg",
    icon: "seafood-doria",
    soldOut: false
  },
  {
    id: "curry-doria",
    category: "lunch",
    name: { ja: "カレードリア", en: "Curry Doria" },
    description: {
      ja: "カレーとチーズの最強タッグで満足度間違いなし。",
      en: "An irresistible baked combination of aromatic curry and melted cheese."
    },
    price: 1300,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/curry-doria.jpg",
    icon: "curry-doria",
    soldOut: false
  },
  {
    id: "ebi-pilaf",
    category: "lunch",
    name: { ja: "エビピラフ", en: "Shrimp Pilaf" },
    description: {
      ja: "たっぷりバターで炒めた風味豊かなピラフです。シンプルな味つけが病みつきに。",
      en: "Fragrant butter-fried shrimp pilaf with an addictive, comforting seasoning."
    },
    price: 750,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/pilaf.jpg",
    icon: "pilaf",
    soldOut: false
  },
  {
    id: "curry-pilaf",
    category: "lunch",
    name: { ja: "カレーピラフ", en: "Curry Pilaf" },
    description: {
      ja: "スパイス好き必見。スパイシーなカレー風味がピラフとマッチした一品。",
      en: "A must for spice lovers—fragrant, spicy curry-flavored pilaf."
    },
    price: 850,
    withSalad: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/curry-pilaf.jpg",
    icon: "curry-pilaf",
    soldOut: false
  },

  // === Toast Menu（サラダ付き）===
  {
    id: "butter-toast",
    category: "toast",
    name: { ja: "バタートースト", en: "Butter Toast" },
    description: {
      ja: "厚切りトーストにとろけるバターをのせた王道の味わい。サラダ付き。",
      en: "Thick toasted bread topped with rich melting butter. Served with salad."
    },
    price: 500,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-butter.jpg",
    icon: "toast-butter",
    soldOut: false
  },
  {
    id: "ham-egg-toast",
    category: "toast",
    name: { ja: "ハムエッグトースト", en: "Ham & Egg Toast" },
    description: {
      ja: "香ばしいトーストにハムと目玉焼きをのせた満足感のある一皿。サラダ付き。",
      en: "Crisp toast topped with savory ham and a sunny-side-up egg. Served with salad."
    },
    price: 650,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-hamegg.jpg",
    icon: "toast-hamegg",
    soldOut: false
  },
  {
    id: "ham-cheese-toast",
    category: "toast",
    name: { ja: "ハムチーズトースト", en: "Ham & Cheese Toast" },
    description: {
      ja: "ハムととろーりチーズの相性抜群なホットトースト。サラダ付き。",
      en: "Warm toast layered with ham and melted cheese. Served with salad."
    },
    price: 600,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-cheese.jpg",
    icon: "toast-cheese",
    soldOut: false
  },
  {
    id: "cinnamon-toast",
    category: "toast",
    name: { ja: "シナモントースト", en: "Cinnamon Toast" },
    description: {
      ja: "香り豊かなシナモンシュガーがじゅわっと染みた甘いトースト。サラダ付き。",
      en: "Fragrant cinnamon sugar melted into crisp thick toast. Served with salad."
    },
    price: 600,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-cinnamon.jpg",
    icon: "toast-cinnamon",
    soldOut: false
  },
  {
    id: "pizza-toast",
    category: "toast",
    name: { ja: "ピザトースト", en: "Pizza Toast" },
    description: {
      ja: "ハム・ピーマン・チーズをたっぷり乗せて焼き上げた喫茶店の定番。サラダ付き。",
      en: "Classic kissaten pizza toast with ham, bell peppers & melted cheese. With salad."
    },
    price: 650,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-pizza.jpg",
    icon: "toast-pizza",
    soldOut: false
  },
  {
    id: "choco-banana-toast",
    category: "toast",
    name: { ja: "チョコバナナトースト", en: "Chocolate Banana Toast" },
    description: {
      ja: "輪切りバナナと濃厚チョコソースをたっぷりかけたデザートトースト。サラダ付き。",
      en: "Sweet dessert toast topped with sliced banana and rich chocolate sauce. With salad."
    },
    price: 650,
    withSalad: true,
    setEligible: true,
    takeoutOk: false,
    badge: null,
    image: "images/toast-choco.jpg",
    icon: "toast-choco",
    soldOut: false
  },

  // === Pizza Menu（TAKEOUT OK!）===
  {
    id: "mix-pizza",
    category: "pizza",
    name: { ja: "ミックスピザ", en: "Mix Pizza" },
    description: {
      ja: "生地から作ったこだわりピザ。野菜とチーズがたっぷりのボリューミーな仕上がり。",
      en: "Handcrafted crust loaded with colorful vegetables and generous melted cheese."
    },
    price: 1500,
    withSalad: false,
    setEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/mix-pizza.jpg",
    icon: "pizza-mix",
    soldOut: false
  },
  {
    id: "honey-cheese-pizza",
    category: "pizza",
    name: { ja: "ハニーチーズピザ", en: "Honey Cheese Pizza" },
    description: {
      ja: "たっぷりのチーズにハチミツとペッパーをかけて召し上がれ♪ お食事にもおやつにも食べたい一品。お酒のお供にも！",
      en: "Rich melted cheese drizzled with honey and black pepper—great as a meal, snack, or with drinks."
    },
    price: 1300,
    withSalad: false,
    setEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/honey-cheese-pizza.jpg",
    icon: "pizza-honey",
    soldOut: false
  },
  {
    id: "curry-pizza",
    category: "pizza",
    name: { ja: "カレーピザ", en: "Curry Pizza" },
    description: {
      ja: "カレー味を追加しさらにソーセージやコーンをトッピング！具沢山で食べ応え充分な一枚に！",
      en: "Savory curry base topped generously with sausage, sweet corn, and cheese."
    },
    price: 1500,
    withSalad: false,
    setEligible: true,
    takeoutOk: true,
    takeoutType: "food",
    badge: null,
    image: "images/curry-pizza.jpg",
    icon: "pizza-curry",
    soldOut: false
  },

  // === 夜メニュー（Night Menu・大盛/特盛可・店内のみ）===
  {
    id: "night-teppan-omurice",
    category: "night",
    name: { ja: "鉄板オムライス", en: "Skillet Omurice (Night)" },
    description: {
      ja: "熱々の鉄板スキレットで提供する夜限定のオムライス。",
      en: "Night-menu sizzling iron skillet omurice with fluffy egg and rich ketchup."
    },
    price: 950,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜・鉄板", en: "Night Skillet" },
    image: "images/teppan-omurice.jpg",
    icon: "omurice",
    soldOut: false
  },
  {
    id: "night-teppan-napolitan",
    category: "night",
    name: { ja: "鉄板ナポリタン", en: "Skillet Napolitan (Night)" },
    description: {
      ja: "鉄板に卵を敷いた、熱々で濃厚な夜限定ナポリタン。",
      en: "Sizzling iron plate Napolitan served over a thin golden egg base."
    },
    price: 950,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜・鉄板", en: "Night Skillet" },
    image: "images/teppan-napolitan.jpg",
    icon: "napolitan",
    soldOut: false
  },
  {
    id: "night-teppan-pilaf",
    category: "night",
    name: { ja: "鉄板エビピラフ", en: "Skillet Shrimp Pilaf (Night)" },
    description: {
      ja: "香ばしく焼き上げた熱々鉄板スタイルのエビピラフ。",
      en: "Fragrant butter shrimp pilaf served sizzling on a hot iron plate."
    },
    price: 850,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜・鉄板", en: "Night Skillet" },
    image: "images/pilaf.jpg",
    icon: "pilaf",
    soldOut: false
  },
  {
    id: "night-teppan-curry-pilaf",
    category: "night",
    name: { ja: "鉄板カレーピラフ", en: "Skillet Curry Pilaf (Night)" },
    description: {
      ja: "スパイスの香りが食欲をそそる熱々鉄板のカレーピラフ。",
      en: "Spiced curry pilaf served sizzling on a hot iron plate."
    },
    price: 950,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜・鉄板", en: "Night Skillet" },
    image: "images/curry-pilaf.jpg",
    icon: "curry-pilaf",
    soldOut: false
  },
  {
    id: "night-doria",
    category: "night",
    name: { ja: "ドリア（夜メニュー）", en: "Chicken Rice Doria (Night)" },
    description: {
      ja: "濃厚クリームソースとチーズをオーブンで焼き上げた夜メニューのドリア。",
      en: "Creamy oven-baked chicken rice doria with bubbling melted cheese."
    },
    price: 1200,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜メニュー", en: "Night Menu" },
    image: "images/doria.jpg",
    icon: "doria",
    soldOut: false
  },
  {
    id: "night-curry-doria",
    category: "night",
    name: { ja: "カレードリア（夜メニュー）", en: "Curry Doria (Night)" },
    description: {
      ja: "スパイシーなカレーととろけるチーズが絡む熱々の夜限定ドリア。",
      en: "Oven-baked curry doria topped with rich melted cheese."
    },
    price: 1400,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜メニュー", en: "Night Menu" },
    image: "images/curry-doria.jpg",
    icon: "curry-doria",
    soldOut: false
  },
  {
    id: "night-seafood-doria",
    category: "night",
    name: { ja: "シーフードドリア（夜メニュー）", en: "Seafood Doria (Night)" },
    description: {
      ja: "魚介の旨味がたっぷり詰まった濃厚クリームのシーフードドリア。",
      en: "Rich creamy seafood doria baked golden with melted cheese."
    },
    price: 1300,
    isNight: true,
    setEligible: true,
    sizeEligible: true,
    takeoutOk: false,
    badge: { ja: "夜メニュー", en: "Night Menu" },
    image: "images/doria.jpg",
    icon: "seafood-doria",
    soldOut: false
  },

  // === 珈琲メニュー（ドリンクテイクアウト可・容器代+¥50）===
  {
    id: "mild-blend",
    category: "coffee",
    name: { ja: "マイルドブレンド（Caravan coffee）", en: "Mild Blend (Caravan coffee)" },
    description: {
      ja: "甘みのあるコク、柔らかな苦み。",
      en: "Mellow richness with gentle sweetness and soft bitterness."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "Caravan", en: "Caravan" },
    image: "images/coffee-cup.jpg",
    icon: "coffee",
    soldOut: false
  },
  {
    id: "golden-camel",
    category: "coffee",
    name: { ja: "ゴールデンキャメル（Caravan coffee）", en: "Golden Camel (Caravan coffee)" },
    description: {
      ja: "豊かな香り深いコクと甘み。",
      en: "Rich aroma with deep body and natural sweetness."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "Caravan", en: "Caravan" },
    image: "images/coffee-cup.jpg",
    icon: "coffee",
    soldOut: false
  },
  {
    id: "casablanca",
    category: "coffee",
    name: { ja: "カサブランカ（Caravan coffee）", en: "Casablanca (Caravan coffee)" },
    description: {
      ja: "チョコレートのような甘み、プラムのような酸味。",
      en: "Chocolate-like sweetness balanced with plum-like acidity."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "Caravan", en: "Caravan" },
    image: "images/coffee-cup.jpg",
    icon: "coffee",
    soldOut: false
  },
  {
    id: "no13-brazil",
    category: "coffee",
    name: { ja: "No.13 ブラジル", en: "No.13 Brazil" },
    description: {
      ja: "SPECIALTY COFFEE BEANS No.13。フルーティーな味わいとさわやかな苦み。",
      en: "Specialty Coffee Beans No.13. Fruity notes with crisp, refreshing bitterness."
    },
    price: 700,
    temps: ["hot", "ice"],
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "No.13 スペシャルティ", en: "No.13 Specialty" },
    image: "images/coffee-cup.jpg",
    icon: "coffee",
    soldOut: false
  },
  {
    id: "no13-cafe-latte",
    category: "coffee",
    name: { ja: "No.13 カフェラテ", en: "No.13 Café Latte" },
    description: {
      ja: "SPECIALTY COFFEE BEANS No.13 を使用した香り豊かなカフェラテ。",
      en: "Aromatic café latte crafted with Specialty Coffee Beans No.13."
    },
    price: 700,
    temps: ["hot", "ice"],
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "No.13 スペシャルティ", en: "No.13 Specialty" },
    image: "images/coffee-cup.jpg",
    icon: "latte",
    soldOut: false
  },
  {
    id: "no13-coffee-float",
    category: "coffee",
    name: { ja: "No.13 コーヒーフロート", en: "No.13 Coffee Float" },
    description: {
      ja: "SPECIALTY COFFEE BEANS No.13 のアイスコーヒーにバニラアイスを浮かべました。",
      en: "Iced Specialty Coffee No.13 topped with a scoop of vanilla ice cream."
    },
    price: 850,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "No.13 スペシャルティ", en: "No.13 Specialty" },
    icon: "coffee-jelly-float",
    soldOut: false
  },
  {
    id: "no13-beans",
    category: "coffee",
    name: { ja: "No.13 珈琲豆（100g販売）", en: "No.13 Coffee Beans (100g)" },
    description: {
      ja: "ご自宅でも楽しめる No.13 の珈琲豆（100g）を販売しています。",
      en: "Take home 100g of our Specialty Coffee Beans No.13."
    },
    price: 1300,
    takeoutOk: false,
    badge: { ja: "豆販売 100g", en: "Beans 100g" },
    image: "images/coffee-beans.jpg",
    icon: "coffee",
    soldOut: false
  },

  // === 紅茶メニュー（NINA'S PARIS・店内のみ）===
  {
    id: "ninas-earl-grey",
    category: "tea",
    name: { ja: "アールグレイ（NINA'S PARIS）", en: "Earl Grey (NINA'S PARIS)" },
    description: {
      ja: "ベルガモットの香りの紅茶。カップ（1杯 ¥600）／ポット（2杯 ¥800）をお選びいただけます。",
      en: "Classic black tea scented with bergamot. Cup ¥600 / Pot (2 cups) ¥800."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },
  {
    id: "ninas-marie-antoinette",
    category: "tea",
    name: { ja: "マリーアントワネット（NINA'S PARIS）", en: "Marie-Antoinette (NINA'S PARIS)" },
    description: {
      ja: "りんごとバニラのフレーバーティー。",
      en: "Flavored black tea with apple and sweet vanilla notes."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },
  {
    id: "ninas-the-des-anges",
    category: "tea",
    name: { ja: "テデアンジュ（NINA'S PARIS）", en: "Thé des Anges (NINA'S PARIS)" },
    description: {
      ja: "イチゴとバニラの甘い香りのフレーバーティー。",
      en: "Sweetly aromatic flavored tea with strawberry and vanilla."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },
  {
    id: "ninas-versailles-rose",
    category: "tea",
    name: { ja: "ヴェルサイユローズ（NINA'S PARIS）", en: "Versailles Rose (NINA'S PARIS)" },
    description: {
      ja: "ローズとグレープフルーツの香りのフレーバーティー。",
      en: "Elegant floral flavored tea blending rose and grapefruit."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },
  {
    id: "ninas-ma-passion",
    category: "tea",
    name: { ja: "マ・パッション（NINA'S PARIS）", en: "Ma Passion (NINA'S PARIS)" },
    description: {
      ja: "ひまわりと矢車菊の花びらを散りばめた、パッションフルーツの香りのフレーバーティー。",
      en: "Passionfruit flavored tea scattered with sunflower and cornflower petals."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },
  {
    id: "ninas-eve",
    category: "tea",
    name: { ja: "イヴ（NINA'S PARIS）", en: "Ève (NINA'S PARIS)" },
    description: {
      ja: "リンゴ・アプリコット・ピーチ・バニラの香りのフルーティーなフレーバーティー。",
      en: "Fruity flavored tea with apple, apricot, peach, and vanilla."
    },
    price: 600,
    variants: [
      { id: "cup", price: 600, label: { ja: "1杯 カップ（¥600）", en: "Cup (¥600)" } },
      { id: "pot", price: 800, label: { ja: "2杯 ポット（¥800）", en: "Pot 2 cups (¥800)" } }
    ],
    takeoutOk: false,
    badge: { ja: "NINA'S PARIS", en: "NINA'S PARIS" },
    image: "images/ninas-tea.jpg",
    icon: "tea",
    soldOut: false
  },

  // === ココアメニュー（店内のみ）===
  {
    id: "hot-cocoa",
    category: "cocoa",
    name: { ja: "ホットココア", en: "Hot Cocoa" },
    description: {
      ja: "濃厚なココアにホイップクリームをたっぷり絞った、心温まる一杯。",
      en: "Rich, velvety hot cocoa topped generously with whipped cream."
    },
    price: null,
    takeoutOk: false,
    badge: { ja: "HOT", en: "HOT" },
    image: "images/hot-cocoa.jpg",
    icon: "coffee",
    soldOut: false
  },
  {
    id: "ice-cocoa",
    category: "cocoa",
    name: { ja: "アイスココア", en: "Iced Cocoa" },
    description: {
      ja: "冷たいコクのあるココアにふわふわのホイップクリームとココアパウダーを添えました。",
      en: "Chilled rich cocoa crowned with whipped cream and cocoa powder."
    },
    price: null,
    takeoutOk: false,
    badge: { ja: "ICE", en: "ICE" },
    image: "images/ice-cocoa.jpg",
    icon: "coffee",
    soldOut: false
  },

  // === ソフトドリンク（テイクアウトOK・容器代+¥50）===
  {
    id: "sd-coffee-float",
    category: "softdrink",
    name: { ja: "コーヒーフロート", en: "Coffee Float" },
    description: {
      ja: "アイスコーヒーにバニラアイスを浮かべた定番フロート。",
      en: "Chilled iced coffee topped with vanilla ice cream."
    },
    price: 680,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "coffee-float",
    soldOut: false
  },
  {
    id: "sd-cola-float",
    category: "softdrink",
    name: { ja: "コーラフロート", en: "Cola Float" },
    description: {
      ja: "しゅわっと爽快なコーラにバニラアイスをのせたフロート。",
      en: "Classic cola topped with a scoop of vanilla ice cream."
    },
    price: 680,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "cola-float",
    soldOut: false
  },
  {
    id: "sd-iced-coffee",
    category: "softdrink",
    name: { ja: "アイスコーヒー", en: "Iced Coffee" },
    description: {
      ja: "すっきりとした味わいのアイスコーヒー。",
      en: "Crisp, refreshing iced coffee."
    },
    price: 550,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "iced-coffee",
    soldOut: false
  },
  {
    id: "sd-ninas-iced-tea",
    category: "softdrink",
    name: { ja: "NINASアイスティー", en: "NINA'S Iced Tea" },
    description: {
      ja: "NINA'S の香り豊かなアイスティー。",
      en: "Aromatic chilled NINA'S iced tea."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "iced-tea",
    soldOut: false
  },
  {
    id: "sd-cola",
    category: "softdrink",
    name: { ja: "コーラ", en: "Cola" },
    description: {
      ja: "冷たい炭酸のコーラ。",
      en: "Chilled sparkling cola."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "cola",
    soldOut: false
  },
  {
    id: "sd-ginger-ale",
    category: "softdrink",
    name: { ja: "ジンジャーエール", en: "Ginger Ale" },
    description: {
      ja: "爽やかな喉ごしのジンジャーエール。",
      en: "Refreshing sparkling ginger ale."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "ginger-ale",
    soldOut: false
  },
  {
    id: "sd-lemon-squash",
    category: "softdrink",
    name: { ja: "レモンスカッシュ", en: "Lemon Squash" },
    description: {
      ja: "レモンの酸味と炭酸が爽やかなレモンスカッシュ。",
      en: "Zesty sparkling lemon squash."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "lemon-squash",
    soldOut: false
  },
  {
    id: "sd-melon-soda",
    category: "softdrink",
    name: { ja: "メロンソーダ", en: "Melon Soda" },
    description: {
      ja: "鮮やかな緑が懐かしいメロンソーダ。",
      en: "Retro bright green sparkling melon soda."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "melon-soda",
    soldOut: false
  },
  {
    id: "sd-orange-juice",
    category: "softdrink",
    name: { ja: "オレンジジュース", en: "Orange Juice" },
    description: {
      ja: "フルーティーで飲みやすいオレンジジュース。",
      en: "Refreshing orange juice."
    },
    price: 500,
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "orange-juice",
    soldOut: false
  },
  {
    id: "sd-oolong-green-tea",
    category: "softdrink",
    name: { ja: "烏龍茶／緑茶", en: "Oolong Tea / Green Tea" },
    description: {
      ja: "烏龍茶または緑茶をお選びいただけます。",
      en: "Choose Oolong Tea or Green Tea."
    },
    price: 500,
    variants: [
      { id: "oolong", price: 500, label: { ja: "烏龍茶", en: "Oolong Tea" } },
      { id: "greentea", price: 500, label: { ja: "緑茶", en: "Green Tea" } }
    ],
    takeoutOk: true,
    takeoutType: "drink",
    badge: null,
    icon: "oolong-green",
    soldOut: false
  },

  // === フロート・すももドリンク（ノンアル3品テイクアウト可）===
  {
    id: "cream-soda-5colors",
    category: "float",
    name: { ja: "クリームソーダ（5色）", en: "Colorful Cream Soda (5 Colors)" },
    description: {
      ja: "赤・黄・緑・青・紫の5色から選べる Re:San 名物のクリームソーダ。",
      en: "Signature Re:San cream soda available in Red, Yellow, Green, Blue, or Purple."
    },
    price: 680,
    variants: [
      { id: "red", price: 680, label: { ja: "赤", en: "Red" } },
      { id: "yellow", price: 680, label: { ja: "黄", en: "Yellow" } },
      { id: "green", price: 680, label: { ja: "緑", en: "Green" } },
      { id: "blue", price: 680, label: { ja: "青", en: "Blue" } },
      { id: "purple", price: 680, label: { ja: "紫", en: "Purple" } }
    ],
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "赤・黄・緑・青・紫", en: "5 Colors" },
    image: "images/cream-soda.jpg",
    icon: "cream-soda",
    soldOut: false
  },
  {
    id: "sumomo-cream-soda",
    category: "float",
    name: { ja: "すもものクリームソーダ", en: "Plum Cream Soda" },
    description: {
      ja: "すももをシロップに漬け込んだ、優しい甘酸っぱさと爽やかな味わいのクリームソーダ。",
      en: "Sweet-tart house-pickled plum syrup cream soda topped with ice cream."
    },
    price: null,
    hidePriceLabel: true,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "すもも", en: "Plum" },
    image: "images/sumomo-cream-soda.jpg",
    icon: "cream-soda",
    soldOut: false
  },
  {
    id: "sumomo-soda",
    category: "float",
    name: { ja: "すももソーダ", en: "Plum Soda" },
    description: {
      ja: "すももの香りに包まれて、ほっとひと息つける爽やかな炭酸ドリンク。",
      en: "Refreshing sparkling plum soda made with pickled plum syrup."
    },
    price: null,
    hidePriceLabel: true,
    takeoutOk: true,
    takeoutType: "drink",
    badge: { ja: "すもも", en: "Plum" },
    image: "images/sumomo-soda.jpg",
    icon: "cream-soda",
    soldOut: false
  },
  {
    id: "sumomo-sour",
    category: "float",
    name: { ja: "すももサワー", en: "Plum Sour (Alcoholic)" },
    description: {
      ja: "シロップ漬けのすももを使った爽やかなサワー。※こちらはお酒になります。",
      en: "Refreshing pickled plum alcoholic sour (for guests 20+)."
    },
    price: null,
    hidePriceLabel: true,
    isAlcohol: true,
    takeoutOk: false,
    badge: { ja: "お酒・すもも", en: "Alcohol / Plum" },
    image: "images/sumomo-sour.jpg",
    icon: "cocktail",
    soldOut: false
  },

  // === Dessert Menu ===
  {
    id: "pudding-parfait",
    category: "dessert",
    name: { ja: "プリンパフェ", en: "Pudding Parfait" },
    description: {
      ja: "プリンの下は手作りクッキーとほろ苦いカラメル。クッキーとカラメルを絡めながら最後まで美味しいパフェ。",
      en: "Custard pudding layered over handmade cookies and bittersweet caramel sauce."
    },
    price: 750,
    variants: [
      { id: "parfait", price: 750, label: { ja: "プリンパフェ（¥750）", en: "Pudding Parfait (¥750)" } },
      { id: "pudding-only", price: 600, label: { ja: "プリンのみ（¥600）", en: "Pudding Only (¥600)" } }
    ],
    badge: { ja: "プリンのみ ¥600", en: "Pudding Only ¥600" },
    image: "images/pudding-parfait.jpg",
    icon: "pudding-parfait",
    soldOut: false
  },
  {
    id: "choco-parfait",
    category: "dessert",
    name: { ja: "チョコレートパフェ", en: "Chocolate Parfait" },
    description: {
      ja: "濃厚なチョコアイスにバナナ、生クリーム、チョコソースをたっぷりかけたパフェ。",
      en: "Rich chocolate ice cream topped with banana, whipped cream, and chocolate sauce."
    },
    price: 800,
    badge: null,
    image: "images/choco-parfait.jpg",
    icon: "choco-parfait",
    soldOut: false
  },
  {
    id: "banana-parfait",
    category: "dessert",
    name: { ja: "バナナパフェ", en: "Banana Parfait" },
    description: {
      ja: "バナナ好きにはたまらない！！ 一本丸ごと使用したそのままバナナのパフェ。",
      en: "A whole fresh banana packed into a classic parfait—irresistible for banana lovers!"
    },
    price: 750,
    badge: null,
    image: "images/banana-parfait.jpg",
    icon: "banana-parfait",
    soldOut: false
  },
  {
    id: "ice-cream-set",
    category: "dessert",
    name: { ja: "アイスクリーム（2個セット）", en: "Ice Cream (2 Scoops)" },
    description: {
      ja: "ウエハース添えの2個セット。お好きな組み合わせをお選びいただけます。",
      en: "Two scoops served with a crisp wafer. Choose your favorite combination."
    },
    price: 550,
    variants: [
      { id: "vanilla-choco", price: 550, label: { ja: "バニラ・チョコ", en: "Vanilla & Chocolate" } },
      { id: "choco-2", price: 550, label: { ja: "チョコ2個", en: "2 Chocolate Scoops" } },
      { id: "vanilla-2", price: 550, label: { ja: "バニラ2個", en: "2 Vanilla Scoops" } }
    ],
    badge: null,
    image: "images/ice-cream.jpg",
    icon: "ice-cream",
    soldOut: false
  },

  // === Coffee Jelly ===
  {
    id: "coffee-jelly",
    category: "jelly",
    name: { ja: "コーヒーゼリー", en: "Coffee Jelly" },
    description: {
      ja: "香り高い深煎りコーヒーゼリーにふんわりホイップクリームをたっぷり添えた自家製スイーツ。",
      en: "Aromatic coffee jelly topped generously with softly whipped cream."
    },
    price: 600,
    badge: null,
    image: "images/coffee-jelly.jpg",
    icon: "coffee-jelly",
    soldOut: false
  },
  {
    id: "coffee-jelly-float",
    category: "jelly",
    name: { ja: "コーヒーゼリーフロート", en: "Coffee Jelly Float" },
    description: {
      ja: "ほろ苦いコーヒーゼリーに濃厚バニラアイスをのせた贅沢なフロート。",
      en: "Bittersweet coffee jelly crowned with a scoop of rich vanilla ice cream."
    },
    price: 680,
    badge: { ja: "おすすめ", en: "Recommended" },
    image: "images/coffee-jelly-float.jpg",
    icon: "coffee-jelly-float",
    soldOut: false
  },

  // === Cocktail Menu ===
  {
    id: "cocktail-benini",
    category: "cocktail",
    name: { ja: "ベニーニ", en: "Benini" },
    description: {
      ja: "バナナとバニラアイス、ダークラムのカクテル。",
      en: "Creamy cocktail of fresh banana, vanilla ice cream, and dark rum."
    },
    price: 950,
    isAlcohol: true,
    badge: { ja: "カクテル", en: "Cocktail" },
    image: "images/benini.jpg",
    icon: "cocktail",
    soldOut: false
  },
  {
    id: "cocktail-frozen-mango",
    category: "cocktail",
    name: { ja: "フローズンマンゴー", en: "Frozen Mango" },
    description: {
      ja: "フローズンマンゴーと紅茶、白ワインのフローズンカクテル。",
      en: "Refreshing frozen cocktail of mango, black tea, and white wine."
    },
    price: 950,
    isAlcohol: true,
    badge: { ja: "フローズン", en: "Frozen" },
    image: "images/frozen-mango.jpg",
    icon: "cocktail",
    soldOut: false
  },
  {
    id: "cocktail-unjour",
    category: "cocktail",
    name: { ja: "アンジュール", en: "Un Jour" },
    description: {
      ja: "苺とバニラアイス、白ワインのフローズンカクテル。",
      en: "Frozen cocktail blending sweet strawberries, vanilla ice cream, and white wine."
    },
    price: 950,
    isAlcohol: true,
    badge: { ja: "フローズン", en: "Frozen" },
    image: "images/unjour.jpg",
    icon: "cocktail",
    soldOut: false
  },
  {
    id: "cocktail-dessert",
    category: "cocktail",
    name: { ja: "デザートカクテル", en: "Dessert Cocktail" },
    description: {
      ja: "コーヒーとバニラアイス、ラム酒のカクテル。",
      en: "Rich dessert cocktail combining coffee, vanilla ice cream, and rum."
    },
    price: 850,
    isAlcohol: true,
    badge: { ja: "カクテル", en: "Cocktail" },
    image: "images/dessert-cocktail.jpg",
    icon: "cocktail",
    soldOut: false
  },
  {
    id: "cocktail-cafe-tropicana",
    category: "cocktail",
    name: { ja: "カフェトロピカーナ", en: "Café Tropicana" },
    description: {
      ja: "コーヒー、ラム酒と炭酸のすっきりしたカクテル。",
      en: "Crisp sparkling cocktail of coffee, rum, and soda."
    },
    price: 850,
    isAlcohol: true,
    badge: { ja: "カクテル", en: "Cocktail" },
    image: "images/cafe-tropicana.jpg",
    icon: "cocktail",
    soldOut: false
  },

  // === アルコールメニュー（Drink Menu）===
  {
    id: "draft-beer",
    category: "alcohol",
    name: { ja: "生ビール", en: "Draft Beer" },
    description: {
      ja: "よく冷えたグラスで提供する生ビール。",
      en: "Chilled draft beer."
    },
    price: 600,
    isAlcohol: true,
    badge: { ja: "Beer", en: "Beer" },
    image: "images/beer.jpg",
    icon: "beer",
    soldOut: false
  },
  {
    id: "yokosuka-beer",
    category: "alcohol",
    name: { ja: "横須賀ビール", en: "Yokosuka Craft Beer" },
    description: {
      ja: "ヨコスカアイピーエー／ヨコスカゴールド／ヨコスカヴァイツェンの3種類（各¥880）。",
      en: "Local craft beers: Yokosuka IPA, Yokosuka Gold, or Yokosuka Weizen (¥880 each)."
    },
    price: 880,
    isAlcohol: true,
    variants: [
      { id: "ipa", price: 880, label: { ja: "ヨコスカアイピーエー", en: "Yokosuka IPA" } },
      { id: "gold", price: 880, label: { ja: "ヨコスカゴールド", en: "Yokosuka Gold" } },
      { id: "weizen", price: 880, label: { ja: "ヨコスカヴァイツェン", en: "Yokosuka Weizen" } }
    ],
    badge: { ja: "Craft Beer", en: "Craft Beer" },
    image: "images/beer.jpg",
    icon: "beer",
    soldOut: false
  },
  {
    id: "imo-shochu",
    category: "alcohol",
    name: { ja: "芋焼酎", en: "Sweet Potato Shochu" },
    description: {
      ja: "ロック・水割り・お湯割りからお選びいただけます。",
      en: "Served on the rocks, with water, or with hot water."
    },
    price: 550,
    isAlcohol: true,
    variants: [
      { id: "rock", price: 550, label: { ja: "ロック", en: "On the rocks" } },
      { id: "mizuwari", price: 550, label: { ja: "水割り", en: "With water" } },
      { id: "oyuwari", price: 550, label: { ja: "お湯割り", en: "With hot water" } }
    ],
    badge: { ja: "Shochu", en: "Shochu" },
    icon: "shochu",
    soldOut: false
  },
  {
    id: "mugi-shochu",
    category: "alcohol",
    name: { ja: "麦焼酎", en: "Barley Shochu" },
    description: {
      ja: "ロック・水割り・お湯割りからお選びいただけます。",
      en: "Served on the rocks, with water, or with hot water."
    },
    price: 550,
    isAlcohol: true,
    variants: [
      { id: "rock", price: 550, label: { ja: "ロック", en: "On the rocks" } },
      { id: "mizuwari", price: 550, label: { ja: "水割り", en: "With water" } },
      { id: "oyuwari", price: 550, label: { ja: "お湯割り", en: "With hot water" } }
    ],
    badge: { ja: "Shochu", en: "Shochu" },
    icon: "shochu",
    soldOut: false
  },
  {
    id: "ochawari",
    category: "alcohol",
    name: { ja: "お茶割", en: "Green Tea High (Shochu)" },
    description: {
      ja: "すっきりとした緑茶割り。",
      en: "Refreshing shochu mixed with green tea."
    },
    price: 550,
    isAlcohol: true,
    badge: { ja: "Shochu", en: "Shochu" },
    icon: "shochu",
    soldOut: false
  },
  {
    id: "oolong-high",
    category: "alcohol",
    name: { ja: "ウーロンハイ", en: "Oolong High (Shochu)" },
    description: {
      ja: "お食事とも相性の良いウーロン茶割り。",
      en: "Smooth shochu mixed with oolong tea."
    },
    price: 550,
    isAlcohol: true,
    badge: { ja: "Shochu", en: "Shochu" },
    icon: "shochu",
    soldOut: false
  },
  {
    id: "hoppy",
    category: "alcohol",
    name: { ja: "ホッピー（セット／中／外）", en: "Hoppy (Set / Naka / Soto)" },
    description: {
      ja: "ホッピー ¥600／中（焼酎）¥400／外（ホッピー瓶）¥300。",
      en: "Hoppy set ¥600 / Naka (shochu refill) ¥400 / Soto (mixer) ¥300."
    },
    price: 600,
    isAlcohol: true,
    variants: [
      { id: "set", price: 600, label: { ja: "ホッピー（¥600）", en: "Hoppy Set (¥600)" } },
      { id: "naka", price: 400, label: { ja: "中（¥400）", en: "Naka / Shochu (¥400)" } },
      { id: "soto", price: 300, label: { ja: "外（¥300）", en: "Soto / Mixer (¥300)" } }
    ],
    badge: { ja: "Hoppy", en: "Hoppy" },
    icon: "beer",
    soldOut: false
  },
  {
    id: "highball",
    category: "alcohol",
    name: { ja: "ブラックニッカ ハイボール", en: "Black Nikka Highball" },
    description: {
      ja: "爽快な炭酸のブラックニッカハイボール。",
      en: "Crisp whisky highball with Black Nikka."
    },
    price: 600,
    isAlcohol: true,
    badge: { ja: "Highball", en: "Highball" },
    icon: "highball",
    soldOut: false
  },
  {
    id: "kachiwari-wine",
    category: "alcohol",
    name: { ja: "かち割りワイン（赤・白）", en: "Iced Glass Wine (Red / White)" },
    description: {
      ja: "氷入りで気軽に楽しめるかち割りワイン（赤・白 各¥750）。",
      en: "Chilled wine served over ice (Red or White, ¥750 each)."
    },
    price: 750,
    isAlcohol: true,
    variants: [
      { id: "red", price: 750, label: { ja: "赤", en: "Red" } },
      { id: "white", price: 750, label: { ja: "白", en: "White" } }
    ],
    badge: { ja: "Wine", en: "Wine" },
    image: "images/wine.jpg",
    icon: "wine",
    soldOut: false
  },
  {
    id: "moet-nectar",
    category: "alcohol",
    name: { ja: "MOETネクター（スパークリング）", en: "Moët Nectar Impérial" },
    description: {
      ja: "特別な夜におすすめのスパークリングボトル。",
      en: "Sparkling Champagne bottle for special occasions."
    },
    price: 20000,
    isAlcohol: true,
    badge: { ja: "Sparkling", en: "Sparkling" },
    icon: "wine",
    soldOut: false
  },
  {
    id: "bottle-keep",
    category: "alcohol",
    name: { ja: "ボトル各種（ウイスキー・焼酎）", en: "Bottles (Whisky & Shochu)" },
    description: {
      ja: "ウイスキー ¥3,600／いいちこ ¥3,000／黒霧島 ¥3,000／吉四六 ¥6,000。",
      en: "Whisky ¥3,600 / Iichiko ¥3,000 / Kurokirishima ¥3,000 / Kitchomu ¥6,000."
    },
    price: 3000,
    isAlcohol: true,
    variants: [
      { id: "iichiko", price: 3000, label: { ja: "いいちこ（¥3,000）", en: "Iichiko (¥3,000)" } },
      { id: "kurokirishima", price: 3000, label: { ja: "黒霧島（¥3,000）", en: "Kurokirishima (¥3,000)" } },
      { id: "whisky", price: 3600, label: { ja: "ウイスキー（¥3,600）", en: "Whisky (¥3,600)" } },
      { id: "kitchomu", price: 6000, label: { ja: "吉四六（¥6,000）", en: "Kitchomu (¥6,000)" } }
    ],
    badge: { ja: "Bottle", en: "Bottle" },
    icon: "bottle",
    soldOut: false
  },
  {
    id: "bottle-set",
    category: "alcohol",
    name: { ja: "割り材セット（氷付き 各¥500）", en: "Mixer Set w/ Ice (¥500 each)" },
    description: {
      ja: "ボトル用割り材：水・お茶・烏龍茶・炭酸からお選びいただけます（氷付き）。",
      en: "Mixers for bottles (with ice): Water, Green Tea, Oolong Tea, or Soda."
    },
    price: 500,
    isAlcohol: false,
    variants: [
      { id: "water", price: 500, label: { ja: "水（氷付き）", en: "Water w/ Ice" } },
      { id: "tea", price: 500, label: { ja: "お茶（氷付き）", en: "Green Tea w/ Ice" } },
      { id: "oolong", price: 500, label: { ja: "烏龍茶（氷付き）", en: "Oolong Tea w/ Ice" } },
      { id: "soda", price: 500, label: { ja: "炭酸（氷付き）", en: "Soda w/ Ice" } }
    ],
    badge: { ja: "Set（氷付き）", en: "Set w/ Ice" },
    icon: "shochu",
    soldOut: false
  }
];
