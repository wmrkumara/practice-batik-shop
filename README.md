# WhatsApp Shop Kit

A reusable template for a small shop in Sri Lanka. Each shop gets a fast mobile page with:

- a product catalogue (photos, names, prices),
- a simple cart that sends the order as a ready-written **WhatsApp** message to the shop owner,
- Sinhala and English text with a language switch,
- a printable **QR poster** for the shop counter,
- and a separate **Excel sales sheet** (best sellers, dead stock, reorder list).

It is plain HTML, CSS and JavaScript. There is no framework, no build step, no server, no database, no payments, no logins and no tracking. The page does not store customer data; it only exists in the WhatsApp message the customer sends.

## Getting the kit (the zip file)

The kit comes as one file, `shop-kit-template.zip`, which contains one folder called `shop-kit-template`.

1. **Unzip it.** On Windows: right-click the zip, choose **Extract All**.
2. Open the unzipped `shop-kit-template` folder. The files you see inside (`index.html`, `config.json`, `images`, and so on) are the kit.
3. **Upload the files inside that folder to GitHub, not the folder itself.** `index.html` must end up at the top level of the repository. If it sits inside another folder, GitHub Pages cannot find the shop page. On GitHub: open the repository, **Add file**, **Upload files**, drag the files and folders from inside `shop-kit-template`, then **Commit changes**.
4. Do this once for your own `shop-kit-template` repository (tick **Template repository** in its Settings). For each new shop, use **Use this template** (see `docs/NEW-SHOP-CHECKLIST.md`, Step 1).

The zip has no private data: only fake demo shop details, sample pictures and fake sales.

## What is in this folder

```
shop-kit-template/
  index.html            the catalogue and cart page
  styles.css            how the page looks (no shop details inside)
  app.js                how the page works (no shop details inside)
  config.json           the shop's details (example data included)
  products.json         the product list (example data included)
  admin.html            helper page that builds products.json for you
  qr.html               printable A4 QR poster
  vendor/               the QR library (MIT licence) and its licence file
  images/               sample pictures (WebP, each under 80 KB)
  examples/
    juice-bar/                       sample config.json and products.json for a food or drink shop (fictional)
  sales-sheet/
    Shop-Sales-Sheet-Template.xlsx   blank sales sheet
    Shop-Sales-Sheet-Sample.xlsx     the same sheet with 30 fake sales
  docs/
    QUICK-START-A4.html              one-page A4 quick start for you (open in Chrome, press Print)
    QUICK-START.md                   the same quick start as editable text (keep both copies the same)
    NEW-SHOP-CHECKLIST.md            full step-by-step guide for each new shop
    SHOP-OWNER-GUIDE-si-en-A4.html   one-page A4 guide for the shop owner (open in Chrome, press Print)
    SHOP-OWNER-GUIDE-si-en.md        the same guide as editable text (keep both copies the same)
  README.md             this file
```

## The two files you change for every shop

**Everything shop-specific lives in `config.json` and `products.json`.** The HTML, CSS and JavaScript files are never edited for a new shop, with one small exception: a marked block of 6 lines at the top of `index.html` (title, description and the Facebook sharing tags). Facebook cannot read `config.json`, so those lines must be written there. The checklist explains them.

### `config.json` (shop details)

