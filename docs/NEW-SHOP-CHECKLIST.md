# New Shop Checklist (for Rathna)

Use this list **every time** you set up a new shop. Tick each box as you go.
Total target: **about 3 hours** (range 2 to 4 hours). The time next to each step is a target, not a limit.
A one-page printable summary of this list is in `docs/QUICK-START-A4.html`.

**Your GitHub edit routine (used in many steps):**
1. Open the file on GitHub and click the **pencil icon** (Edit this file).
2. Press **Ctrl+A** (select all), then **Delete**.
3. **Paste** the complete new content.
4. Click **Commit changes**, then **Commit changes** again in the box.

> A "commit" just means "save on GitHub". After a commit, GitHub Pages needs **1 to 3 minutes** to show the change on the live site.

---

## Step 0. Collect the shop's information (15 min)  *(do this before you touch GitHub)*

Ask the owner (WhatsApp is fine) and write the answers down:

- [ ] Shop name in Sinhala and English
- [ ] Short tagline in Sinhala and English (one line)
- [ ] **WhatsApp number that will receive orders.** Confirm it is the owner's real WhatsApp, and that the owner can read messages on it every day.
- [ ] Address, opening hours, Google Maps link (optional)
- [ ] Short "about us" text in Sinhala and English (one or two sentences)
- [ ] Delivery note and payment note (what the owner really offers; never invent this)
- [ ] Logo (optional) and one main colour for the shop (a dark colour works best)
- [ ] Product list: names (Sinhala and English), real prices in whole rupees, which are in stock, and one clear photo per product
- [ ] Stock list for the sales sheet: cost price, selling price, how many in stock, reorder level

Rules: use **real** information from the owner only. Do not put customer names, phone numbers or any private data into any file.

---

## Step 1. Make a new copy of the kit on GitHub (5 min)

**One-time setup (only the first time ever):** unzip `shop-kit-template.zip`, create a repository called `shop-kit-template` on GitHub, upload the files *inside* the unzipped folder (not the folder itself) so that `index.html` is at the top level, then open **Settings** and tick **Template repository**. (See the README, "Getting the kit".)

**For each new shop:**
- [ ] Open your `shop-kit-template` repository, click **Use this template** then **Create a new repository**.
- [ ] Name it after the shop, in small letters with dashes, for example `kamal-batik-shop`. **This name becomes part of the web address.**
- [ ] Choose **Public**. (GitHub Pages is free only for public repositories. That is fine, because the files contain only shop details the owner wants customers to see.)
- [ ] The shop's web address will be: `https://YOUR-GITHUB-NAME.github.io/REPOSITORY-NAME/`  Write it down, **with the final slash**. You need it in Steps 3 and 6.

---

## Step 2. Turn on GitHub Pages (5 min + waiting)

- [ ] In the new repository: **Settings** then **Pages**.
- [ ] Under **Build and deployment**, set Source to **Deploy from a branch**. Branch: **main**, folder: **/ (root)**. Click **Save**.
- [ ] Wait 1 to 3 minutes, then refresh the Pages settings. A green box shows the live address. Open it. You should see the demo Batik shop. (This confirms Pages works.)

---

## Step 3. Edit `config.json` (15 min)

Open `config.json`, use the **edit routine**, and paste the full new file. Change **only the values inside quotes**, never the names on the left.

