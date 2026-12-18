(function () {
  "use strict";

  const CONFIG = window.RESAN_CONFIG;
  const CATEGORIES = window.RESAN_CATEGORIES;
  const SETS = window.RESAN_SETS;
  const ITEMS = window.RESAN_ITEMS;

  const UI_TEXT = {
    ja: {
      kicker: "MOBILE MENU",
      featuredLabel: "当店人気メニュー",
      featuredCta: "セットも選べる →",
      filterAll: "すべて",
      filterSet: "☕ セット対象",
      filterSalad: "🥗 サラダ付き",
      filterTakeout: "🥡 TAKEOUT OK",
      saladBadge: "サラダ付き",
      takeoutBadge: "TAKEOUT OK!",
      quickAdd: "+ メモ",
      soldOut: "本日完売",
      itemCountSuffix: "品",
      emptyText: "条件に合うメニューが見つかりませんでした。",
      resetFilter: "絞り込みを解除",
      setGuideKicker: "＼ ご一緒にいかがですか ／",
      setGuideTitle: "ランチ・トースト お得なセット",
      setGuideNote: "※ランチ・トースト各商品を開くと、そのままセットを追加できます。",
      drinkSetHeading: "ドリンクセット",
      drinkUpgrade1: "+100円でニナスのフレーバーティーに変更",
      drinkUpgrade2: "+350円でNo13の珈琲豆に変更",
      dessertSetHeading: "デザートセット",
      dessertSetBadge: "セット価格",
      wifiTitle: "店内 Free Wi-Fi",
      memoBarLabel: "注文メモを見る",
      memoBarSub: "スタッフに見せてそのままご注文できます",
      variantOptionLabel: "内容をお選びください",
      takeoutOptionLabel: "ご利用方法",
      eatIn: "店内で食べる",
      takeout: "テイクアウト",
      drinkSetLabel: "ドリンクセット（+¥250・任意）",
      drinkNone: "付けない",
      drinkUpgradeLabel: "珈琲・紅茶のグレードアップ（任意）",
      dessertSetLabel: "デザートセット（ご一緒に・任意）",
      dessertNone: "付けない",
      addToMemoPrefix: "注文メモに追加",
      memoSheetTitle: "ご注文メモ",
      memoSheetHint: "こちらの画面をスタッフにお見せいただくか、口頭でお伝えください。",
      memoTotalLabel: "合計",
      clearMemo: "メモを空にする",
      doneMemo: "メニューに戻る",
      addedToast: "をメモに追加しました",
      memoEmpty: "まだメモに商品がありません。",
      drinkSetTag: "ドリンクセット",
      dessertSetTag: "デザートセット"
    },
    en: {
      kicker: "MOBILE MENU",
      featuredLabel: "House Favorite",
      featuredCta: "Add Drink/Dessert Set →",
      filterAll: "All",
      filterSet: "☕ Set Eligible",
      filterSalad: "🥗 With Salad",
      filterTakeout: "🥡 TAKEOUT OK",
      saladBadge: "With Salad",
      takeoutBadge: "TAKEOUT OK!",
      quickAdd: "+ Memo",
      soldOut: "Sold Out",
      itemCountSuffix: "items",
      emptyText: "No items match your current filter.",
      resetFilter: "Reset filters",
      setGuideKicker: "Pair with your meal",
      setGuideTitle: "Lunch & Toast Set Options",
      setGuideNote: "Tap any Lunch or Toast item to attach Drink & Dessert sets.",
      drinkSetHeading: "Drink Set",
      drinkUpgrade1: "+¥100 upgrade to NINA'S Flavored Tea",
      drinkUpgrade2: "+¥350 upgrade to No13 Coffee Beans",
      dessertSetHeading: "Dessert Set",
      dessertSetBadge: "Set Price",
      wifiTitle: "Free Wi-Fi",
      memoBarLabel: "View Order Memo",
      memoBarSub: "Show this screen to our staff to order",
      variantOptionLabel: "Choose option",
      takeoutOptionLabel: "Dining preference",
      eatIn: "Dine-in",
      takeout: "Takeout",
      drinkSetLabel: "Drink Set (+¥250, optional)",
      drinkNone: "None",
      drinkUpgradeLabel: "Drink upgrade (optional)",
      dessertSetLabel: "Dessert Set (optional)",
      dessertNone: "None",
      addToMemoPrefix: "Add to Memo",
      memoSheetTitle: "Order Memo",
      memoSheetHint: "Please show this screen to our staff or place your order verbally.",
      memoTotalLabel: "Total",
      clearMemo: "Clear Memo",
      doneMemo: "Back to Menu",
      addedToast: "added to memo",
      memoEmpty: "Your order memo is empty.",
      drinkSetTag: "Drink Set",
      dessertSetTag: "Dessert Set"
    }
  };

  // アップロード画像メニューの各料理に対応したレトロSVGイラスト
  const ICONS = {
    omurice: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="43" rx="25" ry="12" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M18 27C22 21 38 20 45 26" stroke="#5E8C4A" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="32" cy="39" rx="18" ry="9.5" fill="#F4C446" stroke="#8C591E" stroke-width="2"/>
      <path d="M25 34C29 31 35 32 39 36C37 41 28 42 25 34Z" fill="#C93126"/>
    </svg>`,
    napolitan: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="39" rx="23" ry="13" fill="#C9C5BE" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="38" rx="18" ry="9.5" fill="#D94B27"/>
      <path d="M19 37C24 32 29 41 34 36C39 31 43 40 46 36" stroke="#F6A24C" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="26" cy="35" r="2.2" fill="#3E7A40"/><circle cx="38" cy="35" r="2.2" fill="#A62B1E"/>
    </svg>`,
    "curry-pasta": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="39" rx="23" ry="13" fill="#C9C5BE" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="38" rx="18" ry="9.5" fill="#B56A20"/>
      <path d="M19 37C24 32 29 41 34 36C39 31 43 40 46 36" stroke="#E5A948" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="27" cy="35" r="2.2" fill="#3E7A40"/><circle cx="37" cy="36" r="2" fill="#7D3516"/>
    </svg>`,
    doria: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="11" y="42" width="42" height="7" rx="3" fill="#7A4C32" stroke="#3A2518" stroke-width="2"/>
      <ellipse cx="32" cy="35" rx="20" ry="10" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="34" rx="16" ry="7.5" fill="#F2CA6B"/>
      <path d="M23 33C26 30 30 34 34 31C37 29 40 33 42 32" stroke="#C86A22" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    "seafood-doria": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="38" rx="22" ry="12" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="37" rx="18" ry="9" fill="#F7D57E"/>
      <path d="M25 34C25 31 29 30 31 33C31 35 28 36 26 35" stroke="#E06343" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="38" cy="35" r="2.5" fill="#D97324"/>
    </svg>`,
    "curry-doria": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="11" y="42" width="42" height="7" rx="3" fill="#7A4C32" stroke="#3A2518" stroke-width="2"/>
      <ellipse cx="32" cy="35" rx="20" ry="10" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="34" rx="16" ry="7.5" fill="#C97B2B"/>
      <ellipse cx="32" cy="33" rx="10" ry="4.5" fill="#F5D56E"/>
    </svg>`,
    pilaf: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="41" rx="23" ry="11" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M17 39C19 29 45 29 47 39Z" fill="#EFE0BA" stroke="#9D7A40" stroke-width="1.8"/>
      <circle cx="28" cy="34" r="2.3" fill="#E36E52"/><circle cx="36" cy="35" r="2.3" fill="#E36E52"/>
      <circle cx="32" cy="31" r="1.6" fill="#4D8A49"/>
    </svg>`,
    "curry-pilaf": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="41" rx="23" ry="11" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M17 39C19 29 45 29 47 39Z" fill="#C98A32" stroke="#7A4C18" stroke-width="1.8"/>
      <circle cx="28" cy="34" r="1.7" fill="#4D8A49"/><circle cx="36" cy="35" r="1.7" fill="#D95E38"/>
    </svg>`,
    "toast-butter": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="47" rx="22" ry="7" fill="#FFFDF9" stroke="#3A2518" stroke-width="2"/>
      <path d="M18 24C18 19 23 17 32 17C41 17 46 19 46 24V44H18V24Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <rect x="27" y="27" width="10" height="8" rx="1.5" fill="#FCE271" stroke="#8C5320" stroke-width="1.5"/>
    </svg>`,
    "toast-hamegg": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <ellipse cx="32" cy="33" rx="10" ry="8" fill="#F29E9E"/>
      <ellipse cx="32" cy="32" rx="9" ry="7" fill="#FFFDF9" stroke="#D5C8B8" stroke-width="1.5"/>
      <circle cx="32" cy="31" r="4.2" fill="#F59E1D"/>
    </svg>`,
    "toast-cheese": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <ellipse cx="32" cy="33" rx="10" ry="8" fill="#F29E9E"/>
      <rect x="23" y="25" width="18" height="15" rx="3" fill="#FAD46B" stroke="#C98D26" stroke-width="1.5"/>
    </svg>`,
    "toast-cinnamon": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#D19456" stroke="#7A441A" stroke-width="2.4"/>
      <rect x="22" y="24" width="20" height="17" rx="2" fill="#9E5624" opacity="0.65"/>
      <circle cx="28" cy="30" r="1.2" fill="#54270C"/><circle cx="35" cy="34" r="1.2" fill="#54270C"/><circle cx="31" cy="37" r="1.2" fill="#54270C"/>
    </svg>`,
    "toast-pizza": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <rect x="22" y="24" width="20" height="17" rx="2" fill="#F6D063"/>
      <circle cx="28" cy="30" r="3" fill="#4B8F4C" stroke="#2F5E30" stroke-width="1.5"/>
      <circle cx="36" cy="35" r="2.5" fill="#D94B38"/>
    </svg>`,
    "toast-choco": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <circle cx="27" cy="29" r="3.5" fill="#FCE89D"/><circle cx="37" cy="29" r="3.5" fill="#FCE89D"/>
      <circle cx="27" cy="37" r="3.5" fill="#FCE89D"/><circle cx="37" cy="37" r="3.5" fill="#FCE89D"/>
      <path d="M23 26L41 40M23 34L41 26" stroke="#4D2614" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    "pizza-mix": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E6A95C" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#F7D36C"/>
      <circle cx="25" cy="28" r="3" fill="#D94532"/><circle cx="38" cy="29" r="3" fill="#D94532"/>
      <circle cx="32" cy="39" r="3" fill="#D94532"/><circle cx="32" cy="26" r="2.5" fill="#478C46"/>
      <path d="M15 33H49M32 16V50" stroke="#C98A3A" stroke-width="1.2" opacity="0.6"/>
    </svg>`,
    "pizza-honey": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E6A95C" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#FCE179"/>
      <path d="M22 28C27 24 37 32 42 27M21 37C27 33 36 41 43 36" stroke="#D9821E" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="28" cy="31" r="1" fill="#3A2518"/><circle cx="36" cy="34" r="1" fill="#3A2518"/>
    </svg>`,
    "pizza-curry": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E09B4B" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#D6862B"/>
      <circle cx="26" cy="28" r="2.8" fill="#B5402B"/><circle cx="38" cy="37" r="2.8" fill="#B5402B"/>
      <circle cx="36" cy="27" r="2.2" fill="#FBE45B"/><circle cx="26" cy="38" r="2.2" fill="#FBE45B"/>
    </svg>`,
    "pudding-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 26H44L38 47H26L20 26Z" fill="#A66E43" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M29 47H35V53H29V47Z" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <ellipse cx="32" cy="54" rx="11" ry="3" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <path d="M24 20H40L42 27H22L24 20Z" fill="#F6C85A" stroke="#3A2518" stroke-width="2"/>
      <path d="M24 20H40L40.5 23H23.5L24 20Z" fill="#5C2D16"/>
      <circle cx="32" cy="14" r="3" fill="#C93838" stroke="#3A2518" stroke-width="1.5"/>
    </svg>`,
    "choco-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 25H44L38 47H26L20 25Z" fill="#4D2919" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M29 47H35V53H29V47Z" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <ellipse cx="32" cy="54" rx="11" ry="3" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <circle cx="32" cy="21" r="8" fill="#633622" stroke="#3A2518" stroke-width="2"/>
      <path d="M24 19L19 15M40 19L45 15" stroke="#FCE89D" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="32" cy="12" r="3" fill="#C93838" stroke="#3A2518" stroke-width="1.5"/>
    </svg>`,
    "banana-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 26H44L38 47H26L20 26Z" fill="#FCE99F" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M29 47H35V53H29V47Z" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <ellipse cx="32" cy="54" rx="11" ry="3" fill="#EAE0D2" stroke="#3A2518" stroke-width="2"/>
      <path d="M23 26L18 14M41 26L46 14" stroke="#F8DB70" stroke-width="5" stroke-linecap="round"/>
      <circle cx="32" cy="22" r="6" fill="#FFFDF5" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "ice-cream": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="46" rx="20" ry="6" fill="#E3EDF2" stroke="#3A2518" stroke-width="2"/>
      <path d="M35 28L47 16L50 19L38 31Z" fill="#D19456" stroke="#7A441A" stroke-width="1.8"/>
      <circle cx="26" cy="37" r="7" fill="#FFF8E3" stroke="#3A2518" stroke-width="2"/>
      <circle cx="37" cy="37" r="7" fill="#6B3E28" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "coffee-jelly": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="51" rx="21" ry="5" fill="#EFE8DE" stroke="#3A2518" stroke-width="2"/>
      <path d="M20 25H44L40 47H24L20 25Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M24 25C24 20 28 18 32 16C36 18 40 20 40 25Z" fill="#FFFDF7" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "coffee-jelly-float": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="51" rx="21" ry="5" fill="#EFE8DE" stroke="#3A2518" stroke-width="2"/>
      <path d="M20 25H44L40 47H24L20 25Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="22" r="8" fill="#FFF8E0" stroke="#3A2518" stroke-width="2"/>
    </svg>`
  };

  let state = {
    lang: "ja",
    category: "all",
    filter: "all",
    activeItem: null,
    selectedVariantId: null,
    selectedTakeout: false,
    selectedDrinkId: null,
    selectedUpgradeId: "none",
    selectedDessertId: null,
    memo: loadMemo()
  };

  function loadMemo() {
    try {
      const raw = sessionStorage.getItem("resan_order_memo_v1");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveMemo() {
    try {
      sessionStorage.setItem("resan_order_memo_v1", JSON.stringify(state.memo));
    } catch (e) {
      // ignore
    }
  }

  const el = {
    shopKicker: document.getElementById("shopKicker"),
    shopName: document.getElementById("shopName"),
    shopTagline: document.getElementById("shopTagline"),
    shopMeta: document.getElementById("shopMeta"),
    langToggle: document.getElementById("langToggle"),
    featuredCard: document.getElementById("featuredCard"),
    featuredIllustration: document.getElementById("featuredIllustration"),
    featuredLabel: document.getElementById("featuredLabel"),
    featuredTitle: document.getElementById("featuredTitle"),
    featuredDesc: document.getElementById("featuredDesc"),
    featuredPrice: document.getElementById("featuredPrice"),
    featuredCta: document.getElementById("featuredCta"),
    categoryTabs: document.getElementById("categoryTabs"),
    filterRow: document.getElementById("filterRow"),
    filterAll: document.getElementById("filterAll"),
    filterSet: document.getElementById("filterSet"),
    filterSalad: document.getElementById("filterSalad"),
    filterTakeout: document.getElementById("filterTakeout"),
    menuSections: document.getElementById("menuSections"),
    setGuideCard: document.getElementById("setGuideCard"),
    setGuideKicker: document.getElementById("setGuideKicker"),
    setGuideTitle: document.getElementById("setGuideTitle"),
    setGuideNote: document.getElementById("setGuideNote"),
    drinkSetHeading: document.getElementById("drinkSetHeading"),
    drinkSetPricePill: document.getElementById("drinkSetPricePill"),
    drinkSetPreviewList: document.getElementById("drinkSetPreviewList"),
    drinkUpgradePreview: document.getElementById("drinkUpgradePreview"),
    dessertSetHeading: document.getElementById("dessertSetHeading"),
    dessertSetBadge: document.getElementById("dessertSetBadge"),
    dessertSetPreviewList: document.getElementById("dessertSetPreviewList"),
    emptyState: document.getElementById("emptyState"),
    emptyStateText: document.getElementById("emptyStateText"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    wifiCard: document.getElementById("wifiCard"),
    wifiTitle: document.getElementById("wifiTitle"),
    wifiSsid: document.getElementById("wifiSsid"),
    wifiPass: document.getElementById("wifiPass"),
    footerNotice: document.getElementById("footerNotice"),
    footerShopCopy: document.getElementById("footerShopCopy"),
    memoBarWrap: document.getElementById("memoBarWrap"),
    openMemoBtn: document.getElementById("openMemoBtn"),
    memoCountBadge: document.getElementById("memoCountBadge"),
    memoBarLabel: document.getElementById("memoBarLabel"),
    memoBarSub: document.getElementById("memoBarSub"),
    memoBarTotal: document.getElementById("memoBarTotal"),
    detailBackdrop: document.getElementById("detailBackdrop"),
    closeDetailBtn: document.getElementById("closeDetailBtn"),
    detailIllustration: document.getElementById("detailIllustration"),
    detailBadges: document.getElementById("detailBadges"),
    detailTitle: document.getElementById("detailTitle"),
    detailPrice: document.getElementById("detailPrice"),
    detailDesc: document.getElementById("detailDesc"),
    variantOptionGroup: document.getElementById("variantOptionGroup"),
    variantOptionLabel: document.getElementById("variantOptionLabel"),
    variantOptionPills: document.getElementById("variantOptionPills"),
    takeoutOptionGroup: document.getElementById("takeoutOptionGroup"),
    takeoutOptionLabel: document.getElementById("takeoutOptionLabel"),
    takeoutOptionPills: document.getElementById("takeoutOptionPills"),
    drinkSetGroup: document.getElementById("drinkSetGroup"),
    drinkSetLabel: document.getElementById("drinkSetLabel"),
    drinkSetPills: document.getElementById("drinkSetPills"),
    drinkUpgradeWrap: document.getElementById("drinkUpgradeWrap"),
    drinkUpgradeLabel: document.getElementById("drinkUpgradeLabel"),
    drinkUpgradePills: document.getElementById("drinkUpgradePills"),
    dessertSetGroup: document.getElementById("dessertSetGroup"),
    dessertSetLabel: document.getElementById("dessertSetLabel"),
    dessertSetPills: document.getElementById("dessertSetPills"),
    addToMemoBtn: document.getElementById("addToMemoBtn"),
    memoBackdrop: document.getElementById("memoBackdrop"),
    closeMemoBtn: document.getElementById("closeMemoBtn"),
    memoSheetTitle: document.getElementById("memoSheetTitle"),
    memoSheetHint: document.getElementById("memoSheetHint"),
    memoItemsList: document.getElementById("memoItemsList"),
    memoTotalLabel: document.getElementById("memoTotalLabel"),
    memoTotalPrice: document.getElementById("memoTotalPrice"),
    clearMemoBtn: document.getElementById("clearMemoBtn"),
    doneMemoBtn: document.getElementById("doneMemoBtn"),
    toast: document.getElementById("toast")
  };

  function formatYen(amount) {
    return "¥" + amount.toLocaleString("ja-JP");
  }

  function t(key) {
    return UI_TEXT[state.lang][key];
  }

  function getIconMarkup(name) {
    return ICONS[name] || ICONS.omurice;
  }

  function renderItemMedia(container, item, eager) {
    container.replaceChildren();
    if (item && item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name[state.lang] || "";
      img.loading = eager ? "eager" : "lazy";
      img.addEventListener("error", () => {
        container.innerHTML = getIconMarkup(item.icon);
      });
      container.appendChild(img);
    } else {
      container.innerHTML = getIconMarkup(item && item.icon);
    }
  }

  function renderHeaderAndFooter() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    el.shopKicker.textContent = t("kicker");
    el.shopName.textContent = CONFIG.shopName[lang];
    el.shopTagline.textContent = CONFIG.subtitle[lang];

    el.shopMeta.replaceChildren();
    if (CONFIG.hours && CONFIG.hours.enabled && CONFIG.hours[lang]) {
      const chip = document.createElement("span");
      chip.className = "meta-chip";
      chip.textContent = CONFIG.hours[lang];
      el.shopMeta.appendChild(chip);
    }

    document.querySelectorAll("[data-lang-label]").forEach((node) => {
      node.classList.toggle("active", node.dataset.langLabel === lang);
    });

    el.filterAll.textContent = t("filterAll");
    el.filterSet.textContent = t("filterSet");
    el.filterSalad.textContent = t("filterSalad");
    el.filterTakeout.textContent = t("filterTakeout");
    el.emptyStateText.textContent = t("emptyText");
    el.resetFilterBtn.textContent = t("resetFilter");

    if (CONFIG.wifi && CONFIG.wifi.enabled && CONFIG.wifi.ssid) {
      el.wifiCard.classList.remove("hidden");
      el.wifiTitle.textContent = t("wifiTitle");
      el.wifiSsid.textContent = CONFIG.wifi.ssid;
      el.wifiPass.textContent = CONFIG.wifi.password;
    } else {
      el.wifiCard.classList.add("hidden");
    }

    el.footerNotice.textContent = CONFIG.notice[lang];
    el.footerShopCopy.textContent = CONFIG.shopName[lang];

    el.memoBarLabel.textContent = t("memoBarLabel");
    el.memoBarSub.textContent = t("memoBarSub");
    el.memoSheetTitle.textContent = t("memoSheetTitle");
    el.memoSheetHint.textContent = t("memoSheetHint");
    el.memoTotalLabel.textContent = t("memoTotalLabel");
    el.clearMemoBtn.textContent = t("clearMemo");
    el.doneMemoBtn.textContent = t("doneMemo");
  }

  function renderSetGuide() {
    const lang = state.lang;
    el.setGuideKicker.textContent = t("setGuideKicker");
    el.setGuideTitle.textContent = t("setGuideTitle");
    el.setGuideNote.textContent = t("setGuideNote");
    el.drinkSetHeading.textContent = t("drinkSetHeading");
    el.drinkSetPricePill.textContent = `+${formatYen(SETS.drinkBasePrice)}`;
    el.dessertSetHeading.textContent = t("dessertSetHeading");
    el.dessertSetBadge.textContent = t("dessertSetBadge");

    el.drinkSetPreviewList.replaceChildren();
    SETS.drinks.forEach((drink) => {
      const li = document.createElement("li");
      li.textContent = drink.label[lang];
      el.drinkSetPreviewList.appendChild(li);
    });

    el.drinkUpgradePreview.replaceChildren();
    const u1 = document.createElement("div");
    u1.textContent = t("drinkUpgrade1");
    const u2 = document.createElement("div");
    u2.textContent = t("drinkUpgrade2");
    el.drinkUpgradePreview.appendChild(u1);
    el.drinkUpgradePreview.appendChild(u2);

    el.dessertSetPreviewList.replaceChildren();
    SETS.desserts.forEach((dessert) => {
      const li = document.createElement("li");
      const nameSpan = document.createElement("span");
      nameSpan.textContent = dessert.label[lang];
      const priceSpan = document.createElement("strong");
      priceSpan.textContent = formatYen(dessert.price);
      li.appendChild(nameSpan);
      li.appendChild(priceSpan);
      el.dessertSetPreviewList.appendChild(li);
    });
  }

  function renderFeatured() {
    const item = ITEMS.find((entry) => entry.id === CONFIG.featuredItemId) || ITEMS[0];
    if (!item) return;

    const lang = state.lang;
    renderItemMedia(el.featuredIllustration, item, true);
    el.featuredLabel.textContent = t("featuredLabel");
    el.featuredTitle.textContent = item.name[lang];
    el.featuredDesc.textContent = item.description[lang];
    el.featuredPrice.textContent = formatYen(item.price);
    el.featuredCta.textContent = t("featuredCta");
    el.featuredCard.onclick = () => openDetailSheet(item);
  }

  function renderCategoryTabs() {
    el.categoryTabs.replaceChildren();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-tab" + (state.category === cat.id ? " active" : "");
      btn.role = "tab";
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.textContent = cat.label[state.lang];
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderCategoryTabs();
        renderMenu();
      });
      el.categoryTabs.appendChild(btn);
    });
  }

  function matchesFilter(item) {
    if (state.filter === "set") return Boolean(item.setEligible);
    if (state.filter === "salad") return Boolean(item.withSalad);
    if (state.filter === "takeout") return Boolean(item.takeoutOk);
    return true;
  }

  function createMenuCard(item) {
    const lang = state.lang;
    const card = document.createElement("article");
    card.className = "menu-card" + (item.soldOut ? " is-sold-out" : "");

    const tapArea = document.createElement("button");
    tapArea.type = "button";
    tapArea.className = "card-main-tap";
    tapArea.addEventListener("click", () => openDetailSheet(item));

    const thumb = document.createElement("div");
    thumb.className = "card-thumb";
    thumb.setAttribute("aria-hidden", "true");
    renderItemMedia(thumb, item, false);

    const info = document.createElement("div");
    info.className = "card-info";

    const topTags = document.createElement("div");
    topTags.className = "card-top-tags";

    if (item.soldOut) {
      const soldBadge = document.createElement("span");
      soldBadge.className = "item-badge sold-out";
      soldBadge.textContent = t("soldOut");
      topTags.appendChild(soldBadge);
    } else if (item.badge && item.badge[lang]) {
      const badge = document.createElement("span");
      badge.className = "item-badge" + (item.takeoutOk ? " is-takeout" : "");
      badge.textContent = item.badge[lang];
      topTags.appendChild(badge);
    }

    if (item.withSalad) {
      const saladBadge = document.createElement("span");
      saladBadge.className = "item-badge is-salad";
      saladBadge.textContent = t("saladBadge");
      topTags.appendChild(saladBadge);
    }

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = item.name[lang];

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = item.description[lang];

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";

    const price = document.createElement("span");
    price.className = "card-price";
    price.textContent = formatYen(item.price);
    bottom.appendChild(price);

    if (topTags.childElementCount > 0) {
      info.appendChild(topTags);
    }
    info.appendChild(title);
    info.appendChild(desc);
    info.appendChild(bottom);

    tapArea.appendChild(thumb);
    tapArea.appendChild(info);
    card.appendChild(tapArea);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "quick-add-btn";
    addBtn.disabled = Boolean(item.soldOut);
    addBtn.textContent = item.soldOut ? t("soldOut") : t("quickAdd");
    addBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (item.soldOut) return;
      if (item.setEligible || (item.variants && item.variants.length > 0) || item.takeoutOk) {
        openDetailSheet(item);
      } else {
        addMemoEntry({
          item,
          variantId: null,
          takeout: false,
          drinkId: null,
          upgradeId: "none",
          dessertId: null
        });
      }
    });

    card.appendChild(addBtn);
    return card;
  }

  function renderMenu() {
    el.menuSections.replaceChildren();
    const visibleCategories = CATEGORIES.filter(
      (cat) => cat.id !== "all" && (state.category === "all" || state.category === cat.id)
    );

    let totalRendered = 0;

    visibleCategories.forEach((cat) => {
      const items = ITEMS.filter(
        (item) => item.category === cat.id && matchesFilter(item)
      );
      if (items.length === 0) return;

      totalRendered += items.length;

      const section = document.createElement("section");
      section.className = "menu-section";

      const header = document.createElement("div");
      header.className = "section-header";

      const titleWrap = document.createElement("div");
      titleWrap.className = "section-title-wrap";

      const h2 = document.createElement("h2");
      h2.className = "section-title";
      h2.textContent = cat.label[state.lang];
      titleWrap.appendChild(h2);

      if (cat.id === "lunch" || cat.id === "toast") {
        const note = document.createElement("span");
        note.className = "section-note-pill";
        note.textContent = t("saladBadge");
        titleWrap.appendChild(note);
      } else if (cat.id === "pizza") {
        const note = document.createElement("span");
        note.className = "section-note-pill is-takeout";
        note.textContent = t("takeoutBadge");
        titleWrap.appendChild(note);
      }

      const count = document.createElement("span");
      count.className = "section-count";
      count.textContent =
        state.lang === "ja"
          ? `${items.length}${t("itemCountSuffix")}`
          : `${items.length} ${t("itemCountSuffix")}`;

      header.appendChild(titleWrap);
      header.appendChild(count);

      const grid = document.createElement("div");
      grid.className = "menu-grid";
      items.forEach((item) => grid.appendChild(createMenuCard(item)));

      section.appendChild(header);
      section.appendChild(grid);
      el.menuSections.appendChild(section);
    });

    el.emptyState.classList.toggle("hidden", totalRendered > 0);
  }

  function computeActiveSheetTotal() {
    const item = state.activeItem;
    if (!item) return 0;

    let total = item.price;
    if (item.variants && item.variants.length > 0) {
      const variant = item.variants.find((v) => v.id === state.selectedVariantId) || item.variants[0];
      total = variant.price;
    }

    if (item.setEligible && state.selectedDrinkId) {
      total += SETS.drinkBasePrice;
      const upgrade = SETS.drinkUpgrades.find((u) => u.id === state.selectedUpgradeId);
      if (upgrade) total += upgrade.extraPrice;
    }

    if (item.setEligible && state.selectedDessertId) {
      const dessert = SETS.desserts.find((d) => d.id === state.selectedDessertId);
      if (dessert) total += dessert.price;
    }

    return total;
  }

  function updateDetailPriceAndButton() {
    if (!state.activeItem) return;
    const total = computeActiveSheetTotal();
    el.detailPrice.textContent = formatYen(total);
    if (state.activeItem.soldOut) {
      el.addToMemoBtn.disabled = true;
      el.addToMemoBtn.textContent = t("soldOut");
    } else {
      el.addToMemoBtn.disabled = false;
      el.addToMemoBtn.textContent = `${t("addToMemoPrefix")}（${formatYen(total)}）`;
    }
  }

  function openDetailSheet(item) {
    state.activeItem = item;
    state.selectedVariantId = item.variants && item.variants.length > 0 ? item.variants[0].id : null;
    state.selectedTakeout = false;
    state.selectedDrinkId = null;
    state.selectedUpgradeId = "none";
    state.selectedDessertId = null;

    const lang = state.lang;
    renderItemMedia(el.detailIllustration, item, true);

    el.detailBadges.replaceChildren();
    if (item.soldOut) {
      const b = document.createElement("span");
      b.className = "item-badge sold-out";
      b.textContent = t("soldOut");
      el.detailBadges.appendChild(b);
    } else if (item.badge && item.badge[lang]) {
      const b = document.createElement("span");
      b.className = "item-badge" + (item.takeoutOk ? " is-takeout" : "");
      b.textContent = item.badge[lang];
      el.detailBadges.appendChild(b);
    }
    if (item.withSalad) {
      const s = document.createElement("span");
      s.className = "item-badge is-salad";
      s.textContent = t("saladBadge");
      el.detailBadges.appendChild(s);
    }

    el.detailTitle.textContent = item.name[lang];
    el.detailDesc.textContent = item.description[lang];

    // バリエーション
    if (item.variants && item.variants.length > 0) {
      el.variantOptionGroup.classList.remove("hidden");
      el.variantOptionLabel.textContent = t("variantOptionLabel");
      el.variantOptionPills.replaceChildren();
      item.variants.forEach((variant) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill" + (state.selectedVariantId === variant.id ? " selected" : "");
        pill.textContent = variant.label[lang];
        pill.addEventListener("click", () => {
          state.selectedVariantId = variant.id;
          el.variantOptionPills.querySelectorAll(".option-pill").forEach((p, idx) => {
            p.classList.toggle("selected", item.variants[idx].id === variant.id);
          });
          updateDetailPriceAndButton();
        });
        el.variantOptionPills.appendChild(pill);
      });
    } else {
      el.variantOptionGroup.classList.add("hidden");
    }

    // テイクアウト選択
    if (item.takeoutOk) {
      el.takeoutOptionGroup.classList.remove("hidden");
      el.takeoutOptionLabel.textContent = t("takeoutOptionLabel");
      el.takeoutOptionPills.replaceChildren();
      [
        { value: false, label: t("eatIn") },
        { value: true, label: t("takeout") }
      ].forEach((opt) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill" + (state.selectedTakeout === opt.value ? " selected" : "");
        pill.textContent = opt.label;
        pill.addEventListener("click", () => {
          state.selectedTakeout = opt.value;
          el.takeoutOptionPills.querySelectorAll(".option-pill").forEach((p, idx) => {
            p.classList.toggle("selected", (idx === 1) === opt.value);
          });
        });
        el.takeoutOptionPills.appendChild(pill);
      });
    } else {
      el.takeoutOptionGroup.classList.add("hidden");
    }

    // セット選択（ランチ・トースト）
    if (item.setEligible) {
      renderSetOptionsInSheet();
    } else {
      el.drinkSetGroup.classList.add("hidden");
      el.dessertSetGroup.classList.add("hidden");
    }

    updateDetailPriceAndButton();
    el.detailBackdrop.classList.remove("hidden");
    el.detailBackdrop.setAttribute("aria-hidden", "false");
  }

  function renderSetOptionsInSheet() {
    const lang = state.lang;
    el.drinkSetGroup.classList.remove("hidden");
    el.drinkSetLabel.textContent = t("drinkSetLabel");
    el.drinkSetPills.replaceChildren();

    const noneDrinkPill = document.createElement("button");
    noneDrinkPill.type = "button";
    noneDrinkPill.className = "option-pill" + (state.selectedDrinkId === null ? " selected" : "");
    noneDrinkPill.textContent = t("drinkNone");
    noneDrinkPill.addEventListener("click", () => {
      state.selectedDrinkId = null;
      state.selectedUpgradeId = "none";
      renderSetOptionsInSheet();
      updateDetailPriceAndButton();
    });
    el.drinkSetPills.appendChild(noneDrinkPill);

    SETS.drinks.forEach((drink) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "option-pill" + (state.selectedDrinkId === drink.id ? " selected" : "");
      pill.textContent = drink.label[lang];
      pill.addEventListener("click", () => {
        state.selectedDrinkId = drink.id;
        renderSetOptionsInSheet();
        updateDetailPriceAndButton();
      });
      el.drinkSetPills.appendChild(pill);
    });

    // ドリンクグレードアップ
    if (state.selectedDrinkId) {
      el.drinkUpgradeWrap.classList.remove("hidden");
      el.drinkUpgradeLabel.textContent = t("drinkUpgradeLabel");
      el.drinkUpgradePills.replaceChildren();
      SETS.drinkUpgrades.forEach((upg) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill" + (state.selectedUpgradeId === upg.id ? " selected" : "");
        pill.textContent = upg.label[lang];
        pill.addEventListener("click", () => {
          state.selectedUpgradeId = upg.id;
          renderSetOptionsInSheet();
          updateDetailPriceAndButton();
        });
        el.drinkUpgradePills.appendChild(pill);
      });
    } else {
      el.drinkUpgradeWrap.classList.add("hidden");
    }

    // デザートセット
    el.dessertSetGroup.classList.remove("hidden");
    el.dessertSetLabel.textContent = t("dessertSetLabel");
    el.dessertSetPills.replaceChildren();

    const noneDessertPill = document.createElement("button");
    noneDessertPill.type = "button";
    noneDessertPill.className = "option-pill" + (state.selectedDessertId === null ? " selected" : "");
    noneDessertPill.textContent = t("dessertNone");
    noneDessertPill.addEventListener("click", () => {
      state.selectedDessertId = null;
      renderSetOptionsInSheet();
      updateDetailPriceAndButton();
    });
    el.dessertSetPills.appendChild(noneDessertPill);

    SETS.desserts.forEach((dessert) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "option-pill" + (state.selectedDessertId === dessert.id ? " selected" : "");
      pill.textContent = `${dessert.label[lang]} (+${formatYen(dessert.price)})`;
      pill.addEventListener("click", () => {
        state.selectedDessertId = dessert.id;
        renderSetOptionsInSheet();
        updateDetailPriceAndButton();
      });
      el.dessertSetPills.appendChild(pill);
    });
  }

  function closeDetailSheet() {
    el.detailBackdrop.classList.add("hidden");
    el.detailBackdrop.setAttribute("aria-hidden", "true");
    state.activeItem = null;
  }

  function calculateEntryUnitPrice(entry) {
    const item = ITEMS.find((i) => i.id === entry.itemId);
    if (!item) return 0;

    let price = item.price;
    if (entry.variantId && item.variants) {
      const v = item.variants.find((x) => x.id === entry.variantId);
      if (v) price = v.price;
    }
    if (entry.drinkId) {
      price += SETS.drinkBasePrice;
      const u = SETS.drinkUpgrades.find((x) => x.id === entry.upgradeId);
      if (u) price += u.extraPrice;
    }
    if (entry.dessertId) {
      const d = SETS.desserts.find((x) => x.id === entry.dessertId);
      if (d) price += d.price;
    }
    return price;
  }

  function addMemoEntry({ item, variantId, takeout, drinkId, upgradeId, dessertId }) {
    const key = [
      item.id,
      variantId || "base",
      takeout ? "takeout" : "eatin",
      drinkId || "nodrink",
      upgradeId || "none",
      dessertId || "nodessert"
    ].join("::");

    const existing = state.memo.find((entry) => entry.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.memo.push({
        key,
        itemId: item.id,
        variantId: variantId || null,
        takeout: Boolean(takeout),
        drinkId: drinkId || null,
        upgradeId: upgradeId || "none",
        dessertId: dessertId || null,
        qty: 1
      });
    }

    saveMemo();
    renderMemoBar();
    showToast(`${item.name[state.lang]} ${t("addedToast")}`);
  }

  function renderMemoBar() {
    let totalCount = 0;
    let totalPrice = 0;

    state.memo.forEach((entry) => {
      const unit = calculateEntryUnitPrice(entry);
      if (unit <= 0) return;
      totalCount += entry.qty;
      totalPrice += unit * entry.qty;
    });

    el.memoCountBadge.textContent = String(totalCount);
    el.memoBarTotal.textContent = formatYen(totalPrice);
    el.memoBarWrap.classList.toggle("hidden", totalCount === 0);
  }

  function openMemoSheet() {
    renderMemoSheetBody();
    el.memoBackdrop.classList.remove("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeMemoSheet() {
    el.memoBackdrop.classList.add("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "true");
  }

  function renderMemoSheetBody() {
    const lang = state.lang;
    el.memoItemsList.replaceChildren();
    let totalPrice = 0;

    if (state.memo.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-state";
      p.textContent = t("memoEmpty");
      el.memoItemsList.appendChild(p);
      el.memoTotalPrice.textContent = formatYen(0);
      return;
    }

    state.memo.forEach((entry, idx) => {
      const item = ITEMS.find((i) => i.id === entry.itemId);
      if (!item) return;

      const unitPrice = calculateEntryUnitPrice(entry);
      totalPrice += unitPrice * entry.qty;

      const row = document.createElement("div");
      row.className = "memo-row";

      const info = document.createElement("div");
      info.className = "memo-row-info";

      const title = document.createElement("p");
      title.className = "memo-row-title";
      title.textContent = item.name[lang];

      const details = [];
      if (entry.variantId && item.variants) {
        const v = item.variants.find((x) => x.id === entry.variantId);
        if (v) details.push(v.label[lang]);
      }
      if (item.takeoutOk) {
        details.push(entry.takeout ? t("takeout") : t("eatIn"));
      }
      if (entry.drinkId) {
        const d = SETS.drinks.find((x) => x.id === entry.drinkId);
        const u = SETS.drinkUpgrades.find((x) => x.id === entry.upgradeId);
        if (d) {
          let text = `${t("drinkSetTag")}: ${d.label[lang]}`;
          if (u && u.extraPrice > 0) text += ` (${u.label[lang]})`;
          details.push(text);
        }
      }
      if (entry.dessertId) {
        const ds = SETS.desserts.find((x) => x.id === entry.dessertId);
        if (ds) details.push(`${t("dessertSetTag")}: ${ds.label[lang]}`);
      }
      details.push(formatYen(unitPrice * entry.qty));

      const meta = document.createElement("p");
      meta.className = "memo-row-meta";
      meta.textContent = details.join(" ／ ");

      info.appendChild(title);
      info.appendChild(meta);

      const controls = document.createElement("div");
      controls.className = "memo-row-controls";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "qty-btn";
      minusBtn.setAttribute("aria-label", "数量を減らす");
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", () => {
        if (entry.qty > 1) {
          entry.qty -= 1;
        } else {
          state.memo.splice(idx, 1);
        }
        saveMemo();
        renderMemoBar();
        renderMemoSheetBody();
      });

      const qtyVal = document.createElement("span");
      qtyVal.className = "qty-val";
      qtyVal.textContent = String(entry.qty);

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "qty-btn";
      plusBtn.setAttribute("aria-label", "数量を増やす");
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => {
        entry.qty += 1;
        saveMemo();
        renderMemoBar();
        renderMemoSheetBody();
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qtyVal);
      controls.appendChild(plusBtn);

      row.appendChild(info);
      row.appendChild(controls);
      el.memoItemsList.appendChild(row);
    });

    el.memoTotalPrice.textContent = formatYen(totalPrice);
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2000);
  }

  function bindEvents() {
    el.langToggle.addEventListener("click", () => {
      state.lang = state.lang === "ja" ? "en" : "ja";
      renderAll();
    });

    el.filterRow.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        el.filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
          chip.classList.toggle("active", chip.dataset.filter === state.filter);
        });
        renderMenu();
      });
    });

    el.resetFilterBtn.addEventListener("click", () => {
      state.category = "all";
      state.filter = "all";
      el.filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.filter === "all");
      });
      renderCategoryTabs();
      renderMenu();
    });

    el.closeDetailBtn.addEventListener("click", closeDetailSheet);
    el.detailBackdrop.addEventListener("click", (ev) => {
      if (ev.target === el.detailBackdrop) closeDetailSheet();
    });

    el.addToMemoBtn.addEventListener("click", () => {
      if (!state.activeItem || state.activeItem.soldOut) return;
      addMemoEntry({
        item: state.activeItem,
        variantId: state.selectedVariantId,
        takeout: state.selectedTakeout,
        drinkId: state.selectedDrinkId,
        upgradeId: state.selectedUpgradeId,
        dessertId: state.selectedDessertId
      });
      closeDetailSheet();
    });

    el.openMemoBtn.addEventListener("click", openMemoSheet);
    el.closeMemoBtn.addEventListener("click", closeMemoSheet);
    el.doneMemoBtn.addEventListener("click", closeMemoSheet);
    el.memoBackdrop.addEventListener("click", (ev) => {
      if (ev.target === el.memoBackdrop) closeMemoSheet();
    });

    el.clearMemoBtn.addEventListener("click", () => {
      state.memo = [];
      saveMemo();
      renderMemoBar();
      renderMemoSheetBody();
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        closeDetailSheet();
        closeMemoSheet();
      }
    });
  }

  function renderAll() {
    renderHeaderAndFooter();
    renderFeatured();
    renderCategoryTabs();
    renderMenu();
    renderSetGuide();
    renderMemoBar();
    if (!el.memoBackdrop.classList.contains("hidden")) {
      renderMemoSheetBody();
    }
  }

  bindEvents();
  renderAll();
})();