| Field | Meaning |
|---|---|
| `shopNameSi`, `shopNameEn` | Shop name. House style: Sinhala name, then the English name in brackets, like `බතික් කඩේ (Batik Shop)`. The same style is used for every `nameSi` in `products.json` |
| `taglineSi`, `taglineEn` | Short line under the name |
| `whatsappNumber` | Digits only, country code first, no plus sign (for example `94771234567`). A wrong number shows a clear error in the browser console |
| `primaryColor` | The one main colour, like `#8a3b12`. White text is used on it, so choose a dark colour (a console warning appears if it is too light) |
| `defaultLanguage` | `si` or `en` (a customer's own choice is remembered on their phone) |
| `currencyLabel` | Normally `Rs.` |
| `address`, `openingHours` | Shown in the footer |
| `mapLink` | Optional `https://` link. Empty = hidden |
| `aboutSi`, `aboutEn` | Short about text |
| `deliveryNoteSi/En`, `paymentNoteSi/En` | Notes shown in the order panel |
| `orderTypes` | Optional, for food and drink shops: a list made of `"pickup"`, `"delivery"` and `"dinein"`, for example `["pickup", "delivery", "dinein"]`. The order panel then asks how the customer wants the order (the first one listed is pre-selected), asks "When do you need it?", and asks for the address only when the customer picks delivery. The message gets an `Order type:` line. Leave it out (or `[]`) for a normal shop: nothing changes. Anything else in the list is ignored with a red `[Shop Kit]` message in the Console |
| `logo` | Optional picture path inside `images/`. Empty = hidden. Web addresses are blocked |
| `siteUrl` | The shop's web address, with a final slash. Used for the QR poster and search-engine data |

### `products.json` (products)

- `categories`: a list of `{ id, nameSi, nameEn }`.
- `products`: a list of `{ id, nameSi, nameEn, price, category, image, descriptionSi, descriptionEn, available, badge }`.
- `price` is a whole number of rupees (shown as 4,500).
- `available: false` shows a grey "Out of stock" label and disables the Add button.
- `badge` is `new`, `popular` or empty.
- `sizes` and `colours` are optional lists of choices, for example `"sizes": ["S", "M", "L"]` and `"colours": [{ "nameSi": "රතු (Red)", "nameEn": "Red" }, "Blue"]` (a plain word is used in both languages). When a product has choices, the customer must pick them before **Add**. The order panel and the WhatsApp message then show them, for example `1) බතික් ගවුම (Batik dress) – M, Red x 1 — Rs. 4,500`. The same product in two colours is two lines in the order. Limits: 12 choices per list, 30 letters per choice, no repeats; anything else is ignored and shown as a red `[Shop Kit]` message in the Console. The price, photo and "Out of stock" setting are the same for all choices, and the sales sheet counts stock per product, not per size or colour. If a size or colour needs its own price or photo, make it a separate product.
- **A price per size** (for example a small and a large juice): give a size a `price`, like `"sizes": [{ "nameEn": "Small", "price": 350 }, { "nameEn": "Large", "price": 550 }]`, with `nameSi` too if you want Sinhala. That price **replaces** the product's own `price` for that size. A size with no `price` uses the product's `price`. The card then shows `From Rs. 350`, each choice in the list shows its price, and the price changes when the customer picks a size. Prices work on **sizes only**, not colours (a price on a colour is ignored and reported in the Console). The sales sheet counts one product, so enter the sale at the price you charged and note that stock is per product.
- **Photos are optional.** A product with an empty `"image": ""` becomes a plain text card that shows its description. This suits menus.
- Every order panel has an optional **Note for the shop** box ("no sugar", "gift wrap"). It goes into the message as `Note:`, like the name, and is never saved.
- **Example for a food shop:** the folder `examples/juice-bar/` holds a ready-made `config.json` and `products.json` (a fictional juice bar with sizes and prices, and `orderTypes`). To try it, copy those two files over the ones in the main folder. It is sample data only; do not publish it as a real shop.

The easiest way to edit `products.json` is `admin.html`: it gives you forms, checks your entries, and shows the complete new file with a **Copy** button. It never saves to a server; you paste the text into GitHub yourself.

## Trying it on your computer

Browsers block a page opened by double-click from reading `.json` files. Use a tiny local server instead. In a terminal, inside this folder:

```
python -m http.server 8000
```

Then open `http://localhost:8000` (and `/admin.html`, `/qr.html`). Press Ctrl+C to stop. On GitHub Pages none of this is needed.

## Design rules this kit follows

- Mobile first (360 px wide), no sideways scrolling, tap targets at least 44 px.
- Light: no external fonts, no CDNs, photos load lazily, system fonts that show Sinhala (Noto Sans Sinhala, Iskoola Pota, then the phone's own font).
- No requests to other websites. The only outside link is the `wa.me` WhatsApp link when the customer presses Send.
- The cart may be remembered in the phone's `localStorage` (every read and write is wrapped in try/catch). Name, phone and address typed in the order form are never stored.
- No fake countdowns, no fake stock warnings, no hype.

## Third-party code

`vendor/qrcode.js` is **qrcode-generator 2.0.4** by Kazuhiko Arase, MIT licence (see `vendor/LICENSE-qrcode-generator.txt`). It is used only by `qr.html`. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.

## Known limits

- The Sinhala text in the kit (interface words, the poster's "scan" line, the sales-sheet instructions and the owner guide) is a first draft. Have a Sinhala speaker check it.
- Sample pictures are plain drawings marked "SAMPLE". Replace them for every real shop.
- A price per size is a full price for that size. There are no add-ons (extra cheese, extra egg) and no different price for a colour yet; make those separate products for now.
- The note box is one note for the whole order, not one note per item.
- The sales sheet holds up to 200 items and 2,000 sales per file. Prices come from the Stock sheet, so changing a price also changes the figures of past months; save a copy of the file before you change prices.
- Very old phones without `<dialog>` support get a simpler fallback panel (Escape and tapping outside close it) without full keyboard focus trapping.
- Real-phone, slow-connection and Google Sheets checks must be done by hand (see the checklist).
