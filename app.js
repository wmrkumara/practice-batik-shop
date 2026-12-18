/* WhatsApp Shop Kit - app.js (Stage 2: catalogue + cart + WhatsApp order)
   Reads config.json and products.json. Nothing shop-specific is written in this file.
   No customer data is stored anywhere: name, phone and address live only in the form
   and in the WhatsApp message the customer chooses to send. */
(function () {
  "use strict";

  var MAX_MESSAGE_LENGTH = 1500;
  var MAX_QTY = 99;
  var CART_KEY = "shopCart";
  var LANG_KEY = "shopLang";

  // Fixed words used by the page itself (not shop details).
  var TEXT = {
    si: {
      add: "එකතු කරන්න",
      added: "එකතු කළා ✓",
      outOfStock: "තොගය අවසන්",
      badgeNew: "අලුත්",
      badgePopular: "ජනප්‍රිය",
      close: "වසන්න",
      loading: "පූරණය වෙමින්…",
      loadError: "සමාවෙන්න, භාණ්ඩ ලැයිස්තුව දැන් පෙන්වන්න බැහැ. පසුව නැවත උත්සාහ කරන්න, නැත්නම් අපට WhatsApp කරන්න.",
      configError: "සමාවෙන්න, කඩේ තොරතුරු පූරණය කරන්න බැහැ. පසුව නැවත උත්සාහ කරන්න.",
      noProducts: "දැනට භාණ්ඩ කිසිවක් නැත.",
      contact: "අමතන්න හෝ WhatsApp කරන්න",
      map: "සිතියමේ බලන්න",
      switchTo: "EN",
      switchLabel: "Switch to English",
      all: "සියල්ල",
      searchLabel: "භාණ්ඩ සොයන්න",
      searchPlaceholder: "නමින් සොයන්න…",
      filterLabel: "වර්ග",
      noMatch: "ඔබ සොයන භාණ්ඩ හමු වුණේ නැහැ. වෙනත් වචනයකින් උත්සාහ කරන්න.",
      viewOrder: "ඇණවුම බලන්න",
      items: "භාණ්ඩ",
      orderTitle: "ඔබේ ඇණවුම",
      cartEmpty: "ඔබේ ඇණවුමේ තාම කිසිවක් නැහැ. භාණ්ඩ එකතු කරන්න.",
      total: "එකතුව",
      optionalNote: "පහත තොරතුරු අත්‍යවශ්‍ය නැහැ (optional). ඒවා කොහේවත් සේව් වෙන්නේ නැහැ — යවන WhatsApp පණිවිඩයට පමණක් එකතු වෙනවා.",
      lblName: "ඔබේ නම (optional)",
      lblPhone: "දුරකථන අංකය (optional)",
      lblAddress: "බෙදාහැරීමේ ලිපිනය (optional)",
      plus: "එකක් වැඩි කරන්න",
      minus: "එකක් අඩු කරන්න",
      remove: "ඉවත් කරන්න",
      send: "WhatsApp හරහා ඇණවුම යවන්න",
      tooLong: "ඇණවුම ඉතා දිගයි. කරුණාකර එය කොටස් දෙකකට බෙදා වෙන වෙනම යවන්න.",
      waNotReady: "WhatsApp ඇණවුම් තවම සකසා නැහැ. කරුණාකර කඩේට කෙලින්ම අමතන්න.",
      msgGreeting: "ආයුබෝවන් {shop}! මට මේ order එක දාන්න ඕනේ:",
      msgTotal: "එකතුව",
      msgName: "නම",
      msgPhone: "දුරකථන අංකය",
      msgAddress: "ලිපිනය"
    },
    en: {
      add: "Add",
      added: "Added ✓",
      outOfStock: "Out of stock",
      badgeNew: "New",
      badgePopular: "Popular",
      close: "Close",
      loading: "Loading…",
      loadError: "Sorry, we cannot show the products right now. Please try again later, or send us a WhatsApp message.",
      configError: "Sorry, the shop details could not be loaded. Please try again later.",
      noProducts: "There are no products yet.",
      contact: "Call or WhatsApp us",
      map: "See our location on the map",
      switchTo: "සිං",
      switchLabel: "සිංහලට මාරු වන්න",
      all: "All",
      searchLabel: "Search products",
      searchPlaceholder: "Search by name…",
      filterLabel: "Categories",
      noMatch: "No products found. Please try a different word.",
      viewOrder: "View order",
      items: "items",
      orderTitle: "Your order",
      cartEmpty: "Your order is empty. Please add some products.",
      total: "Total",
      optionalNote: "The details below are optional. They are not saved anywhere; they only go into the WhatsApp message you send.",
      lblName: "Your name (optional)",
      lblPhone: "Phone number (optional)",
      lblAddress: "Delivery address (optional)",
      plus: "Add one more",
      minus: "Remove one",
      remove: "Remove",
      send: "Send order on WhatsApp",
      tooLong: "This order is too long for one message. Please split it into two orders and send them separately.",
      waNotReady: "WhatsApp ordering is not set up yet. Please contact the shop directly.",
      msgGreeting: "Hello {shop}! I would like to place this order:",
      msgTotal: "Total",
      msgName: "Name",
      msgPhone: "Phone",
      msgAddress: "Address"
    }
  };

  var state = {
    config: null,
    categories: [],
    products: [],
    lang: "si",
    waOk: false,
    cart: {},         // product id -> quantity
    category: "all",  // selected category chip (not stored)
    query: ""         // search text (not stored)
  };

  function $(id) { return document.getElementById(id); }

  // ---------- Safe localStorage (can fail on some phones/browsers) ----------
  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  // ---------- Small helpers ----------
  function t(key) { return TEXT[state.lang][key]; }

  // Picks the Si or En version of a field, falls back to the other language if empty.
  function pick(obj, base) {
    var si = obj[base + "Si"], en = obj[base + "En"];
    if (state.lang === "si") return si || en || "";
    return en || si || "";
  }

  function formatNumber(n) {
    return String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function formatPrice(n) {
    var num = Math.round(Number(n));
    if (!isFinite(num)) return "";
    return (state.config.currencyLabel || "Rs.") + " " + (num < 0 ? "-" : "") + formatNumber(num);
  }

  function showStatus(message, isError) {
    var el = $("status");
    el.textContent = message;
    el.className = "status" + (isError ? " error" : "");
    el.hidden = false;
  }
  function hideStatus() { $("status").hidden = true; }

  function fetchJson(url) {
    return fetch(url).then(function (res) {
      if (!res.ok) throw new Error(url + " returned status " + res.status);
      return res.json();
    });
  }

  function findProduct(id) {
    for (var i = 0; i < state.products.length; i++) {
      if (state.products[i].id === id) return state.products[i];
    }
    return null;
  }

  // ---------- Safe values from the data files ----------
  var warned = {};
  function warnOnce(key, message) {
    if (warned[key]) return;
    warned[key] = true;
    console.error("[Shop Kit] " + message);
  }

  // Pictures must be files inside this site's own "images/" folder.
  // This stops a typo or a copied web address from making customers' phones contact another website.
  function safeImagePath(path, where) {
    var p = String(path || "").trim();
    if (!p) return "";
    if (/^images\/[^:\\]+$/.test(p) && p.indexOf("..") === -1 && p.indexOf("//") === -1) return p;
    warnOnce("img:" + p, where + " problem: the picture path \"" + p + "\" is not allowed. " +
      "It must be a file inside the images folder, like images/p001.webp (no http://, no ../). The picture is hidden.");
    return "";
  }

  // Links to other websites (the map link) must be https:// addresses.
  function safeHttpsUrl(url, where) {
    var u = String(url || "").trim();
    if (!u) return "";
    if (/^https:\/\/[^\s<>"']+$/i.test(u)) return u;
    warnOnce("url:" + u, where + " problem: \"" + u + "\" must be a full web address starting with https://. The link is hidden.");
    return "";
  }

  // Contrast ratio of a #rrggbb colour against white (WCAG: 4.5 or more is readable for normal text).
  function contrastWithWhite(hex) {
    function chan(i) {
      var v = parseInt(hex.substr(i, 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }
    var lum = 0.2126 * chan(1) + 0.7152 * chan(3) + 0.0722 * chan(5);
    return 1.05 / (lum + 0.05);
  }

  // ---------- Config checks ----------
  function validateConfig(cfg) {
    // WhatsApp number: digits only, with country code, no plus sign.
    var num = String(cfg.whatsappNumber || "");
    if (/^[1-9][0-9]{9,14}$/.test(num)) {
      state.waOk = true;
    } else {
      state.waOk = false;
      console.error(
        "[Shop Kit] config.json problem: \"whatsappNumber\" must be digits only, with the country code and NO plus sign " +
        "(for Sri Lanka: 94 then the number without the first 0, for example 94771234567). Current value: \"" + num + "\". " +
        "The page still works, but ordering by WhatsApp will not."
      );
    }
    if (!/^#[0-9a-fA-F]{6}$/.test(cfg.primaryColor || "")) {
      console.error("[Shop Kit] config.json problem: \"primaryColor\" must look like #8a3b12. Using the default colour.");
    } else {
      var ratio = contrastWithWhite(cfg.primaryColor);
      if (ratio < 4.5) {
        console.error("[Shop Kit] config.json warning: \"primaryColor\" " + cfg.primaryColor + " is too light. White text on it has a contrast of " +
          ratio.toFixed(1) + ":1 and needs at least 4.5:1 to be easy to read. Please choose a darker colour.");
      }
    }
    safeImagePath(cfg.logo, "config.json \"logo\"");
    safeHttpsUrl(cfg.mapLink, "config.json \"mapLink\"");
    if (cfg.defaultLanguage !== "si" && cfg.defaultLanguage !== "en") {
      console.error("[Shop Kit] config.json problem: \"defaultLanguage\" must be \"si\" or \"en\". Using \"si\".");
    }
  }

  // ---------- Cart (kept in localStorage, always inside try/catch) ----------
  function loadCart() {
    var cart = {};
    try {
      var raw = storeGet(CART_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          Object.keys(parsed).forEach(function (id) {
            var p = findProduct(id);
            var q = Math.floor(Number(parsed[id]));
            // Only keep products that still exist and are available.
            if (p && p.available !== false && q > 0) cart[id] = Math.min(q, MAX_QTY);
          });
        }
      }
    } catch (e) { cart = {}; }
    state.cart = cart;
  }

  function saveCart() {
    try { storeSet(CART_KEY, JSON.stringify(state.cart)); } catch (e) { /* ignore */ }
  }

  function cartCount() {
    var n = 0;
    Object.keys(state.cart).forEach(function (id) { n += state.cart[id]; });
    return n;
  }

  function cartTotal() {
    var sum = 0;
    Object.keys(state.cart).forEach(function (id) {
      var p = findProduct(id);
      if (p) sum += Math.round(Number(p.price) || 0) * state.cart[id];
    });
    return sum;
  }

  function changeQty(id, delta) {
    var p = findProduct(id);
    if (!p || p.available === false) return;
    var q = (state.cart[id] || 0) + delta;
    if (q <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(q, MAX_QTY);
    saveCart();
    updateCartUi();
  }

  function removeItem(id) {
    delete state.cart[id];
    saveCart();
    updateCartUi();
  }

  // ---------- WhatsApp message ----------
  function oneLine(s) { return String(s || "").replace(/\s*[\r\n]+\s*/g, ", ").trim(); }

  function buildMessage() {
    var L = TEXT[state.lang];
    var c = state.config;
    // The shop name in the greeting follows the example in the brief (English name, Sinhala as fallback).
    var shop = c.shopNameEn || c.shopNameSi || "";
    var lines = [L.msgGreeting.replace("{shop}", shop)];

    var ids = Object.keys(state.cart);
    var n = 0;
    ids.forEach(function (id) {
      var p = findProduct(id);
      if (!p) return;
      n += 1;
      var qty = state.cart[id];
      var line = Math.round(Number(p.price) || 0) * qty;
      lines.push(n + ") " + pick(p, "name") + " x " + qty + " \u2014 " + formatPrice(line));
    });

    lines.push(L.msgTotal + ": " + formatPrice(cartTotal()));

    var name = oneLine($("inName").value);
    var phone = oneLine($("inPhone").value);
    var address = oneLine($("inAddress").value);
    lines.push(L.msgName + ": " + (name || "______"));
    if (phone) lines.push(L.msgPhone + ": " + phone);
    lines.push(L.msgAddress + ": " + (address || "______"));

    return lines.join("\n");
  }

  function updateSendButton() {
    var btn = $("sendBtn");
    var warn = $("orderWarn");
    btn.textContent = t("send");

    var empty = cartCount() === 0;
    var message = empty ? "" : buildMessage();
    var tooLong = message.length > MAX_MESSAGE_LENGTH;

    var disabled = false;
    warn.hidden = true;

    if (empty) {
      disabled = true;
    } else if (!state.waOk) {
      disabled = true;
      warn.textContent = t("waNotReady");
      warn.hidden = false;
    } else if (tooLong) {
      disabled = true;
      warn.textContent = t("tooLong");
      warn.hidden = false;
    }

    if (disabled) {
      btn.setAttribute("aria-disabled", "true");
      btn.removeAttribute("href");
    } else {
      btn.removeAttribute("aria-disabled");
      btn.setAttribute("href", "https://wa.me/" + state.config.whatsappNumber + "?text=" + encodeURIComponent(message));
    }
  }

  // ---------- Rendering: shop info ----------
  function renderShopInfo() {
    var c = state.config;
    var name = pick(c, "shopName");
    $("shopName").textContent = name;
    $("tagline").textContent = pick(c, "tagline");
    document.title = name;

    var logo = $("logo");
    var logoPath = safeImagePath(c.logo, "config.json \"logo\"");
    if (logoPath) {
      logo.src = logoPath;
      logo.alt = name;
      logo.hidden = false;
    } else {
      logo.hidden = true;
    }

    $("aboutText").textContent = pick(c, "about");
    $("addressLine").textContent = c.address || "";
    $("addressLine").hidden = !c.address;
    $("hoursLine").textContent = c.openingHours || "";
    $("hoursLine").hidden = !c.openingHours;

    var mapUrl = safeHttpsUrl(c.mapLink, "config.json \"mapLink\"");
    if (mapUrl) {
      $("mapLink").href = mapUrl;
      $("mapLink").textContent = t("map");
      $("mapLine").hidden = false;
    } else {
      $("mapLine").hidden = true;
    }

    if (state.waOk) {
      $("contactLink").href = "https://wa.me/" + c.whatsappNumber;
      $("contactLink").textContent = t("contact");
      $("contactLine").hidden = false;
    } else {
      $("contactLine").hidden = true;
    }

    var btn = $("langBtn");
    btn.textContent = t("switchTo");
    btn.setAttribute("aria-label", t("switchTo") + ": " + t("switchLabel"));
    document.documentElement.lang = state.lang;
  }

  // ---------- Rendering: product cards ----------
  function makeCard(p, index) {
    var li = document.createElement("li");
    li.className = "card" + (p.available === false ? " unavailable" : "");

    var name = pick(p, "name");

    var photoBtn = document.createElement("button");
    photoBtn.type = "button";
    photoBtn.className = "photo-btn";
    photoBtn.setAttribute("aria-label", name);
    photoBtn.addEventListener("click", function () { openPhoto(p); });
    var img = document.createElement("img");
    var imgPath = safeImagePath(p.image, "products.json (" + p.id + ")");
    if (imgPath) img.src = imgPath;
    img.alt = name;
    img.width = 480;
    img.height = 480;
    // The first row is on screen straight away, so it loads at once; the rest load when scrolled near.
    img.loading = index < 2 ? "eager" : "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
    photoBtn.appendChild(img);
    li.appendChild(photoBtn);

    if (p.badge === "new" || p.badge === "popular") {
      var badge = document.createElement("span");
      badge.className = "badge " + p.badge;
      badge.textContent = p.badge === "new" ? t("badgeNew") : t("badgePopular");
      li.appendChild(badge);
    }

    var body = document.createElement("div");
    body.className = "card-body";

    var h = document.createElement("h2");
    h.className = "p-name";
    h.textContent = name;
    body.appendChild(h);

    var price = document.createElement("p");
    price.className = "p-price";
    price.textContent = formatPrice(p.price);
    body.appendChild(price);

    if (p.available === false) {
      var stock = document.createElement("p");
      stock.className = "p-stock";
      stock.textContent = t("outOfStock");
      body.appendChild(stock);
    }

    var add = document.createElement("button");
    add.type = "button";
    add.className = "add-btn";
    add.textContent = t("add");
    add.setAttribute("aria-label", t("add") + ": " + name);
    if (p.available === false) {
      add.disabled = true;
    } else {
      add.addEventListener("click", function () {
        changeQty(p.id, 1);
        flashAdded(add);
      });
    }
    body.appendChild(add);

    li.appendChild(body);
    return li;
  }

  function flashAdded(btn) {
    btn.textContent = t("added");
    btn.classList.add("added");
    setTimeout(function () {
      btn.textContent = t("add");
      btn.classList.remove("added");
    }, 900);
  }

  // Products that match the chosen category and the search text (both languages).
  function visibleProducts() {
    var q = state.query.trim().toLowerCase();
    return state.products.filter(function (p) {
      if (state.category !== "all" && p.category !== state.category) return false;
      if (!q) return true;
      var hay = ((p.nameSi || "") + " " + (p.nameEn || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderGrid() {
    var grid = $("grid");
    while (grid.firstChild) grid.removeChild(grid.firstChild);
    $("noMatch").hidden = true;
    if (!state.products.length) {
      showStatus(t("noProducts"), false);
      return;
    }
    hideStatus();
    var list = visibleProducts();
    if (!list.length) {
      $("noMatch").textContent = t("noMatch");
      $("noMatch").hidden = false;
      return;
    }
    list.forEach(function (p, i) { grid.appendChild(makeCard(p, i)); });
  }

  function renderChips() {
    var box = $("filters");
    box.hidden = state.products.length === 0;
    $("searchLabel").textContent = t("searchLabel");
    $("searchBox").placeholder = t("searchPlaceholder");
    var chips = $("chips");
    chips.setAttribute("aria-label", t("filterLabel"));
    while (chips.firstChild) chips.removeChild(chips.firstChild);

    function addChip(id, label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.textContent = label;
      b.setAttribute("aria-pressed", state.category === id ? "true" : "false");
      b.addEventListener("click", function () {
        state.category = id;
        renderChips();
        renderGrid();
      });
      chips.appendChild(b);
    }

    addChip("all", t("all"));
    // Only show categories that actually have products.
    state.categories.forEach(function (c) {
      var used = state.products.some(function (p) { return p.category === c.id; });
      if (used) addChip(c.id, pick(c, "name"));
    });
  }

  // ---------- Search-engine data (LocalBusiness) built from config.json ----------
  function addStructuredData(cfg) {
    try {
      var data = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": cfg.shopNameEn || cfg.shopNameSi || "",
        "alternateName": cfg.shopNameSi || undefined,
        "description": cfg.aboutEn || cfg.aboutSi || undefined,
        "url": cfg.siteUrl || undefined,
        "telephone": state.waOk ? "+" + cfg.whatsappNumber : undefined,
        "address": cfg.address ? { "@type": "PostalAddress", "streetAddress": cfg.address, "addressCountry": "LK" } : undefined,
        "hasMap": cfg.mapLink || undefined,
        "image": cfg.siteUrl ? cfg.siteUrl.replace(/\/?$/, "/") + "images/og-image.webp" : undefined
      };
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(data);   // undefined fields are dropped automatically
      document.head.appendChild(s);
    } catch (e) {
      console.error("[Shop Kit] Could not build the search-engine data:", e);
    }
  }

  function setMetaFromConfig(cfg) {
    var desc = [pick(cfg, "tagline"), pick(cfg, "about")].filter(Boolean).join(". ");
    var m = document.querySelector("meta[name=\"description\"]");
    if (m && desc) m.setAttribute("content", desc);
    var tc = document.querySelector("meta[name=\"theme-color\"]");
    if (tc && /^#[0-9a-fA-F]{6}$/.test(cfg.primaryColor || "")) tc.setAttribute("content", cfg.primaryColor);
  }

  // ---------- Photo dialog ----------
  var currentDialogProduct = null;

  function fillDialog() {
    var p = currentDialogProduct;
    if (!p) return;
    var name = pick(p, "name");
    var dlgPath = safeImagePath(p.image, "products.json (" + p.id + ")");
    if (dlgPath) $("dlgImg").src = dlgPath; else $("dlgImg").removeAttribute("src");
    $("dlgImg").alt = name;
    $("dlgName").textContent = name;
    $("dlgPrice").textContent = formatPrice(p.price);
    $("dlgDesc").textContent = pick(p, "description");
    $("dlgClose").setAttribute("aria-label", t("close"));
  }

  // ---------- Opening and closing panels (with a fallback for phones without <dialog>) ----------
  var legacyBackdrop = null;
  var legacyDialog = null;

  function openDialog(dlg) {
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
      return;
    }
    // Old browser: show it as a fixed panel over a dark background; Escape and tapping outside close it.
    dlg.setAttribute("open", "");
    dlg.className += " legacy";
    if (!legacyBackdrop) {
      legacyBackdrop = document.createElement("div");
      legacyBackdrop.className = "legacy-backdrop";
      legacyBackdrop.addEventListener("click", function () {
        if (legacyDialog) closeDialog(legacyDialog);
      });
      document.body.appendChild(legacyBackdrop);
    }
    legacyBackdrop.hidden = false;
    legacyDialog = dlg;
  }

  function closeDialog(dlg) {
    if (typeof dlg.close === "function") {
      dlg.close();
      afterDialogClosed(dlg);  // safe to run twice: the native "close" event (Escape key) runs it too
      return;
    }
    dlg.removeAttribute("open");
    dlg.className = dlg.className.replace(/\s*\blegacy\b/, "");
    if (legacyBackdrop) legacyBackdrop.hidden = true;
    legacyDialog = null;
    afterDialogClosed(dlg);
  }

  // Runs after any panel has closed (native or fallback).
  function afterDialogClosed(dlg) {
    if (dlg.id === "orderDialog") {
      document.documentElement.classList.remove("lock");
      restoreFocus();
    } else if (dlg.id === "photoDialog") {
      currentDialogProduct = null;
    }
  }

  // Puts keyboard focus on a control that is really visible.
  function restoreFocus() {
    var order = $("viewOrderBtn");
    var candidates = [order, $("searchBox"), $("langBtn")];
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el && !el.hidden && el.offsetParent !== null) { el.focus(); return; }
    }
  }

  function openPhoto(p) {
    currentDialogProduct = p;
    fillDialog();
    openDialog($("photoDialog"));
    $("dlgClose").focus();
  }

  function closePhoto() {
    closeDialog($("photoDialog"));
  }

  // ---------- Order panel ----------
  function renderOrderStaticText() {
    var c = state.config;
    $("orderTitle").textContent = t("orderTitle");
    $("orderClose").setAttribute("aria-label", t("close"));
    $("optionalNote").textContent = t("optionalNote");
    $("lblName").textContent = t("lblName");
    $("lblPhone").textContent = t("lblPhone");
    $("lblAddress").textContent = t("lblAddress");
    var d = pick(c, "deliveryNote");
    var pay = pick(c, "paymentNote");
    $("deliveryNote").textContent = d;
    $("deliveryNote").hidden = !d;
    $("paymentNote").textContent = pay;
    $("paymentNote").hidden = !pay;
  }

  function renderCartList(focusSel) {
    var list = $("cartList");
    while (list.firstChild) list.removeChild(list.firstChild);

    var ids = Object.keys(state.cart).filter(function (id) { return !!findProduct(id); });
    var empty = ids.length === 0;
    $("cartEmpty").textContent = t("cartEmpty");
    $("cartEmpty").hidden = !empty;
    $("customerBox").hidden = empty;
    $("cartTotal").hidden = empty;

    ids.forEach(function (id) {
      var p = findProduct(id);
      var qty = state.cart[id];
      var name = pick(p, "name");

      var li = document.createElement("li");
      li.className = "cart-item";

      var nm = document.createElement("p");
      nm.className = "ci-name";
      nm.textContent = name;
      li.appendChild(nm);

      var unit = document.createElement("p");
      unit.className = "ci-unit";
      unit.textContent = formatPrice(p.price);
      li.appendChild(unit);

      var row = document.createElement("div");
      row.className = "ci-row";

      var minus = document.createElement("button");
      minus.type = "button";
      minus.className = "qty-btn";
      minus.textContent = "\u2212";
      minus.setAttribute("aria-label", t("minus") + ": " + name);
      minus.setAttribute("data-act", "minus");
      minus.setAttribute("data-id", id);
      minus.addEventListener("click", function () { changeQty(id, -1); });

      var num = document.createElement("span");
      num.className = "qty-num";
      num.textContent = String(qty);

      var plus = document.createElement("button");
      plus.type = "button";
      plus.className = "qty-btn";
      plus.textContent = "+";
      plus.setAttribute("aria-label", t("plus") + ": " + name);
      plus.setAttribute("data-act", "plus");
      plus.setAttribute("data-id", id);
      plus.addEventListener("click", function () { changeQty(id, 1); });

      var line = document.createElement("span");
      line.className = "ci-line";
      line.textContent = formatPrice(Math.round(Number(p.price) || 0) * qty);

      var rem = document.createElement("button");
      rem.type = "button";
      rem.className = "remove-btn";
      rem.textContent = t("remove");
      rem.setAttribute("aria-label", t("remove") + ": " + name);
      rem.setAttribute("data-act", "remove");
      rem.setAttribute("data-id", id);
      rem.addEventListener("click", function () { removeItem(id); });

      row.appendChild(minus);
      row.appendChild(num);
      row.appendChild(plus);
      row.appendChild(line);
      row.appendChild(rem);
      li.appendChild(row);
      list.appendChild(li);
    });

    $("cartTotal").textContent = "";
    var lbl = document.createElement("span");
    lbl.textContent = t("total");
    var val = document.createElement("span");
    val.textContent = formatPrice(cartTotal());
    $("cartTotal").appendChild(lbl);
    $("cartTotal").appendChild(val);

    // Put keyboard focus back on the same control after the list is redrawn.
    if (focusSel) {
      var el = list.querySelector(focusSel);
      if (el) el.focus();
    }
  }

  function updateViewOrderButton() {
    var count = cartCount();
    var btn = $("viewOrderBtn");
    if (count === 0) {
      btn.hidden = true;
      document.body.classList.remove("has-cart");
      return;
    }
    btn.textContent = t("viewOrder") + " \u00b7 " + count + " " + t("items") + " \u00b7 " + formatPrice(cartTotal());
    btn.hidden = false;
    document.body.classList.add("has-cart");
  }

  function updateCartUi(focusSel) {
    updateViewOrderButton();
    renderCartList(focusSel);
    updateSendButton();
  }

  function orderDialogOpen() { return $("orderDialog").hasAttribute("open"); }

  function openOrder() {
    var dlg = $("orderDialog");
    renderOrderStaticText();
    updateCartUi();
    openDialog(dlg);
    document.documentElement.classList.add("lock");
    $("orderClose").focus();
  }

  function closeOrder() {
    closeDialog($("orderDialog"));
  }

  // Keeps focus on the clicked +/- button when the list is redrawn.
  function wrapQtyFocus() {
    var list = $("cartList");
    list.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-id]") : null;
      if (!b) return;
      var act = b.getAttribute("data-act");
      var id = b.getAttribute("data-id");
      if (act === "plus" || act === "minus") {
        // The button's own click handler runs first and redraws the list; restore focus now.
        var stillThere = state.cart[id] ? "button[data-act=\"" + act + "\"][data-id=\"" + id + "\"]" : null;
        if (stillThere) {
          var el = list.querySelector(stillThere);
          if (el) el.focus();
        }
      }
    });
  }

  // ---------- Language ----------
  function setLanguage(lang) {
    state.lang = lang;
    storeSet(LANG_KEY, lang);
    renderShopInfo();
    setMetaFromConfig(state.config);
    if (state.products.length) { renderChips(); renderGrid(); }
    fillDialog();
    renderOrderStaticText();
    updateCartUi();
  }

  // ---------- Start ----------
  function applyColor(cfg) {
    if (/^#[0-9a-fA-F]{6}$/.test(cfg.primaryColor || "")) {
      document.documentElement.style.setProperty("--primary", cfg.primaryColor);
    }
  }

  function start() {
    var saved = storeGet(LANG_KEY);
    state.lang = (saved === "si" || saved === "en") ? saved : "si";

    $("langBtn").addEventListener("click", function () {
      setLanguage(state.lang === "si" ? "en" : "si");
    });
    $("dlgClose").addEventListener("click", closePhoto);
    $("photoDialog").addEventListener("click", function (e) {
      if (e.target === $("photoDialog")) closePhoto();
    });

    $("viewOrderBtn").addEventListener("click", openOrder);
    $("orderClose").addEventListener("click", closeOrder);
    $("orderDialog").addEventListener("click", function (e) {
      if (e.target === $("orderDialog")) closeOrder();
    });
    // Native panels fire "close" (also when the customer presses Escape or the Back gesture).
    $("orderDialog").addEventListener("close", function () { afterDialogClosed($("orderDialog")); });
    $("photoDialog").addEventListener("close", function () { afterDialogClosed($("photoDialog")); });
    // Fallback panels (old browsers) close with Escape too.
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && legacyDialog) closeDialog(legacyDialog);
    });
    ["inName", "inPhone", "inAddress"].forEach(function (id) {
      $(id).addEventListener("input", updateSendButton);
    });
    $("sendBtn").addEventListener("click", function (e) {
      if ($("sendBtn").getAttribute("aria-disabled") === "true") e.preventDefault();
    });
    wrapQtyFocus();
    $("searchBox").addEventListener("input", function () {
      state.query = $("searchBox").value;
      renderGrid();
    });

    showStatus(t("loading"), false);

    // Ask for both data files at the same moment (faster on slow connections).
    var productsRequest = fetchJson("products.json");
    productsRequest.catch(function () { /* handled below */ });

    fetchJson("config.json").then(function (cfg) {
      state.config = cfg;
      if (!(saved === "si" || saved === "en")) {
        state.lang = cfg.defaultLanguage === "en" ? "en" : "si";
      }
      validateConfig(cfg);
      applyColor(cfg);
      renderShopInfo();
      setMetaFromConfig(cfg);
      addStructuredData(cfg);
      return productsRequest.then(function (data) {
        state.categories = Array.isArray(data.categories) ? data.categories : [];
        state.products = Array.isArray(data.products) ? data.products : [];
        loadCart();
        renderChips();
        renderGrid();
        renderOrderStaticText();
        updateCartUi();
      }, function (err) {
        console.error("[Shop Kit] Could not load products.json:", err);
        showStatus(t("loadError"), true);
      });
    }).catch(function (err) {
      console.error("[Shop Kit] Could not load config.json:", err);
      $("shopName").textContent = "";
      showStatus(TEXT.si.configError + " / " + TEXT.en.configError, true);
    });
  }

  start();
})();
