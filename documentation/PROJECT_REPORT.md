# Alberto Watches — Project Report

## 1. Project title

**Alberto Watches — Responsive Single-Page Website**

## 2. Problem definition

The supplied project specification describes Alberto Watch Company as a full-service watch repair, appraisal and retail store offering luxury timepieces, new watches and clocks. The requested solution is a responsive Single-Page Application with attractive visual design, product categories, product details, prices, a gallery, company information, contact details and browser-based date/time/location and visitor-count features.

## 3. Objectives

- Present Alberto Watch Company and its watch and clock collections in an attractive, responsive website.
- Organise products into collections such as Luxury, Vintage and Smart Watches, with additional Sport, Solar and Clocks demo categories.
- Allow visitors to filter and search products.
- Show a product detail popup containing descriptive information and product specifications.
- Provide a complete catalogue price list.
- Present technology information, a gallery, support FAQs, store-locator information, About Us, Contact Us and a sitemap.
- Display a continuously scrolling ticker with the browser's current date, time and visitor location when permission is granted.
- Display a visitor counter near the site logo.
- Provide navigation hover/active states and responsive layouts.

## 4. Scope and interpretation of the supplied specification

The supplied Word brief explicitly calls for a **Single-Page-Application**. Therefore this implementation uses one `index.html` entry point with nine navigable sections: Home, Products, Technology, Store Locator, Support, Gallery, About Us, Contact Us and Sitemap. They are not nine separate HTML documents.

The specification requests HTML5, CSS, Bootstrap, JavaScript, jQuery, React or AngularJS, Figma and XML for the front-end technology list, and JSON or TXT for data storage. This implementation uses HTML5, CSS3, Bootstrap 5, JavaScript, jQuery, React 18, JSON and XML. Figma is a design/prototyping application rather than a runtime dependency; the finished design is implemented in CSS and SVG assets.

## 5. Technology stack

| Technology | Use in this project |
|---|---|
| HTML5 | Semantic document and page entry point |
| CSS3 | Luxury visual design, responsive rules and animation |
| Bootstrap 5.3 | Grid, navbar behaviour and accordion |
| JavaScript | Product search/filtering, forms, date/time, local storage and geolocation |
| jQuery 3.7 | Smooth navigation between page sections |
| React 18 | Single-page user interface and reusable components |
| JSON | Product catalogue data and sample prices |
| XML | Site section/category structure reference |
| SVG | Local watch/clock illustrations and branding artwork |

## 6. Design specifications

### Visual style

The interface uses midnight navy, champagne gold, warm ivory and neutral taupe to create a premium watch-store identity. Playfair Display is used for editorial headings and DM Sans for interface/body text, with system fallbacks. The layout uses spacious sections, product cards, subtle hover states, responsive grids and a sticky navigation bar.

### Responsive behaviour

- Desktop: multi-column hero, product catalogue and gallery layout.
- Tablet: adjusted columns and navigation collapse when required.
- Mobile: stacked hero, collapsible navigation, two-column product cards where space allows, stacked store/contact panels and a fixed bottom ticker.

### Navigation and sections

The navigation contains Home, Products, Technology, Store Locator, Support, Gallery, About Us, Contact Us and Sitemap. Navigation links scroll to the matching section and show an active state.

## 7. Main functionality

1. **Product categories:** Luxury, Vintage, Smart, Sport, Clocks and Solar.
2. **Product catalogue:** products are loaded from `assets/data/products.json`.
3. **Search/filter:** visitors can search by product title, code, category or description and filter by category.
4. **Product details:** each card opens a popup with description, movement, case, strap/style and water-resistance fields.
5. **Price list:** a toggle displays every sample product and price in a table.
6. **Gallery:** selecting an image opens a larger lightbox view.
7. **Technology:** explanatory cards for automatic, quartz, solar and smart technology.
8. **Support:** FAQ accordion and a service-request demonstration form.
9. **Store locator:** showroom information placeholder and a button that requests browser geolocation permission.
10. **Contact:** sample email, telephone and address fields plus a front-end enquiry form.
11. **Ticker:** local computer date and time plus location status/coordinates when a visitor grants permission.
12. **Visitor counter:** a local browser counter beside the logo.

## 8. Data design

The catalogue is stored in `assets/data/products.json`. Each product record includes:

- `id`: unique sample product code
- `name`: product name
- `category`: product collection
- `price` and `currency`: illustrative display price
- `movement`, `case`, `strap`, `waterResistance`: product detail fields
- `description`: product description
- `image`: local SVG image path
- `tag` and `featured`: presentation flags

An XML site structure reference is provided at `assets/data/site-structure.xml`.

## 9. Basic data-flow description

### Product browsing flow

```mermaid
flowchart TD
    A[Visitor opens website] --> B[React app loads]
    B --> C[Fetch products.json]
    C --> D[Show product catalogue]
    D --> E[Visitor selects category or enters search]
    E --> F[Filter product list]
    F --> G[Visitor opens a product]
    G --> H[Display product detail popup]
    H --> I[Visitor submits an enquiry form]
```

### High-level data-flow diagram

```mermaid
flowchart LR
    V[Visitor] -->|Browse / search / enquire| UI[React single-page interface]
    UI -->|Read catalogue| J[(products.json)]
    UI -->|Read / update local visit count| LS[(Browser localStorage)]
    UI -->|Request permission| GEO[HTML5 Geolocation API]
    UI -->|Display| V
```

## 10. Test data and sample records

Nine illustrative catalogue records are supplied in `assets/data/products.json`, covering Luxury, Vintage, Smart, Sport, Clocks and Solar. The current display currency is USD. The names, specifications and prices are demonstration content and must be checked/replaced with approved business information before commercial use.

## 11. Installation instructions

### XAMPP on Windows

1. Extract the project ZIP.
2. Copy the folder `Alberto-Clocks` into `C:\xampp\htdocs\`.
3. Start Apache from XAMPP Control Panel.
4. Visit `http://localhost/h5jKMSqES6SRCTmm-Alberto%20Clocks/`.
5. Internet access is required for React, Bootstrap, jQuery, Font Awesome and Google Fonts CDN resources.

### Visual Studio Code

Open the project folder, install the Live Server extension, and choose **Open with Live Server** from `index.html`.

## 12. Assumptions and limitations

- The source brief did not provide a confirmed Alberto email address, phone number, showroom address, opening hours, approved product photographs or an actual product price list. These are clearly marked as placeholders or illustrative examples.
- The current visitor counter uses browser `localStorage`; it counts visits only in the current browser/device. It is not a shared, server-side visitor counter.
- Date and time use the visitor's device settings.
- Geolocation requires the visitor's permission and a supported browser context (localhost or HTTPS in common browsers). It returns coordinates; it does not automatically translate those coordinates into a street address.
- Contact and support forms currently validate and show a demo confirmation. They do not send an email or store submissions. A backend/email integration is required for real enquiries.
- The Store Locator panel is a designed placeholder, not a live map with verified store data.
- React and supporting libraries are loaded from CDNs; an internet connection is required to load them.

## 13. Future enhancements

- Add an admin panel or backend to manage product inventory, prices and content.
- Connect the contact and service forms to email or a server-side database.
- Add a verified store address, map provider and directions link.
- Replace demonstration SVG artwork with approved watch/clock product photography.
- Add real analytics for global visitor statistics.
- Add product stock status, shopping cart and checkout only if these are required by the business.

## 14. Original project materials

The original Word project specification, student guide and supplied spreadsheet templates are preserved without modification in `original-project-files/`.
