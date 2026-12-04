/* ============================================================
   MAYA MART – app.js v10 (Full Bilingual Sheet + Description_hi Edition) (Blinkit Split-Pane + mayamart-images CDN)
   Connected to:
   - Google Sheet: TRIAL 001 -> 'mayamartmau.in' tab (14-Col Feed)
   - Image Repo:   github.com/amargupta-1/mayamart-images (<Marg_ID>.webp)
   ============================================================ */

'use strict';

const CONFIG = {
  SHEET_ID:            '1D_ksWAPlSRWVZgz3kaQi3-k8MygM-wxjZnkYLu1Dum0',
  SHEET_NAME:          'mayamartmau.in',
  IMAGE_REPO_USER:     'amargupta-1',
  IMAGE_REPO_NAME:     'mayamart-images',
  IMAGE_REPO_BRANCH:   'main',
  IMAGE_EXT:           '.webp',
  WA_NUMBER:           '919278224984',
  MIN_DELIVERY_ORDER:  299,
  PAGE_SIZE:           40,
  DEBOUNCE_MS:         260,
  RECENT_MAX:          10,
  STORE_NAME:          'Maya Mart',
  CACHE_KEY:           'mm_products_v10',
  CACHE_TTL:           15 * 60 * 1000, // 15 minutes
  EXCLUDED_CATEGORIES: ['UNCATEGORIZED STAGING', '-BLANK-', 'BLANK', '']
};


// ============================================================
// BILINGUAL ENGLISH / HINDI (हिंदी) TRANSLATION ENGINE
// ============================================================
let currentLang = localStorage.getItem('mm_lang') || 'en';

const I18N = {
  en: {
    langBtn: 'हिंदी',
    searchPlaceholder: 'Search products, brands, barcodes, categories…',
    searchMobilePlaceholder: 'Search products, brands, barcodes…',
    allPill: '🛒 All',
    allItemsRail: 'All Items',
    allAisles: 'All Aisles',
    brandLabel: 'Brand:',
    allBrands: 'All Brands',
    filterAll: 'All (In-Stock First)',
    filterInStock: 'In Stock',
    filterOffers: 'Offers',
    filterOos: 'Out of Stock',
    sortDefault: 'Sort: In-Stock First',
    sortLow: 'Price: Low → High',
    sortHigh: 'Price: High → Low',
    sortAz: 'Name: A → Z',
    sortZa: 'Name: Z → A',
    shopByCat: 'Shop by Category',
    shopByCatSub: 'Tap any category to explore subcategories & brands',
    allProducts: 'All Products',
    inStockBadge: '● In Stock',
    outStockBadge: '● Out of Stock',
    soldOutBadge: 'Out of Stock',
    addBtn: 'ADD',
    soldOutBtn: 'Sold Out',
    askRate: 'Ask Rate',
    addToCart: 'Add to Cart',
    shareProduct: 'Share Product',
    yourCart: 'Your Cart',
    cartEmpty: 'Your cart is empty',
    cartEmptySub: 'Add in-stock items to get started',
    homeDelivery: 'Home Delivery',
    storePickup: 'Store Pickup',
    yourNamePh: 'Your name *',
    addressPh: 'House / Street / Landmark in Mau *',
    sendWaBtn: 'Send Order via WhatsApp',
    estTotal: 'Estimated Total',
    pastOrders: 'Past Orders',
    reorderBtn: 'Reorder All',
    recentViewed: 'Recently Viewed',
    wholesaleTitle: 'Buying in Bulk or for Events?',
    wholesaleSub: 'Get special wholesale pricing for large orders, hostels & functions. Contact us directly for best rates.',
    wholesaleBtn: 'Request Wholesale Pricing',
    deliveryNoticeHtml: '<strong>Home Delivery Notice:</strong> Minimum order of <strong>₹299</strong> for Free Home Delivery in Mau (Store Pickup has ₹0 minimum).',
    slide1Tag: 'Same-Day Home Delivery',
    slide1Title: 'Free Home Delivery in Mau on Orders ₹299+',
    slide1Desc: 'Order groceries, staples & daily essentials directly on WhatsApp. Fast doorstep delivery across Sahadatpura & Mau.',
    slide1Cta: 'Start Shopping',
    slide2Tag: 'Wholesale & Family Packs',
    slide2Title: 'Save More on Atta, Rice, Oils, Pulses & Spices',
    slide2Desc: 'Special store rates & bulk discounts for monthly household ration, hostels & events.',
    slide2Cta: 'Browse Categories',
    slide3Tag: 'Quick WhatsApp Order',
    slide3Title: '1,600+ Live Products · Easy Store Pickup or Delivery',
    slide3Desc: 'Filter by Category, Subcategory, or Brand in seconds and send your cart straight to 9278224984.',
    slide3Cta: 'Chat on WhatsApp',
    footerSub: 'Proprietor: Amar Gupta · By Pass Road, Sahadatpura, Mau',
    footerDisc: 'Prices shown reflect store rates & MRP. Final bill amount confirmed before delivery or pickup.'
  },
  hi: {
    langBtn: 'EN',
    searchPlaceholder: 'राशन, ब्रांड, बारकोड या कैटेगरी खोजें…',
    searchMobilePlaceholder: 'प्रोडक्ट, ब्रांड या बारकोड खोजें…',
    allPill: '🛒 सभी',
    allItemsRail: 'सभी सामान',
    allAisles: 'सभी कैटेगरी',
    brandLabel: 'ब्रांड:',
    allBrands: 'सभी ब्रांड',
    filterAll: 'सभी (उपलब्ध पहले)',
    filterInStock: 'उपलब्ध (In Stock)',
    filterOffers: 'ऑफर / छूट',
    filterOos: 'स्टॉक खत्म',
    sortDefault: 'क्रम: उपलब्ध पहले',
    sortLow: 'दाम: कम से ज़्यादा',
    sortHigh: 'दाम: ज़्यादा से कम',
    sortAz: 'नाम: A → Z',
    sortZa: 'नाम: Z → A',
    shopByCat: 'कैटेगरी के अनुसार खरीदें',
    shopByCatSub: 'सब-कैटेगरी और ब्रांड देखने के लिए किसी भी कैटेगरी पर टैप करें',
    allProducts: 'सभी प्रोडक्ट्स',
    inStockBadge: '● उपलब्ध है',
    outStockBadge: '● स्टॉक नहीं है',
    soldOutBadge: 'स्टॉक खत्म',
    addBtn: 'जोड़ें +',
    soldOutBtn: 'खत्म',
    askRate: 'रेट पूछें',
    addToCart: 'कार्ट में जोड़ें',
    shareProduct: 'प्रोडक्ट शेयर करें',
    yourCart: 'आपका कार्ट',
    cartEmpty: 'आपका कार्ट खाली है',
    cartEmptySub: 'ऑर्डर शुरू करने के लिए सामान जोड़ें',
    homeDelivery: 'होम डिलीवरी',
    storePickup: 'स्टोर पिकअप',
    yourNamePh: 'आपका नाम *',
    addressPh: 'मऊ में घर / गली / नज़दीकी पहचान *',
    sendWaBtn: 'व्हाट्सएप पर ऑर्डर भेजें',
    estTotal: 'अनुमानित कुल राशि',
    pastOrders: 'पिछले ऑर्डर',
    reorderBtn: 'दोबारा ऑर्डर करें',
    recentViewed: 'हाल ही में देखे गए',
    wholesaleTitle: 'थोक (Wholesale) या शादी-ब्याह के लिए सामान चाहिए?',
    wholesaleSub: 'बड़े ऑर्डर, हॉस्टल और कार्यक्रमों के लिए विशेष थोक रेट पाएं। सीधे व्हाट्सएप पर संपर्क करें।',
    wholesaleBtn: 'थोक रेट पूछें',
    deliveryNoticeHtml: '<strong>होम डिलीवरी सूचना:</strong> मऊ में <strong>₹299</strong> या उससे अधिक के ऑर्डर पर फ्री होम डिलीवरी (स्टोर पिकअप पर कोई न्यूनतम सीमा नहीं)।',
    slide1Tag: 'उसी दिन होम डिलीवरी',
    slide1Title: 'मऊ में ₹299+ के ऑर्डर पर फ्री होम डिलीवरी',
    slide1Desc: 'राशन, आटा, दाल, तेल और रोज़मर्रा का सामान सीधे व्हाट्सएप पर मंगाएं। सहादतपुरा व पूरे मऊ में तेज़ डिलीवरी।',
    slide1Cta: 'खरीदारी शुरू करें',
    slide2Tag: 'थोक एवं फैमिली पैक',
    slide2Title: 'आटा, चावल, तेल, दाल और मसालों पर ज़्यादा बचत',
    slide2Desc: 'महीने के राशन, हॉस्टल और आयोजनों के लिए विशेष स्टोर रेट और छूट।',
    slide2Cta: 'कैटेगरी देखें',
    slide3Tag: 'आसान व्हाट्सएप ऑर्डर',
    slide3Title: '1,600+ लाइव प्रोडक्ट्स · आसान पिकअप या डिलीवरी',
    slide3Desc: 'कैटेगरी या ब्रांड चुनें और अपना कार्ट सीधे 9278224984 पर भेजें।',
    slide3Cta: 'व्हाट्सएप पर बात करें',
    footerSub: 'प्रोप्राइटर: अमर गुप्ता · बाई पास रोड, सहादतपुरा, मऊ',
    footerDisc: 'दिखाए गए दाम स्टोर रेट और MRP पर आधारित हैं। अंतिम बिल डिलीवरी या पिकअप से पहले कन्फर्म किया जाएगा।'
  }
};

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

