const { useEffect, useMemo, useState } = React;
const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'products', label: 'Products' },
    { id: 'technology', label: 'Technology' },
    { id: 'store-locator', label: 'Store Locator' },
    { id: 'support', label: 'Support' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'sitemap', label: 'Sitemap' }
];
// Replace these sample details with the real company information before publishing.
const BUSINESS = {
    email: 'your-email@example.com',
    phone: '+00 000 0000000',
    address: 'Add your real showroom address, city and country',
    directionsQuery: ''
};
const CATEGORIES = [
    { name: 'Luxury', kicker: 'Crafted to stand out', image: 'assets/images/watch-gold.svg' },
    { name: 'Vintage', kicker: 'Character that lasts', image: 'assets/images/watch-vintage.svg' },
    { name: 'Smart', kicker: 'Made for modern life', image: 'assets/images/watch-smart.svg' },
    { name: 'Clocks', kicker: 'Time for your space', image: 'assets/images/clock-wall.svg' }
];
const TECHNOLOGIES = [
    { icon: 'fa-solid fa-gear', title: 'Automatic Movement', text: 'A mechanical movement powered by the natural motion of the wearer. Made for enthusiasts who appreciate traditional watchmaking.' },
    { icon: 'fa-solid fa-bolt', title: 'Quartz Precision', text: 'Battery-powered timekeeping designed for dependable accuracy and simple everyday care.' },
    { icon: 'fa-solid fa-sun', title: 'Solar Inspiration', text: 'Light-powered technology converts light into energy, helping reduce the need for frequent battery changes.' },
    { icon: 'fa-solid fa-mobile-screen-button', title: 'Smart Connectivity', text: 'Digital features and connected convenience bring useful information closer to your wrist.' }
];
const FAQS = [
    { q: 'How do I choose the right watch size?', a: 'Start with your wrist measurement and compare it with the case diameter shown in the product details. Smaller cases create a subtle look; larger cases make a bolder statement. Our team can help you compare styles.' },
    { q: 'Do automatic watches need a battery?', a: 'Traditional automatic watches do not use a conventional battery. Their movement is powered by a wound spring, which is kept running by wrist movement or manual winding.' },
    { q: 'How should I care for my timepiece?', a: 'Keep your watch away from strong impacts, chemicals and extreme magnetic fields. Clean the case with a soft dry cloth and follow the water-resistance guidance shown for your specific model.' },
    { q: 'Can I request a repair or appraisal?', a: 'Yes. Use the service request form on this page to describe your watch and the help you need. This demonstration form does not send data until a real email or backend service is connected.' }
];
const GALLERY_ITEMS = [
    { title: 'The art of detail', label: 'Luxury collection', image: 'assets/images/watch-gold.svg' },
    { title: 'A classic returns', label: 'Vintage collection', image: 'assets/images/watch-vintage.svg' },
    { title: 'A smarter rhythm', label: 'Smart collection', image: 'assets/images/watch-smart.svg' },
    { title: 'Precision in blue', label: 'Modern collection', image: 'assets/images/watch-silver.svg' },
    { title: 'Time at home', label: 'Clock collection', image: 'assets/images/clock-desk.svg' }
];
function money(value, currency) {
    try {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency || 'USD', maximumFractionDigits: 0 }).format(value);
    }
    catch (error) {
        return '$' + value;
    }
}
function App() {
    const [products, setProducts] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadError, setLoadError] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [search, setSearch] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showPriceList, setShowPriceList] = useState(false);
    const [lightbox, setLightbox] = useState(null);
    const [visitorCount, setVisitorCount] = useState(0);
    const [clockNow, setClockNow] = useState(new Date());
    const [locationLabel, setLocationLabel] = useState('Location access not shared');
    const [locationBusy, setLocationBusy] = useState(false);
    const [contactMessage, setContactMessage] = useState('');
    const [contactSent, setContactSent] = useState(false);
    const [supportSent, setSupportSent] = useState(false);
    const [activeNav, setActiveNav] = useState('home');
    const [showBackTop, setShowBackTop] = useState(false);
    useEffect(() => {
        let alive = true;
        fetch('assets/data/products.json')
            .then((response) => {
            if (!response.ok)
                throw new Error('Products file could not be loaded.');
            return response.json();
        })
            .then((data) => {
            if (alive)
                setProducts(data);
        })
            .catch(() => {
            if (alive)
                setLoadError('Products could not be loaded. Please run this project using Live Server or XAMPP, not by opening the file directly.');
        })
            .finally(() => {
            if (alive)
                setLoadingProducts(false);
        });
        return () => { alive = false; };
    }, []);
    useEffect(() => {
        try {
            const key = 'albertoWatchesLocalVisits';
            const nextCount = Number(localStorage.getItem(key) || 0) + 1;
            localStorage.setItem(key, String(nextCount));
            setVisitorCount(nextCount);
        }
        catch (error) {
            setVisitorCount(1);
        }
    }, []);
    useEffect(() => {
        const timer = window.setInterval(() => setClockNow(new Date()), 1000);
        return () => window.clearInterval(timer);
    }, []);
    useEffect(() => {
        if (!window.jQuery)
            return undefined;
        const $ = window.jQuery;
        const handleAnchorClick = function (event) {
            const href = $(this).attr('href');
            if (!href || href.charAt(0) !== '#')
                return;
            const target = document.querySelector(href);
            if (!target)
                return;
            event.preventDefault();
            const top = target.getBoundingClientRect().top + window.pageYOffset - 105;
            $('html, body').stop().animate({ scrollTop: top }, 520);
            if (window.history && window.history.replaceState)
                window.history.replaceState(null, '', href);
            const id = href.slice(1);
            setActiveNav(id);
            const menu = document.querySelector('.navbar-collapse');
            if (menu && menu.classList.contains('show') && window.bootstrap) {
                const collapse = window.bootstrap.Collapse.getOrCreateInstance(menu);
                collapse.hide();
            }
        };
        $(document).off('click.albertoAnchor', 'a[data-scroll]');
        $(document).on('click.albertoAnchor', 'a[data-scroll]', handleAnchorClick);
        return () => $(document).off('click.albertoAnchor', 'a[data-scroll]', handleAnchorClick);
    }, []);
    useEffect(() => {
        const handleScroll = () => {
            setShowBackTop(window.scrollY > 420);
            const marker = window.scrollY + 170;
            let current = 'home';
            NAV_ITEMS.forEach((item) => {
                const section = document.getElementById(item.id);
                if (section && section.offsetTop <= marker)
                    current = item.id;
            });
            setActiveNav(current);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    useEffect(() => {
        const handleKey = (event) => {
            if (event.key === 'Escape') {
                setSelectedProduct(null);
                setLightbox(null);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);
    const filteredProducts = useMemo(() => {
        const term = search.trim().toLowerCase();
        return products.filter((product) => {
            const matchesCategory = activeFilter === 'All' || product.category === activeFilter;
            const matchesSearch = !term || [product.name, product.category, product.description, product.id].join(' ').toLowerCase().includes(term);
            return matchesCategory && matchesSearch;
        });
    }, [products, activeFilter, search]);
    const categories = useMemo(() => ['All', ...Array.from(new Set(products.map((product) => product.category)))], [products]);
    const goTo = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const top = element.getBoundingClientRect().top + window.pageYOffset - 100;
            window.scrollTo({ top, behavior: 'smooth' });
            setActiveNav(id);
        }
    };
    const chooseCategory = (category) => {
        setActiveFilter(category);
        setSearch('');
        goTo('products');
    };
    const locateMe = () => {
        if (!navigator.geolocation) {
            setLocationLabel('Geolocation is not supported by this browser');
            return;
        }
        setLocationBusy(true);
        setLocationLabel('Finding your location…');
        navigator.geolocation.getCurrentPosition((position) => {
            const lat = position.coords.latitude.toFixed(4);
            const lon = position.coords.longitude.toFixed(4);
            setLocationLabel('Your coordinates: ' + lat + ', ' + lon);
            setLocationBusy(false);
        }, (error) => {
            const message = error.code === 1 ? 'Location permission was not granted' : 'Location could not be determined';
            setLocationLabel(message);
            setLocationBusy(false);
        }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
    };
    const askAboutProduct = (product) => {
        setContactMessage('I would like to know more about ' + product.name + ' (' + product.id + ').');
        setSelectedProduct(null);
        goTo('contact');
    };
    const submitContact = (event) => {
        event.preventDefault();
        setContactSent(true);
    };
    const submitSupport = (event) => {
        event.preventDefault();
        setSupportSent(true);
    };
    const formattedDate = clockNow.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
    const formattedTime = clockNow.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return (React.createElement(React.Fragment, null,
        React.createElement("header", { className: "site-header" },
            React.createElement("div", { className: "container header-top" },
                React.createElement("a", { className: "brand", href: "#home", "data-scroll": true, "aria-label": "Alberto Watches home" },
                    React.createElement("span", { className: "brand-emblem" }, "A"),
                    React.createElement("span", { className: "brand-copy" },
                        React.createElement("span", { className: "brand-name" }, "ALBERTO"),
                        React.createElement("span", { className: "brand-tag" }, "Watches & Timepieces"))),
                React.createElement("div", { className: "visitor-panel", title: "This counter is stored in this browser only" },
                    React.createElement("span", { className: "visitor-icon" },
                        React.createElement("i", { className: "fa-regular fa-eye" })),
                    React.createElement("div", null,
                        React.createElement("span", { className: "visitor-number" }, visitorCount.toLocaleString()),
                        "VISITS ON THIS DEVICE"))),
            React.createElement("nav", { className: "navbar navbar-expand-lg", "aria-label": "Main navigation" },
                React.createElement("div", { className: "container" },
                    React.createElement("button", { className: "navbar-toggler ms-auto", type: "button", "data-bs-toggle": "collapse", "data-bs-target": "#mainNavigation", "aria-controls": "mainNavigation", "aria-expanded": "false", "aria-label": "Toggle navigation" },
                        React.createElement("i", { className: "fa-solid fa-bars" })),
                    React.createElement("div", { className: "collapse navbar-collapse", id: "mainNavigation" },
                        React.createElement("div", { className: "navbar-nav me-auto" }, NAV_ITEMS.map((item) => (React.createElement("a", { key: item.id, className: 'nav-link ' + (activeNav === item.id ? 'active' : ''), href: '#' + item.id, "data-scroll": true }, item.label)))),
                        React.createElement("a", { className: "nav-cta", href: "#products", "data-scroll": true },
                            "Explore collection ",
                            React.createElement("i", { className: "fa-solid fa-arrow-right" })))))),
        React.createElement("main", null,
            React.createElement("section", { className: "hero", id: "home" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "hero-grid" },
                        React.createElement("div", { className: "hero-copy" },
                            React.createElement("div", { className: "hero-kicker" }, "Precision \u00B7 Heritage \u00B7 Distinction"),
                            React.createElement("h1", null,
                                "Time, crafted ",
                                React.createElement("em", null, "beautifully.")),
                            React.createElement("p", null, "Discover considered timepieces where timeless design meets modern character. Find the piece that feels unmistakably yours."),
                            React.createElement("div", { className: "hero-actions" },
                                React.createElement("button", { className: "btn-gold", onClick: () => goTo('products') },
                                    "Discover the collection ",
                                    React.createElement("i", { className: "fa-solid fa-arrow-right" })),
                                React.createElement("a", { className: "btn-outline-darkgold", href: "#about", "data-scroll": true }, "Our story")),
                            React.createElement("div", { className: "hero-note" },
                                React.createElement("span", null),
                                " A considered collection for every moment")),
                        React.createElement("div", { className: "hero-art" },
                            React.createElement("img", { src: "assets/images/hero-watch.svg", alt: "Illustrated Alberto luxury watch in gold and midnight tones" }),
                            React.createElement("div", { className: "hero-stamp" },
                                "Designed around ",
                                React.createElement("strong", null, "Time"),
                                " Since day one"))))),
            React.createElement("section", { className: "signature-strip", "aria-label": "Alberto collection values" },
                React.createElement("div", { className: "container signature-grid" },
                    React.createElement("div", { className: "signature-item" },
                        React.createElement("span", { className: "signature-icon" },
                            React.createElement("i", { className: "fa-solid fa-gem" })),
                        React.createElement("div", null,
                            React.createElement("strong", null, "Considered design"),
                            React.createElement("small", null, "Details worth noticing"))),
                    React.createElement("div", { className: "signature-item" },
                        React.createElement("span", { className: "signature-icon" },
                            React.createElement("i", { className: "fa-regular fa-clock" })),
                        React.createElement("div", null,
                            React.createElement("strong", null, "Time-tested style"),
                            React.createElement("small", null, "Made to feel timeless"))),
                    React.createElement("div", { className: "signature-item" },
                        React.createElement("span", { className: "signature-icon" },
                            React.createElement("i", { className: "fa-solid fa-hand-holding-heart" })),
                        React.createElement("div", null,
                            React.createElement("strong", null, "Personal service"),
                            React.createElement("small", null, "Here for every timepiece"))))),
            React.createElement("section", { className: "category-section section-pad", "aria-labelledby": "category-title" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "section-heading" },
                        React.createElement("span", { className: "eyebrow" }, "Find your signature"),
                        React.createElement("h2", { id: "category-title" }, "A collection for every kind of time"),
                        React.createElement("p", null, "From enduring classics to connected companions, explore the styles that make every second feel personal.")),
                    React.createElement("div", { className: "row g-3" }, CATEGORIES.map((category) => (React.createElement("div", { className: "col-6 col-lg-3", key: category.name },
                        React.createElement("button", { className: "category-card w-100 text-start", onClick: () => chooseCategory(category.name), "aria-label": 'Explore ' + category.name + ' watches' },
                            React.createElement("img", { src: category.image, alt: category.name + ' collection' }),
                            React.createElement("span", { className: "category-info" },
                                React.createElement("span", null, category.kicker),
                                React.createElement("h3", null, category.name),
                                React.createElement("i", { className: "fa-solid fa-arrow-right" }))))))))),
            React.createElement("section", { className: "products-section section-pad", id: "products" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "section-heading" },
                        React.createElement("span", { className: "eyebrow" }, "The Alberto edit"),
                        React.createElement("h2", null, "Discover the collection"),
                        React.createElement("p", null, "Explore each timepiece, compare its details and view the sample price list. Select a piece to see its full specifications.")),
                    React.createElement("div", { className: "product-toolbar" },
                        React.createElement("div", { className: "filter-list", role: "group", "aria-label": "Filter products by category" }, categories.map((category) => (React.createElement("button", { key: category, className: 'filter-btn ' + (activeFilter === category ? 'active' : ''), onClick: () => setActiveFilter(category) }, category)))),
                        React.createElement("label", { className: "search-box" },
                            React.createElement("i", { className: "fa-solid fa-magnifying-glass" }),
                            React.createElement("input", { type: "search", value: search, onChange: (event) => setSearch(event.target.value), placeholder: "Search the collection", "aria-label": "Search watches" }))),
                    loadingProducts ? React.createElement("div", { className: "empty-state" }, "Loading the collection\u2026") : null,
                    loadError ? React.createElement("div", { className: "alert alert-warning", role: "alert" }, loadError) : null,
                    !loadingProducts && !loadError && filteredProducts.length === 0 ? React.createElement("div", { className: "empty-state" }, "No timepieces match your search. Try another category or keyword.") : null,
                    React.createElement("div", { className: "row g-4" }, filteredProducts.map((product) => (React.createElement("div", { className: "col-sm-6 col-lg-4", key: product.id },
                        React.createElement("article", { className: "product-card" },
                            React.createElement("div", { className: "product-image" },
                                React.createElement("img", { src: product.image, alt: product.name, loading: "lazy" }),
                                product.tag ? React.createElement("span", { className: "product-tag" }, product.tag) : null),
                            React.createElement("div", { className: "product-body" },
                                React.createElement("div", { className: "product-category" },
                                    product.category,
                                    " \u00B7 ",
                                    product.id),
                                React.createElement("h3", null, product.name),
                                React.createElement("div", { className: "product-meta" },
                                    React.createElement("div", { className: "product-price" },
                                        React.createElement("small", null, "Sample price"),
                                        money(product.price, product.currency)),
                                    React.createElement("button", { className: "product-details-btn", onClick: () => setSelectedProduct(product) },
                                        "View details ",
                                        React.createElement("i", { className: "fa-solid fa-arrow-right" }))))))))),
                    React.createElement("div", { className: "price-toggle-wrap" },
                        React.createElement("button", { className: "btn-quiet", onClick: () => setShowPriceList(!showPriceList) },
                            showPriceList ? 'Hide full price list' : 'View full price list',
                            " ",
                            React.createElement("i", { className: 'fa-solid ' + (showPriceList ? 'fa-chevron-up' : 'fa-chevron-down') }))),
                    showPriceList ? (React.createElement("div", { className: "price-list-panel" },
                        React.createElement("div", { className: "d-flex justify-content-between align-items-start flex-wrap gap-2" },
                            React.createElement("h3", null, "Alberto price list"),
                            React.createElement("span", { className: "text-secondary small" }, "Illustrative sample prices \u00B7 USD")),
                        React.createElement("div", { className: "table-responsive" },
                            React.createElement("table", { className: "table table-hover price-table" },
                                React.createElement("thead", null,
                                    React.createElement("tr", null,
                                        React.createElement("th", null, "Code"),
                                        React.createElement("th", null, "Timepiece"),
                                        React.createElement("th", null, "Collection"),
                                        React.createElement("th", { className: "text-end" }, "Price"))),
                                React.createElement("tbody", null, products.map((product) => React.createElement("tr", { key: product.id },
                                    React.createElement("td", null, product.id),
                                    React.createElement("td", null, product.name),
                                    React.createElement("td", null, product.category),
                                    React.createElement("td", { className: "text-end fw-bold" }, money(product.price, product.currency))))))),
                        React.createElement("small", { className: "text-secondary" }, "These are demonstration prices only. Update them in assets/data/products.json before using the website commercially."))) : null)),
            React.createElement("section", { className: "technology-section section-pad", id: "technology" },
                React.createElement("div", { className: "container position-relative" },
                    React.createElement("div", { className: "section-heading" },
                        React.createElement("span", { className: "eyebrow" }, "Inside every second"),
                        React.createElement("h2", null, "Technology with a purpose"),
                        React.createElement("p", null, "Different movements serve different lives. Get to know the ideas and engineering behind the timepieces.")),
                    React.createElement("div", { className: "row g-3" }, TECHNOLOGIES.map((tech) => (React.createElement("div", { className: "col-sm-6 col-lg-3", key: tech.title },
                        React.createElement("article", { className: "tech-card" },
                            React.createElement("span", { className: "tech-icon" },
                                React.createElement("i", { className: tech.icon })),
                            React.createElement("h3", null, tech.title),
                            React.createElement("p", null, tech.text)))))))),
            React.createElement("section", { className: "store-section section-pad", id: "store-locator" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "store-card" },
                        React.createElement("div", { className: "store-copy" },
                            React.createElement("span", { className: "eyebrow" }, "Visit Alberto"),
                            React.createElement("h2", null, "See the details up close."),
                            React.createElement("p", null, "Some things are best experienced in person. Visit our showroom to explore finishes, compare sizes and find the timepiece that feels right."),
                            React.createElement("div", { className: "store-line" },
                                React.createElement("i", { className: "fa-solid fa-location-dot" }),
                                React.createElement("span", null, BUSINESS.address)),
                            React.createElement("div", { className: "store-line" },
                                React.createElement("i", { className: "fa-regular fa-clock" }),
                                React.createElement("span", null, "Showroom hours: Add your opening days and times")),
                            React.createElement("button", { className: "btn-gold mt-4", onClick: locateMe, disabled: locationBusy },
                                locationBusy ? 'Locating…' : 'Share my location',
                                " ",
                                React.createElement("i", { className: "fa-solid fa-location-crosshairs" })),
                            React.createElement("div", { className: "locator-status", "aria-live": "polite" }, locationLabel),
                            React.createElement("small", { className: "text-secondary" }, "Your browser will ask permission before sharing your location. Coordinates stay on this page.")),
                        React.createElement("div", { className: "store-map", "aria-label": "Decorative store locator map placeholder" },
                            React.createElement("div", { className: "map-grid" }),
                            React.createElement("div", { className: "map-ring" }),
                            React.createElement("div", { className: "map-pin" },
                                React.createElement("i", { className: "fa-solid fa-location-dot" })),
                            React.createElement("div", { className: "map-caption" }, "Alberto showroom \u00B7 Add the real address before launch"))))),
            React.createElement("section", { className: "support-section section-pad", id: "support" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "support-intro" },
                        React.createElement("span", { className: "eyebrow" }, "Here when you need us"),
                        React.createElement("h2", null, "Care for the moments that matter."),
                        React.createElement("p", null, "Find quick answers or send a service enquiry. A timepiece is made to be with you for years; thoughtful care helps it stay that way.")),
                    React.createElement("div", { className: "row g-4 align-items-stretch" },
                        React.createElement("div", { className: "col-lg-7" },
                            React.createElement("div", { className: "accordion", id: "supportFaq" }, FAQS.map((faq, index) => (React.createElement("div", { className: "accordion-item", key: faq.q },
                                React.createElement("h3", { className: "accordion-header", id: 'faqHeading' + index },
                                    React.createElement("button", { className: 'accordion-button ' + (index === 0 ? '' : 'collapsed'), type: "button", "data-bs-toggle": "collapse", "data-bs-target": '#faqCollapse' + index, "aria-expanded": index === 0 ? 'true' : 'false', "aria-controls": 'faqCollapse' + index }, faq.q)),
                                React.createElement("div", { id: 'faqCollapse' + index, className: 'accordion-collapse collapse ' + (index === 0 ? 'show' : ''), "aria-labelledby": 'faqHeading' + index, "data-bs-parent": "#supportFaq" },
                                    React.createElement("div", { className: "accordion-body" }, faq.a))))))),
                        React.createElement("div", { className: "col-lg-5" },
                            React.createElement("div", { className: "support-box" },
                                React.createElement("h3", null, "Request a service"),
                                React.createElement("p", null, "Tell us what your timepiece needs. This form is a front-end demonstration until an email or backend service is connected."),
                                React.createElement("form", { onSubmit: submitSupport },
                                    React.createElement("div", { className: "mb-3" },
                                        React.createElement("label", { className: "form-label", htmlFor: "supportName" }, "Your name"),
                                        React.createElement("input", { className: "form-control", id: "supportName", name: "name", required: true, placeholder: "Full name" })),
                                    React.createElement("div", { className: "mb-3" },
                                        React.createElement("label", { className: "form-label", htmlFor: "supportEmail" }, "Email address"),
                                        React.createElement("input", { className: "form-control", id: "supportEmail", name: "email", type: "email", required: true, placeholder: "you@example.com" })),
                                    React.createElement("div", { className: "mb-3" },
                                        React.createElement("label", { className: "form-label", htmlFor: "supportType" }, "What do you need?"),
                                        React.createElement("select", { className: "form-select", id: "supportType", required: true, defaultValue: "" },
                                            React.createElement("option", { value: "", disabled: true }, "Select a service"),
                                            React.createElement("option", null, "Repair enquiry"),
                                            React.createElement("option", null, "Appraisal enquiry"),
                                            React.createElement("option", null, "Product guidance"),
                                            React.createElement("option", null, "Other question"))),
                                    React.createElement("div", { className: "mb-3" },
                                        React.createElement("label", { className: "form-label", htmlFor: "supportDetails" }, "Details"),
                                        React.createElement("textarea", { className: "form-control", id: "supportDetails", required: true, placeholder: "Tell us a little about your watch and request" })),
                                    React.createElement("button", { className: "btn-gold w-100", type: "submit" },
                                        "Submit service request ",
                                        React.createElement("i", { className: "fa-solid fa-arrow-right" })),
                                    supportSent ? React.createElement("div", { className: "form-notice", role: "status" }, "Demo submitted successfully. Connect a backend to receive real requests.") : null)))))),
            React.createElement("section", { className: "gallery-section section-pad", id: "gallery" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "section-heading" },
                        React.createElement("span", { className: "eyebrow" }, "A closer look"),
                        React.createElement("h2", null, "Details worth a second look."),
                        React.createElement("p", null, "Explore a few highlights from the Alberto world. Select an image to view it larger.")),
                    React.createElement("div", { className: "gallery-grid" }, GALLERY_ITEMS.map((item) => (React.createElement("button", { className: "gallery-item", key: item.title, onClick: () => setLightbox(item), "aria-label": 'Open image: ' + item.title },
                        React.createElement("img", { src: item.image, alt: item.title, loading: "lazy" }),
                        React.createElement("span", null,
                            React.createElement("small", null, item.label),
                            item.title))))))),
            React.createElement("section", { className: "about-section section-pad", id: "about" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "row align-items-center g-5" },
                        React.createElement("div", { className: "col-lg-6" },
                            React.createElement("div", { className: "about-art" },
                                React.createElement("img", { src: "assets/images/hero-watch.svg", alt: "Alberto watch design detail", loading: "lazy" }),
                                React.createElement("div", { className: "about-art-badge" },
                                    React.createElement("div", null,
                                        React.createElement("strong", null, "A"),
                                        "Time, with intention")))),
                        React.createElement("div", { className: "col-lg-6" },
                            React.createElement("div", { className: "about-copy" },
                                React.createElement("span", { className: "eyebrow" }, "The Alberto point of view"),
                                React.createElement("h2", null, "More than a way to tell time."),
                                React.createElement("p", null, "Alberto Watch Company is presented as a full-service watch repair, appraisal and retail destination, bringing together a considered selection of luxury timepieces and everyday designs."),
                                React.createElement("p", null, "Our collection celebrates the details that make a watch personal: the movement within, the materials you touch and the feeling it brings to the moments you remember."),
                                React.createElement("div", { className: "about-points" },
                                    React.createElement("div", { className: "about-point" },
                                        React.createElement("i", { className: "fa-solid fa-check" }),
                                        React.createElement("span", null, "Curated watch and clock styles")),
                                    React.createElement("div", { className: "about-point" },
                                        React.createElement("i", { className: "fa-solid fa-check" }),
                                        React.createElement("span", null, "Repair and appraisal enquiries")),
                                    React.createElement("div", { className: "about-point" },
                                        React.createElement("i", { className: "fa-solid fa-check" }),
                                        React.createElement("span", null, "Classic and contemporary design")),
                                    React.createElement("div", { className: "about-point" },
                                        React.createElement("i", { className: "fa-solid fa-check" }),
                                        React.createElement("span", null, "Personal product guidance"))),
                                React.createElement("button", { className: "btn-gold", onClick: () => goTo('contact') },
                                    "Talk to our team ",
                                    React.createElement("i", { className: "fa-solid fa-arrow-right" }))))))),
            React.createElement("section", { className: "contact-section section-pad", id: "contact" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "section-heading" },
                        React.createElement("span", { className: "eyebrow" }, "Start a conversation"),
                        React.createElement("h2", null, "We would love to hear from you."),
                        React.createElement("p", null, "Ask about a timepiece, arrange a visit or tell us how we can help.")),
                    React.createElement("div", { className: "row g-0 shadow" },
                        React.createElement("div", { className: "col-lg-5" },
                            React.createElement("div", { className: "contact-panel h-100" },
                                React.createElement("span", { className: "eyebrow" }, "Alberto Watches"),
                                React.createElement("h3", null, "Every great watch has a story. Let\u2019s start yours."),
                                React.createElement("p", null, "Update the sample contact details below with the organisation\u2019s actual information before publishing this website."),
                                React.createElement("div", { className: "contact-detail" },
                                    React.createElement("i", { className: "fa-regular fa-envelope" }),
                                    React.createElement("span", null, BUSINESS.email)),
                                React.createElement("div", { className: "contact-detail" },
                                    React.createElement("i", { className: "fa-solid fa-phone" }),
                                    React.createElement("span", null, BUSINESS.phone)),
                                React.createElement("div", { className: "contact-detail" },
                                    React.createElement("i", { className: "fa-solid fa-location-dot" }),
                                    React.createElement("span", null, BUSINESS.address)),
                                React.createElement("div", { className: "footer-social" },
                                    React.createElement("a", { href: "#contact", "aria-label": "Instagram" },
                                        React.createElement("i", { className: "fa-brands fa-instagram" })),
                                    React.createElement("a", { href: "#contact", "aria-label": "Facebook" },
                                        React.createElement("i", { className: "fa-brands fa-facebook-f" })),
                                    React.createElement("a", { href: "#contact", "aria-label": "Pinterest" },
                                        React.createElement("i", { className: "fa-brands fa-pinterest-p" }))))),
                        React.createElement("div", { className: "col-lg-7" },
                            React.createElement("div", { className: "contact-form-panel h-100" },
                                React.createElement("h3", null, "Send an enquiry"),
                                React.createElement("form", { onSubmit: submitContact },
                                    React.createElement("div", { className: "row g-3" },
                                        React.createElement("div", { className: "col-md-6" },
                                            React.createElement("label", { className: "form-label", htmlFor: "contactName" }, "Your name"),
                                            React.createElement("input", { className: "form-control", id: "contactName", name: "name", required: true, placeholder: "Full name" })),
                                        React.createElement("div", { className: "col-md-6" },
                                            React.createElement("label", { className: "form-label", htmlFor: "contactEmail" }, "Email address"),
                                            React.createElement("input", { className: "form-control", id: "contactEmail", name: "email", type: "email", required: true, placeholder: "you@example.com" })),
                                        React.createElement("div", { className: "col-12" },
                                            React.createElement("label", { className: "form-label", htmlFor: "contactSubject" }, "Subject"),
                                            React.createElement("select", { className: "form-select", id: "contactSubject", required: true, defaultValue: "" },
                                                React.createElement("option", { value: "", disabled: true }, "Choose a topic"),
                                                React.createElement("option", null, "Product enquiry"),
                                                React.createElement("option", null, "Repair or appraisal"),
                                                React.createElement("option", null, "Store visit"),
                                                React.createElement("option", null, "General question"))),
                                        React.createElement("div", { className: "col-12" },
                                            React.createElement("label", { className: "form-label", htmlFor: "contactMessage" }, "Message"),
                                            React.createElement("textarea", { className: "form-control", id: "contactMessage", name: "message", required: true, value: contactMessage, onChange: (event) => { setContactMessage(event.target.value); setContactSent(false); }, placeholder: "How can we help you?" })),
                                        React.createElement("div", { className: "col-12" },
                                            React.createElement("button", { className: "btn-gold", type: "submit" },
                                                "Send enquiry ",
                                                React.createElement("i", { className: "fa-solid fa-paper-plane" })),
                                            contactSent ? React.createElement("div", { className: "form-notice", role: "status" }, "Thank you. This demo has validated your message, but it is not sent to a mailbox until a backend/email service is configured.") : null)))))))),
            React.createElement("section", { className: "sitemap-section", id: "sitemap" },
                React.createElement("div", { className: "container" },
                    React.createElement("div", { className: "row align-items-center g-3" },
                        React.createElement("div", { className: "col-lg-3" },
                            React.createElement("h2", { className: "sitemap-title" }, "Explore Alberto")),
                        React.createElement("div", { className: "col-lg-9" },
                            React.createElement("div", { className: "sitemap-links" }, NAV_ITEMS.map((item) => React.createElement("a", { key: item.id, href: '#' + item.id, "data-scroll": true }, item.label)))))))),
        React.createElement("footer", { className: "site-footer" },
            React.createElement("div", { className: "container" },
                React.createElement("div", { className: "row g-4 align-items-start" },
                    React.createElement("div", { className: "col-lg-6" },
                        React.createElement("div", { className: "footer-brand" },
                            "ALBERTO",
                            React.createElement("span", null, ".")),
                        React.createElement("p", null, "Time, crafted beautifully. A considered collection of watches and clocks for the moments that make time meaningful.")),
                    React.createElement("div", { className: "col-6 col-lg-3" },
                        React.createElement("div", { className: "text-gold small fw-bold text-uppercase", style: { letterSpacing: '.12em' } }, "Collections"),
                        React.createElement("div", { className: "d-flex flex-column gap-2 mt-3 small" },
                            React.createElement("a", { href: "#products", "data-scroll": true }, "Luxury watches"),
                            React.createElement("a", { href: "#products", "data-scroll": true }, "Vintage watches"),
                            React.createElement("a", { href: "#products", "data-scroll": true }, "Smart watches"),
                            React.createElement("a", { href: "#products", "data-scroll": true }, "Clocks"))),
                    React.createElement("div", { className: "col-6 col-lg-3" },
                        React.createElement("div", { className: "text-gold small fw-bold text-uppercase", style: { letterSpacing: '.12em' } }, "Need assistance?"),
                        React.createElement("div", { className: "d-flex flex-column gap-2 mt-3 small" },
                            React.createElement("a", { href: "#support", "data-scroll": true }, "Support & service"),
                            React.createElement("a", { href: "#store-locator", "data-scroll": true }, "Store locator"),
                            React.createElement("a", { href: "#contact", "data-scroll": true }, "Contact us"),
                            React.createElement("a", { href: "#about", "data-scroll": true }, "About Alberto")))),
                React.createElement("div", { className: "footer-bottom" },
                    React.createElement("span", null,
                        "\u00A9 ",
                        new Date().getFullYear(),
                        " Alberto Watches. Demonstration website for project use."),
                    React.createElement("span", null, "Designed with care \u00B7 Built for every screen")))),
        React.createElement("div", { className: "ticker-bar", "aria-label": "Current date, time and location ticker" },
            React.createElement("div", { className: "ticker-label" },
                React.createElement("i", { className: "fa-regular fa-clock" }),
                " Live ticker"),
            React.createElement("div", { className: "ticker-track" },
                React.createElement("div", { className: "ticker-content" },
                    React.createElement("div", { className: "ticker-sequence" },
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-calendar" }),
                            formattedDate),
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-clock" }),
                            formattedTime),
                        React.createElement("span", { className: "ticker-location" },
                            React.createElement("i", { className: "fa-solid fa-location-dot" }),
                            locationLabel),
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-gem" }),
                            "Alberto Watches \u00B7 Time, crafted beautifully")),
                    React.createElement("div", { className: "ticker-sequence", "aria-hidden": "true" },
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-calendar" }),
                            formattedDate),
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-clock" }),
                            formattedTime),
                        React.createElement("span", { className: "ticker-location" },
                            React.createElement("i", { className: "fa-solid fa-location-dot" }),
                            locationLabel),
                        React.createElement("span", null,
                            React.createElement("i", { className: "fa-regular fa-gem" }),
                            "Alberto Watches \u00B7 Time, crafted beautifully"))))),
        React.createElement("button", { className: 'back-top ' + (showBackTop ? 'show' : ''), onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }), "aria-label": "Back to top" },
            React.createElement("i", { className: "fa-solid fa-arrow-up" })),
        selectedProduct ? (React.createElement("div", { className: "modal-backdrop-custom", role: "presentation", onMouseDown: (event) => { if (event.target === event.currentTarget)
                setSelectedProduct(null); } },
            React.createElement("div", { className: "product-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "productModalTitle" },
                React.createElement("button", { className: "modal-close", onClick: () => setSelectedProduct(null), "aria-label": "Close product details" },
                    React.createElement("i", { className: "fa-solid fa-xmark" })),
                React.createElement("div", { className: "product-modal-image" },
                    React.createElement("img", { src: selectedProduct.image, alt: selectedProduct.name })),
                React.createElement("div", { className: "product-modal-copy" },
                    React.createElement("span", { className: "eyebrow" },
                        selectedProduct.category,
                        " \u00B7 ",
                        selectedProduct.id),
                    React.createElement("h2", { id: "productModalTitle" }, selectedProduct.name),
                    React.createElement("p", null, selectedProduct.description),
                    React.createElement("div", { className: "modal-price" }, money(selectedProduct.price, selectedProduct.currency)),
                    React.createElement("ul", { className: "modal-specs" },
                        React.createElement("li", null,
                            React.createElement("span", null, "Movement"),
                            React.createElement("strong", null, selectedProduct.movement)),
                        React.createElement("li", null,
                            React.createElement("span", null, "Case"),
                            React.createElement("strong", null, selectedProduct.case)),
                        React.createElement("li", null,
                            React.createElement("span", null, "Strap / style"),
                            React.createElement("strong", null, selectedProduct.strap)),
                        React.createElement("li", null,
                            React.createElement("span", null, "Water resistance"),
                            React.createElement("strong", null, selectedProduct.waterResistance))),
                    React.createElement("button", { className: "btn-gold", onClick: () => askAboutProduct(selectedProduct) },
                        "Enquire about this piece ",
                        React.createElement("i", { className: "fa-solid fa-arrow-right" })),
                    React.createElement("div", { className: "small text-secondary mt-3" }, "Sample catalogue item. Confirm specifications and pricing before sale."))))) : null,
        lightbox ? (React.createElement("div", { className: "modal-backdrop-custom", role: "presentation", onMouseDown: (event) => { if (event.target === event.currentTarget)
                setLightbox(null); } },
            React.createElement("div", { className: "lightbox-image", role: "dialog", "aria-modal": "true", "aria-label": lightbox.title },
                React.createElement("button", { className: "modal-close", onClick: () => setLightbox(null), "aria-label": "Close gallery image" },
                    React.createElement("i", { className: "fa-solid fa-xmark" })),
                React.createElement("img", { src: lightbox.image, alt: lightbox.title }),
                React.createElement("div", { className: "lightbox-caption" }, lightbox.title)))) : null));
}
const rootElement = document.getElementById('root');
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(React.createElement(App, null));
}
