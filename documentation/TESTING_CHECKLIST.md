# Testing Checklist — Alberto Watches

Use XAMPP or Visual Studio Code Live Server to test the website. Do not test by opening `index.html` directly as a local file because the product JSON is fetched by the browser.

| No. | Test | Expected result |
|---:|---|---|
| 1 | Open the local website | Home page renders and navigation is visible |
| 2 | Resize to phone, tablet and desktop widths | Layout adapts without horizontal page scrolling |
| 3 | Select each navigation link | Matching section scrolls into view and menu closes on mobile |
| 4 | Select Luxury, Vintage, Smart and other category filters | Only matching products are shown |
| 5 | Search by a product name or product code | Matching product cards are displayed |
| 6 | Open a product card detail | Popup shows image, description, sample price and specifications |
| 7 | Close a popup using X, Escape or the backdrop | Popup closes |
| 8 | Open the full price list | All sample product prices are displayed |
| 9 | Select a gallery image | Larger image lightbox is displayed |
| 10 | Expand Support FAQs | Answer opens and accordion behaviour works |
| 11 | Submit support/contact form with missing required fields | Browser validation prevents submission |
| 12 | Submit valid demo form data | Front-end demo confirmation appears; no message is sent |
| 13 | Review the ticker | Browser date and time update continuously |
| 14 | Use Share my location and grant permission | Coordinates appear in the location status/ticker |
| 15 | Deny geolocation permission | A permission/status message appears without breaking the page |
| 16 | Refresh the page in the same browser | Local visit counter increments |
| 17 | Open in a different browser/device | Local counter starts separately (expected localStorage behaviour) |

## Pre-publication checks

- [ ] Replace the sample contact email, phone and showroom address in `assets/js/app.jsx`.
- [ ] Verify all product names, specs and prices in `assets/data/products.json`.
- [ ] Replace SVG sample artwork with approved product photos if available.
- [ ] Connect contact and support forms to a backend/email service.
- [ ] Configure a real showroom map/directions link.
- [ ] Test on current Chrome, Edge, Firefox and Safari.