function applyLanguage() {
  const lbl = document.getElementById('langToggleLabel');
  if (lbl) lbl.textContent = t('langBtn');

  const sDesk = document.getElementById('searchInput');
  if (sDesk) sDesk.placeholder = t('searchPlaceholder');
  const sMob = document.getElementById('searchInputMobile');
  if (sMob) sMob.placeholder = t('searchMobilePlaceholder');

  const delNotice = document.querySelector('#deliveryNoticeBar .delivery-notice-left span');
  if (delNotice) delNotice.innerHTML = t('deliveryNoticeHtml');

  const slides = document.querySelectorAll('.promo-slide');
  if (slides.length >= 3) {
    slides[0].querySelector('.promo-tag').innerHTML = `<i class="fa-solid fa-truck-fast"></i> ${t('slide1Tag')}`;
    slides[0].querySelector('.promo-title').textContent = t('slide1Title');
    slides[0].querySelector('.promo-desc').textContent = t('slide1Desc');
    slides[0].querySelector('.promo-cta').innerHTML = `${t('slide1Cta')} <i class="fa-solid fa-arrow-right"></i>`;

    slides[1].querySelector('.promo-tag').innerHTML = `<i class="fa-solid fa-tags"></i> ${t('slide2Tag')}`;
    slides[1].querySelector('.promo-title').textContent = t('slide2Title');
    slides[1].querySelector('.promo-desc').textContent = t('slide2Desc');
    slides[1].querySelector('.promo-cta').innerHTML = `${t('slide2Cta')} <i class="fa-solid fa-grid-2"></i>`;

    slides[2].querySelector('.promo-tag').innerHTML = `<i class="fa-brands fa-whatsapp"></i> ${t('slide3Tag')}`;
    slides[2].querySelector('.promo-title').textContent = t('slide3Title');
    slides[2].querySelector('.promo-desc').textContent = t('slide3Desc');
    slides[2].querySelector('.promo-cta').innerHTML = `${t('slide3Cta')} <i class="fa-brands fa-whatsapp"></i>`;
  }

  const catTitle = document.querySelector('#categories .section-title');
  if (catTitle) catTitle.textContent = t('shopByCat');
  const catSub = document.querySelector('#categories .section-sub');
  if (catSub) catSub.textContent = t('shopByCatSub');

  const brandLbl = document.querySelector('.brand-filter-label');
  if (brandLbl) brandLbl.innerHTML = `<i class="fa-solid fa-tag"></i> ${t('brandLabel')}`;

  const fAll = document.querySelector('[data-filter="all"]');
  if (fAll) fAll.textContent = t('filterAll');
  const fIn = document.querySelector('[data-filter="instock"]');
  if (fIn) fIn.textContent = t('filterInStock');
  const fSale = document.querySelector('[data-filter="sale"]');
  if (fSale) fSale.textContent = t('filterOffers');
  const fOos = document.querySelector('[data-filter="outofstock"]');
  if (fOos) fOos.textContent = t('filterOos');

  const sortSel = document.getElementById('sortSelect');
  if (sortSel && sortSel.options.length >= 5) {
    sortSel.options[0].text = t('sortDefault');
    sortSel.options[1].text = t('sortLow');
    sortSel.options[2].text = t('sortHigh');
    sortSel.options[3].text = t('sortAz');
    sortSel.options[4].text = t('sortZa');
  }

  const recTitle = document.querySelector('#recentSection .section-title');
  if (recTitle) recTitle.textContent = t('recentViewed');

  const wsTitle = document.querySelector('.wholesale-text h2');
  if (wsTitle) wsTitle.textContent = t('wholesaleTitle');
  const wsSub = document.querySelector('.wholesale-text p');
  if (wsSub) wsSub.textContent = t('wholesaleSub');
  const wsBtn = document.getElementById('wholesaleBtn');
  if (wsBtn) wsBtn.innerHTML = `<i class="fa-brands fa-whatsapp"></i> ${t('wholesaleBtn')}`;

  const fSub = document.getElementById('footerSubText');
  if (fSub) fSub.textContent = t('footerSub');
  const fDisc = document.querySelector('.footer-disclaimer');
  if (fDisc) fDisc.textContent = t('footerDisc');

  if (allProducts.length) {
    buildCategoryNav();
    buildCategoryGrid();
    buildTaxonomyBars();
    updateTitle();
    applyFiltersAndRender();
  }
}

function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'hi' : 'en';
  localStorage.setItem('mm_lang', currentLang);
  applyLanguage();
  showToast(currentLang === 'hi' ? '🇮🇳 भाषा: हिंदी चुनी गई' : '🌐 Language: English selected');
}

const MAIN_CAT_ICONS = {
  'GROCERY & KITCHEN':         ['🌾', '🌶️', '🫙', '🫘', '🍚', '🧂'],
  'PERSONAL CARE':             ['🧼', '🧴', '🪥', '💇', '🌸', '✨'],
  'CLEANING & HOUSEHOLD':      ['🧹', '🫧', '🪣', '🧽', '🧴', '🧻'],
  'SNACKS & MUNCHIES':         ['🍿', '🥨', '🍪', '🥜', '🍘', '🧆'],
  'POOJA NEEDS':               ['🪔', '🕯️', '🌺', '🕉️', '✨', '🥥'],
  'BREAKFAST & BEVERAGES':     ['☕', '🍵', '🥛', '🥣', '🧃', '🍞'],
  'DAIRY & BREAKFAST':         ['🥛', '🧈', '🧀', '🥣', '🍞', '🍯'],
  'BEVERAGES & TEA':           ['🍵', '☕', '🧃', '🥤', '🧋', '🍃'],
  'PACKAGED & INSTANT FOOD':   ['🍜', '🍝', '🥫', '🍲', '🍛', '🍱'],
  'SWEETS & CHOCOLATES':       ['🍫', '🍬', '🍭', '🧁', '🍩', '🍮'],
  'HEALTH & WELLNESS':         ['💪', '🍯', '🌿', '💊', '🥗', '⚡'],
  'BABY CARE':                 ['👶', '🍼', '🧸', '🎀', '🛁', '🌸'],
  'ELECTRONICS & ELECTRICALS': ['🔋', '💡', '🔌', '🔦', '⚡', '🎧'],
  'GENERAL GROCERY':           ['🛒', '🏪', '🛍️', '📦', '🧺', '🎁'],
  'DEFAULT':                   ['🛒', '📦', '🏪', '🛍️', '🎁', '🧺']
};

const SUBCAT_KEYWORD_ICONS = [
  { keys: ['ATTA', 'FLOUR', 'BESAN', 'SOOJI', 'MAIDA'], icon: '🌾' },
  { keys: ['RICE', 'POHA', 'MURI'], icon: '🍚' },
  { keys: ['DAL', 'PULSE', 'LEGUMES', 'CHANA', 'RAJMA'], icon: '🫘' },
  { keys: ['OIL', 'GHEE', 'VANASPATI'], icon: '🫙' },
  { keys: ['SPICE', 'MASALA', 'HALDI', 'MIRCH', 'SALT', 'JEERA'], icon: '🌶️' },
  { keys: ['DRY FRUIT', 'ALMOND', 'CASHEW', 'KISMIS', 'NUT'], icon: '🥜' },
  { keys: ['SUGAR', 'JAGGERY', 'GUD'], icon: '🍯' },
  { keys: ['TEA', 'CHAI', 'COFFEE'], icon: '☕' },
  { keys: ['JUICE', 'DRINK', 'SODA', 'BEVERAGE', 'SQUASH'], icon: '🧃' },
  { keys: ['MILK', 'DAIRY', 'BUTTER', 'CHEESE', 'PANEER', 'CURD'], icon: '🥛' },
  { keys: ['BISCUIT', 'COOKIE', 'RUSK', 'CAKE'], icon: '🍪' },
  { keys: ['CHIPS', 'NAMKEEN', 'BHUJIA', 'SNACK', 'POPCORN'], icon: '🍿' },
  { keys: ['NOODLE', 'PASTA', 'VERMICELLI', 'MACARONI'], icon: '🍜' },
  { keys: ['SAUCE', 'KETCHUP', 'JAM', 'PICKLE', 'ACHAR', 'VINEGAR'], icon: '🥫' },
  { keys: ['CHOCOLATE', 'CANDY', 'TOFFEE', 'SWEET', 'MITHAI'], icon: '🍫' },
  { keys: ['SOAP', 'BODY WASH', 'HANDWASH'], icon: '🧼' },
  { keys: ['SHAMPOO', 'HAIR', 'CONDITIONER'], icon: '💇' },
  { keys: ['TOOTH', 'ORAL', 'BRUSH', 'PASTE'], icon: '🪥' },
  { keys: ['CREAM', 'LOTION', 'FACE', 'SKIN', 'COSMETIC', 'POWDER', 'DEO', 'PERFUME'], icon: '🧴' },
  { keys: ['DETERGENT', 'SURF', 'WASH', 'FABRIC'], icon: '🫧' },
  { keys: ['CLEANER', 'PHENYL', 'HARPIC', 'LIZOL', 'DISH', 'VIM'], icon: '🧽' },
  { keys: ['BROOM', 'JHADU', 'MOP', 'SCRUB', 'WIPER'], icon: '🧹' },
  { keys: ['AGARBATTI', 'DHOOP', 'POOJA', 'CAMPHOR', 'DIYA', 'CANDLE'], icon: '🪔' },
  { keys: ['BABY', 'DIAPER', 'WIPE'], icon: '👶' },
  { keys: ['BATTERY', 'BULB', 'LED', 'ELECTRICAL'], icon: '🔋' }
];


// Built-in Instant Hindi Dictionaries for Categories, Subcategories & Pack Sizes
const MAIN_CAT_HI = {
  'GROCERY & KITCHEN': 'किराना और रसोई',
  'PERSONAL CARE': 'पर्सनल केयर',
  'CLEANING & HOUSEHOLD': 'सफाई और घरेलू सामान',
  'SNACKS & MUNCHIES': 'स्नैक्स और नमकीन',
  'POOJA NEEDS': 'पूजा सामग्री',
  'BREAKFAST & BEVERAGES': 'नाश्ता और पेय पदार्थ',
  'DAIRY & BREAKFAST': 'डेयरी और नाश्ता',
  'BEVERAGES & TEA': 'चाय और पेय पदार्थ',
  'PACKAGED & INSTANT FOOD': 'पैकेज्ड और इंस्टेंट फूड',
  'SWEETS & CHOCOLATES': 'मिठाई और चॉकलेट',
  'HEALTH & WELLNESS': 'स्वास्थ्य और वेलनेस',
  'BABY CARE': 'बेबी केयर',
  'ELECTRONICS & ELECTRICALS': 'इलेक्ट्रॉनिक्स और इलेक्ट्रिकल',
  'GENERAL GROCERY': 'जनरल किराना'
};

const SUBCAT_HI = {
  'SPICES & SEASONINGS': 'मसाले और सीज़निंग',
  'NAMKEEN & SAVOURIES': 'नमकीन और स्नैक्स',
  'HAIR OILS': 'हेयर ऑयल (बालों का तेल)',
  'BISCUITS & COOKIES': 'बिस्किट और कुकीज़',
  'INCENSE STICKS & AGARBATTI': 'अगरबत्ती और धूप',
  'ORAL CARE & TOOTHPASTE': 'ओरल केयर और टूथपेस्ट',
  'LAUNDRY CARE': 'कपड़े धोने का सामान',
  'ATTA, FLOURS & SOOJI': 'आटा, बेसन और सूजी',
  'RICE & RICE PRODUCTS': 'चावल और पोहा',
  'DALS & PULSES': 'दालें और दलहन',
  'OILS & GHEE': 'खाद्य तेल और घी',
  'EDIBLE OILS & GHEE': 'खाद्य तेल और घी',
  'DRY FRUITS & NUTS': 'ड्राई फ्रूट्स और मेवे',
  'SUGAR, JAGGERY & SALT': 'चीनी, गुड़ और नमक',
  'SALT, SUGAR & JAGGERY': 'नमक, चीनी और गुड़',
  'TEA & COFFEE': 'चाय और कॉफी',
  'JUICES & COLD DRINKS': 'जूस और कोल्ड ड्रिंक्स',
  'CHOCOLATES & CANDIES': 'चॉकलेट और टॉफी',
  'NOODLES & PASTA': 'नूडल्स और पास्ता',
  'SAUCES & SPREADS': 'सॉस, केचप और जैम',
  'PICKLES & CHUTNEYS': 'अचार और चटनी',
  'BATHING SOAPS & BODY WASH': 'नहाने का साबुन और बॉडी वॉश',
  'SHAMPOO & CONDITIONER': 'शैंपू और कंडीशनर',
  'SKIN & FACE CARE': 'त्वचा और फेस केयर',
  'DISHWASH & UTENSIL CLEANERS': 'बर्तन धोने का सामान',
  'FLOOR & TOILET CLEANERS': 'फर्श और टॉयलेट क्लीनर',
  'BROOMS, MOPS & BRUSHES': 'झाड़ू, पोंछा और ब्रश',
  'POOJA ESSENTIALS': 'पूजा की अन्य सामग्री',
  'DIAPERS & BABY WIPES': 'डायपर और बेबी वाइप्स',
  'BATTERIES & ELECTRICALS': 'बैटरी और इलेक्ट्रिकल'
};

