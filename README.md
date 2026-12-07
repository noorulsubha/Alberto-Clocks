# Alberto Watches — Website Project

A responsive, single-page website for the Alberto Watch Company project brief supplied in the original ZIP. The design uses a luxury watch palette: midnight navy, champagne gold, ivory and warm neutral tones.

## Technology used

- HTML5 — semantic page structure
- CSS3 — responsive layouts, typography, motion and watch-inspired visual styling
- Bootstrap 5.3 — responsive grid, navigation and FAQ accordion
- JavaScript — browser interactions, filters, visitor counter, time/date ticker, geolocation, PKR price conversion and the Karachi maps (enhancement script inside `index.html`)
- jQuery 3.7 — smooth section navigation
- React 18 — single-page interface and component rendering
- JSON — product catalogue and sample prices (`assets/data/products.json`, stored in USD and shown in PKR on the page)
- OpenStreetMap embed — interactive Karachi maps (no API key needed; internet connection required)
- XML — site structure reference (`assets/data/site-structure.xml`)
- SVG — local artwork for watches, clocks, logo and favicon

React, UI libraries and the maps are loaded from public CDNs, so the computer needs an internet connection when the site is opened. The browser runs the precompiled `assets/js/app.js`; Babel is not required at runtime. This modern React/Bootstrap build targets current Chrome, Edge, Firefox and Safari; legacy Internet Explorer is not supported by React 18 and Bootstrap 5.

## Folder structure

```text
Alberto-Clocks/
├── index.html                  # Page shell + comment-documented enhancement script (PKR, maps)
├── favicon.svg
├── README.md
├── OPEN-WEBSITE.bat
├── assets/
│   ├── css/style.css
│   ├── js/app.js               # Precompiled React application
│   ├── data/products.json
│   ├── data/site-structure.xml
│   └── images/                 # Local SVG watch and clock artwork
├── documentation/
│   ├── PROJECT_REPORT.md
│   └── TESTING_CHECKLIST.md
└── original-project-files/     # Original brief and supplied student templates
```

## Run the website on Windows

### Option A — XAMPP

1. Extract this ZIP file.
2. Copy the complete `Alberto-Clocks` folder into `C:\xampp\htdocs\`.
3. Open the XAMPP Control Panel and start **Apache**.
4. Open this address in Chrome or Edge:

   `http://localhost/Alberto-Clocks/`

5. Keep the folder name unchanged, or update the URL if you rename it.

### Option B — Visual Studio Code

1. Open the extracted folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.

Do not double-click `index.html` to open it as a `file://` page. The product catalogue is loaded from a JSON file using `fetch()`, which requires a local web server.

## Important editing before publishing

The website is a complete front-end demonstration, but some business details are intentionally placeholders because the source brief did not provide the real contact details, address or opening hours.

1. To change site contact details, edit the `BUSINESS` object near the top of `assets/js/app.js` with the real company email, phone number, showroom address and directions query.
2. Open `assets/data/products.json` to change product names, categories, descriptions, specifications and image paths. The prices in that file are illustrative **USD** values. The website shows them in **Pakistani rupees (PKR, "Rs")** automatically: the enhancement script in `index.html` replaces them with the assumed PKR prices in `PRICE_TABLE` (one fixed price for each of the nine sample watches, e.g. ALB-001 = Rs 525,000). `USD_TO_PKR` (280) is only a fallback for any new watch that is not in the table. Edit `PRICE_TABLE` to change a price. All prices are assumptions, not verified Alberto retail prices.
3. The SVG product and hero illustrations are original local demonstration artwork. Replace them with approved product photographs when available.
4. Connect the contact and service forms to a real backend or email service before accepting customer enquiries. At present, the forms validate in the browser and show a demo confirmation only; they do not send or store messages.
5. The visitor counter is stored in the current browser's `localStorage`. It is a per-device demonstration counter, not a global visitor analytics service.
6. The ticker displays the computer's local date and time. The location label changes to coordinates only after a visitor presses **Share my location** and grants browser permission.
7. The Karachi maps are live OpenStreetMap embeds with area buttons (Clifton, DHA, Saddar, Tariq Road, Bahadurabad, Gulshan-e-Iqbal, North Nazimabad, Gulistan-e-Johar). Marker positions are approximate area centres, and the showroom address (Clifton, Karachi), hours (Mon–Sat, 11:00 AM – 9:00 PM) and phone (+92 21 0000 0000) are sample values. Edit `SHOWROOM_ADDRESS`, `SHOWROOM_HOURS`, `SHOWROOM_PHONE` and the `AREAS` list in the script at the bottom of `index.html` before launch.
8. The page opens with the **All** filter selected so every watch is visible.

## Main website sections

1. Home
2. Products (categories, search, product detail popup and full sample price list)
3. Technology
4. Store Locator (Karachi map, area buttons, Share my location)
5. Support (FAQ and service request demo form)
6. Gallery (click-to-expand images)
7. About Us
8. Contact Us (contact details and enquiry demo form)
9. Sitemap

These are nine sections within one Single-Page Application, not nine separate HTML pages. A Karachi map also appears in the band after the Gallery, About Us, Contact Us and the footer (five maps in total; none at the very top of the page).

## Project documentation

See `documentation/PROJECT_REPORT.md` for the problem definition, objectives, design, data flow, assumptions and installation instructions. See `documentation/TESTING_CHECKLIST.md` for suggested checks.
