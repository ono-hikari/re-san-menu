(function () {
  "use strict";

  const CONFIG = window.RESAN_CONFIG;
  const PRICING = window.RESAN_PRICING;
  const CATEGORIES = window.RESAN_CATEGORIES;
  const SETS = window.RESAN_SETS;
  const ITEMS = window.RESAN_ITEMS;

  const UI_TEXT = {
    ja: {
      kicker: "MOBILE MENU",
      featuredLabel: "当店人気メニュー",
      featuredCta: "セットも選べる →",
      promoPill: "TAKEOUT & 大盛り",
      promoTitle: "ランチ・夜メニュー 大盛り＆テイクアウト案内",
      promoEatInTitle: "🍽️ 店内ご飲食（ランチ・夜）",
      promoEatInText: "大盛り +¥150 ／ 特盛 +¥300",
      promoTakeoutTitle: "🥡 テイクアウト（ランチ［ドリア除く］・ピザ・ドリンク）",
      promoTakeoutText: "大盛り +¥200 ／ 特盛 +¥400",
      promoContainerText: "容器代：お食事 +¥100 ／ 飲み物 +¥50",
      filterAll: "すべて",
      filterSet: "☕ セット対象",
      filterSalad: "🥗 サラダ付き",
      filterTakeout: "🥡 TAKEOUT OK",
      filterNight: "🌙 夜メニュー",
      filterAlcohol: "🍸 お酒・カクテル",
      saladBadge: "サラダ付き",
      takeoutBadge: "TAKEOUT OK!",
      nightBadge: "鉄板・ドリア",
      alcoholBadge: "20歳以上",
      priceTbd: "店頭にてご確認ください",
      quickAdd: "+ メモ",
      soldOut: "本日完売",
      itemCountSuffix: "品",
      emptyText: "条件に合うメニューが見つかりませんでした。",
      resetFilter: "絞り込みを解除",
      setGuideKicker: "＼ ご一緒にいかがですか ／",
      setGuideTitle: "ランチ・トースト・ピザ・夜メニュー お得なセット",
      setGuideNote: "※ランチ・トースト・ピザ・夜メニューの各商品を開くと、そのままセットを追加できます。",
      drinkSetHeading: "ドリンクセット",
      drinkUpgrade1: "+100円でニナスのフレーバーティーに変更",
      drinkUpgrade2: "+350円でNo13の珈琲豆に変更",
      dessertSetHeading: "デザートセット",
      dessertSetBadge: "セット価格",
      wifiTitle: "店内 Free Wi-Fi",
      memoBarLabel: "注文メモを見る",
      memoBarSub: "スタッフに見せてそのままご注文できます",
      variantOptionLabel: "内容をお選びください",
      tempOptionLabel: "温度をお選びください",
      hot: "HOT（ホット）",
      ice: "ICE（アイス）",
      takeoutOptionLabel: "ご利用方法",
      eatIn: "店内（+¥0）",
      takeoutWithFee: "テイクアウト（容器代 +",
      sizeOptionLabel: "サイズ（ランチ・夜メニュー）",
      eatInShort: "店内",
      takeoutShort: "テイクアウト",
      drinkSetLabel: "ドリンクセット（+¥250・任意）",
      drinkNone: "付けない",
      drinkUpgradeLabel: "珈琲・紅茶のグレードアップ（任意）",
      dessertSetLabel: "デザートセット（ご一緒に・任意）",
      dessertNone: "付けない",
      addToMemoPrefix: "注文メモに追加",
      memoSheetTitle: "ご注文メモ",
      memoSheetHint: "こちらの画面をスタッフにお見せいただくか、口頭でお伝えください。",
      memoTotalLabel: "合計",
      memoTbdSuffix: "（+店頭確認品あり）",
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
      promoPill: "TAKEOUT & SIZE UP",
      promoTitle: "Lunch & Night Size-Up & Takeout Guide",
      promoEatInTitle: "🍽️ Dine-in (Lunch & Night)",
      promoEatInText: "Large +¥150 / Extra Large +¥300",
      promoTakeoutTitle: "🥡 Takeout (Lunch [excl. Doria], Pizza & Drinks)",
      promoTakeoutText: "Large +¥200 / Extra Large +¥400",
      promoContainerText: "Container fee: Food +¥100 / Drink +¥50",
      filterAll: "All",
      filterSet: "☕ Set Eligible",
      filterSalad: "🥗 With Salad",
      filterTakeout: "🥡 TAKEOUT OK",
      filterNight: "🌙 Night Menu",
      filterAlcohol: "🍸 Alcohol & Cocktails",
      saladBadge: "With Salad",
      takeoutBadge: "TAKEOUT OK!",
      nightBadge: "Skillet & Doria",
      alcoholBadge: "20+ Only",
      priceTbd: "Ask staff for price",
      quickAdd: "+ Memo",
      soldOut: "Sold Out",
      itemCountSuffix: "items",
      emptyText: "No items match your current filter.",
      resetFilter: "Reset filters",
      setGuideKicker: "Pair with your meal",
      setGuideTitle: "Lunch, Toast, Pizza & Night Set Options",
      setGuideNote: "Tap any Lunch, Toast, Pizza, or Night item to attach Drink & Dessert sets.",
      drinkSetHeading: "Drink Set",
      drinkUpgrade1: "+¥100 upgrade to NINA'S Flavored Tea",
      drinkUpgrade2: "+¥350 upgrade to No13 Coffee Beans",
      dessertSetHeading: "Dessert Set",
      dessertSetBadge: "Set Price",
      wifiTitle: "Free Wi-Fi",
      memoBarLabel: "View Order Memo",
      memoBarSub: "Show this screen to our staff to order",
      variantOptionLabel: "Choose option",
      tempOptionLabel: "Select temperature",
      hot: "HOT",
      ice: "ICE",
      takeoutOptionLabel: "Dining preference",
      eatIn: "Dine-in (+¥0)",
      takeoutWithFee: "Takeout (Container +",
      sizeOptionLabel: "Portion size (Lunch & Night)",
      eatInShort: "Dine-in",
      takeoutShort: "Takeout",
      drinkSetLabel: "Drink Set (+¥250, optional)",
      drinkNone: "None",
      drinkUpgradeLabel: "Drink upgrade (optional)",
      dessertSetLabel: "Dessert Set (optional)",
      dessertNone: "None",
      addToMemoPrefix: "Add to Memo",
      memoSheetTitle: "Order Memo",
      memoSheetHint: "Please show this screen to our staff or place your order verbally.",
      memoTotalLabel: "Total",
      memoTbdSuffix: " (+ ask staff)",
      clearMemo: "Clear Memo",
      doneMemo: "Back to Menu",
      addedToast: "added to memo",
      memoEmpty: "Your order memo is empty.",
      drinkSetTag: "Drink Set",
      dessertSetTag: "Dessert Set"
    }
  };

  // 写真がないドリンク・テキストメニューおよびフォールバック用のSVGイラスト
  const ICONS = {
    omurice: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="43" rx="25" ry="12" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="39" rx="18" ry="9.5" fill="#F4C446" stroke="#8C591E" stroke-width="2"/>
      <path d="M25 34C29 31 35 32 39 36C37 41 28 42 25 34Z" fill="#C93126"/>
    </svg>`,
    napolitan: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="39" rx="23" ry="13" fill="#C9C5BE" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="38" rx="18" ry="9.5" fill="#D94B27"/>
    </svg>`,
    "curry-pasta": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="39" rx="23" ry="13" fill="#C9C5BE" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="38" rx="18" ry="9.5" fill="#B56A20"/>
    </svg>`,
    doria: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="35" rx="20" ry="10" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="34" rx="16" ry="7.5" fill="#F2CA6B"/>
    </svg>`,
    "seafood-doria": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="38" rx="22" ry="12" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="37" rx="18" ry="9" fill="#F7D57E"/>
    </svg>`,
    "curry-doria": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="35" rx="20" ry="10" fill="#FFFDF7" stroke="#3A2518" stroke-width="2.2"/>
      <ellipse cx="32" cy="34" rx="16" ry="7.5" fill="#C97B2B"/>
    </svg>`,
    pilaf: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="41" rx="23" ry="11" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M17 39C19 29 45 29 47 39Z" fill="#EFE0BA" stroke="#9D7A40" stroke-width="1.8"/>
    </svg>`,
    "curry-pilaf": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="41" rx="23" ry="11" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M17 39C19 29 45 29 47 39Z" fill="#C98A32" stroke="#7A4C18" stroke-width="1.8"/>
    </svg>`,
    "toast-butter": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 24C18 19 23 17 32 17C41 17 46 19 46 24V44H18V24Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <rect x="27" y="27" width="10" height="8" rx="1.5" fill="#FCE271" stroke="#8C5320" stroke-width="1.5"/>
    </svg>`,
    "toast-hamegg": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <circle cx="32" cy="31" r="4.2" fill="#F59E1D"/>
    </svg>`,
    "toast-cheese": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <rect x="23" y="25" width="18" height="15" rx="3" fill="#FAD46B"/>
    </svg>`,
    "toast-cinnamon": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#D19456" stroke="#7A441A" stroke-width="2.4"/>
    </svg>`,
    "toast-pizza": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <rect x="22" y="24" width="20" height="17" rx="2" fill="#F6D063"/>
    </svg>`,
    "toast-choco": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 22C18 18 23 16 32 16C41 16 46 18 46 22V46H18V22Z" fill="#E8B978" stroke="#8C5320" stroke-width="2.4"/>
      <path d="M23 26L41 40M23 34L41 26" stroke="#4D2614" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,
    "pizza-mix": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E6A95C" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#F7D36C"/>
    </svg>`,
    "pizza-honey": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E6A95C" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#FCE179"/>
    </svg>`,
    "pizza-curry": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="33" r="21" fill="#E09B4B" stroke="#8C4E1B" stroke-width="2.5"/>
      <circle cx="32" cy="33" r="17" fill="#D6862B"/>
    </svg>`,
    "pudding-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 26H44L38 47H26L20 26Z" fill="#A66E43" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="14" r="3" fill="#C93838"/>
    </svg>`,
    "choco-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 25H44L38 47H26L20 25Z" fill="#4D2919" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="12" r="3" fill="#C93838"/>
    </svg>`,
    "banana-parfait": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 26H44L38 47H26L20 26Z" fill="#FCE99F" stroke="#3A2518" stroke-width="2.2"/>
    </svg>`,
    "ice-cream": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="26" cy="37" r="7" fill="#FFF8E3" stroke="#3A2518" stroke-width="2"/>
      <circle cx="37" cy="37" r="7" fill="#6B3E28" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "coffee-jelly": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 25H44L40 47H24L20 25Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M24 25C24 20 28 18 32 16C36 18 40 20 40 25Z" fill="#FFFDF7" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "coffee-jelly-float": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 25H44L40 47H24L20 25Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="22" r="8" fill="#FFF8E0" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    coffee: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="50" rx="19" ry="4.5" fill="#D8C5AE"/>
      <path d="M16 25H44V38C44 45 38 49 30 49C22 49 16 45 16 38V25Z" fill="#FFFDF9" stroke="#3A2518" stroke-width="2.4"/>
      <path d="M44 28H48C51 28 53 30 53 33C53 36 51 38 48 38H44" stroke="#3A2518" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="30" cy="25" rx="14" ry="4" fill="#4A2C1D" stroke="#3A2518" stroke-width="2"/>
      <path d="M23 17C22 14 24 12 23 9M30 16C29 13 31 11 30 8M37 17C36 14 38 12 37 9" stroke="#8C6249" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    latte: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="51" rx="18" ry="4.5" fill="#D8C5AE"/>
      <path d="M18 22H46L43 44C42.5 47.5 38 50 32 50C26 50 21.5 47.5 21 44L18 22Z" fill="#EFE0CD" stroke="#3A2518" stroke-width="2.4"/>
      <path d="M19.5 31H44.5L43 43C42.5 46.5 38 49 32 49C26 49 21.5 46.5 21 43L19.5 31Z" fill="#8C583A"/>
      <ellipse cx="32" cy="22" rx="14" ry="4" fill="#FFFDF9" stroke="#3A2518" stroke-width="2"/>
      <path d="M27 22C29 20 35 20 37 22" stroke="#8C6249" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    tea: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="30" cy="50" rx="19" ry="4.5" fill="#E3D4C3"/>
      <path d="M16 26H44V37C44 44 38 48 30 48C22 48 16 44 16 37V26Z" fill="#FFFDF9" stroke="#6D4934" stroke-width="2.2"/>
      <path d="M44 29H48C50.5 29 52 31 52 33.5C52 36 50.5 38 48 38H44" stroke="#6D4934" stroke-width="2.2"/>
      <ellipse cx="30" cy="26" rx="14" ry="4" fill="#C97338" stroke="#6D4934" stroke-width="1.8"/>
      <path d="M35 26L41 36" stroke="#8C6249" stroke-width="1.6"/>
      <rect x="39" y="35" width="6" height="7" rx="1" fill="#F2D7B6" stroke="#6D4934" stroke-width="1.3"/>
    </svg>`,
    "cream-soda": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 22H43L40 48H24L21 22Z" fill="#32A87A" stroke="#265442" stroke-width="2.2"/>
      <circle cx="32" cy="20" r="8" fill="#FFFDF5" stroke="#3A2518" stroke-width="2"/>
      <circle cx="35" cy="12" r="3.2" fill="#C93838"/>
    </svg>`,
    cocktail: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 18H48L32 37L16 18Z" fill="#F4A57B" stroke="#3A2518" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M32 37V52M23 52H41" stroke="#3A2518" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="43" cy="17" r="4" fill="#E8C65B" stroke="#3A2518" stroke-width="1.6"/>
    </svg>`,
    beer: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="19" y="20" width="23" height="32" rx="3" fill="#F2B830" stroke="#3A2518" stroke-width="2.3"/>
      <path d="M42 25H47C49.5 25 51 27 51 30V40C51 43 49.5 45 47 45H42" stroke="#3A2518" stroke-width="2.3"/>
      <path d="M18 20C18 15 23 13 27 15C29 12 35 12 37 15C40 14 43 16 43 20Z" fill="#FFFDF9" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    shochu: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 20H43L40 50H24L21 20Z" fill="#EBF4F8" stroke="#3A2518" stroke-width="2.3" stroke-linejoin="round"/>
      <path d="M22.5 32H41.5L40 49H24L22.5 32Z" fill="#D4E8F2"/>
      <rect x="26" y="25" width="7" height="7" rx="1.5" transform="rotate(-12 26 25)" fill="#FFFFFF" stroke="#8FB4C7" stroke-width="1.5"/>
    </svg>`,
    highball: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22 14H42L40 52H24L22 14Z" fill="#FBE59B" stroke="#3A2518" stroke-width="2.3" stroke-linejoin="round"/>
      <circle cx="35" cy="22" r="4" fill="#F4C93B" stroke="#9D7214" stroke-width="1.5"/>
      <circle cx="28" cy="36" r="1.5" fill="#FFFDF5"/><circle cx="34" cy="43" r="1.5" fill="#FFFDF5"/>
    </svg>`,
    wine: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 15H43C43 26 39 33 32 33C25 33 21 26 21 15Z" fill="#9E2A3B" stroke="#3A2518" stroke-width="2.2"/>
      <path d="M32 33V52M23 52H41" stroke="#3A2518" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    bottle: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M28 11H36V20L41 26V52H23V26L28 20V11Z" fill="#5D3A24" stroke="#3A2518" stroke-width="2.2" stroke-linejoin="round"/>
      <rect x="26" y="31" width="12" height="12" rx="1.5" fill="#F5E6D0"/>
    </svg>`,
    "coffee-float": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 22H44L41 51H23L20 22Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="20" r="8" fill="#FFF8E0" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "cola-float": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 22H44L41 51H23L20 22Z" fill="#5A1C12" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="32" cy="20" r="8" fill="#FFF8E0" stroke="#3A2518" stroke-width="2"/>
    </svg>`,
    "iced-coffee": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#3B2316" stroke="#3A2518" stroke-width="2.2"/>
      <rect x="25" y="25" width="7" height="7" rx="1.5" fill="#E8DFD5" opacity="0.75"/>
      <path d="M36 9L32 24" stroke="#8C6249" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,
    "iced-tea": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#C97338" stroke="#3A2518" stroke-width="2.2"/>
      <rect x="26" y="25" width="7" height="7" rx="1.5" fill="#FFF3E0" opacity="0.75"/>
      <path d="M36 9L32 24" stroke="#6D4934" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,
    cola: `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#5A1C12" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="28" cy="36" r="1.6" fill="#F4D6C8"/><circle cx="35" cy="43" r="1.6" fill="#F4D6C8"/>
      <path d="M36 9L32 24" stroke="#B83B3B" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,
    "ginger-ale": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#F2C96B" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="28" cy="36" r="1.6" fill="#FFFDF5"/><circle cx="35" cy="43" r="1.6" fill="#FFFDF5"/>
    </svg>`,
    "lemon-squash": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#FFF2A8" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="34" cy="35" r="7.5" fill="#F2C94C" stroke="#B07D12" stroke-width="1.6"/>
    </svg>`,
    "melon-soda": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#32A87A" stroke="#265442" stroke-width="2.2"/>
      <circle cx="28" cy="36" r="1.6" fill="#E9FFF5"/><circle cx="35" cy="43" r="1.6" fill="#E9FFF5"/>
    </svg>`,
    "orange-juice": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#F79B34" stroke="#3A2518" stroke-width="2.2"/>
      <circle cx="34" cy="27" r="5" fill="#FFBE6B"/>
    </svg>`,
    "oolong-green": `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 18H44L41 53H23L20 18Z" fill="#9BB55B" stroke="#3A2518" stroke-width="2.2"/>
      <rect x="26" y="25" width="7" height="7" rx="1.5" fill="#F3F8E4" opacity="0.75"/>
    </svg>`
  };

  let state = {
    lang: "ja",
    category: "all",
    filter: "all",
    activeItem: null,
    selectedVariantId: null,
    selectedTemp: null,
    selectedSizeId: null,
    selectedTakeout: false,
    selectedDrinkId: null,
    selectedUpgradeId: "none",
    selectedDessertId: null,
    memoStaffJa: false,
    memo: loadMemo()
  };

  function loadMemo() {
    try {
      const raw = sessionStorage.getItem("resan_order_memo_v2");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveMemo() {
    try {
      sessionStorage.setItem("resan_order_memo_v2", JSON.stringify(state.memo));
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
    promoPill: document.getElementById("promoPill"),
    promoTitle: document.getElementById("promoTitle"),
    promoEatInTitle: document.getElementById("promoEatInTitle"),
    promoEatInText: document.getElementById("promoEatInText"),
    promoTakeoutTitle: document.getElementById("promoTakeoutTitle"),
    promoTakeoutText: document.getElementById("promoTakeoutText"),
    promoContainerText: document.getElementById("promoContainerText"),
    categoryTabs: document.getElementById("categoryTabs"),
    filterRow: document.getElementById("filterRow"),
    filterAll: document.getElementById("filterAll"),
    filterSet: document.getElementById("filterSet"),
    filterSalad: document.getElementById("filterSalad"),
    filterTakeout: document.getElementById("filterTakeout"),
    filterNight: document.getElementById("filterNight"),
    filterAlcohol: document.getElementById("filterAlcohol"),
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
    tempOptionGroup: document.getElementById("tempOptionGroup"),
    tempOptionLabel: document.getElementById("tempOptionLabel"),
    tempOptionPills: document.getElementById("tempOptionPills"),
    takeoutOptionGroup: document.getElementById("takeoutOptionGroup"),
    takeoutOptionLabel: document.getElementById("takeoutOptionLabel"),
    takeoutOptionPills: document.getElementById("takeoutOptionPills"),
    sizeOptionGroup: document.getElementById("sizeOptionGroup"),
    sizeOptionLabel: document.getElementById("sizeOptionLabel"),
    sizeOptionPills: document.getElementById("sizeOptionPills"),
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
    memoSheet: document.getElementById("memoSheet"),
    closeMemoBtn: document.getElementById("closeMemoBtn"),
    memoSheetTitle: document.getElementById("memoSheetTitle"),
    memoSheetHint: document.getElementById("memoSheetHint"),
    memoStaffBar: document.getElementById("memoStaffBar"),
    memoStaffToggleBtn: document.getElementById("memoStaffToggleBtn"),
    memoItemsList: document.getElementById("memoItemsList"),
    memoTotalLabel: document.getElementById("memoTotalLabel"),
    memoTotalPrice: document.getElementById("memoTotalPrice"),
    clearMemoBtn: document.getElementById("clearMemoBtn"),
    doneMemoBtn: document.getElementById("doneMemoBtn"),
    toast: document.getElementById("toast")
  };

  function tLang(lang, key) {
    return UI_TEXT[lang][key];
  }

  function formatYenLang(amount, lang) {
    if (amount === null || amount === undefined) return tLang(lang, "priceTbd");
    return "¥" + amount.toLocaleString("ja-JP");
  }

  function formatYen(amount) {
    return formatYenLang(amount, state.lang);
  }

  function t(key) {
    return tLang(state.lang, key);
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

    el.promoPill.textContent = t("promoPill");
    el.promoTitle.textContent = t("promoTitle");
    el.promoEatInTitle.textContent = t("promoEatInTitle");
    el.promoEatInText.textContent = t("promoEatInText");
    el.promoTakeoutTitle.textContent = t("promoTakeoutTitle");
    el.promoTakeoutText.textContent = t("promoTakeoutText");
    el.promoContainerText.textContent = t("promoContainerText");

    el.filterAll.textContent = t("filterAll");
    el.filterSet.textContent = t("filterSet");
    el.filterSalad.textContent = t("filterSalad");
    el.filterTakeout.textContent = t("filterTakeout");
    el.filterNight.textContent = t("filterNight");
    el.filterAlcohol.textContent = t("filterAlcohol");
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
    if (state.filter === "night") return Boolean(item.isNight);
    if (state.filter === "alcohol") return Boolean(item.isAlcohol);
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
      let badgeCls = "item-badge";
      if (item.isNight) badgeCls += " is-night";
      else if (item.isAlcohol) badgeCls += " is-alcohol";
      badge.className = badgeCls;
      badge.textContent = item.badge[lang];
      topTags.appendChild(badge);
    }

    if (item.takeoutOk) {
      const takeoutBadge = document.createElement("span");
      takeoutBadge.className = "item-badge is-takeout";
      takeoutBadge.textContent = t("takeoutBadge");
      topTags.appendChild(takeoutBadge);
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
    price.className = "card-price" + (item.price === null ? " is-tbd" : "");
    price.textContent = item.hidePriceLabel ? "" : formatYen(item.price);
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
      if (
        item.setEligible ||
        item.sizeEligible ||
        (item.variants && item.variants.length > 0) ||
        (item.temps && item.temps.length > 0) ||
        item.takeoutOk
      ) {
        openDetailSheet(item);
      } else {
        addMemoEntry({
          item,
          variantId: null,
          temp: null,
          sizeId: null,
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
    let hasSetEligibleRendered = false;

    visibleCategories.forEach((cat) => {
      const items = ITEMS.filter(
        (item) => item.category === cat.id && matchesFilter(item)
      );
      if (items.length === 0) return;

      totalRendered += items.length;
      if (items.some((item) => item.setEligible)) {
        hasSetEligibleRendered = true;
      }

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
      }
      if (cat.id === "pizza" || cat.id === "coffee" || cat.id === "cocoa" || cat.id === "softdrink" || cat.id === "float") {
        const takeoutPill = document.createElement("span");
        takeoutPill.className = "section-note-pill is-takeout";
        takeoutPill.textContent = t("takeoutBadge");
        titleWrap.appendChild(takeoutPill);
      }
      if (cat.id === "night") {
        const note = document.createElement("span");
        note.className = "section-note-pill is-night";
        note.textContent = t("nightBadge");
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
    el.setGuideCard.classList.toggle("hidden", !hasSetEligibleRendered);
  }

  function getContainerFee(item, takeout) {
    if (!takeout || !item || !item.takeoutOk) return 0;
    return item.takeoutType === "drink"
      ? PRICING.containerFee.drink
      : PRICING.containerFee.food;
  }

  function getSizeExtra(item, sizeId, takeout) {
    if (!item || !item.sizeEligible || !sizeId) return 0;
    const sizeObj = PRICING.sizes.find((s) => s.id === sizeId);
    if (!sizeObj) return 0;
    return takeout ? sizeObj.takeoutExtra : sizeObj.eatInExtra;
  }

  function computeActiveSheetTotal() {
    const item = state.activeItem;
    if (!item) return 0;
    if (item.price === null || item.price === undefined) return null;

    let total = item.price;
    if (item.variants && item.variants.length > 0) {
      const variant = item.variants.find((v) => v.id === state.selectedVariantId) || item.variants[0];
      total = variant.price;
    }

    total += getContainerFee(item, state.selectedTakeout);
    total += getSizeExtra(item, state.selectedSizeId, state.selectedTakeout);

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
    el.detailPrice.textContent = state.activeItem.hidePriceLabel ? "" : formatYen(total);
    el.detailPrice.classList.toggle("hidden", Boolean(state.activeItem.hidePriceLabel));
    if (state.activeItem.soldOut) {
      el.addToMemoBtn.disabled = true;
      el.addToMemoBtn.textContent = t("soldOut");
    } else if (total === null) {
      el.addToMemoBtn.disabled = false;
      el.addToMemoBtn.textContent = t("addToMemoPrefix");
    } else {
      el.addToMemoBtn.disabled = false;
      el.addToMemoBtn.textContent = `${t("addToMemoPrefix")}（${formatYen(total)}）`;
    }
  }

  function renderSizeOptionsInSheet(item) {
    const lang = state.lang;
    if (!item.sizeEligible) {
      el.sizeOptionGroup.classList.add("hidden");
      return;
    }
    el.sizeOptionGroup.classList.remove("hidden");
    el.sizeOptionLabel.textContent = t("sizeOptionLabel");
    el.sizeOptionPills.replaceChildren();

    PRICING.sizes.forEach((sizeObj) => {
      const extra = state.selectedTakeout ? sizeObj.takeoutExtra : sizeObj.eatInExtra;
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "option-pill" + (state.selectedSizeId === sizeObj.id ? " selected" : "");
      pill.textContent = extra > 0 ? `${sizeObj.label[lang]} (+${formatYen(extra)})` : sizeObj.label[lang];
      pill.addEventListener("click", () => {
        state.selectedSizeId = sizeObj.id;
        renderSizeOptionsInSheet(item);
        updateDetailPriceAndButton();
      });
      el.sizeOptionPills.appendChild(pill);
    });
  }

  function openDetailSheet(item) {
    state.activeItem = item;
    state.selectedVariantId = item.variants && item.variants.length > 0 ? item.variants[0].id : null;
    state.selectedTemp = item.temps && item.temps.length > 0 ? item.temps[0] : null;
    state.selectedSizeId = item.sizeEligible ? "regular" : null;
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
      let cls = "item-badge";
      if (item.isNight) cls += " is-night";
      else if (item.isAlcohol) cls += " is-alcohol";
      b.className = cls;
      b.textContent = item.badge[lang];
      el.detailBadges.appendChild(b);
    }
    if (item.takeoutOk) {
      const tk = document.createElement("span");
      tk.className = "item-badge is-takeout";
      tk.textContent = t("takeoutBadge");
      el.detailBadges.appendChild(tk);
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

    // 温度選択（ホット / アイス）
    if (item.temps && item.temps.length > 0) {
      el.tempOptionGroup.classList.remove("hidden");
      el.tempOptionLabel.textContent = t("tempOptionLabel");
      el.tempOptionPills.replaceChildren();
      item.temps.forEach((temp) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "option-pill" + (state.selectedTemp === temp ? " selected" : "");
        pill.textContent = t(temp);
        pill.addEventListener("click", () => {
          state.selectedTemp = temp;
          el.tempOptionPills.querySelectorAll(".option-pill").forEach((p, idx) => {
            p.classList.toggle("selected", item.temps[idx] === temp);
          });
        });
        el.tempOptionPills.appendChild(pill);
      });
    } else {
      el.tempOptionGroup.classList.add("hidden");
    }

    // テイクアウト選択
    if (item.takeoutOk) {
      const fee = getContainerFee(item, true);
      el.takeoutOptionGroup.classList.remove("hidden");
      el.takeoutOptionLabel.textContent = t("takeoutOptionLabel");
      el.takeoutOptionPills.replaceChildren();
      [
        { value: false, label: t("eatIn") },
        { value: true, label: `${t("takeoutWithFee")}${formatYen(fee)}）` }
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
          renderSizeOptionsInSheet(item);
          updateDetailPriceAndButton();
        });
        el.takeoutOptionPills.appendChild(pill);
      });
    } else {
      el.takeoutOptionGroup.classList.add("hidden");
    }

    // サイズ選択（ランチ・夜メニュー）
    renderSizeOptionsInSheet(item);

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
    if (!item) return { found: false, price: 0 };
    if (item.price === null || item.price === undefined) return { found: true, price: null };

    let price = item.price;
    if (entry.variantId && item.variants) {
      const v = item.variants.find((x) => x.id === entry.variantId);
      if (v) price = v.price;
    }
    price += getContainerFee(item, entry.takeout);
    price += getSizeExtra(item, entry.sizeId, entry.takeout);
    if (entry.drinkId) {
      price += SETS.drinkBasePrice;
      const u = SETS.drinkUpgrades.find((x) => x.id === entry.upgradeId);
      if (u) price += u.extraPrice;
    }
    if (entry.dessertId) {
      const d = SETS.desserts.find((x) => x.id === entry.dessertId);
      if (d) price += d.price;
    }
    return { found: true, price };
  }

  function addMemoEntry({ item, variantId, temp, sizeId, takeout, drinkId, upgradeId, dessertId }) {
    const key = [
      item.id,
      variantId || "base",
      temp || "notemp",
      sizeId || "nosize",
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
        temp: temp || null,
        sizeId: sizeId || null,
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

  function formatMemoTotals(totalPrice, hasTbd) {
    if (hasTbd && totalPrice === 0) return t("priceTbd");
    if (hasTbd) return `${formatYen(totalPrice)}${t("memoTbdSuffix")}`;
    return formatYen(totalPrice);
  }

  function renderMemoBar() {
    let totalCount = 0;
    let totalPrice = 0;
    let hasTbd = false;

    state.memo.forEach((entry) => {
      const res = calculateEntryUnitPrice(entry);
      if (!res.found) return;
      totalCount += entry.qty;
      if (res.price === null) {
        hasTbd = true;
      } else {
        totalPrice += res.price * entry.qty;
      }
    });

    el.memoCountBadge.textContent = String(totalCount);
    el.memoBarTotal.textContent = formatMemoTotals(totalPrice, hasTbd);
    el.memoBarWrap.classList.toggle("hidden", totalCount === 0);
  }

  function openMemoSheet() {
    state.memoStaffJa = false;
    renderMemoSheetBody();
    el.memoBackdrop.classList.remove("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeMemoSheet() {
    el.memoBackdrop.classList.add("hidden");
    el.memoBackdrop.setAttribute("aria-hidden", "true");
  }

  function buildEntryDetails(entry, item, res, displayLang, includePrice) {
    const details = [];
    if (entry.variantId && item.variants) {
      const v = item.variants.find((x) => x.id === entry.variantId);
      if (v) details.push(v.label[displayLang]);
    }
    if (entry.temp) {
      details.push(tLang(displayLang, entry.temp));
    }
    if (item.takeoutOk) {
      if (entry.takeout) {
        const fee = getContainerFee(item, true);
        details.push(`${tLang(displayLang, "takeoutShort")}（+${formatYenLang(fee, displayLang)}）`);
      } else {
        details.push(tLang(displayLang, "eatInShort"));
      }
    }
    if (item.sizeEligible && entry.sizeId) {
      const sObj = PRICING.sizes.find((s) => s.id === entry.sizeId);
      const sExtra = getSizeExtra(item, entry.sizeId, entry.takeout);
      if (sObj) {
        details.push(
          sExtra > 0
            ? `${sObj.label[displayLang]} (+${formatYenLang(sExtra, displayLang)})`
            : sObj.label[displayLang]
        );
      }
    }
    if (entry.drinkId) {
      const d = SETS.drinks.find((x) => x.id === entry.drinkId);
      const u = SETS.drinkUpgrades.find((x) => x.id === entry.upgradeId);
      if (d) {
        let text = `${tLang(displayLang, "drinkSetTag")}: ${d.label[displayLang]}`;
        if (u && u.extraPrice > 0) text += ` (${u.label[displayLang]})`;
        details.push(text);
      }
    }
    if (entry.dessertId) {
      const ds = SETS.desserts.find((x) => x.id === entry.dessertId);
      if (ds) details.push(`${tLang(displayLang, "dessertSetTag")}: ${ds.label[displayLang]}`);
    }
    if (includePrice && !(res.price === null && item.hidePriceLabel)) {
      details.push(
        res.price === null
          ? tLang(displayLang, "priceTbd")
          : formatYenLang(res.price * entry.qty, displayLang)
      );
    }
    return details;
  }

  function renderMemoSheetBody() {
    const isStaffJa = state.lang === "en" && state.memoStaffJa;
    const displayLang = isStaffJa ? "ja" : state.lang;

    el.memoSheet.classList.toggle("is-staff-ja", isStaffJa);
    el.memoStaffBar.classList.toggle("hidden", state.lang !== "en" || state.memo.length === 0);

    if (state.lang === "en") {
      el.memoStaffToggleBtn.classList.toggle("is-active", isStaffJa);
      el.memoStaffToggleBtn.textContent = isStaffJa
        ? "✓ スタッフ提示用：日本語表示中（Tap to return to English）"
        : "🇯🇵 日本語で表示（店員さん提示用） / Show in Japanese";
    }

    el.memoSheetTitle.textContent = isStaffJa
      ? "ご注文メモ（スタッフ確認用）"
      : tLang(displayLang, "memoSheetTitle");
    el.memoSheetHint.textContent = isStaffJa
      ? "このままスタッフにお見せください。"
      : tLang(displayLang, "memoSheetHint");
    el.memoTotalLabel.textContent = tLang(displayLang, "memoTotalLabel");
    el.clearMemoBtn.textContent = tLang(displayLang, "clearMemo");
    el.doneMemoBtn.textContent = isStaffJa ? "メニューに戻る / Back" : tLang(displayLang, "doneMemo");

    el.memoItemsList.replaceChildren();
    let totalPrice = 0;
    let hasTbd = false;

    if (state.memo.length === 0) {
      const p = document.createElement("p");
      p.className = "empty-state";
      p.textContent = tLang(displayLang, "memoEmpty");
      el.memoItemsList.appendChild(p);
      el.memoTotalPrice.textContent = formatYenLang(0, displayLang);
      return;
    }

    state.memo.forEach((entry, idx) => {
      const item = ITEMS.find((i) => i.id === entry.itemId);
      if (!item) return;

      const res = calculateEntryUnitPrice(entry);
      if (res.price === null) {
        hasTbd = true;
      } else {
        totalPrice += res.price * entry.qty;
      }

      const row = document.createElement("div");
      row.className = "memo-row";

      const info = document.createElement("div");
      info.className = "memo-row-info";

      const title = document.createElement("p");
      title.className = "memo-row-title";
      title.textContent = item.name[displayLang];

      const details = buildEntryDetails(entry, item, res, displayLang, true);
      const meta = document.createElement("p");
      meta.className = "memo-row-meta";
      meta.textContent = details.join(" ／ ");

      info.appendChild(title);
      info.appendChild(meta);

      // 英語表示中もスタッフが一目で分かるよう日本語サブ表記を表示
      if (state.lang === "en" && !isStaffJa) {
        const jaDetails = buildEntryDetails(entry, item, res, "ja", false);
        const jaSub = document.createElement("p");
        jaSub.className = "memo-row-ja-sub";
        jaSub.textContent =
          jaDetails.length > 0
            ? `日本語: ${item.name.ja}（${jaDetails.join(" ／ ")}）`
            : `日本語: ${item.name.ja}`;
        info.appendChild(jaSub);
      }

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

    el.memoTotalPrice.textContent = hasTbd && totalPrice === 0
      ? tLang(displayLang, "priceTbd")
      : hasTbd
        ? `${formatYenLang(totalPrice, displayLang)}${tLang(displayLang, "memoTbdSuffix")}`
        : formatYenLang(totalPrice, displayLang);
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
      state.memoStaffJa = false;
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
        temp: state.selectedTemp,
        sizeId: state.selectedSizeId,
        takeout: state.selectedTakeout,
        drinkId: state.selectedDrinkId,
        upgradeId: state.selectedUpgradeId,
        dessertId: state.selectedDessertId
      });
      closeDetailSheet();
    });

    el.openMemoBtn.addEventListener("click", openMemoSheet);
    el.memoStaffToggleBtn.addEventListener("click", () => {
      state.memoStaffJa = !state.memoStaffJa;
      renderMemoSheetBody();
    });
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