function getLocalizedCategory(catEn, catHiFromSheet) {
  if (currentLang !== 'hi') return catEn;
  if (catHiFromSheet && catHiFromSheet.trim()) return catHiFromSheet.trim();
  const key = String(catEn || '').toUpperCase().trim();
  return MAIN_CAT_HI[key] || catEn;
}

function getLocalizedSubcategory(subEn, subHiFromSheet) {
  if (currentLang !== 'hi') return subEn;
  if (subHiFromSheet && subHiFromSheet.trim()) return subHiFromSheet.trim();
  const key = String(subEn || '').toUpperCase().trim();
  return SUBCAT_HI[key] || subEn;
}

function getLocalizedBrand(brandEn, brandHiFromSheet) {
  if (currentLang !== 'hi') return brandEn;
  if (brandHiFromSheet && brandHiFromSheet.trim()) return brandHiFromSheet.trim();
  const key = String(brandEn || '').toUpperCase().trim();
  return MAIN_CAT_HI[key] || SUBCAT_HI[key] || brandEn;
}

function getLocalizedTitle(p) {
  if (currentLang === 'hi' && p.title_hi && p.title_hi.trim()) return p.title_hi.trim();
  return p.title;
}

function getLocalizedPack(itemOrPack) {
  if (!itemOrPack) return '';
  if (typeof itemOrPack === 'object') {
    if (currentLang === 'hi' && itemOrPack.description_hi && itemOrPack.description_hi.trim()) {
      return itemOrPack.description_hi.trim();
    }
    return getLocalizedPack(itemOrPack.packSize || '');
  }
  const packStr = String(itemOrPack);
  if (!packStr || currentLang !== 'hi') return packStr;
  return packStr
    .replace(/\bPACK OF\s*(\d+)\b/gi, '$1 का पैक')
    .replace(/\bKG\b/gi, 'किग्रा')
    .replace(/\bGMS?\b/gi, 'ग्राम')
    .replace(/(\d+(?:\.\d+)?)\s*G\b/gi, '$1 ग्राम')
    .replace(/\bPKT\b/gi, 'पैकेट')
    .replace(/\b(?:PC|PCS|N|U)\b/gi, 'पीस')
    .replace(/\bML\b/gi, 'मिली')
    .replace(/\bLTRS?\b/gi, 'लीटर')
    .replace(/(\d+(?:\.\d+)?)\s*L\b/gi, '$1 लीटर');
}

function getLocalizedCategory_raw_(catEn, sheetVal) {
  if (sheetVal && sheetVal.trim()) return sheetVal.trim();
  return MAIN_CAT_HI[String(catEn || '').toUpperCase().trim()] || '';
}
function getLocalizedSubcategory_raw_(subEn, sheetVal) {
  if (sheetVal && sheetVal.trim()) return sheetVal.trim();
  return SUBCAT_HI[String(subEn || '').toUpperCase().trim()] || '';
}

function getCatIcon(cat) {
  const key = String(cat || '').toUpperCase().trim();
  const pool = MAIN_CAT_ICONS[key] || MAIN_CAT_ICONS['DEFAULT'];
  return pool[0];
}

function getSubcatIcon(subcat, mainCat) {
  const upper = String(subcat || '').toUpperCase();
  for (const entry of SUBCAT_KEYWORD_ICONS) {
    if (entry.keys.some(k => upper.includes(k))) return entry.icon;
  }
  return getCatIcon(mainCat);
}

function getIconForProduct(category, productId, productTitle) {
  const key = String(category || '').toUpperCase().trim();
  const pool = MAIN_CAT_ICONS[key] || MAIN_CAT_ICONS['DEFAULT'];
  const str = String(productId) + String(productTitle || '');
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
    hash = hash & 0x7fffffff;
  }
  return pool[hash % pool.length];
}

function getCatFallbackSvg(category, productId, productTitle) {
  const icon = productId ? getIconForProduct(category, productId, productTitle) : getCatIcon(category);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'>
    <rect width='200' height='200' fill='%23eaf7ef' rx='16'/>
    <text x='100' y='115' font-size='72' text-anchor='middle' dominant-baseline='middle'>${icon}</text>
  </svg>`;
  return `data:image/svg+xml,${svg.replace(/\n\s*/g, ' ')}`;
}

// Build prioritized image chain for <Marg_ID>.webp from amargupta-1/mayamart-images
function buildProductImageSources(margId, sheetImageUrl) {
  const cleanId = encodeURIComponent(String(margId).trim());
  const fileName = `${cleanId}${CONFIG.IMAGE_EXT}`;
  const jsdelivrUrl = `https://cdn.jsdelivr.net/gh/${CONFIG.IMAGE_REPO_USER}/${CONFIG.IMAGE_REPO_NAME}@${CONFIG.IMAGE_REPO_BRANCH}/${fileName}`;
  const rawGithubUrl = `https://raw.githubusercontent.com/${CONFIG.IMAGE_REPO_USER}/${CONFIG.IMAGE_REPO_NAME}/${CONFIG.IMAGE_REPO_BRANCH}/${fileName}`;

  // Ignore expiring Facebook/Instagram CDN URLs if present in sheet
  const isVolatileCdn = /scontent|cdninstagram|fbcdn/i.test(sheetImageUrl || '');
  const backupSheetUrl = (sheetImageUrl && sheetImageUrl.startsWith('http') && !isVolatileCdn)
    ? sheetImageUrl
    : '';

  return {
    primary: jsdelivrUrl,
    secondary: rawGithubUrl,
    tertiary: backupSheetUrl
  };
}

function handleProductImgError(imgEl) {
  const stage = Number(imgEl.dataset.errStage || 0);
  if (stage === 0 && imgEl.dataset.src2) {
    imgEl.dataset.errStage = '1';
    imgEl.src = imgEl.dataset.src2;
    return;
  }
  if (stage <= 1 && imgEl.dataset.src3) {
    imgEl.dataset.errStage = '2';
    imgEl.src = imgEl.dataset.src3;
    return;
  }
  imgEl.onerror = null;
  imgEl.src = getCatFallbackSvg(imgEl.dataset.cat || 'DEFAULT', imgEl.dataset.pid, imgEl.dataset.ptitle);
}

// ============================================================
// STATE
// ============================================================
let allProducts       = [];
let filteredProds     = [];
let displayedCount    = 0;
let cart              = JSON.parse(localStorage.getItem('mm_cart')     || '[]');
let wishlist          = JSON.parse(localStorage.getItem('mm_wishlist') || '[]');
let recentlyViewed    = JSON.parse(localStorage.getItem('mm_recent')   || '[]');
let activeCategory    = 'ALL';
let activeSubcategory = 'ALL';
let activeBrand       = 'ALL';
let activeFilter      = 'all';
let activeSort        = 'default';
let searchQuery       = '';
let isDark            = localStorage.getItem('mm_dark') === 'true';

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  applyDarkMode();
  applyLanguage();
  initPromoCarousel();
  bindUI();
  initProducts(false);
  renderCartBadge();
  renderWishlistBadge();
  renderRecentlyViewed();
  injectMobileCartBar();
  injectToast();
  handleDeepLink();
});

// ============================================================
// PROMO OFFER BANNER CAROUSEL
// ============================================================
function initPromoCarousel() {
  const track = document.getElementById('promoTrack');
  const prevBtn = document.getElementById('promoPrev');
  const nextBtn = document.getElementById('promoNext');
  const dots = document.querySelectorAll('.promo-dot');
  if (!track || !dots.length) return;

  let current = 0;
  const total = dots.length;
  let timer = null;

  const goTo = (idx) => {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  };

  const startAuto = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 5000);
  };

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.slide) || 0);
      startAuto();
    });
  });

  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? current + 1 : current - 1);
      startAuto();
    }
  }, { passive: true });

  startAuto();
}

// ============================================================
// DEEP LINK (?product=ID)
// ============================================================
function handleDeepLink() {
  const pid = new URLSearchParams(location.search).get('product');
  if (!pid) return;
  history.replaceState({}, '', location.pathname);
  const tryOpen = (attempts) => {
    const p = allProducts.find(x => x.id === pid);
    if (p) { openQuickView(p); return; }
    if (attempts > 0) setTimeout(() => tryOpen(attempts - 1), 400);
  };
  tryOpen(12);
}

// ============================================================
// TOAST
// ============================================================
function injectToast() {
  if (document.getElementById('mmToast')) return;
  const t = document.createElement('div');
  t.id = 'mmToast';
  t.className = 'mm-toast';
  document.body.appendChild(t);
}

function showToast(msg) {
  const t = document.getElementById('mmToast');
  if (!t) return;
  t.textContent = msg;
  t.classList.remove('show', 'hide');
  void t.offsetWidth;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.replace('show', 'hide'), 2200);
}

// ============================================================
// STICKY MOBILE CART BAR
// ============================================================
function injectMobileCartBar() {
  if (document.getElementById('mobileCartBar')) return;
  const bar = document.createElement('div');
  bar.className = 'mobile-cart-bar';
  bar.id = 'mobileCartBar';
  bar.innerHTML = `
    <button class="btn btn-primary" id="mobileCartBtn" style="flex:1;justify-content:center;gap:8px;">
      <i class="fa-solid fa-cart-shopping"></i>
      Cart <span class="mobile-cart-bar-count" id="mobileCartCount">0</span>
    </button>
    <button class="btn btn-outline" id="mobileWishBtn" style="flex:1;justify-content:center;gap:8px;">
      <i class="fa-regular fa-heart"></i>
      Wishlist <span class="mobile-cart-bar-count" id="mobileWishCount" style="background:var(--gold)">0</span>
    </button>`;
  document.body.appendChild(bar);

  document.getElementById('mobileCartBtn').addEventListener('click', () => {
    renderCartPanel();
    document.getElementById('cartOverlay').classList.remove('hidden');
  });
  document.getElementById('mobileWishBtn').addEventListener('click', () => {
    renderWishPanel();
    document.getElementById('wishlistOverlay').classList.remove('hidden');
  });
  updateMobileBar();
}

function updateMobileBar() {
  const cartTotal = cart.reduce((s, i) => s + i.qty, 0);
  const mc = document.getElementById('mobileCartCount');
  const mw = document.getElementById('mobileWishCount');
  if (mc) mc.textContent = cartTotal;
  if (mw) mw.textContent = wishlist.length;
}

