# WhatsApp Shop Kit: Quick Start (for Rathna)

New shop in about 3 hours. This is the short version of `NEW-SHOP-CHECKLIST.md`.
A printable one-page copy is `QUICK-START-A4.html`. **Keep both copies the same.**

**Your edit routine (every file):** open the file on GitHub, click the **pencil**, press **Ctrl+A**, **Delete**, **Paste** the complete new file, **Commit changes**. Wait 1 to 3 minutes for the live site to update.

| Step | What | What to do | Time |
|---|---|---|---|
| 0 | **Collect** | From the owner: names (Sinhala and English), tagline, **WhatsApp number**, address, hours, about text, delivery and payment notes, one dark colour, product names, real prices and one photo each, stock list for the sales sheet. | 15 min |
| 1 | **Copy the kit** | Your template repository, then **Use this template**, then a new **public** repository named after the shop. Web address: `https://YOU.github.io/REPO/` | 5 min |
| 2 | **Turn on Pages** | Settings, Pages, Deploy from a branch, **main** / **(root)**, Save. Open the green link when it appears. | 5 min |
| 3 | **config.json** | Shop details. `whatsappNumber` = digits only, country code first, no plus (`94771234567`). `siteUrl` = the shop address with `https://` and the final slash. | 15 min |
| 4 | **Photos** | About 600x600, WebP, **under 80 KB**, named `p001.webp` and so on. Upload into `images/`. Delete the SAMPLE pictures. | 40 min |
| 5 | **Products** | Open `/admin.html` on the live site. Fill in sections 2 to 4, fix all red messages, **Copy**, paste into `products.json`. Optional sizes and colours: type them with commas, like `S, M, L`. | 30 min |
| 6 | **Share text** | In `index.html` change the marked block at the top: title, description, `og:title`, `og:description`, `og:url`, `og:image`. | 5 min |
| 7 | **QR poster** | Open `/qr.html`, print one test copy, scan it with a phone, then print the final A4. | 10 min |
| 8 | **Phone test** | On a cheap Android with mobile data: Sinhala looks right, search works, sold-out cannot be added, send a test order to WhatsApp and check the message. Then the **privacy check** (Step 8b in the checklist). | 20 min |
| 9 | **Sales sheet** | Copy the blank template, fill the Stock sheet, add test sales, check Monthly Summary, delete the tests. Keep the file private. | 20 min |
| 10 | **Hand over** | Print the owner guide (`SHOP-OWNER-GUIDE-si-en-A4.html`), add the shop link and your number, show the owner how an order looks. | 15 min |

## Rules that never change

- Shop details live only in `config.json` and `products.json` (plus the marked block in `index.html`).
- Pictures: `images/...` only, never a web address.
- Prices are whole rupees, no commas.
- No customer data, no private sales file, no passwords in the repository.
- Never change a price in the sales sheet without saving a copy first: past months change too.

## If something goes wrong

- **Blank page:** typo in `products.json`. Paste it into `admin.html` to see the problem.
- **No change visible:** wait 3 minutes, refresh.
- **WhatsApp button grey:** press F12, open Console. A red `[Shop Kit]` message explains (usually the number).
- **Poster says "could not read config.json":** open it from the live address, not by double-click.
- **Facebook shows old picture:** use Facebook's Sharing Debugger, "Scrape Again".

## Test on your own computer

Open a terminal in the kit folder, run `python -m http.server 8000`, then open `http://localhost:8000`. Double-clicking `index.html` does not work.
