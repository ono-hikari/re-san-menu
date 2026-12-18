/**
 * Re:San モバイルメニュー データファイル
 * --------------------------------------------------
 * アップロードされた5枚のメニュー表（Lunch / Toast / Pizza / Dessert / Coffee Jelly）
 * の内容をもとに構成しています。
 * 価格変更や売り切れ（soldOut: true）はこのファイルを編集してください。
 */

window.RESAN_CONFIG = {
  shopName: {
    ja: "Re:San",
    en: "Re:San"
  },
  subtitle: {
    ja: "カフェ＆喫茶メニュー",
    en: "Cafe & Kissaten Menu"
  },
  // 店舗情報（必要に応じて true にして設定してください）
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
    ja: "ランチ・トーストメニューはすべてサラダ付きです。セットドリンク・セットデザートもお選びいただけます。",
    en: "All Lunch & Toast items include a salad and are eligible for Drink & Dessert Sets."
  },
  featuredItemId: "omurice"
};

window.RESAN_CATEGORIES = [
  { id: "all", label: { ja: "すべて", en: "All" } },
  { id: "lunch", label: { ja: "ランチ", en: "Lunch" } },
  { id: "toast", label: { ja: "トースト", en: "Toast" } },
  { id: "pizza", label: { ja: "ピザ", en: "Pizza" } },
  { id: "dessert", label: { ja: "デザート", en: "Dessert" } },
  { id: "jelly", label: { ja: "コーヒーゼリー", en: "Coffee Jelly" } }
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
  // === Lunch Menu（サラダ付き）===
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
    takeoutOk: false,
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
    takeoutOk: false,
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
    takeoutOk: false,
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
    takeoutOk: false,
    badge: null,
    image: "images/seafood-doria.jpg",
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
    takeoutOk: false,
    badge: null,
    image: "images/doria.jpg",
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
    takeoutOk: false,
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
    takeoutOk: false,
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
    setEligible: false,
    takeoutOk: true,
    badge: { ja: "TAKEOUT OK!", en: "TAKEOUT OK!" },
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
    setEligible: false,
    takeoutOk: true,
    badge: { ja: "TAKEOUT OK!", en: "TAKEOUT OK!" },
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
    setEligible: false,
    takeoutOk: true,
    badge: { ja: "TAKEOUT OK!", en: "TAKEOUT OK!" },
    image: "images/curry-pizza.jpg",
    icon: "pizza-curry",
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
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
    withSalad: false,
    setEligible: false,
    takeoutOk: false,
    badge: { ja: "おすすめ", en: "Recommended" },
    image: "images/coffee-jelly-float.jpg",
    icon: "coffee-jelly-float",
    soldOut: false
  }
];