// ============================================================
// DATA FETCHING (Single Live Fetch from 'mayamartmau.in' tab)
// ============================================================
async function initProducts(forceRefresh = false) {
  showLoading(true);
  showError(false);

  if (!forceRefresh) {
    try {
      const raw = localStorage.getItem(CONFIG.CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw);
        if (cached && cached.ts && (Date.now() - cached.ts) < CONFIG.CACHE_TTL && Array.isArray(cached.data) && cached.data.length) {
          allProducts = cached.data;
          onCatalogReady();
          return;
        }
      }
    } catch (e) { /* Ignore corrupt cache */ }
  }

  try {
    const products = await fetchMainStorefrontSheet();
    if (!products.length) throw new Error('No products returned from mayamartmau.in tab');

    allProducts = products;
    try {
      localStorage.setItem(CONFIG.CACHE_KEY, JSON.stringify({ ts: Date.now(), data: allProducts }));
    } catch (e) { /* Storage full */ }

    onCatalogReady();
    if (forceRefresh) showToast(`✓ Synced ${allProducts.length} live products`);
  } catch (e) {
    console.error('Catalog load failed:', e);
    showLoading(false);
    showError(true);
  }
}

function onCatalogReady() {
  buildCategoryNav();
  buildCategoryGrid();
  buildTaxonomyBars();
  applyFiltersAndRender();
  showLoading(false);
  handleDeepLink();
}

async function fetchMainStorefrontSheet(retries = 2) {
  const encoded = encodeURIComponent(CONFIG.SHEET_NAME);
  const url = `https://docs.google.com/spreadsheets/d/${CONFIG.SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encoded}&nocache=${Date.now()}`;

  const controller = new AbortController();
  const tid = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(tid);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const jsonStr = text.replace(/^[^\(]*\(/, '').replace(/\);\s*$/, '');
    const data = JSON.parse(jsonStr);
    if (!data.table || !data.table.rows) return [];
    return parseStorefrontTable(data.table);
  } catch (e) {
    clearTimeout(tid);
    if (retries > 0) {
      await new Promise(res => setTimeout(res, 900));
      return fetchMainStorefrontSheet(retries - 1);
    }
    throw e;
  }
}

function parseStorefrontTable(table) {
  const colMap = {};
  table.cols.forEach((col, i) => {
    const label = (col.label || '').toLowerCase().trim()
      .replace(/[\s\-\.]+/g, '_').replace(/[^a-z0-9_]/g, '');
    if (label) colMap[label] = i;
  });

  const idxOf = (key, fallbackIdx) => (colMap[key] !== undefined ? colMap[key] : fallbackIdx);

  const iId      = idxOf('id', 0);
  const iTitle   = idxOf('title', 1);
  const iDesc    = idxOf('description', 2);
  const iPrice   = idxOf('price', 3);
  const iSale    = idxOf('sale_price', 4);
  const iAvail   = idxOf('availability', 5);
  const iStock   = idxOf('stock_quantity', 6);
  const iImg     = idxOf('image_link', 7);
  const iGtin    = idxOf('gtin', 9);
  const iBrand   = idxOf('brand', 10);
  const iMainCat   = idxOf('main_category', 11);
  const iSubCat    = idxOf('subcategory', 12);
  const iTitleHi   = idxOf('title_hi', 14);
  const iBrandHi   = idxOf('brand_hi', 15);
  const iMainCatHi = idxOf('category_hi', 16);
  const iSubCatHi  = idxOf('subcategory_hi', 17);
  const iDescHi    = idxOf('description_hi', 18);

  const cellVal = (row, idx) => {
    if (!row.c || !row.c[idx]) return '';
    const v = row.c[idx].v;
    return v !== null && v !== undefined ? String(v).trim() : '';
  };

  const products = [];
  table.rows.forEach(row => {
    if (!row.c || row.c.every(c => !c || c.v === null || c.v === '')) return;

    const id    = cellVal(row, iId);
    const title = cellVal(row, iTitle);
    if (!id || !title) return;
    if (id.toLowerCase() === 'id' || title.toLowerCase() === 'title') return;

    const mainCatRaw = cellVal(row, iMainCat) || 'General Grocery';
    if (CONFIG.EXCLUDED_CATEGORIES.includes(mainCatRaw.toUpperCase())) return;

    const subCatRaw = cellVal(row, iSubCat) || 'General';
    const brandRaw  = cellVal(row, iBrand) || '';
    const brand     = (brandRaw === '-BLANK-' || brandRaw === '') ? 'Other' : brandRaw;

    const desc      = cellVal(row, iDesc);
    const mrp       = parseFloat(cellVal(row, iPrice).replace(/[^0-9.]/g, '')) || 0;
    const rate      = parseFloat(cellVal(row, iSale).replace(/[^0-9.]/g, '')) || 0;
    const stockQty  = parseInt(cellVal(row, iStock).replace(/[^0-9-]/g, ''), 10) || 0;

    const availStr  = cellVal(row, iAvail).toLowerCase().replace(/_/g, ' ');
    const inStock   = availStr.includes('in stock') && !availStr.includes('out') && stockQty > 0;

    let finalPrice = 0;
    let originalMrp = 0;
    if (rate > 0 && mrp > 0 && rate < mrp) {
      finalPrice = rate;
      originalMrp = mrp;
    } else if (rate > 0) {
      finalPrice = rate;
    } else if (mrp > 0) {
      finalPrice = mrp;
    }

    const rawImage = cellVal(row, iImg);
    const imgSources = buildProductImageSources(id, rawImage);
    const barcode = cellVal(row, iGtin);

    const titleHi   = cellVal(row, iTitleHi);
    const brandHi   = cellVal(row, iBrandHi);
    const mainCatHi = getLocalizedCategory_raw_(mainCatRaw, cellVal(row, iMainCatHi));
    const subCatHi  = getLocalizedSubcategory_raw_(subCatRaw, cellVal(row, iSubCatHi));

    products.push({
      id: String(id),
      title,
      title_hi: titleHi,
      packSize: desc,
      description_hi: cellVal(row, iDescHi),
      mrp: originalMrp,
      sale_price: finalPrice,
      stock_quantity: stockQty,
      availability: inStock ? 'IN STOCK' : 'OUT OF STOCK',
      inStock,
      image: imgSources.primary,
      image2: imgSources.secondary,
      image3: imgSources.tertiary,
      barcode,
      brand,
      brand_hi: brandHi,
      category: mainCatRaw,
      category_hi: mainCatHi,
      subcategory: subCatRaw,
      subcategory_hi: subCatHi
    });
  });

  return products;
}

// ============================================================
// BLINKIT 3-TIER TAXONOMY (MAIN CATEGORY -> LEFT SUBCATEGORY RAIL -> BRAND)
// ============================================================
function getAllCategories() {
  const counts = {};
  allProducts.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([c]) => c);
}

function buildCategoryNav() {
  const cats = getAllCategories();
  const navInner = document.getElementById('catNav').querySelector('.cat-nav-inner');
  navInner.innerHTML = '';
  navInner.appendChild(makeMainPill('ALL', `${t('allPill')} (${allProducts.length})`));
  cats.forEach(cat => {
    const sample = allProducts.find(p => p.category === cat);
    const labelCat = getLocalizedCategory(cat, sample && sample.category_hi);
    navInner.appendChild(makeMainPill(cat, `${getCatIcon(cat)} ${labelCat}`));
  });
}