| Field | What to put |
|---|---|
| `shopNameSi`, `shopNameEn` | Shop name. In `shopNameSi` write the English name in brackets after the Sinhala, like `පුහුණු බතික් කඩේ (Practice Batik Shop)`. The poster then does not repeat the English name |
| `taglineSi`, `taglineEn` | One short line |
| `whatsappNumber` | **Digits only, country code first, no plus sign, no spaces, no leading 0.** Sri Lanka example: number 077 123 4567 becomes `94771234567` |
| `primaryColor` | One dark colour like `#8a3b12` (six characters after the #). White text is shown on it, so it must be dark. If it is too light, the Console shows a red `[Shop Kit]` warning (it needs a contrast of at least 4.5:1) |
| `defaultLanguage` | `si` or `en` |
| `currencyLabel` | Normally `Rs.` |
| `address`, `openingHours` | As the owner gave them |
| `mapLink` | Google Maps share link (must start with `https://`), or leave empty `""` (the page hides it) |
| `aboutSi`, `aboutEn` | Short text |
| `deliveryNoteSi/En`, `paymentNoteSi/En` | Only what the owner really offers |
| `logo` | `""` for none, or `images/logo.webp` after you upload it (Step 4). It must be a file inside the `images` folder, never a web address |
| `siteUrl` | The shop's web address from Step 1, **starting with `https://` and with the final slash** |

- [ ] Commit. Wait 1 to 3 minutes. Open the live site: the name, colours and footer should be the shop's.
- [ ] If something looks wrong, open the live site, press **F12**, click **Console**. A red message starting with `[Shop Kit]` tells you what to fix (for example a wrong WhatsApp number).

**JSON rules (small but important):** every line except the last one in a group ends with a comma; all quotes are straight quotes `"`; no comma after the very last item.

---

## Step 4. Photos (40 min for about 20 products)

For each product:
- [ ] Take a clear, bright photo of the product on a plain background, ideally **square**.
- [ ] Make it small: about **600 x 600 pixels**, saved as **WebP**, **under 80 KB**. A free browser tool such as squoosh.app (by Google) can resize and convert. If the file is still over 80 KB, lower the quality a little.
- [ ] Name files simply: `p001.webp`, `p002.webp`, and so on (small letters, no spaces). In `products.json` the path is always `images/p001.webp`. Web addresses (`https://...`) and `../` are blocked on purpose, so that customers' phones never contact another website.
- [ ] On GitHub open the `images` folder, click **Add file** then **Upload files**, drop the new photos, then **Commit**.
- [ ] **Delete the sample pictures** (`p001.webp` to `p008.webp`) that came with the template, or overwrite them, so no sample pictures stay on a real shop.
- [ ] Optional: upload a logo as `images/logo.webp` (small, square) and a sharing picture as `images/og-image.webp` (1200 x 630 pixels, under 80 KB) for Facebook previews.

---

## Step 5. Products with `admin.html` (30 min)

- [ ] Open `https://YOUR-SHOP-ADDRESS/admin.html`. It loads the current `products.json` by itself. (If it says it could not, choose the file, or paste the text.)
- [ ] **Section 2:** list your image paths (`images/p001.webp` ...). Or press the file chooser and pick the real photos so the page reads their sizes and warns about anything over 80 KB.
- [ ] **Section 3:** make the categories. The id is a short code like `dresses` (letters, numbers, - or _).
- [ ] **Section 4:** add every product: Sinhala and English names, price as a **whole number with no commas**, category, image path, descriptions, badge (new / popular / none), and untick **In stock** for items that are sold out.
- [ ] **Sizes and colours (optional):** in the two fields of each product, type the choices with commas: `S, M, L` and `Red, Blue`. For a Sinhala name too, write `රතු | Red, නිල් | Blue`. Same price and photo for all choices. Test one product on a phone: **Add** must ask for the size and colour first, and the WhatsApp message must show them. A **price per size** can be typed as `Small = 350, Large = 550` (for example a small and a large juice); it replaces the product's price for that size. A colour cannot have its own price or photo: make it a separate product instead. **Food shop?** Add `"orderTypes": ["pickup", "delivery", "dinein"]` (keep only the ones the shop offers) to `config.json`, and leave `image` empty for items without a photo. Test one order of each type on a phone: the message must show `Order type:`, and the address must appear only for delivery. See `examples/juice-bar/` for a sample.
- [ ] **Section 5:** fix every **red** message (Copy stays blocked until none are left). Yellow warnings are advice.
- [ ] Press **Copy**. Open `products.json` on GitHub, use the **edit routine**, paste, commit.
- [ ] Wait 1 to 3 minutes and check the live site: products, prices and pictures.

*Remember:* `admin.html` only prepares text. Nothing is saved until you paste into GitHub.

---

## Step 6. Facebook and Google text in `index.html` (5 min)

Facebook link previews cannot read `config.json`, so a few lines live in `index.html`.

- [ ] Open `index.html` and find the block that starts with **SHOP-SPECIFIC LINES** near the top.
- [ ] Change: `<title>`, `description`, `og:title`, `og:description`, `og:url` (the shop's address from Step 1), and `og:image` (the shop address followed by `images/og-image.webp`).
- [ ] `index.html` is a long file. The safest way is to edit it **in your computer's copy first**, then use the edit routine (Ctrl+A, Delete, paste the **complete** file). Or, on GitHub's edit page, click inside the file and change only those few lines by hand, without Ctrl+A. Change nothing else.
- [ ] Commit. Later, test the link in Facebook's "Sharing Debugger" tool. Facebook remembers old previews, so use its "Scrape Again" button if it shows old text.

---

## Step 7. QR poster (10 min)

- [ ] Open `https://YOUR-SHOP-ADDRESS/qr.html`. Check the name, tagline and web address under the QR code. (A yellow warning means `siteUrl` is still the sample address.)
- [ ] **Ask a Sinhala speaker to check the Sinhala "scan" line** at the bottom, once, then you can reuse it.
- [ ] Print **one copy on plain paper** (A4, headers and footers off). Scan it with a phone. It must open the shop page.
- [ ] Print the final poster for the shop counter. Bigger is better; do not shrink it.

---

## Step 8. Test on a real phone (15 min)

Use a cheap Android phone if you can, on mobile data, not Wi-Fi.

- [ ] Page opens quickly and nothing scrolls sideways.
- [ ] Sinhala letters look right (no boxes). Switch to English and back.
- [ ] Search and category buttons work.
- [ ] A sold-out product cannot be added.
- [ ] Add 3 products, open the order, press **Send order on WhatsApp**. Check the message in WhatsApp: names, quantities, prices and total are correct. **Do not send** it to the owner unless you tell them first.
- [ ] Open the shop link in WhatsApp or Facebook and check the preview picture and text.

---

## Step 8b. Final privacy check (5 min)  *(before you tell anyone the link)*

The repository is public, so everyone can read every file in it. Check that it contains **none** of these:

- [ ] Customer orders, names, phone numbers or addresses
- [ ] The owner's real sales sheet (only the blank template or the fake sample may be there)
- [ ] Private photographs (people's faces, documents, the owner's home)
- [ ] Passwords, bank details, access tokens or keys
- [ ] The sample pictures (`SAMPLE`) or the demo "Batik shop" text left over from the template
- [ ] The only phone number in the files is the shop's WhatsApp number, which the owner agreed to publish

---

## Step 9. Sales sheet (20 min)

- [ ] Copy `sales-sheet/Shop-Sales-Sheet-Template.xlsx` and rename it for the shop (for example `Kamal-Batik-Sales-Sheet.xlsx`). Do **not** upload the owner's real sales file to the public repository.
- [ ] Fill the **Stock** sheet with the items, prices, opening stock and reorder levels from Step 0.
- [ ] Add 2 or 3 test sales in **Sales** (pick each item from the drop-down), check **Monthly Summary**, then delete the test rows. If a sale shows "Not in Stock" in red, the item name does not match the Stock sheet; the **Check** line on Monthly Summary also counts such rows and any item with negative stock.
- [ ] Tell the owner: **if you change a price in Stock, past months change too.** Save a copy of the file first (for example `Sales-2026-11.xlsx`) to keep the old figures.
- [ ] Keep the file with the owner (email, USB or the owner's own Google Drive). It stays private.

---

## Step 10. Hand over to the owner (15 min)

- [ ] Print the owner guide: double-click `docs/SHOP-OWNER-GUIDE-si-en-A4.html` (it opens from your computer, no server needed), press **Print (A4)**, turn **Headers and footers** off. It is one A4 page, English and Sinhala side by side.
- [ ] Write the shop link and your contact number by hand in the two blank lines at the top of the printed page. (If you change the wording, change it in both the `.html` and the `.md` copies.)
- [ ] Show the owner: what an order message looks like, how to reply, how to note the sale in the sales sheet.
- [ ] Agree how the owner asks you for changes (new products, price changes, sold-out items) and how long you take.
- [ ] Give the owner the printed QR poster.

---

## Quick problem guide

| What you see | What to check |
|---|---|
| Blank page or "cannot show the products" | `products.json` has a typo (a missing comma or quote). Paste it into `admin.html` ("Load pasted text"): it shows the problem. |
| Change is not visible | Wait 3 minutes, then refresh. On a phone, close the tab and open the link again. |
| WhatsApp button grey, red `[Shop Kit]` message in Console | `whatsappNumber` is wrong. Digits only, country code first, no plus. |
| QR poster says "could not read config.json" | You opened the file by double-click. Open it from the live address instead. |
| Facebook shows the old picture or text | Update the lines in Step 6, then use "Scrape Again" in Facebook's Sharing Debugger. |
| Sinhala shows as boxes on one phone | That phone has no Sinhala font. Try another phone. Tell the owner if it is common among their customers. |

## Testing on your own computer (optional)

Double-clicking `index.html` does **not** work, because the browser blocks reading the two `.json` files. To test locally, open a terminal in the kit folder and run `python -m http.server 8000`, then open `http://localhost:8000` in Chrome. Press Ctrl+C in the terminal to stop it. The live GitHub Pages site always works without this.
