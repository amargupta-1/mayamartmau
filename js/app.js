/* ============================================================
   MAYA MART – app.js v14 (Batch 2: ORDERS Sheet Logging + SBI UPI QR + Retail/Wholesale Mode) (Blinkit Split-Pane + mayamart-images CDN)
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
  ORDER_WEB_APP_URL:   'https://script.google.com/macros/s/AKfycby39FWWutO_q57VuzMxCMGbU7N8O0mGiNuzy1rUxtwfwWVExXFanZiFYKq1xQkGGNpU/exec',
  SBI_UPI_ID:          'SBIBHIM.INSTANT06905003231175387@sbipay',
  SBI_PAYEE_NAME:      'Maya Mart',
  SBI_QR_IMAGE_URL:    '',
  DEFAULT_WS_DISCOUNT: 0.08,
  DEFAULT_WS_MIN_QTY:  12,
  MIN_DELIVERY_ORDER:  299,
  PAGE_SIZE:           40,
  DEBOUNCE_MS:         260,
  RECENT_MAX:          10,
  STORE_NAME:          'Maya Mart',
  CACHE_KEY:           'mm_products_v14',
  ALLOW_ZERO_STOCK_ORDERS: true,
  GOOGLE_MAPS_REVIEW_URL:  'https://maps.app.goo.gl/5MK25kMDKi6SZQ7w6',
  REVIEW_SCRIPT_URL:       'https://script.google.com/macros/s/AKfycbzIBnyyF6zkv2aNyIK0GR8jcVlPVo0D62PwrUpq_Khsq0hPGpF70TEJ2p0goyZlZPsu/exec',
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
    retailMode: 'Retail',
    wholesaleMode: 'Wholesale',
    wsMinLabel: 'Min WS Qty:',
    wsSaveLabel: 'WS Rate',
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
    inStockBadge: 'In Stock',
    outStockBadge: '● Out of Stock',
    onOrderBadge: '● Available on Order',
    onOrderPill: 'On Order',
    soldOutBadge: 'Out of Stock',
    availConfirmNote: 'Final item availability & bill confirmed on WhatsApp before dispatch.',
    reorderLastBtn: 'Reorder Last Order',
    reorderSub: '1-tap refill from your previous order',
    pastOrdersLabel: 'Recent Orders',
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
    retailMode: 'रिटेल',
    wholesaleMode: 'होलसेल',
    wsMinLabel: 'न्यूनतम होलसेल मात्रा:',
    wsSaveLabel: 'होलसेल रेट',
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
    inStockBadge: 'उपलब्ध है',
    outStockBadge: '● स्टॉक नहीं है',
    onOrderBadge: '● ऑर्डर पर उपलब्ध',
    onOrderPill: 'ऑर्डर पर',
    soldOutBadge: 'स्टॉक खत्म',
    availConfirmNote: 'डिस्पैच से पहले व्हाट्सएप पर सामान की उपलब्धता और अंतिम बिल कन्फर्म किया जाएगा।',
    reorderLastBtn: 'पिछला ऑर्डर फिर से जोड़ें',
    reorderSub: 'पिछले ऑर्डर का सामान एक क्लिक में जोड़ें',
    pastOrdersLabel: 'पिछले ऑर्डर',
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
  if (typeof window._syncPricingToggleUI === 'function') window._syncPricingToggleUI();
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


// Comprehensive Hindi Transliteration & Category Group Map (prevents literal Google Translate errors)
const BRAND_HI_OVERRIDES = {
  'CATCH': 'कैच',
  'DOVE': 'डव',
  'TIDE': 'टाइड',
  'WHISPER': 'व्हिस्पर',
  'BOOST': 'बूस्ट',
  'FORTUNE': 'फॉर्च्यून',
  'ALL OUT': 'ऑल आउट',
  'GOOD KNIGHT': 'गुड नाइट',
  'HEAD & SHOULDERS': 'हेड एंड शोल्डर्स',
  'HEAD&SHOULDERS': 'हेड एंड शोल्डर्स',
  'CLOSE UP': 'क्लोज़ अप',
  'CLOSEUP': 'क्लोज़ अप',
  'SUNSILK': 'सनसिल्क',
  'LUX': 'लक्स',
  'PONDS': 'पॉन्ड्स',
  "POND'S": 'पॉन्ड्स',
  'VASELINE': 'वैसलीन',
  'NIVEA': 'नीविया',
  'GARNIER': 'गार्नियर',
  'PANTENE': 'पैंटीन',
  'CLINIC PLUS': 'क्लिनिक प्लस',
  'SURF EXCEL': 'सर्फ एक्सेल',
  'VIM': 'विम',
  'HARPIC': 'हार्पिक',
  'LIZOL': 'लायज़ोल',
  'DETTOL': 'डेटॉल',
  'LIFEBUOY': 'लाइफबॉय',
  'PEPSODENT': 'पेप्सोडेंट',
  'COLGATE': 'कोलगेट',
  'SENSODYNE': 'सेंसोडाइन',
  'DABUR': 'डाबर',
  'DABUR HAIR': 'डाबर हेयर ऑयल',
  'DABUR ORAL CARE': 'डाबर ओरल केयर',
  'PATANJALI': 'पतंजलि',
  'PATANJALI ORAL CARE': 'पतंजलि ओरल केयर',
  'HIMALAYA': 'हिमालया',
  'HIMALAYA BABY': 'हिमालया बेबी',
  'HIMALAYA COSMATICS': 'हिमालया कॉस्मेटिक्स',
  'EVEREST': 'एवरेस्ट',
  'MDH': 'एमडीएच',
  'GOLDIEE': 'गोल्डी',
  'RAJESH': 'राजेश',
  'ASHOK': 'अशोक',
  'AMUL': 'अमूल',
  'BRITANNIA': 'ब्रिटानिया',
  'PARLE': 'पार्ले',
  'BISK FARM': 'बिस्क फार्म',
  'ANMOL BISCUITS': 'अनमोल बिस्किट्स',
  'SUNFEAST': 'सनफीस्ट',
  'MAGGI': 'मैगी',
  'YIPPEE': 'यिप्पी',
  'KNORR': 'नॉर',
  'KISSAN': 'किसान',
  'HALDIRAM': 'हल्दीराम',
  'BIKAJI': 'बीकाजी',
  'KURKURE': 'कुरकुरे',
  'LAYS': 'लेज़',
  'ACT II': 'एक्ट 2',
  'ALL TIME': 'ऑल टाइम',
  'EVERYDAY': 'एवरीडे',
  'JOY': 'जॉय',
  'HELIOS': 'हेलियोस',
  'NOURISH': 'नरिश',
  'FAMILY NAMKEEN': 'फैमिली नमकीन',
  'PARIWAR NAMKEEN': 'परिवार नमकीन',
  'AASHIRVAAD': 'आशीर्वाद',
  'INDIA GATE': 'इंडिया गेट',
  'DAAWAT': 'दावत',
  'TATA': 'टाटा',
  'TATA CHAI': 'टाटा चाय',
  'TATA SPICES': 'टाटा संपन्न मसाले',
  'RED LABEL': 'रेड लेबल',
  'TAJ MAHAL': 'ताज महल',
  'TAJ MAHAL TEA': 'ताज महल चाय',
  'BOURNVITA': 'बॉर्नविटा',
  'HORLICKS': 'हॉर्लिक्स',
  'COMPLAN': 'कॉम्प्लान',
  'ZED BLACK': 'ज़ेड ब्लैक',
  'MANGALDEEP': 'मंगलदीप',
  'CYCLE': 'साइकिल',
  'PAMPERS': 'पैम्पर्स',
  'MAMYPOKO': 'मैमीपोको',
  'STAYFREE': 'स्टेफ्री',
  'BOROPLUS': 'बोरोप्लस',
  'EMAMI': 'इमामी',
  'BAJAJ': 'बजाज',
  'BAJAJ HAIR OIL': 'बजाज हेयर ऑयल',
  'PARACHUTE': 'पैराशूट',
  'SAFFOLA': 'सफोला',
  'DHARA': 'धारा',
  'NUTRELA': 'न्यूट्रेला',
  'EVEREADY': 'एवरेडी',
  'DURACELL': 'ड्यूरासेल',
  'PHILIPS': 'फिलिप्स',
  'SYSKA': 'सिस्का',
  'NESTLE CHOCOLATE': 'नेस्ले चॉकलेट',
  "JOHNSON'S": 'जॉन्सन्स',
  'KEO KARPIN': 'केओ कार्पिन',
  'HIMGANGE': 'हिमगंगे',
  'WAGH BAKRI': 'वाघ बकरी',
  'LIPTON': 'लिप्टन',
  'ORAL B': 'ओरल बी',
  'VICCO': 'विक्को',
  'PITAMBARI': 'पीतांबरी',
  'SCOTCH BRIGHT': 'स्कॉच ब्राइट',
  'VENUS': 'वीनस',
  'GILLETTE': 'जिलेट',
  "CHING'S": 'चिंग्स',
  'SMITH&JONES': 'स्मिथ एंड जोन्स',
  'DOCTOR BRAND': 'डॉक्टर ब्रांड',
  'BMB MASALE': 'बीएमबी मसाले',
  'SICCA': 'सिक्का',
  'KELLOGGS': 'केलॉग्स',
  'CLEANERS': 'क्लीनर्स',
  'DAL': 'दालें',
  'FACEWASH': 'फेस वॉश',
  'FACE CREAM': 'फेस क्रीम',
  'INSECTICIDES': 'कीटनाशक',
  'DISPOSABLES': 'डिस्पोजेबल सामान',
  'GLUCOSE': 'ग्लूकोज़',
  'HANDWASH': 'हैंडवॉश',
  'DISHWASH': 'डिशवॉश',
  'CLEANING TOOLS': 'सफाई उपकरण',
  'BATHING SOAP': 'नहाने का साबुन',
  'BODY LOTION': 'बॉडी लोशन',
  'BODY SPRAY': 'बॉडी स्प्रे',
  'COLD DRINKS & JUICES': 'कोल्ड ड्रिंक्स और जूस',
  'SHAMPOO&CONDITIONER': 'शैंपू और कंडीशनर',
  'DETERGENT LIQ': 'लिक्विड डिटर्जेंट',
  'WINTERWEAR LIQ DETERGENT': 'विंटरवियर लिक्विड डिटर्जेंट',
  'ELECTRONIC': 'इलेक्ट्रॉनिक्स',
  'OATS&CEREAL': 'ओट्स और सीरियल्स',
  'SANITARY PADS': 'सैनिटरी पैड्स',
  'POWDER': 'टैल्कम पाउडर',
  'DYE': 'हेयर कलर',
  'ORAL CARE': 'ओरल केयर',
  'SKIN CARE': 'स्किन केयर',
  'ANTISEPTIC CREAM': 'एंटीसेप्टिक क्रीम',
  'HAIR OIL': 'हेयर ऑयल',
  'FABRIC CARE': 'फैब्रिक केयर',
  'FOOD WRAPS': 'फूड रैप्स',
  'KITCHEN UTENSILS': 'किचन टूल्स',
  'STATIONERY': 'स्टेशनरी',
  'FROZEN ITEMS': 'फ्रोजन आइटम्स',
  'INSTANT FOOD': 'इंस्टेंट फूड',
  'VEGITABLES': 'सब्ज़ियां और चेरी',
  'POOJA ESSENTIALS': 'पूजा सामग्री',
  'POOJA BATTI': 'पूजा बत्ती',
  'POOJA AGARBATTI': 'पूजा अगरबत्ती',
  'WEDDING ESSTENTIALS': 'विवाह सामग्री',
  'BISCUITS&COOKIES': 'बिस्कुट और कुकीज़',
  'RUSK,WAFERS&CAKES': 'रस्क, वेफर्स और केक',
  'SAUCES&SPREADS': 'सॉस और स्प्रेड',
  'SUGAR&JAGGERY': 'चीनी और गुड़',
  'LAAI&CHUDA': 'लाई और चूड़ा',
  'BUTTER, CHEESE & DAIRY': 'मक्खन, चीज़ और डेयरी',
  'COFFEE POWDER': 'कॉफी पाउडर'
};

function sanitizeHindiTitle_(hiStr, enTitle, enBrand) {
  let out = String(hiStr || '').trim();
  const upperEn = String(enTitle || '').toUpperCase().trim();
  const upperBr = String(enBrand || '').toUpperCase().trim();

  // Exact product-level fixes for severe/literal Google Translate errors
  if (upperEn === 'SCRUBBER') return 'स्क्रबर';
  if (upperEn === 'PERK') return 'पर्क चॉकलेट';
  if (upperEn === 'SPRITE') return 'स्प्राइट';
  if (upperEn === 'SOTH') return 'सोंठ';
  if (upperEn === 'MOP') return 'पोंछा';
  if (upperEn === 'SCENT') return 'इत्र (सेंट)';
  if (upperEn === 'MUNAKKA') return 'मुनक्का';
  if (upperEn === 'TOOTHPICK') return 'टूथपिक';
  if (upperEn === 'TINN RICE' || upperEn === 'TINNA KA CHWAL') return 'तिन्नी का चावल';
  if (upperEn === 'MATCHBOX TOP') return 'टॉप माचिस';
  if (upperEn === 'POP CORN') return 'पॉपकॉर्न';
  if (upperEn === 'MCCAIN SMILES') return 'मक्केन स्माइल्स';
  if (upperEn === '9AM SAUCE COMBO') return '9AM सॉस कॉम्बो';
  if (upperEn === 'AATA INDEPENDENCE') return 'इंडिपेंडेंस आटा';
  if (upperEn === 'INDEPENDENCE CHAKKI AATA') return 'इंडिपेंडेंस चक्की आटा';
  if (upperEn === 'SALT INDEPENDENCE') return 'इंडिपेंडेंस नमक';
  if (upperEn === 'S&J GINGER GARLIC PEST') return 'एस एंड जे जिंजर गार्लिक पेस्ट';
  if (upperEn === 'BISK FARM LICKES ORANGE') return 'बिस्क फार्म लिक्स ऑरेंज';
  if (upperEn === 'BISK FARM TOP HERBS') return 'बिस्क फार्म टॉप हर्ब्स';
  if (upperEn === 'DOVE DAMAGE THAREPY') return 'डव डैमेज थेरेपी';
  if (upperEn === 'KITCHEN FIRE LIGHTER') return 'किचन गैस लाइटर';
  if (upperEn === 'KITCHEN PEELING KNIFE') return 'किचन पीलिंग चाकू';
  if (upperEn === 'TOILET BRUSH') return 'टॉयलेट ब्रश';
  if (upperEn === 'TONGUE CLEANER') return 'टंग क्लीनर';
  if (upperEn === 'URAD SABUT') return 'उड़द साबुत';
  if (upperEn === 'MUSTARD OIL CHOTI WALA') return 'छोटी वाला सरसों तेल';

  if (!out) return '';

  if (upperEn.includes('CATCH') || upperBr === 'CATCH') {
    out = out.replace(/पकड़ना|पकड़ें|पकड़/g, 'कैच');
    out = out.replace(/ज़रूर ट्राई करें|का स्वाद लें/g, '');
    if (!out.includes('कैच')) out = 'कैच ' + out;
  }
  if (upperEn.includes('PONDS')) {
    out = out.replace(/तालाबों की चमकीली सुंदरता/g, 'पॉन्ड्स ब्राइट ब्यूटी');
    out = out.replace(/तालाब/g, 'पॉन्ड्स');
  }
  if (upperEn.includes('PEARS')) {
    out = out.replace(/नाशपाती शुद्ध और सौम्य/g, 'पियर्स प्योर एंड जेंटल');
    out = out.replace(/नरम और ताज़ा नाशपाती/g, 'पियर्स सॉफ्ट एंड फ्रेश');
    out = out.replace(/नाशपाती/g, 'पियर्स');
  }
  if (upperEn.includes('PULSE')) {
    out = out.replace(/^दाल/g, 'पल्स');
  }
  if (upperEn.includes('HIT MOSQUITOES')) {
    out = out.replace(/मच्छरों और मक्खियों को मारो/g, 'हिट मॉस्किटो और फ्लाई स्प्रे');
  }
  if (upperEn.startsWith('NOURISH ')) {
    out = out
      .replace(/अजवाइन को पोषण दें/g, 'नरिश अजवाइन')
      .replace(/पौष्टिक चना दाल/g, 'नरिश चना दाल')
      .replace(/अलसी के बीजों से पोषण प्राप्त करें/g, 'नरिश अलसी के बीज')
      .replace(/जीरा को पोषण दें/g, 'नरिश जीरा')
      .replace(/मेथी दाना से पोषण प्राप्त करें/g, 'नरिश मेथी दाना')
      .replace(/मूंग साबुत को पोषण दें/g, 'नरिश मूंग साबुत')
      .replace(/सूजी को पोषण दें/g, 'नरिश सूजी');
  }
  if (upperEn.startsWith('FAMILY ')) {
    out = out
      .replace(/परिवार के लिए सब कुछ एक ही जगह पर/g, 'फैमिली ऑल इन वन')
      .replace(/पारिवारिक आहार चिवड़ा नमकीन/g, 'परिवार डाइट चिवड़ा नमकीन')
      .replace(/^पारिवारिक|^परिवार/g, 'फैमिली');
  }
  if (upperEn.startsWith('EVERYDAY ')) {
    out = out.replace(/रोज़ाना इस्तेमाल होने वाला डेयरी क्रीमर/g, 'एवरीडे डेयरी क्रीमर');
  }
  if (upperEn.startsWith('MULBERRY ')) {
    out = out.replace(/^शहतूत/g, 'मलबेरी');
  }
  if (upperEn.startsWith('HAIR AND CARE')) {
    out = out.replace(/बालों और देखभाल के लिए एलोवेरा/g, 'हेयर एंड केयर एलोवेरा');
  }
  if (upperEn === 'MAIDA') {
    out = out.replace(/^मेडा$/g, 'मैदा');
  }

  out = out
    .replace(/चैट मसाला/g, 'चाट मसाला')
    .replace(/\(चैट\)/g, '(चाट)')
    .replace(/मैगी पज़्टा|मैगी पज़्ज़ा/g, 'मैगी पास्ता')
    .replace(/तज़्ज़ा चाय/g, 'ताज़ा चाय')
    .replace(/बिस्क फ्रेम/g, 'बिस्क फार्म')
    .replace(/रंडी/g, 'स्क्रबर');

  return out.replace(/\s{2,}/g, ' ').trim();
}

function getLocalizedBrand(brandEn, brandHiFromSheet) {
  if (currentLang !== 'hi') return brandEn;
  const key = String(brandEn || '').toUpperCase().trim();
  if (BRAND_HI_OVERRIDES[key]) return BRAND_HI_OVERRIDES[key];
  if (brandHiFromSheet && brandHiFromSheet.trim()) return brandHiFromSheet.trim();
  return MAIN_CAT_HI[key] || SUBCAT_HI[key] || brandEn;
}

function getLocalizedTitle(p) {
  if (currentLang === 'hi') {
    const cleaned = sanitizeHindiTitle_(p.title_hi, p.title, p.brand);
    if (cleaned) return cleaned;
  }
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
// BATCH 2: RETAIL / WHOLESALE ENGINE, ORDERS LOG & SBI UPI QR
// ============================================================
let pricingMode = localStorage.getItem('mm_pricing_mode') === 'wholesale' ? 'wholesale' : 'retail';

function getEffectiveItemPrice(p, mode = pricingMode) {
  if (!p) return 0;
  const retailRate = parseFloat(p.sale_price || p.price || 0) || 0;
  const wsSheetRate = parseFloat(p.wholesale_price || 0) || 0;
  if (mode === 'wholesale') {
    if (wsSheetRate > 0) return Number(wsSheetRate.toFixed(2));
    if (retailRate > 0) return Number((retailRate * (1 - CONFIG.DEFAULT_WS_DISCOUNT)).toFixed(2));
  }
  return retailRate;
}

function getEffectiveMinQty(p, mode = pricingMode) {
  if (mode !== 'wholesale') return 1;
  const sheetMin = parseInt(p && p.min_qty ? p.min_qty : 0, 10) || 0;
  return sheetMin > 0 ? sheetMin : CONFIG.DEFAULT_WS_MIN_QTY;
}

function generateOrderId_() {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `MM-${y}${m}${d}-${rnd}`;
}

function injectPricingModeToggle_() {
  const headerActions = document.querySelector('.header-actions');
  if (!headerActions || document.getElementById('modeToggleGroup')) return;

  const group = document.createElement('div');
  group.id = 'modeToggleGroup';
  group.style.cssText = 'display:inline-flex;align-items:center;background:var(--surface2);border:1.5px solid var(--border);border-radius:999px;padding:2px;gap:2px;';

  const rBtn = document.createElement('button');
  rBtn.type = 'button';
  rBtn.id = 'btnModeRetail';
  rBtn.style.cssText = 'padding:5px 10px;border-radius:999px;font-size:.74rem;font-weight:800;cursor:pointer;border:none;';

  const wBtn = document.createElement('button');
  wBtn.type = 'button';
  wBtn.id = 'btnModeWholesale';
  wBtn.style.cssText = 'padding:5px 10px;border-radius:999px;font-size:.74rem;font-weight:800;cursor:pointer;border:none;';

  group.appendChild(rBtn);
  group.appendChild(wBtn);

  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn && langBtn.parentNode === headerActions) {
    headerActions.insertBefore(group, langBtn);
  } else {
    headerActions.prepend(group);
  }

  const syncButtons = () => {
    rBtn.textContent = t('retailMode');
    wBtn.textContent = t('wholesaleMode');
    const isWs = pricingMode === 'wholesale';
    rBtn.style.background = !isWs ? 'var(--primary)' : 'transparent';
    rBtn.style.color = !isWs ? '#fff' : 'var(--text)';
    wBtn.style.background = isWs ? 'var(--gold)' : 'transparent';
    wBtn.style.color = isWs ? '#fff' : 'var(--text)';
  };

  syncButtons();
  window._syncPricingToggleUI = syncButtons;

  const applyMode = (nextMode) => {
    if (pricingMode === nextMode) return;
    pricingMode = nextMode;
    localStorage.setItem('mm_pricing_mode', pricingMode);
    syncButtons();
    if (allProducts.length) {
      applyFiltersAndRender();
    }
    const cartPanel = document.getElementById('cartOverlay');
    if (cartPanel && !cartPanel.classList.contains('hidden')) {
      renderCartPanel();
    }
    showToast(pricingMode === 'wholesale'
      ? (currentLang === 'hi' ? '🏪 होलसेल रेट मोड चालू' : '🏪 Wholesale pricing mode active')
      : (currentLang === 'hi' ? '🛒 रिटेल रेट मोड चालू' : '🛒 Retail pricing mode active'));
  };

  rBtn.addEventListener('click', () => applyMode('retail'));
  wBtn.addEventListener('click', () => applyMode('wholesale'));
}

function buildSbiUpiQrUrl_(amount, orderId) {
  if (CONFIG.SBI_QR_IMAGE_URL && CONFIG.SBI_QR_IMAGE_URL.trim()) {
    return CONFIG.SBI_QR_IMAGE_URL.trim();
  }
  const pa = encodeURIComponent(CONFIG.SBI_UPI_ID || 'mayamartmau@sbi');
  const pn = encodeURIComponent(CONFIG.SBI_PAYEE_NAME || 'Maya Mart');
  const tr = encodeURIComponent(orderId || 'MMORDER');
  const am = amount > 0 ? `&am=${encodeURIComponent(Number(amount).toFixed(2))}` : '';
  const upiUri = `upi://pay?pa=${pa}&pn=${pn}&tr=${tr}${am}&cu=INR`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUri)}`;
}

async function logOrderToSheet_(payload) {
  const endpoint = (CONFIG.ORDER_WEB_APP_URL || '').trim();
  if (!endpoint) return false;
  try {
    await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive: true
    });
    return true;
  } catch (e) {
    return false;
  }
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
  injectPricingModeToggle_();
  initReviewMapsRedirect();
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
  const iWsPrice   = idxOf('wholesale_price', 19);
  const iMinQty    = idxOf('min_qty', 20);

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

    const titleHi   = sanitizeHindiTitle_(cellVal(row, iTitleHi), title, brand);
    const brandHi   = BRAND_HI_OVERRIDES[brand.toUpperCase().trim()] || cellVal(row, iBrandHi);
    const mainCatHi = getLocalizedCategory_raw_(mainCatRaw, cellVal(row, iMainCatHi));
    const subCatHi  = getLocalizedSubcategory_raw_(subCatRaw, cellVal(row, iSubCatHi));

    products.push({
      id: String(id),
      title,
      title_hi: titleHi,
      packSize: desc,
      description_hi: cellVal(row, iDescHi),
      wholesale_price: parseFloat(cellVal(row, iWsPrice).replace(/[^0-9.]/g, '')) || 0,
      min_qty: parseInt(cellVal(row, iMinQty).replace(/[^0-9]/g, ''), 10) || 0,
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
function isOrderable(p) {
  return Boolean(p && (p.inStock || CONFIG.ALLOW_ZERO_STOCK_ORDERS));
}

function createProductCard(p) {
  const inCart   = getCartQty(p.id);
  const inWish   = wishlist.some(w => w.id === p.id);
  const inStock  = p.inStock;
  const canOrder = isOrderable(p);
  const unitRate = getEffectiveItemPrice(p);
  const minWsQty = getEffectiveMinQty(p);
  const hasSale  = p.mrp > 0 && unitRate > 0 && unitRate < p.mrp;
  const saveAmt  = hasSale ? Math.round(p.mrp - unitRate) : 0;
  const lowStock = inStock && p.stock_quantity > 0 && p.stock_quantity <= 5;

  const card = document.createElement('div');
  card.className = 'product-card' + (!canOrder ? ' product-card--oos' : '');
  card.setAttribute('data-id', p.id);

  const topBadgeHtml = !canOrder
    ? `<span class="product-card-badge product-card-badge--oos">${t('soldOutBadge')}</span>`
    : hasSale
      ? `<span class="product-card-badge product-card-badge--sale">Save ₹${saveAmt}</span>`
      : (!inStock && CONFIG.ALLOW_ZERO_STOCK_ORDERS)
        ? `<span class="product-card-badge" style="background:var(--gold);">${t('onOrderPill')}</span>`
        : '';

  const availHtml = inStock
    ? (lowStock
        ? (currentLang === 'hi' ? `● केवल ${p.stock_quantity} बचे हैं` : `● Only ${p.stock_quantity} left`)
        : t('inStockBadge'))
    : (canOrder ? t('onOrderBadge') : t('outStockBadge'));

  const availClass = inStock ? (lowStock ? 'low-stock' : 'in-stock') : (canOrder ? 'low-stock' : 'out-stock');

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
      ${topBadgeHtml}
      <button class="product-card-wish${inWish ? ' wished' : ''}" aria-label="Wishlist">
        <i class="fa-${inWish ? 'solid' : 'regular'} fa-heart"></i>
      </button>
    </div>
    <div class="product-card-body" style="cursor:pointer;">
      ${p.brand && p.brand !== 'Other' ? `<div class="product-card-brand">${escHtml(getLocalizedBrand(p.brand, p.brand_hi))}</div>` : ''}
      <div class="product-card-name">${escHtml(getLocalizedTitle(p))}</div>
      ${p.packSize ? `<span class="product-card-pack">${escHtml(getLocalizedPack(p))}</span>` : ''}
      ${pricingMode === 'wholesale' ? `<div style="font-size:.68rem;font-weight:800;color:var(--gold);margin-top:2px;">${escHtml(t('wsMinLabel'))} ${minWsQty}</div>` : ''}
      <div class="product-card-avail ${availClass}">
        ${availHtml}
      </div>
    </div>
    <div class="product-card-price-row" data-footer="${escHtml(p.id)}">
      <div class="product-card-price-stack">
        <span class="sell-price">${unitRate > 0 ? '₹' + unitRate : 'Ask Rate'}</span>
        ${hasSale ? `<span class="mrp-price">₹${p.mrp}</span>` : ''}
      </div>
      ${inCart > 0
        ? blinkitStepperHTML(inCart)
        : `<button class="btn-blinkit-add" ${!canOrder ? 'disabled' : ''}>
             ${canOrder ? t('addBtn') : t('soldOutBtn')}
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
  if (addBtn && isOrderable(p)) {
    addBtn.addEventListener('click', e => {
      e.stopPropagation();
      addToCart(p);
      refreshCardFooter(p.id);
      showToast(`✓ ${getLocalizedTitle(p)} added to cart`);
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
  const canOrder = isOrderable(p);
  const unitRate = getEffectiveItemPrice(p);
  const hasSale = p.mrp > 0 && unitRate > 0 && unitRate < p.mrp;

  footer.innerHTML = `
    <div class="product-card-price-stack">
      <span class="sell-price">${unitRate > 0 ? '₹' + unitRate : 'Ask Rate'}</span>
      ${hasSale ? `<span class="mrp-price">₹${p.mrp}</span>` : ''}
    </div>
    ${qty > 0
      ? blinkitStepperHTML(qty)
      : `<button class="btn-blinkit-add" ${!canOrder ? 'disabled' : ''}>
           ${canOrder ? t('addBtn') : t('soldOutBtn')}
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
  const qvRate   = getEffectiveItemPrice(p);
  const qvMinQty = getEffectiveMinQty(p);
  const hasSale  = p.mrp > 0 && qvRate > 0 && qvRate < p.mrp;
  const inStock  = p.inStock;
  const canOrder = isOrderable(p);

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
        ${qvRate > 0 ? `₹${qvRate}` : '<span style="font-size:.9rem">Confirm rate on WhatsApp</span>'}
        ${hasSale ? `<span style="font-size:.85rem;text-decoration:line-through;color:var(--text-muted);font-weight:600;margin-left:6px">₹${p.mrp}</span>` : ''}
        ${pricingMode === 'wholesale' ? `<span style="font-size:.75rem;color:var(--gold);font-weight:800;margin-left:8px;">(${escHtml(t('wsMinLabel'))} ${qvMinQty})</span>` : ''}
      </div>
      <div class="qv-price-label">${hasSale ? `You save ₹${Math.round(p.mrp - qvRate)} off MRP` : (pricingMode === 'wholesale' ? 'Wholesale bulk rate (incl. taxes)' : 'Store selling rate (incl. taxes)')}</div>
      <div class="qv-avail ${inStock ? 'in-stock' : (canOrder ? 'low-stock' : 'out-stock')}">
        ${inStock
          ? `✔ In Stock${p.stock_quantity <= 5 ? ` (Only ${p.stock_quantity} left)` : ''}`
          : (canOrder
              ? `✔ ${currentLang === 'hi' ? 'ऑर्डर पर उपलब्ध (डिस्पैच से पहले कन्फर्म)' : 'Available on Order (Confirmed before dispatch)'}`
              : '✖ Currently Out of Stock')}
      </div>
      <div class="qv-actions" id="qvActions">
        ${getCartQty(p.id) > 0
          ? `<div class="qty-stepper">
               <button class="stepper-minus" aria-label="Decrease">−</button>
               <span class="qty-val">${getCartQty(p.id)}</span>
               <button class="stepper-plus" aria-label="Increase">+</button>
             </div>`
          : `<button class="btn btn-primary btn-full qv-add-btn" ${!canOrder ? 'disabled' : ''}>
               <i class="fa-solid fa-cart-plus"></i> ${canOrder ? t('addToCart') : t('soldOutBadge')}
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
  if (addBtn && isOrderable(p)) {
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
  const effPrice = getEffectiveItemPrice(p);
  const initQty  = getEffectiveMinQty(p);
  const existing = cart.find(i => i.id === p.id);
  if (existing) {
    existing.qty += 1;
    existing.price = effPrice || existing.price || 0;
  } else {
    cart.push({
      id: p.id,
      title: p.title,
      title_hi: p.title_hi || '',
      packSize: p.packSize || '',
      description_hi: p.description_hi || '',
      price: effPrice,
      image: p.image,
      image2: p.image2 || '',
      image3: p.image3 || '',
      qty: initQty,
      category: p.category,
      inStock: Boolean(p.inStock)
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
function getOrderHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem('mm_order_history') || '[]');
    return Array.isArray(raw) ? raw.filter(o => o && Array.isArray(o.items) && o.items.length > 0) : [];
  } catch (e) {
    return [];
  }
}

function reorderSavedOrder(orderIdx = 0) {
  const hist = getOrderHistory();
  const target = hist[orderIdx];
  if (!target || !target.items || !target.items.length) return;

  let addedItems = 0;
  target.items.forEach(saved => {
    const live = allProducts.find(p => p.id === saved.id);
    const qtyToAdd = Math.max(1, parseInt(saved.qty, 10) || 1);
    const existing = cart.find(c => c.id === saved.id);

    if (existing) {
      existing.qty += qtyToAdd;
      addedItems += 1;
    } else if (live && isOrderable(live)) {
      cart.push({
        id: live.id,
        title: live.title,
        title_hi: live.title_hi || '',
        packSize: live.packSize || '',
        description_hi: live.description_hi || '',
        price: live.sale_price || 0,
        image: live.image,
        image2: live.image2 || '',
        image3: live.image3 || '',
        qty: qtyToAdd,
        category: live.category,
        inStock: Boolean(live.inStock)
      });
      addedItems += 1;
    } else if (saved.title) {
      cart.push({
        id: saved.id,
        title: saved.title,
        title_hi: saved.title_hi || '',
        packSize: saved.packSize || '',
        description_hi: saved.description_hi || '',
        price: saved.price || 0,
        image: saved.image || '',
        image2: saved.image2 || '',
        image3: saved.image3 || '',
        qty: qtyToAdd,
        category: saved.category || 'General Grocery',
        inStock: saved.inStock !== false
      });
      addedItems += 1;
    }
    refreshCardFooter(saved.id);
  });

  saveCart();
  renderCartBadge();
  updateMobileBar();
  renderCartPanel();

  if (addedItems > 0) {
    showToast(currentLang === 'hi'
      ? `✓ पिछले ऑर्डर के ${addedItems} सामान कार्ट में जोड़े गए`
      : `✓ Added ${addedItems} item${addedItems === 1 ? '' : 's'} from your last order`);
  }
}

function renderCartPanel() {
  const list   = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!list) return;

  const history = getOrderHistory();

  if (!cart.length) {
    const historyHtml = history.length ? `
      <div style="margin-top:22px;text-align:left;background:var(--surface2);border:1.5px solid var(--border);border-radius:14px;padding:14px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <span style="font-size:.82rem;font-weight:800;color:var(--text);">
            <i class="fa-solid fa-clock-rotate-left" style="color:var(--primary);"></i> ${escHtml(t('pastOrdersLabel'))}
          </span>
          <span style="font-size:.72rem;color:var(--text-muted);font-weight:700;">${escHtml(history[0].date || '')}</span>
        </div>
        <div style="font-size:.78rem;color:var(--text-mid);margin-bottom:10px;line-height:1.45;">
          ${history[0].items.slice(0, 3).map(it => escHtml(it.title || it.id)).join(', ')}${history[0].items.length > 3 ? ` +${history[0].items.length - 3} more` : ''}
          ${history[0].total > 0 ? ` · <strong>₹${history[0].total}</strong>` : ''}
        </div>
        <button type="button" class="btn btn-primary btn-full btn-reorder-now" data-hidx="0" style="padding:10px 14px;font-size:.84rem;">
          <i class="fa-solid fa-rotate-right"></i> ${escHtml(t('reorderLastBtn'))} (${history[0].items.length})
        </button>
      </div>` : '';

    list.innerHTML = `<div style="text-align:center;padding:36px 16px;color:var(--text-muted)">
      <div style="font-size:2.4rem;margin-bottom:10px;">🛒</div>
      <div style="font-weight:800;font-size:.95rem;margin-bottom:4px;color:var(--text);">${escHtml(t('cartEmpty'))}</div>
      <div style="font-size:.82rem">${escHtml(t('cartEmptySub'))}</div>
      ${historyHtml}
    </div>`;

    list.querySelectorAll('.btn-reorder-now').forEach(btn => {
      btn.addEventListener('click', () => reorderSavedOrder(Number(btn.dataset.hidx) || 0));
    });
    if (footer) footer.innerHTML = '';
    return;
  }

  const quickReorderBanner = history.length ? `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:var(--primary-light);border:1px solid var(--border);border-radius:10px;padding:8px 10px;">
      <div style="font-size:.75rem;font-weight:700;color:var(--primary);">
        <i class="fa-solid fa-clock-rotate-left"></i> ${escHtml(t('reorderSub'))}
      </div>
      <button type="button" class="btn-reorder-now" data-hidx="0" style="background:var(--primary);color:#fff;font-size:.72rem;font-weight:800;padding:5px 10px;border-radius:100px;white-space:nowrap;">
        + ${escHtml(t('reorderBtn'))}
      </button>
    </div>` : '';

  list.innerHTML = quickReorderBanner + cart.map(item => {
    const liveMatch = allProducts.find(p => p.id === item.id);
    const isZeroStock = liveMatch ? !liveMatch.inStock : (item.inStock === false);
    return `
    <div class="cart-item" data-id="${escHtml(item.id)}">
      <img class="cart-item-img" src="${escHtml(item.image)}" alt="${escHtml(item.title)}"
           data-src2="${escHtml(item.image2 || '')}" data-src3="${escHtml(item.image3 || '')}"
           data-cat="${escHtml(item.category || 'DEFAULT')}" data-pid="${escHtml(item.id)}" data-ptitle="${escHtml(item.title)}"
           onerror="handleProductImgError(this)" />
      <div class="cart-item-info">
        <div class="cart-item-name">${escHtml(getLocalizedTitle(item))} ${item.packSize ? `(${escHtml(getLocalizedPack(item))})` : ''}</div>
        <div class="cart-item-price">
          ${item.price > 0 ? '₹' + item.price : 'Confirm rate'}
          ${isZeroStock ? `<span style="margin-left:6px;font-size:.66rem;background:var(--gold-light);color:var(--gold);padding:1px 6px;border-radius:100px;font-weight:800;">${escHtml(t('onOrderPill'))}</span>` : ''}
        </div>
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
    </div>`;
  }).join('');

  list.querySelectorAll('.btn-reorder-now').forEach(btn => {
    btn.addEventListener('click', () => reorderSavedOrder(Number(btn.dataset.hidx) || 0));
  });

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
      <div style="display:flex;gap:8px;">
        <button type="button" id="btnPayCod" class="btn btn-primary" style="flex:1;justify-content:center;font-size:.78rem;padding:8px 6px;">
          <i class="fa-solid fa-money-bill-wave"></i> Cash / Pay on Delivery
        </button>
        <button type="button" id="btnPayUpi" class="btn btn-outline" style="flex:1;justify-content:center;font-size:.78rem;padding:8px 6px;">
          <i class="fa-solid fa-qrcode"></i> SBI UPI QR
        </button>
      </div>
      <div id="sbiUpiBox" style="display:none;background:var(--surface2);border:1.5px solid var(--border);border-radius:12px;padding:10px;text-align:center;">
        <div style="font-size:.76rem;font-weight:800;color:var(--text);margin-bottom:6px;">
          Scan SBI QR (${escHtml(CONFIG.SBI_UPI_ID)})
        </div>
        <img id="sbiUpiQrImg" src="${escHtml(buildSbiUpiQrUrl_(sum, 'PREVIEW'))}" alt="SBI UPI QR Code"
             style="width:148px;height:148px;object-fit:contain;margin:0 auto 8px;border-radius:8px;background:#fff;padding:4px;" />
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;">
          <code style="font-size:.74rem;background:var(--surface);padding:4px 8px;border-radius:6px;border:1px solid var(--border);">${escHtml(CONFIG.SBI_UPI_ID)}</code>
          <button type="button" id="copyUpiBtn" class="btn btn-outline" style="padding:4px 10px;font-size:.72rem;">
            <i class="fa-regular fa-copy"></i> Copy UPI
          </button>
        </div>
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

    let paymentMode = 'cod';
    const orderId = generateOrderId_();
    const btnPayCod = footer.querySelector('#btnPayCod');
    const btnPayUpi = footer.querySelector('#btnPayUpi');
    const sbiUpiBox = footer.querySelector('#sbiUpiBox');
    const sbiUpiQrImg = footer.querySelector('#sbiUpiQrImg');
    const copyUpiBtn = footer.querySelector('#copyUpiBtn');

    const setPayMode = (pm) => {
      paymentMode = pm;
      if (btnPayCod) {
        btnPayCod.className = pm === 'cod' ? 'btn btn-primary' : 'btn btn-outline';
        btnPayCod.style.cssText = 'flex:1;justify-content:center;font-size:.78rem;padding:8px 6px;';
      }
      if (btnPayUpi) {
        btnPayUpi.className = pm === 'upi' ? 'btn btn-primary' : 'btn btn-outline';
        btnPayUpi.style.cssText = 'flex:1;justify-content:center;font-size:.78rem;padding:8px 6px;';
      }
      if (sbiUpiBox) {
        sbiUpiBox.style.display = pm === 'upi' ? 'block' : 'none';
      }
      if (pm === 'upi' && sbiUpiQrImg) {
        sbiUpiQrImg.src = buildSbiUpiQrUrl_(sum, orderId);
      }
    };

    if (btnPayCod) btnPayCod.addEventListener('click', () => setPayMode('cod'));
    if (btnPayUpi) btnPayUpi.addEventListener('click', () => setPayMode('upi'));
    if (copyUpiBtn) {
      copyUpiBtn.addEventListener('click', () => {
        copyTextToClipboard_(CONFIG.SBI_UPI_ID).then(() => {
          showToast('📋 UPI ID copied: ' + CONFIG.SBI_UPI_ID);
        });
      });
    }

    footer.querySelector('#waOrderBtn').addEventListener('click', () => {
      const name    = coName.value.trim();
      const address = coAddress ? coAddress.value.trim() : '';

      coName.classList.remove('error');
      if (coAddress) coAddress.classList.remove('error');

      if (!name) { coName.classList.add('error'); coName.focus(); return; }
      if (deliveryMode === 'delivery' && !address) { coAddress.classList.add('error'); coAddress.focus(); return; }

      localStorage.setItem('mm_cust_name', name);
      try {
        const hist = getOrderHistory();
        hist.unshift({
          orderId,
          date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
          items: cart.map(x => ({
            id: x.id,
            title: x.title,
            title_hi: x.title_hi || '',
            packSize: x.packSize || '',
            description_hi: x.description_hi || '',
            price: x.price || 0,
            image: x.image || '',
            image2: x.image2 || '',
            image3: x.image3 || '',
            qty: x.qty,
            category: x.category || 'General Grocery',
            inStock: x.inStock !== false
          })),
          total: sum
        });
        localStorage.setItem('mm_order_history', JSON.stringify(hist.slice(0, 8)));
      } catch (err) {}
      if (deliveryMode === 'delivery') localStorage.setItem('mm_cust_address', address);

      let hasOnOrderItem = false;
      const lines = cart.map(i => {
        const liveMatch = allProducts.find(p => p.id === i.id);
        const onOrder = liveMatch ? !liveMatch.inStock : (i.inStock === false);
        if (onOrder) hasOnOrderItem = true;
        const biTitle = (currentLang === 'hi' && i.title_hi && i.title_hi !== i.title)
          ? `${i.title_hi} (${i.title})`
          : i.title;
        const tag = onOrder ? ' [Check Stock]' : '';
        return `• ${biTitle}${i.packSize ? ' (' + i.packSize + ')' : ''}${tag}\n  ID: ${i.id} | Qty: ${i.qty}${i.price > 0 ? ` | ₹${i.price} × ${i.qty} = ₹${i.price * i.qty}` : ''}`;
      }).join('\n');
      const orderType = deliveryMode === 'delivery' ? 'Home Delivery 🚚' : 'Store Pickup 🏪';
      const payLabel  = paymentMode === 'upi' ? `SBI UPI (${CONFIG.SBI_UPI_ID})` : 'Cash / Pay on Delivery';
      const modeBadge = pricingMode === 'wholesale' ? 'Wholesale 🏪' : 'Retail 🛒';
      const addrLine  = deliveryMode === 'delivery' ? `\nAddress: ${address}` : '';
      const minNote   = (deliveryMode === 'delivery' && sum < minOrd) ? `\n_(Note: Order is under ₹${minOrd} free-delivery threshold)_` : '';
      const availNote = hasOnOrderItem ? '\n_(Note: Item availability & final bill confirmed before dispatch)_' : '';
      const msg = `🛒 *Maya Mart Order*\nOrder ID: *${orderId}*\nBilling Mode: ${modeBadge}\nPayment: ${payLabel}\nOrder Type: ${orderType}\nName: ${name}${addrLine}\n\n*My Order:*\n${lines}\n\n${sum > 0 ? `*Estimated Total: ₹${sum}*` : 'Please confirm prices.'}${minNote}${availNote}`;

      logOrderToSheet_({
        order_id: orderId,
        timestamp: new Date().toLocaleString('en-IN'),
        customer_name: name,
        address: deliveryMode === 'delivery' ? address : 'Store Pickup',
        order_type: deliveryMode === 'delivery' ? 'Home Delivery' : 'Store Pickup',
        pricing_mode: pricingMode,
        payment_mode: payLabel,
        items_summary: cart.map(x => `${x.title} [${x.id}] x${x.qty}`).join('; '),
        total_amount: sum,
        status: 'Pending'
      });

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
      if (p && isOrderable(p)) {
        addToCart(p);
        refreshCardFooter(p.id);
        showToast(`✓ ${getLocalizedTitle(p)} added to cart`);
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


// ============================================================
// REVIEW SUBMIT -> CLIPBOARD COPY + GOOGLE MAPS REDIRECT
// ============================================================
function copyTextToClipboard_(text) {
  if (!text) return Promise.resolve(false);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopyText_(text));
  }
  return Promise.resolve(fallbackCopyText_(text));
}

function fallbackCopyText_(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}

function initReviewMapsRedirect() {
  const oldBtn = document.getElementById('rvSubmitBtn');
  if (!oldBtn || oldBtn.dataset.mapsBound === '1') return;

  // Clone button to detach any legacy inline listener from index.html
  const btn = oldBtn.cloneNode(true);
  btn.dataset.mapsBound = '1';
  oldBtn.parentNode.replaceChild(btn, oldBtn);

  btn.addEventListener('click', async () => {
    const nameInput = document.getElementById('rvName');
    const textInput = document.getElementById('rvText');
    const success   = document.getElementById('rvSuccess');
    const error     = document.getElementById('rvError');

    const name   = nameInput ? nameInput.value.trim() : '';
    const review = textInput ? textInput.value.trim() : '';
    const rating = document.querySelectorAll('#starPicker .star-pick.active').length;

    if (success) success.classList.add('hidden');
    if (error)   error.classList.add('hidden');

    if (!name || !review || !rating) {
      if (error) {
        error.innerHTML = currentLang === 'hi'
          ? '<i class="fa-solid fa-circle-exclamation"></i> कृपया अपना नाम, स्टार रेटिंग और रिव्यू लिखें।'
          : '<i class="fa-solid fa-circle-exclamation"></i> Please fill in your name, rating, and review.';
        error.classList.remove('hidden');
      }
      return;
    }

    // 1. Copy review text immediately inside user click gesture
    const copied = await copyTextToClipboard_(review);

    btn.disabled = true;
    btn.innerHTML = currentLang === 'hi'
      ? '<i class="fa-solid fa-spinner fa-spin"></i> सबमिट हो रहा है…'
      : '<i class="fa-solid fa-spinner fa-spin"></i> Submitting…';

    // 2. Save review to Maya Mart Google Sheet in background
    try {
      const params = new URLSearchParams({
        name,
        review,
        rating: String(rating),
        timestamp: new Date().toLocaleString('en-IN')
      });
      fetch(`${CONFIG.REVIEW_SCRIPT_URL}?${params}`, {
        method: 'GET',
        mode: 'no-cors',
        keepalive: true
      }).catch(() => {});
    } catch (e) {}

    // 3. Show confirmation + direct Google Maps Paste & Post button
    const mapsUrl = CONFIG.GOOGLE_MAPS_REVIEW_URL;
    if (success) {
      success.style.flexDirection = 'column';
      success.style.alignItems = 'flex-start';
      success.innerHTML = currentLang === 'hi'
        ? `<div style="display:flex;align-items:center;gap:8px;">
             <i class="fa-solid fa-circle-check"></i>
             <span>${copied ? 'रिव्यू कॉपी हो गया! अब Google Maps पर Paste करके Post दबाएं।' : 'रिव्यू सबमिट हो गया! अब Google Maps पर भी पोस्ट करें।'}</span>
           </div>
           <a href="${escHtml(mapsUrl)}" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top:8px;padding:8px 16px;font-size:.82rem;">
             <i class="fa-solid fa-location-dot"></i> Google Maps खोलें और Paste करें
           </a>`
        : `<div style="display:flex;align-items:center;gap:8px;">
             <i class="fa-solid fa-circle-check"></i>
             <span>${copied ? 'Review copied to clipboard! Opening Google Maps — just paste & tap Post.' : 'Review submitted! Tap below to post it on Google Maps too.'}</span>
           </div>
           <a href="${escHtml(mapsUrl)}" target="_blank" rel="noopener" class="btn btn-primary" style="margin-top:8px;padding:8px 16px;font-size:.82rem;">
             <i class="fa-solid fa-location-dot"></i> Open Google Maps &amp; Paste Review
           </a>`;
      success.classList.remove('hidden');
    }

    showToast(currentLang === 'hi'
      ? '📋 रिव्यू कॉपी हो गया! Google Maps खुल रहा है…'
      : '📋 Review copied! Opening Google Maps…');

    if (nameInput) nameInput.value = '';
    if (textInput) textInput.value = '';
    document.querySelectorAll('#starPicker .star-pick').forEach(s => s.classList.remove('active'));

    btn.disabled = false;
    btn.innerHTML = currentLang === 'hi'
      ? '<i class="fa-solid fa-paper-plane"></i> रिव्यू सबमिट करें'
      : '<i class="fa-solid fa-paper-plane"></i> Submit Review';

    // 4. Redirect / open Google Maps review page automatically
    setTimeout(() => {
      const win = window.open(mapsUrl, '_blank', 'noopener');
      if (!win) {
        window.location.href = mapsUrl;
      }
    }, 900);
  });
}