function makeMainPill(cat, label) {
  const btn = document.createElement('button');
  btn.className = 'cat-pill' + (cat === activeCategory ? ' active' : '');
  btn.dataset.cat = cat;
  btn.textContent = label;
  btn.addEventListener('click', () => {
    setCategory(cat);
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
  return btn;
}

function buildCategoryGrid() {
  const cats = getAllCategories();
  const grid = document.getElementById('catGrid');
  grid.innerHTML = cats.map(cat => {
    const sample       = allProducts.find(p => p.category === cat);
    const labelCat     = getLocalizedCategory(cat, sample && sample.category_hi);
    const inStockCount = allProducts.filter(p => p.category === cat && p.inStock).length;
    const totalCount   = allProducts.filter(p => p.category === cat).length;
    const countLabel   = currentLang === 'hi'
      ? `${inStockCount} उपलब्ध · कुल ${totalCount}`
      : `${inStockCount} in stock · ${totalCount} total`;
    return `<button class="cat-card${cat === activeCategory ? ' active' : ''}" data-cat="${escHtml(cat)}">
      <div class="cat-card-icon">${getCatIcon(cat)}</div>
      <div class="cat-card-name">${escHtml(labelCat)}</div>
      <div class="cat-card-count">${countLabel}</div>
    </button>`;
  }).join('');

  grid.querySelectorAll('.cat-card').forEach(btn => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.cat);
      document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function setCategory(cat) {
  activeCategory    = cat;
  activeSubcategory = 'ALL';
  activeBrand       = 'ALL';

  document.querySelectorAll('.cat-pill').forEach(p =>
    p.classList.toggle('active', p.dataset.cat === cat));
  document.querySelectorAll('.cat-card').forEach(c =>
    c.classList.toggle('active', c.dataset.cat === cat));

  buildTaxonomyBars();
  updateTitle();
  applyFiltersAndRender();
}

function setSubcategory(sub) {
  activeSubcategory = sub;
  activeBrand       = 'ALL';
  buildTaxonomyBars();
  updateTitle();
  applyFiltersAndRender();
}

function setBrand(brand) {
  activeBrand = (activeBrand === brand && brand !== 'ALL') ? 'ALL' : brand;
  buildTaxonomyBars();
  updateTitle();
  applyFiltersAndRender();
}

function buildTaxonomyBars() {
  const subcatStrip   = document.getElementById('subcatStrip');
  const sidebarHeader = document.getElementById('sidebarHeader');
  const brandStrip    = document.getElementById('brandStrip');
  const crumbWrap     = document.getElementById('activeBreadcrumb');
  const crumbTrail    = document.getElementById('breadcrumbTrail');

  // 1. Left Blinkit Vertical Subcategory Rail (Always active — shows subcategories of active category, or all subcategories when ALL)
  const catProds = activeCategory !== 'ALL'
    ? allProducts.filter(p => p.category === activeCategory)
    : allProducts;

  const subMeta = {};
  catProds.forEach(p => {
    if (!subMeta[p.subcategory]) {
      subMeta[p.subcategory] = { total: 0, inStock: 0, mainCat: p.category, subHi: p.subcategory_hi };
    }
    subMeta[p.subcategory].total += 1;
    if (p.inStock) subMeta[p.subcategory].inStock += 1;
  });

  const subs = Object.entries(subMeta).sort((a, b) => b[1].inStock - a[1].inStock || b[1].total - a[1].total);

  if (sidebarHeader) {
    const activeCatSample = catProds[0];
    sidebarHeader.textContent = activeCategory === 'ALL'
      ? t('allAisles')
      : getLocalizedCategory(activeCategory, activeCatSample && activeCatSample.category_hi);
  }

  let railHtml = `
    <button class="sub-rail-item${activeSubcategory === 'ALL' ? ' active' : ''}" data-sub="ALL">
      <div class="sub-rail-icon">${activeCategory === 'ALL' ? '🛒' : getCatIcon(activeCategory)}</div>
      <div class="sub-rail-text">
        <span class="sub-rail-name">${t('allItemsRail')}</span>
        <span class="sub-rail-count">${catProds.length}</span>
      </div>
    </button>`;

  subs.forEach(([sub, info]) => {
    const icon = getSubcatIcon(sub, info.mainCat);
    const labelSub = getLocalizedSubcategory(sub, info.subHi);
    railHtml += `
      <button class="sub-rail-item${activeSubcategory === sub ? ' active' : ''}" data-sub="${escHtml(sub)}">
        <div class="sub-rail-icon">${icon}</div>
        <div class="sub-rail-text">
          <span class="sub-rail-name">${escHtml(labelSub)}</span>
          <span class="sub-rail-count">${info.inStock}/${info.total}</span>
        </div>
      </button>`;
  });

  subcatStrip.innerHTML = railHtml;
  subcatStrip.querySelectorAll('.sub-rail-item').forEach(btn => {
    btn.addEventListener('click', () => setSubcategory(btn.dataset.sub));
  });

  // 2. Optional Brand (Marg Company) strip scoped to active Category + Subcategory
  let scoped = catProds;
  if (activeSubcategory !== 'ALL') scoped = scoped.filter(p => p.subcategory === activeSubcategory);

  const brandMeta = {};
  scoped.forEach(p => {
    if (p.brand && p.brand !== 'Other') {
      if (!brandMeta[p.brand]) brandMeta[p.brand] = { count: 0, brandHi: p.brand_hi };
      brandMeta[p.brand].count += 1;
    }
  });
  const brands = Object.entries(brandMeta).sort((a, b) => b[1].count - a[1].count);

  let brandHtml = `<button class="brand-pill${activeBrand === 'ALL' ? ' active' : ''}" data-brand="ALL">
    ${t('allBrands')} (${scoped.length})
  </button>`;
  brands.forEach(([b, info]) => {
    const labelBrand = getLocalizedBrand(b, info.brandHi);
    brandHtml += `<button class="brand-pill${activeBrand === b ? ' active' : ''}" data-brand="${escHtml(b)}">
      ${escHtml(labelBrand)} (${info.count})
    </button>`;
  });
  brandStrip.innerHTML = brandHtml;
  brandStrip.querySelectorAll('.brand-pill').forEach(btn => {
    btn.addEventListener('click', () => setBrand(btn.dataset.brand));
  });

  // 3. Breadcrumb trail
  const crumbs = [];
  if (activeCategory !== 'ALL') {
    const sCat = allProducts.find(p => p.category === activeCategory);
    crumbs.push(`<span class="breadcrumb-crumb">${escHtml(getLocalizedCategory(activeCategory, sCat && sCat.category_hi))}</span>`);
  }
  if (activeSubcategory !== 'ALL') {
    const sSub = allProducts.find(p => p.subcategory === activeSubcategory);
    crumbs.push(`<span>›</span><span class="breadcrumb-crumb">${escHtml(getLocalizedSubcategory(activeSubcategory, sSub && sSub.subcategory_hi))}</span>`);
  }
  if (activeBrand !== 'ALL') {
    const sBr = allProducts.find(p => p.brand === activeBrand);
    const bPrefix = currentLang === 'hi' ? 'ब्रांड:' : 'Brand:';
    crumbs.push(`<span>›</span><span class="breadcrumb-crumb">${bPrefix} ${escHtml(getLocalizedBrand(activeBrand, sBr && sBr.brand_hi))}</span>`);
  }

  if (crumbs.length) {
    crumbWrap.classList.remove('hidden');
    crumbTrail.innerHTML = `<span>Browsing:</span> ${crumbs.join(' ')}`;
  } else {
    crumbWrap.classList.add('hidden');
    crumbTrail.innerHTML = '';
  }
}

// ============================================================
// FILTER / IN-STOCK FIRST SORT / SEARCH
// ============================================================
function applyFiltersAndRender() {
  let prods = [...allProducts];

  if (activeCategory !== 'ALL')    prods = prods.filter(p => p.category === activeCategory);
  if (activeSubcategory !== 'ALL') prods = prods.filter(p => p.subcategory === activeSubcategory);
  if (activeBrand !== 'ALL')       prods = prods.filter(p => p.brand === activeBrand);

  if (activeFilter === 'instock') {
    prods = prods.filter(p => p.inStock);
  } else if (activeFilter === 'outofstock') {
    prods = prods.filter(p => !p.inStock);
  } else if (activeFilter === 'sale') {
    prods = prods.filter(p => p.mrp > 0 && p.sale_price > 0 && p.sale_price < p.mrp);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    prods = prods.filter(p =>
      p.title.toLowerCase().includes(q) ||
      (p.title_hi && p.title_hi.toLowerCase().includes(q)) ||
      p.brand.toLowerCase().includes(q) ||
      (p.brand_hi && p.brand_hi.toLowerCase().includes(q)) ||
      p.category.toLowerCase().includes(q) ||
      (p.category_hi && p.category_hi.toLowerCase().includes(q)) ||
      p.subcategory.toLowerCase().includes(q) ||
      (p.subcategory_hi && p.subcategory_hi.toLowerCase().includes(q)) ||
      p.id.toLowerCase().includes(q) ||
      p.barcode.toLowerCase().includes(q)
    );
  }

  // Always keep In-Stock items first and push Out-of-Stock items to the bottom
  prods.sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1;

    if (activeSort === 'price-low')  return (a.sale_price || 999999) - (b.sale_price || 999999);
    if (activeSort === 'price-high') return (b.sale_price || 0) - (a.sale_price || 0);
    if (activeSort === 'alpha-az')   return a.title.localeCompare(b.title);
    if (activeSort === 'alpha-za')   return b.title.localeCompare(a.title);
    return 0;
  });

  filteredProds  = prods;
  displayedCount = 0;

  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  updateSearchCount(prods.length);

  if (!prods.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:56px 20px;color:var(--text-muted)">
      <div style="font-size:2.4rem;margin-bottom:10px;">🔍</div>
      <div style="font-size:1rem;font-weight:800;margin-bottom:6px">No matching products found</div>
      <div style="font-size:.85rem;margin-bottom:14px">Try clearing your search or switching back to All Brands</div>
      <button class="btn btn-outline" onclick="resetAllFilters()">Show All Products</button>
    </div>`;
    document.getElementById('loadMoreWrap').classList.add('hidden');
    updateSubtitle(0, 0);
    return;
  }

  const inStockVisible = prods.filter(p => p.inStock).length;
  renderNextPage();
  updateSubtitle(prods.length, inStockVisible);
}

function resetAllFilters() {
  activeCategory    = 'ALL';
  activeSubcategory = 'ALL';
  activeBrand       = 'ALL';
  activeFilter      = 'all';
  searchQuery       = '';

  ['searchInput', 'searchInputMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.querySelectorAll('.search-clear-btn').forEach(b => b.style.display = 'none');
  document.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.toggle('active', p.dataset.cat === 'ALL'));
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));

  buildTaxonomyBars();
  updateTitle();
  applyFiltersAndRender();
}

function updateSearchCount(count) {
  const el = document.getElementById('searchResultCount');
  if (!el) return;
  if (!searchQuery) { el.textContent = ''; return; }
  el.textContent = count === 0
    ? `No results for "${searchQuery}"`
    : `${count} result${count === 1 ? '' : 's'} for "${searchQuery}"`;
}

function renderNextPage() {
  const slice = filteredProds.slice(displayedCount, displayedCount + CONFIG.PAGE_SIZE);
  const grid  = document.getElementById('productGrid');
  const frag  = document.createDocumentFragment();
  slice.forEach((p, i) => {
    const card = createProductCard(p);
    card.style.animationDelay = `${(i % CONFIG.PAGE_SIZE) * 10}ms`;
    frag.appendChild(card);
  });
  grid.appendChild(frag);
  displayedCount += slice.length;
  document.getElementById('loadMoreWrap')
    .classList.toggle('hidden', displayedCount >= filteredProds.length);
}

// ============================================================
// SEARCH SUGGESTIONS
// ============================================================
function showSuggestions(q) {
  ['searchSuggestions', 'searchSuggestionsMobile'].forEach(boxId => {
    const box = document.getElementById(boxId);
    if (!box) return;
    if (!q || q.length < 2) {
      box.innerHTML = '';
      box.classList.remove('open');
      return;
    }
    const ql = q.toLowerCase();
    const matches = allProducts
      .filter(p =>
        p.title.toLowerCase().includes(ql) ||
        (p.title_hi && p.title_hi.toLowerCase().includes(ql)) ||
        p.brand.toLowerCase().includes(ql) ||
        (p.brand_hi && p.brand_hi.toLowerCase().includes(ql))
      )
      .sort((a, b) => (a.inStock === b.inStock ? 0 : a.inStock ? -1 : 1))
      .slice(0, 6);

    if (!matches.length) {
      box.innerHTML = '';
      box.classList.remove('open');
      return;
    }

    box.innerHTML = matches.map(p => {
      const dispTitle = getLocalizedTitle(p);
      const dispPack  = getLocalizedPack(p);
      const dispBrand = getLocalizedBrand(p.brand, p.brand_hi);
      const dispSub   = getLocalizedSubcategory(p.subcategory, p.subcategory_hi);
      const stockLbl  = p.inStock
        ? (currentLang === 'hi' ? 'उपलब्ध' : 'In Stock')
        : (currentLang === 'hi' ? 'स्टॉक खत्म' : 'Out of Stock');
      return `
      <div class="suggestion-item" data-id="${escHtml(p.id)}">
        <div style="flex:1">
          <div class="suggestion-name">${escHtml(dispTitle)} ${dispPack ? `(${escHtml(dispPack)})` : ''}</div>
          <div class="suggestion-meta">${escHtml(dispBrand)} · ${escHtml(dispSub)} · ${stockLbl}</div>
        </div>
        <div style="font-weight:800;color:var(--primary);font-size:.86rem">${p.sale_price > 0 ? '₹' + p.sale_price : ''}</div>
      </div>`;
    }).join('');

    box.classList.add('open');
    box.querySelectorAll('.suggestion-item').forEach(item => {
      item.addEventListener('mousedown', e => {
        e.preventDefault();
        const p = allProducts.find(x => x.id === item.dataset.id);
        if (p) openQuickView(p);
        hideSuggestions();
      });
    });
  });
}

function hideSuggestions() {
  ['searchSuggestions', 'searchSuggestionsMobile'].forEach(id => {
    const box = document.getElementById(id);
    if (box) box.classList.remove('open');
  });
}

// ============================================================
// SKELETON LOADING
// ============================================================
function showSkeletons() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;
  grid.innerHTML = Array(8).fill(0).map(() => `
    <div class="product-card skeleton-card">
      <div class="skeleton skeleton-img"></div>
      <div class="product-card-body">
        <div class="skeleton skeleton-line" style="width:45%;height:11px;margin-bottom:6px"></div>
        <div class="skeleton skeleton-line" style="width:85%;height:14px;margin-bottom:8px"></div>
        <div class="skeleton skeleton-line" style="width:40%;height:18px"></div>
      </div>
    </div>`).join('');
}

// ============================================================
// BLINKIT-STYLE PRODUCT CARD
// ============================================================
function createProductCard(p) {
  const inCart  = getCartQty(p.id);
  const inWish  = wishlist.some(w => w.id === p.id);
  const inStock = p.inStock;
  const hasSale = p.mrp > 0 && p.sale_price > 0 && p.sale_price < p.mrp;
  const saveAmt = hasSale ? Math.round(p.mrp - p.sale_price) : 0;
  const lowStock = inStock && p.stock_quantity > 0 && p.stock_quantity <= 5;

  const card = document.createElement('div');
  card.className = 'product-card' + (!inStock ? ' product-card--oos' : '');
  card.setAttribute('data-id', p.id);

  card.innerHTML = `
    <div class="product-card-img-wrap">
      <img class="product-card-img"
           data-src="${escHtml(p.image)}"
           data-src2="${escHtml(p.image2 || '')}"
           data-src3="${escHtml(p.image3 || '')}"
           data-cat="${escHtml(p.category)}"
           data-pid="${escHtml(p.id)}"
           data-ptitle="${escHtml(p.title)}"
           src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3E%3C/svg%3E"
           alt="${escHtml(p.title)}" loading="lazy" />
      ${!inStock
        ? `<span class="product-card-badge product-card-badge--oos">${t('soldOutBadge')}</span>`
        : hasSale
          ? `<span class="product-card-badge product-card-badge--sale">Save ₹${saveAmt}</span>`
          : ''}
      <button class="product-card-wish${inWish ? ' wished' : ''}" aria-label="Wishlist">
        <i class="fa-${inWish ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    </div>
    <div class="product-card-body" style="cursor:pointer;">
      ${p.brand && p.brand !== 'Other' ? `<div class="product-card-brand">${escHtml(getLocalizedBrand(p.brand, p.brand_hi))}</div>` : ''}
      <div class="product-card-name">${escHtml(getLocalizedTitle(p))}</div>
      ${p.packSize ? `<span class="product-card-pack">${escHtml(getLocalizedPack(p))}</span>` : ''}
      <div class="product-card-avail ${!inStock ? 'out-stock' : lowStock ? 'low-stock' : 'in-stock'}">
        ${!inStock
          ? t('outStockBadge')
          : lowStock
            ? (currentLang === 'hi' ? `● केवल ${p.stock_quantity} बचे हैं` : `● Only ${p.stock_quantity} left`)
            : t('inStockBadge')}
      </div>
    </div>
    <div class="product-card-price-row" data-footer="${escHtml(p.id)}">
      <div class="product-card-price-stack">
        <span class="sell-price">${p.sale_price > 0 ? '₹' + p.sale_price : 'Ask Rate'}</span>
        ${hasSale ? `<span class="mrp-price">₹${p.mrp}</span>` : ''}
      </div>
      ${inCart > 0
        ? blinkitStepperHTML(inCart)
        : `<button class="btn-blinkit-add" ${!inStock ? 'disabled' : ''}>
             ${inStock ? t('addBtn') : t('soldOutBtn')}
           </button>`}
    </div>`;

  lazyLoad(card.querySelector('.product-card-img'));

  // Tap image or title body to open Quick View
  card.querySelector('.product-card-img-wrap').addEventListener('click', () => openQuickView(p));
  card.querySelector('.product-card-body').addEventListener('click', () => openQuickView(p));

  card.querySelector('.product-card-wish').addEventListener('click', e => {
    e.stopPropagation();
    toggleWishlist(p);
    const btn = e.currentTarget;
    btn.classList.remove('heart-bounce');
    void btn.offsetWidth;
    btn.classList.add('heart-bounce');
    const icon = btn.querySelector('i');
    const nowWished = wishlist.some(w => w.id === p.id);
    icon.className = `fa-${nowWished ? 'solid' : 'regular'} fa-heart`;
    btn.classList.toggle('wished', nowWished);
  });

  bindCardActionEvents(card, p);
  return card;
}

function blinkitStepperHTML(qty) {
  return `<div class="blinkit-stepper">
    <button class="stepper-minus" aria-label="Decrease">−</button>
    <span class="qty-val">${qty}</span>
    <button class="stepper-plus" aria-label="Increase">+</button>
  </div>`;
}

function bindCardActionEvents(card, p) {
  const addBtn = card.querySelector('.btn-blinkit-add');
  if (addBtn && p.inStock) {
    addBtn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(p);
      refreshCardFooter(p.id);
      showToast(`✓ ${p.title} added to cart`);
    });
  }
  const minus = card.querySelector('.stepper-minus');
  const plus  = card.querySelector('.stepper-plus');
  if (minus) minus.addEventListener('click', e => { e.stopPropagation(); changeCartQty(p.id, -1); refreshCardFooter(p.id); });
  if (plus)  plus.addEventListener('click',  e => { e.stopPropagation(); changeCartQty(p.id,  1); refreshCardFooter(p.id); });
}

function refreshCardFooter(id) {
  const card = document.querySelector(`.product-card[data-id="${CSS.escape(id)}"]`);
  if (!card) return;
  const footer = card.querySelector(`[data-footer="${CSS.escape(id)}"]`);
  if (!footer) return;
  const p = allProducts.find(x => x.id === id);
  if (!p) return;

  const qty = getCartQty(id);
  const hasSale = p.mrp > 0 && p.sale_price > 0 && p.sale_price < p.mrp;

  footer.innerHTML = `
    <div class="product-card-price-stack">
      <span class="sell-price">${p.sale_price > 0 ? '₹' + p.sale_price : 'Ask Rate'}</span>
      ${hasSale ? `<span class="mrp-price">₹${p.mrp}</span>` : ''}
    </div>
    ${qty > 0
      ? blinkitStepperHTML(qty)
      : `<button class="btn-blinkit-add" ${!p.inStock ? 'disabled' : ''}>
           ${p.inStock ? t('addBtn') : t('soldOutBtn')}
         </button>`}`;

  bindCardActionEvents(card, p);
}

// ============================================================
// LAZY LOAD WITH MULTI-STAGE <Marg_ID>.webp FALLBACK
// ============================================================
const imgObserver = window.IntersectionObserver
  ? new IntersectionObserver((entries, obs) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const img = e.target;
        img.onerror = () => handleProductImgError(img);
        img.src = img.dataset.src;
        obs.unobserve(img);
      });
    }, { rootMargin: '300px' })
  : null;

function lazyLoad(img) {
  if (imgObserver) imgObserver.observe(img);
  else {
    img.onerror = () => handleProductImgError(img);
    img.src = img.dataset.src;
  }
}

// ============================================================
// QUICK VIEW
// ============================================================
function openQuickView(p) {
  addToRecentlyViewed(p);
  const hasSale = p.mrp > 0 && p.sale_price > 0 && p.sale_price < p.mrp;
  const inStock = p.inStock;

  document.getElementById('qvContent').innerHTML = `
    <div class="qv-img-wrap">
      <img class="qv-img" src="${escHtml(p.image)}"
           data-src2="${escHtml(p.image2 || '')}"
           data-src3="${escHtml(p.image3 || '')}"
           data-cat="${escHtml(p.category)}"
           data-pid="${escHtml(p.id)}"
           data-ptitle="${escHtml(p.title)}"
           alt="${escHtml(p.title)}" loading="lazy"
           onerror="handleProductImgError(this)" />
    </div>
    <div class="qv-info">
      <div class="qv-cat">${escHtml(getLocalizedCategory(p.category, p.category_hi))} › ${escHtml(getLocalizedSubcategory(p.subcategory, p.subcategory_hi))}</div>
      <div class="qv-name">${escHtml(getLocalizedTitle(p))}</div>
      <div class="qv-metas">
        ${p.brand && p.brand !== 'Other' ? `<span class="qv-meta-tag">🏷️ ${escHtml(getLocalizedBrand(p.brand, p.brand_hi))}</span>` : ''}
        ${p.packSize ? `<span class="qv-meta-tag">⚖️ ${escHtml(getLocalizedPack(p))}</span>` : ''}
        <span class="qv-meta-tag">ID: ${escHtml(p.id)}</span>
        ${p.barcode ? `<span class="qv-meta-tag">📦 ${escHtml(p.barcode)}</span>` : ''}
      </div>
      <div class="qv-price">
        ${p.sale_price > 0 ? `₹${p.sale_price}` : '<span style="font-size:.9rem">Confirm rate on WhatsApp</span>'}
        ${hasSale ? `<span style="font-size:.85rem;text-decoration:line-through;color:var(--text-muted);font-weight:600;margin-left:6px">₹${p.mrp}</span>` : ''}
      </div>
      <div class="qv-price-label">${hasSale ? `You save ₹${Math.round(p.mrp - p.sale_price)} off MRP` : 'Store selling rate (incl. taxes)'}</div>
      <div class="qv-avail ${inStock ? 'in-stock' : 'out-stock'}">
        ${inStock ? `✔ In Stock${p.stock_quantity <= 5 ? ` (Only ${p.stock_quantity} left)` : ''}` : '✖ Currently Out of Stock'}
      </div>
      <div class="qv-actions" id="qvActions">
        ${getCartQty(p.id) > 0
          ? `<div class="qty-stepper">
               <button class="stepper-minus" aria-label="Decrease">−</button>
               <span class="qty-val">${getCartQty(p.id)}</span>
               <button class="stepper-plus" aria-label="Increase">+</button>
             </div>`
          : `<button class="btn btn-primary btn-full qv-add-btn" ${!inStock ? 'disabled' : ''}>
               <i class="fa-solid fa-cart-plus"></i> ${inStock ? 'Add to Cart' : 'Out of Stock'}
             </button>`}
      </div>
      <button class="btn btn-outline btn-full qv-share-btn" style="margin-top:8px;">
        <i class="fa-solid fa-share-nodes"></i> Share Product
      </button>
    </div>`;

  const overlay = document.getElementById('quickViewOverlay');
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  bindQVActions(overlay, p);
  overlay.querySelector('.qv-share-btn').addEventListener('click', () => shareProduct(p));
}

function bindQVActions(overlay, p) {
  const actionsDiv = overlay.querySelector('#qvActions');
  const addBtn = actionsDiv.querySelector('.qv-add-btn');
  if (addBtn && p.inStock) {
    addBtn.addEventListener('click', () => {
      addToCart(p);
      refreshCardFooter(p.id);
      showToast(`✓ ${p.title} added to cart`);
      actionsDiv.innerHTML = `<div class="qty-stepper">
        <button class="stepper-minus" aria-label="Decrease">−</button>
        <span class="qty-val">${getCartQty(p.id)}</span>
        <button class="stepper-plus" aria-label="Increase">+</button>
      </div>`;
      bindQVSteppers(actionsDiv, p);
    });
  }
  bindQVSteppers(actionsDiv, p);
}

function bindQVSteppers(ctx, p) {
  const minus = ctx.querySelector('.stepper-minus');
  const plus  = ctx.querySelector('.stepper-plus');
  const qvActions = document.getElementById('qvActions');

  if (minus) minus.addEventListener('click', () => {
    changeCartQty(p.id, -1);
    refreshCardFooter(p.id);
    const q = getCartQty(p.id);
    const qv = ctx.querySelector('.qty-val');
    if (qv) qv.textContent = q;
    if (q === 0 && qvActions) {
      qvActions.innerHTML = `<button class="btn btn-primary btn-full qv-add-btn">
        <i class="fa-solid fa-cart-plus"></i> Add to Cart
      </button>`;
      bindQVActions(document.getElementById('quickViewOverlay'), p);
    }
  });

  if (plus) plus.addEventListener('click', () => {
    changeCartQty(p.id, 1);
    refreshCardFooter(p.id);
    const qv = ctx.querySelector('.qty-val');
    if (qv) qv.textContent = getCartQty(p.id);
  });
}

function closeQuickView() {
  document.getElementById('quickViewOverlay').classList.add('hidden');
  document.body.style.overflow = '';
}

function shareProduct(p) {
  const url = `${location.origin}${location.pathname}?product=${encodeURIComponent(p.id)}`;
  if (navigator.share) {
    navigator.share({ title: p.title, text: `Check out ${p.title} on Maya Mart`, url }).catch(() => {});
  } else {
    navigator.clipboard.writeText(url).then(() => showToast('📋 Product link copied!')).catch(() => {});
  }
}

// ============================================================
// CART & WISHLIST
// ============================================================
function addToCart(p) {
  const existing = cart.find(i => i.id === p.id);
  if (existing) existing.qty += 1;
  else {
    cart.push({
      id: p.id,
      title: p.title,
      title_hi: p.title_hi || '',
      packSize: p.packSize || '',
      description_hi: p.description_hi || '',
      price: p.sale_price || 0,
      image: p.image,
      image2: p.image2 || '',
      image3: p.image3 || '',
      qty: 1,
      category: p.category
    });
  }
  saveCart();
  renderCartBadge();
  updateMobileBar();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCartBadge();
  updateMobileBar();
}

function changeCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCartBadge();
  updateMobileBar();
}

function getCartQty(id) {
  const item = cart.find(i => i.id === id);
  return item ? item.qty : 0;
}

function saveCart() { localStorage.setItem('mm_cart', JSON.stringify(cart)); }

function renderCartBadge() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) {
    el.textContent = total;
    el.classList.toggle('hidden', total === 0);
  }
}

function toggleWishlist(p) {
  const idx = wishlist.findIndex(w => w.id === p.id);
  if (idx >= 0) wishlist.splice(idx, 1);
  else {
    wishlist.push({
      id: p.id,
      title: p.title,
      price: p.sale_price || 0,
      image: p.image,
      image2: p.image2 || '',
      image3: p.image3 || '',
      category: p.category
    });
  }
  localStorage.setItem('mm_wishlist', JSON.stringify(wishlist));
  renderWishlistBadge();
  updateMobileBar();
}

function renderWishlistBadge() {
  const el = document.getElementById('wishlistCount');
  if (el) {
    el.textContent = wishlist.length;
    el.classList.toggle('hidden', wishlist.length === 0);
  }
}

// ============================================================
// RECENTLY VIEWED
// ============================================================
function addToRecentlyViewed(p) {
  recentlyViewed = recentlyViewed.filter(r => r.id !== p.id);
  recentlyViewed.unshift({
    id: p.id,
    title: p.title,
    price: p.sale_price || 0,
    image: p.image,
    image2: p.image2 || '',
    image3: p.image3 || '',
    category: p.category
  });
  if (recentlyViewed.length > CONFIG.RECENT_MAX) recentlyViewed.pop();
  localStorage.setItem('mm_recent', JSON.stringify(recentlyViewed));
  renderRecentlyViewed();
}

function renderRecentlyViewed() {
  const wrap = document.getElementById('recentSection');
  const list = document.getElementById('recentGrid');
  if (!wrap || !list) return;
  if (!recentlyViewed.length) { wrap.classList.add('hidden'); return; }
  wrap.classList.remove('hidden');
  list.innerHTML = recentlyViewed.map(r => `
    <div class="recent-card" data-id="${escHtml(r.id)}" style="
      flex-shrink:0;width:130px;background:var(--surface);border:1.5px solid var(--border);
      border-radius:12px;overflow:hidden;cursor:pointer;display:flex;flex-direction:column;">
      <div style="width:130px;height:95px;background:var(--surface2);display:flex;align-items:center;justify-content:center;overflow:hidden;">
        <img src="${escHtml(r.image)}" alt="${escHtml(r.title)}"
             data-src2="${escHtml(r.image2 || '')}" data-src3="${escHtml(r.image3 || '')}"
             data-cat="${escHtml(r.category || 'DEFAULT')}" data-pid="${escHtml(r.id)}" data-ptitle="${escHtml(r.title)}"
             style="width:100%;height:100%;object-fit:contain;padding:6px;"
             onerror="handleProductImgError(this)" />
      </div>
      <div style="padding:8px;flex:1;display:flex;flex-direction:column;gap:3px;">
        <div style="font-size:.74rem;font-weight:700;color:var(--text);line-height:1.3;
                    display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escHtml(r.title)}</div>
        <div style="font-size:.78rem;font-weight:800;color:var(--primary);">${r.price > 0 ? '₹' + r.price : '—'}</div>
      </div>
    </div>`).join('');

  list.querySelectorAll('.recent-card').forEach(card => {
    card.addEventListener('click', () => {
      const p = allProducts.find(x => x.id === card.dataset.id);
      if (p) openQuickView(p);
    });
  });
}

// ============================================================
// DARK MODE & UI HELPERS
// ============================================================
function applyDarkMode() {
  document.body.classList.toggle('dark-mode', isDark);
}

function toggleDarkMode() {
  isDark = !isDark;
  localStorage.setItem('mm_dark', isDark);
  applyDarkMode();
}

function showLoading(show) {
  const el = document.getElementById('loadingState');
  if (el) el.classList.toggle('hidden', !show);
  if (show) showSkeletons();
}

function showError(show) {
  const el = document.getElementById('errorState');
  if (el) el.classList.toggle('hidden', !show);
}

function updateTitle() {
  const el = document.getElementById('productsTitle');
  if (!el) return;
  if (activeBrand !== 'ALL') {
    const sBr = allProducts.find(p => p.brand === activeBrand);
    el.textContent = `🏷️ ${getLocalizedBrand(activeBrand, sBr && sBr.brand_hi)}`;
  } else if (activeSubcategory !== 'ALL') {
    const sSub = allProducts.find(p => p.subcategory === activeSubcategory);
    el.textContent = `${getSubcatIcon(activeSubcategory, activeCategory)} ${getLocalizedSubcategory(activeSubcategory, sSub && sSub.subcategory_hi)}`;
  } else if (activeCategory !== 'ALL') {
    const sCat = allProducts.find(p => p.category === activeCategory);
    el.textContent = `${getCatIcon(activeCategory)} ${getLocalizedCategory(activeCategory, sCat && sCat.category_hi)}`;
  } else {
    el.textContent = t('allProducts');
  }
}

function updateSubtitle(totalCount, inStockCount) {
  const el = document.getElementById('productsSubtitle');
  if (!el) return;
  el.textContent = currentLang === 'hi'
    ? `${totalCount} प्रोडक्ट्स दिखाए जा रहे हैं (${inStockCount} उपलब्ध पहले)`
    : `Showing ${totalCount} products (${inStockCount} in stock first)`;
}

// ============================================================
// BIND UI
// ============================================================
function bindUI() {
  let debounceTimer;

  const updateClearBtn = (input) => {
    const wrap = input.closest('.search-wrap');
    const btn = wrap && wrap.querySelector('.search-clear-btn');
    if (btn) btn.style.display = input.value ? 'flex' : 'none';
  };

  const onSearchInput = (input) => {
    updateClearBtn(input);
    showSuggestions(input.value.trim());
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchQuery = input.value.trim();
      const other = input.id === 'searchInput'
        ? document.getElementById('searchInputMobile')
        : document.getElementById('searchInput');
      if (other && other.value !== input.value) { other.value = input.value; updateClearBtn(other); }
      applyFiltersAndRender();
    }, CONFIG.DEBOUNCE_MS);
  };

  const clearSearch = () => {
    ['searchInput', 'searchInputMobile'].forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.value = ''; updateClearBtn(el); }
    });
    searchQuery = '';
    hideSuggestions();
    applyFiltersAndRender();
  };

  ['searchInput', 'searchInputMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => onSearchInput(el));
      el.addEventListener('blur', () => setTimeout(hideSuggestions, 200));
    }
  });

  document.querySelectorAll('.search-clear-btn').forEach(btn => {
    btn.addEventListener('click', () => { clearSearch(); btn.closest('.search-wrap')?.querySelector('input')?.focus(); });
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFiltersAndRender();
    });
  });

  const resetTaxBtn = document.getElementById('resetTaxBtn');
  if (resetTaxBtn) resetTaxBtn.addEventListener('click', resetAllFilters);

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.addEventListener('change', () => { activeSort = sortSelect.value; applyFiltersAndRender(); });

  const loadMoreBtn = document.getElementById('loadMoreBtn');
  if (loadMoreBtn) loadMoreBtn.addEventListener('click', renderNextPage);

  const langToggleBtn = document.getElementById('langToggleBtn');
  if (langToggleBtn) langToggleBtn.addEventListener('click', toggleLanguage);

  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.addEventListener('click', toggleDarkMode);

  const refreshBtn = document.getElementById('refreshCatalogBtn');
  if (refreshBtn) refreshBtn.addEventListener('click', () => initProducts(true));

  const wholesaleBtn = document.getElementById('wholesaleBtn');
  if (wholesaleBtn) {
    wholesaleBtn.addEventListener('click', () => {
      const msg = 'Hello Maya Mart! I want to inquire about wholesale / bulk pricing for an order.';
      window.open(`https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  const qvClose = document.getElementById('qvClose');
  if (qvClose) qvClose.addEventListener('click', closeQuickView);
  const qvOverlay = document.getElementById('quickViewOverlay');
  if (qvOverlay) qvOverlay.addEventListener('click', e => { if (e.target === qvOverlay) closeQuickView(); });

  const cartBtn   = document.getElementById('cartBtn');
  const cartPanel = document.getElementById('cartOverlay');
  const cartClose = document.getElementById('cartClose');
  if (cartBtn)   cartBtn.addEventListener('click', () => { renderCartPanel(); cartPanel.classList.remove('hidden'); });
  if (cartClose) cartClose.addEventListener('click', () => cartPanel.classList.add('hidden'));
  if (cartPanel) cartPanel.addEventListener('click', e => { if (e.target === cartPanel) cartPanel.classList.add('hidden'); });

  const wishBtn   = document.getElementById('wishlistBtn');
  const wishPanel = document.getElementById('wishlistOverlay');
  const wishClose = document.getElementById('wishlistClose');
  if (wishBtn)   wishBtn.addEventListener('click', () => { renderWishPanel(); wishPanel.classList.remove('hidden'); });
  if (wishClose) wishClose.addEventListener('click', () => wishPanel.classList.add('hidden'));
  if (wishPanel) wishPanel.addEventListener('click', e => { if (e.target === wishPanel) wishPanel.classList.add('hidden'); });
}

// ============================================================
// CART PANEL RENDER
// ============================================================
function renderCartPanel() {
  const list   = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!list) return;

  if (!cart.length) {
    list.innerHTML = `<div style="text-align:center;padding:48px 20px;color:var(--text-muted)">
      <div style="font-size:2.4rem;margin-bottom:10px;">🛒</div>
      <div style="font-weight:800;font-size:.95rem;margin-bottom:4px">Your cart is empty</div>
      <div style="font-size:.82rem">Add in-stock items to get started</div>
    </div>`;
    if (footer) footer.innerHTML = '';
    return;
  }

  list.innerHTML = cart.map(item => `
    <div class="cart-item" data-id="${escHtml(item.id)}">
      <img class="cart-item-img" src="${escHtml(item.image)}" alt="${escHtml(item.title)}"
           data-src2="${escHtml(item.image2 || '')}" data-src3="${escHtml(item.image3 || '')}"
           data-cat="${escHtml(item.category || 'DEFAULT')}" data-pid="${escHtml(item.id)}" data-ptitle="${escHtml(item.title)}"
           onerror="handleProductImgError(this)" />
      <div class="cart-item-info">
        <div class="cart-item-name">${escHtml(getLocalizedTitle(item))} ${item.packSize ? `(${escHtml(getLocalizedPack(item))})` : ''}</div>
        <div class="cart-item-price">${item.price > 0 ? '₹' + item.price : 'Confirm rate'}</div>
      </div>
      <div class="cart-item-right">
        <button class="cart-item-remove-btn" data-id="${escHtml(item.id)}" aria-label="Remove item" title="Remove">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="cart-item-stepper">
          <button class="stepper-minus" data-id="${escHtml(item.id)}">−</button>
          <span class="qty-val">${item.qty}</span>
          <button class="stepper-plus" data-id="${escHtml(item.id)}">+</button>
        </div>
        ${item.price > 0 ? `<div style="font-size:.75rem;color:var(--text-muted);text-align:right">= ₹${item.price * item.qty}</div>` : ''}
      </div>
    </div>`).join('');

  list.querySelectorAll('.cart-item-remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.dataset.id);
      refreshCardFooter(btn.dataset.id);
      renderCartPanel();
    });
  });
  list.querySelectorAll('.stepper-minus').forEach(btn => {
    btn.addEventListener('click', () => { changeCartQty(btn.dataset.id, -1); refreshCardFooter(btn.dataset.id); renderCartPanel(); });
  });
  list.querySelectorAll('.stepper-plus').forEach(btn => {
    btn.addEventListener('click', () => { changeCartQty(btn.dataset.id, 1); refreshCardFooter(btn.dataset.id); renderCartPanel(); });
  });

  const sum = cart.reduce((s, i) => s + (i.price * i.qty), 0);
  const minOrd = CONFIG.MIN_DELIVERY_ORDER;
  const remaining = Math.max(0, minOrd - sum);
  const pct = Math.min(100, Math.round((sum / minOrd) * 100));

  if (footer) {
    const savedName    = localStorage.getItem('mm_cust_name')    || '';
    const savedAddress = localStorage.getItem('mm_cust_address') || '';

    footer.innerHTML = `
      <div class="delivery-progress-box">
        ${remaining > 0
          ? `<i class="fa-solid fa-truck-fast"></i> Add <strong>₹${remaining}</strong> more for <strong>Free Home Delivery</strong> (Min. ₹${minOrd})`
          : `<i class="fa-solid fa-circle-check"></i> Eligible for <strong>Free Home Delivery</strong> in Mau!`}
        <div class="delivery-progress-bar"><div class="delivery-progress-fill" style="width:${pct}%"></div></div>
      </div>
      <div class="cart-total">
        <span>Estimated Total</span>
        <strong>${sum > 0 ? '₹' + sum : 'Confirm with store'}</strong>
      </div>
      <div style="display:flex;gap:8px;">
        <button id="btnDelivery" class="btn btn-primary" style="flex:1;justify-content:center;font-size:.82rem;padding:9px 0;">
          <i class="fa-solid fa-truck-fast"></i> Home Delivery
        </button>
        <button id="btnPickup" class="btn btn-outline" style="flex:1;justify-content:center;font-size:.82rem;padding:9px 0;">
          <i class="fa-solid fa-store"></i> Store Pickup
        </button>
      </div>
      <input id="coName" class="co-input" type="text" placeholder="${escHtml(t('yourNamePh'))}" value="${escHtml(savedName)}" />
      <div id="coAddressWrap" style="display:flex;flex-direction:column;gap:6px;">
        <div class="locality-chips" id="localityChips">
          <button type="button" class="locality-chip" data-loc="Sahadatpura, Mau">Sahadatpura</button>
          <button type="button" class="locality-chip" data-loc="By Pass Road, Mau">By Pass Road</button>
          <button type="button" class="locality-chip" data-loc="Ghazipur Tiraha, Mau">Ghazipur Tiraha</button>
          <button type="button" class="locality-chip" data-loc="Azamgarh Mod, Mau">Azamgarh Mod</button>
          <button type="button" class="locality-chip" data-loc="Munshipura, Mau">Munshipura</button>
          <button type="button" class="locality-chip" data-loc="Ballia Mod, Mau">Ballia Mod</button>
        </div>
        <textarea id="coAddress" class="co-input" rows="2" placeholder="${escHtml(t('addressPh'))}" style="resize:none;">${escHtml(savedAddress)}</textarea>
      </div>
      <button id="waOrderBtn" class="btn btn-wa btn-full">
        <i class="fa-brands fa-whatsapp"></i> ${escHtml(t('sendWaBtn'))}
      </button>`;

    let deliveryMode = 'delivery';

    const btnDelivery   = footer.querySelector('#btnDelivery');
    const btnPickup     = footer.querySelector('#btnPickup');
    const coAddressWrap = footer.querySelector('#coAddressWrap');
    const coName        = footer.querySelector('#coName');
    const coAddress     = footer.querySelector('#coAddress');

    const setMode = (mode) => {
      deliveryMode = mode;
      btnDelivery.className = mode === 'delivery' ? 'btn btn-primary' : 'btn btn-outline';
      btnDelivery.style.cssText = 'flex:1;justify-content:center;font-size:.82rem;padding:9px 0;';
      btnPickup.className   = mode === 'pickup'   ? 'btn btn-primary' : 'btn btn-outline';
      btnPickup.style.cssText   = 'flex:1;justify-content:center;font-size:.82rem;padding:9px 0;';
      coAddressWrap.style.display = mode === 'delivery' ? 'block' : 'none';
    };

    footer.querySelectorAll('.locality-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const loc = chip.dataset.loc;
        if (coAddress && !coAddress.value.includes(loc)) {
          coAddress.value = coAddress.value.trim() ? `${coAddress.value.trim()}, ${loc}` : loc;
          localStorage.setItem('mm_cust_address', coAddress.value.trim());
        }
      });
    });
    btnDelivery.addEventListener('click', () => setMode('delivery'));
    btnPickup.addEventListener('click',   () => setMode('pickup'));

    coName.addEventListener('blur',    () => localStorage.setItem('mm_cust_name',    coName.value.trim()));
    coAddress.addEventListener('blur', () => localStorage.setItem('mm_cust_address', coAddress.value.trim()));

    footer.querySelector('#waOrderBtn').addEventListener('click', () => {
      const name    = coName.value.trim();
      const address = coAddress ? coAddress.value.trim() : '';

      coName.classList.remove('error');
      if (coAddress) coAddress.classList.remove('error');

      if (!name) { coName.classList.add('error'); coName.focus(); return; }
      if (deliveryMode === 'delivery' && !address) { coAddress.classList.add('error'); coAddress.focus(); return; }

      localStorage.setItem('mm_cust_name', name);
      try {
        const hist = JSON.parse(localStorage.getItem('mm_order_history') || '[]');
        hist.unshift({ date: new Date().toLocaleDateString('en-IN'), items: cart.map(x => ({ id: x.id, qty: x.qty })), total: sum });
        localStorage.setItem('mm_order_history', JSON.stringify(hist.slice(0, 8)));
      } catch (err) {}
      if (deliveryMode === 'delivery') localStorage.setItem('mm_cust_address', address);

      const lines = cart.map(i => {
        const biTitle = (currentLang === 'hi' && i.title_hi && i.title_hi !== i.title)
          ? `${i.title_hi} (${i.title})`
          : i.title;
        return `• ${biTitle}${i.packSize ? ' (' + i.packSize + ')' : ''}\n  ID: ${i.id} | Qty: ${i.qty}${i.price > 0 ? ` | ₹${i.price} × ${i.qty} = ₹${i.price * i.qty}` : ''}`;
      }).join('\n');
      const orderType = deliveryMode === 'delivery' ? 'Home Delivery 🚚' : 'Store Pickup 🏪';
      const addrLine  = deliveryMode === 'delivery' ? `\nAddress: ${address}` : '';
      const minNote   = (deliveryMode === 'delivery' && sum < minOrd) ? `\n_(Note: Order is under ₹${minOrd} free-delivery threshold)_` : '';
      const msg = `🛒 *Maya Mart Order*\n\nOrder Type: ${orderType}\nName: ${name}${addrLine}\n\n*My Order:*\n${lines}\n\n${sum > 0 ? `*Estimated Total: ₹${sum}*` : 'Please confirm prices.'}${minNote}`;

      window.open(`https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  }
}

// ============================================================
// WISHLIST PANEL RENDER
// ============================================================
function renderWishPanel() {
  const list = document.getElementById('wishlistItems');
  if (!list) return;

  if (!wishlist.length) {
    list.innerHTML = `<div style="text-align:center;padding:48px 20px;color:var(--text-muted)">
      <div style="font-size:2.2rem;margin-bottom:10px;">🤍</div>
      <div style="font-weight:800;font-size:.95rem;margin-bottom:4px">Your wishlist is empty</div>
      <div style="font-size:.82rem">Tap ♡ on any product to save it</div>
    </div>`;
    return;
  }

  list.innerHTML = wishlist.map(item => `
    <div class="wish-item" data-id="${escHtml(item.id)}">
      <img class="wish-item-img" src="${escHtml(item.image)}" alt="${escHtml(item.title)}"
           data-src2="${escHtml(item.image2 || '')}" data-src3="${escHtml(item.image3 || '')}"
           data-cat="${escHtml(item.category || 'DEFAULT')}" data-pid="${escHtml(item.id)}" data-ptitle="${escHtml(item.title)}"
           onerror="handleProductImgError(this)" />
      <div class="wish-item-info">
        <div class="wish-item-name">${escHtml(item.title)}</div>
        <div class="wish-item-price">${item.price > 0 ? '₹' + item.price : '—'}</div>
      </div>
      <div class="wish-item-actions">
        <button class="wish-add-btn" data-id="${escHtml(item.id)}" aria-label="Add to cart" title="Add to cart">
          <i class="fa-solid fa-cart-plus"></i>
        </button>
        <button class="wish-remove" data-id="${escHtml(item.id)}" aria-label="Remove from wishlist">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>`).join('');

  list.querySelectorAll('.wish-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = allProducts.find(x => x.id === btn.dataset.id);
      if (p && p.inStock) {
        addToCart(p);
        refreshCardFooter(p.id);
        showToast(`✓ ${p.title} added to cart`);
      } else if (p) {
        showToast('Item is currently out of stock');
      }
    });
  });

  list.querySelectorAll('.wish-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = allProducts.find(x => x.id === btn.dataset.id);
      if (p) { toggleWishlist(p); refreshCardFooter(p.id); }
      renderWishPanel();
    });
  });
}

// ============================================================
// UTILITY
// ============================================================
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
