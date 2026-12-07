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
  } catch (error) {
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
        if (!response.ok) throw new Error('Products file could not be loaded.');
        return response.json();
      })
      .then((data) => {
        if (alive) setProducts(data);
      })
      .catch(() => {
        if (alive) setLoadError('Products could not be loaded. Please run this project using Live Server or XAMPP, not by opening the file directly.');
      })
      .finally(() => {
        if (alive) setLoadingProducts(false);
      });
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    try {
      const key = 'albertoWatchesLocalVisits';
      const nextCount = Number(localStorage.getItem(key) || 0) + 1;
      localStorage.setItem(key, String(nextCount));
      setVisitorCount(nextCount);
    } catch (error) {
      setVisitorCount(1);
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setClockNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!window.jQuery) return undefined;
    const $ = window.jQuery;
    const handleAnchorClick = function (event) {
      const href = $(this).attr('href');
      if (!href || href.charAt(0) !== '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 105;
      $('html, body').stop().animate({ scrollTop: top }, 520);
      if (window.history && window.history.replaceState) window.history.replaceState(null, '', href);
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
        if (section && section.offsetTop <= marker) current = item.id;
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
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lon = position.coords.longitude.toFixed(4);
        setLocationLabel('Your coordinates: ' + lat + ', ' + lon);
        setLocationBusy(false);
      },
      (error) => {
        const message = error.code === 1 ? 'Location permission was not granted' : 'Location could not be determined';
        setLocationLabel(message);
        setLocationBusy(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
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

  return (
    <>
      <header className="site-header">
        <div className="container header-top">
          <a className="brand" href="#home" data-scroll aria-label="Alberto Watches home">
            <span className="brand-emblem">A</span>
            <span className="brand-copy">
              <span className="brand-name">ALBERTO</span>
              <span className="brand-tag">Watches & Timepieces</span>
            </span>
          </a>
          <div className="visitor-panel" title="This counter is stored in this browser only">
            <span className="visitor-icon"><i className="fa-regular fa-eye"></i></span>
            <div><span className="visitor-number">{visitorCount.toLocaleString()}</span>VISITS ON THIS DEVICE</div>
          </div>
        </div>
        <nav className="navbar navbar-expand-lg" aria-label="Main navigation">
          <div className="container">
            <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavigation" aria-controls="mainNavigation" aria-expanded="false" aria-label="Toggle navigation">
              <i className="fa-solid fa-bars"></i>
            </button>
            <div className="collapse navbar-collapse" id="mainNavigation">
              <div className="navbar-nav me-auto">
                {NAV_ITEMS.map((item) => (
                  <a key={item.id} className={'nav-link ' + (activeNav === item.id ? 'active' : '')} href={'#' + item.id} data-scroll>{item.label}</a>
                ))}
              </div>
              <a className="nav-cta" href="#products" data-scroll>Explore collection <i className="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="hero-kicker">Precision · Heritage · Distinction</div>
                <h1>Time, crafted <em>beautifully.</em></h1>
                <p>Discover considered timepieces where timeless design meets modern character. Find the piece that feels unmistakably yours.</p>
                <div className="hero-actions">
                  <button className="btn-gold" onClick={() => goTo('products')}>Discover the collection <i className="fa-solid fa-arrow-right"></i></button>
                  <a className="btn-outline-darkgold" href="#about" data-scroll>Our story</a>
                </div>
                <div className="hero-note"><span></span> A considered collection for every moment</div>
              </div>
              <div className="hero-art">
                <img src="assets/images/hero-watch.svg" alt="Illustrated Alberto luxury watch in gold and midnight tones" />
                <div className="hero-stamp">Designed around <strong>Time</strong> Since day one</div>
              </div>
            </div>
          </div>
        </section>

        <section className="signature-strip" aria-label="Alberto collection values">
          <div className="container signature-grid">
            <div className="signature-item"><span className="signature-icon"><i className="fa-solid fa-gem"></i></span><div><strong>Considered design</strong><small>Details worth noticing</small></div></div>
            <div className="signature-item"><span className="signature-icon"><i className="fa-regular fa-clock"></i></span><div><strong>Time-tested style</strong><small>Made to feel timeless</small></div></div>
            <div className="signature-item"><span className="signature-icon"><i className="fa-solid fa-hand-holding-heart"></i></span><div><strong>Personal service</strong><small>Here for every timepiece</small></div></div>
          </div>
        </section>

        <section className="category-section section-pad" aria-labelledby="category-title">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Find your signature</span>
              <h2 id="category-title">A collection for every kind of time</h2>
              <p>From enduring classics to connected companions, explore the styles that make every second feel personal.</p>
            </div>
            <div className="row g-3">
              {CATEGORIES.map((category) => (
                <div className="col-6 col-lg-3" key={category.name}>
                  <button className="category-card w-100 text-start" onClick={() => chooseCategory(category.name)} aria-label={'Explore ' + category.name + ' watches'}>
                    <img src={category.image} alt={category.name + ' collection'} />
                    <span className="category-info"><span>{category.kicker}</span><h3>{category.name}</h3><i className="fa-solid fa-arrow-right"></i></span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="products">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">The Alberto edit</span>
              <h2>Discover the collection</h2>
              <p>Explore each timepiece, compare its details and view the sample price list. Select a piece to see its full specifications.</p>
            </div>
            <div className="product-toolbar">
              <div className="filter-list" role="group" aria-label="Filter products by category">
                {categories.map((category) => (
                  <button key={category} className={'filter-btn ' + (activeFilter === category ? 'active' : '')} onClick={() => setActiveFilter(category)}>{category}</button>
                ))}
              </div>
              <label className="search-box"><i className="fa-solid fa-magnifying-glass"></i><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search watches" /></label>
            </div>
            {loadingProducts ? <div className="empty-state">Loading the collection…</div> : null}
            {loadError ? <div className="alert alert-warning" role="alert">{loadError}</div> : null}
            {!loadingProducts && !loadError && filteredProducts.length === 0 ? <div className="empty-state">No timepieces match your search. Try another category or keyword.</div> : null}
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-sm-6 col-lg-4" key={product.id}>
                  <article className="product-card">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} loading="lazy" />
                      {product.tag ? <span className="product-tag">{product.tag}</span> : null}
                    </div>
                    <div className="product-body">
                      <div className="product-category">{product.category} · {product.id}</div>
                      <h3>{product.name}</h3>
                      <div className="product-meta">
                        <div className="product-price"><small>Sample price</small>{money(product.price, product.currency)}</div>
                        <button className="product-details-btn" onClick={() => setSelectedProduct(product)}>View details <i className="fa-solid fa-arrow-right"></i></button>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
            <div className="price-toggle-wrap">
              <button className="btn-quiet" onClick={() => setShowPriceList(!showPriceList)}>
                {showPriceList ? 'Hide full price list' : 'View full price list'} <i className={'fa-solid ' + (showPriceList ? 'fa-chevron-up' : 'fa-chevron-down')}></i>
              </button>
            </div>
            {showPriceList ? (
              <div className="price-list-panel">
                <div className="d-flex justify-content-between align-items-start flex-wrap gap-2"><h3>Alberto price list</h3><span className="text-secondary small">Illustrative sample prices · USD</span></div>
                <div className="table-responsive">
                  <table className="table table-hover price-table">
                    <thead><tr><th>Code</th><th>Timepiece</th><th>Collection</th><th className="text-end">Price</th></tr></thead>
                    <tbody>{products.map((product) => <tr key={product.id}><td>{product.id}</td><td>{product.name}</td><td>{product.category}</td><td className="text-end fw-bold">{money(product.price, product.currency)}</td></tr>)}</tbody>
                  </table>
                </div>
                <small className="text-secondary">These are demonstration prices only. Update them in assets/data/products.json before using the website commercially.</small>
              </div>
            ) : null}
          </div>
        </section>

        <section className="technology-section section-pad" id="technology">
          <div className="container position-relative">
            <div className="section-heading">
              <span className="eyebrow">Inside every second</span>
              <h2>Technology with a purpose</h2>
              <p>Different movements serve different lives. Get to know the ideas and engineering behind the timepieces.</p>
            </div>
            <div className="row g-3">
              {TECHNOLOGIES.map((tech) => (
                <div className="col-sm-6 col-lg-3" key={tech.title}>
                  <article className="tech-card"><span className="tech-icon"><i className={tech.icon}></i></span><h3>{tech.title}</h3><p>{tech.text}</p></article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="store-section section-pad" id="store-locator">
          <div className="container">
            <div className="store-card">
              <div className="store-copy">
                <span className="eyebrow">Visit Alberto</span>
                <h2>See the details up close.</h2>
                <p>Some things are best experienced in person. Visit our showroom to explore finishes, compare sizes and find the timepiece that feels right.</p>
                <div className="store-line"><i className="fa-solid fa-location-dot"></i><span>{BUSINESS.address}</span></div>
                <div className="store-line"><i className="fa-regular fa-clock"></i><span>Showroom hours: Add your opening days and times</span></div>
                <button className="btn-gold mt-4" onClick={locateMe} disabled={locationBusy}>{locationBusy ? 'Locating…' : 'Share my location'} <i className="fa-solid fa-location-crosshairs"></i></button>
                <div className="locator-status" aria-live="polite">{locationLabel}</div>
                <small className="text-secondary">Your browser will ask permission before sharing your location. Coordinates stay on this page.</small>
              </div>
              <div className="store-map" aria-label="Decorative store locator map placeholder">
                <div className="map-grid"></div><div className="map-ring"></div><div className="map-pin"><i className="fa-solid fa-location-dot"></i></div>
                <div className="map-caption">Alberto showroom · Add the real address before launch</div>
              </div>
            </div>
          </div>
        </section>

        <section className="support-section section-pad" id="support">
          <div className="container">
            <div className="support-intro">
              <span className="eyebrow">Here when you need us</span>
              <h2>Care for the moments that matter.</h2>
              <p>Find quick answers or send a service enquiry. A timepiece is made to be with you for years; thoughtful care helps it stay that way.</p>
            </div>
            <div className="row g-4 align-items-stretch">
              <div className="col-lg-7">
                <div className="accordion" id="supportFaq">
                  {FAQS.map((faq, index) => (
                    <div className="accordion-item" key={faq.q}>
                      <h3 className="accordion-header" id={'faqHeading' + index}>
                        <button className={'accordion-button ' + (index === 0 ? '' : 'collapsed')} type="button" data-bs-toggle="collapse" data-bs-target={'#faqCollapse' + index} aria-expanded={index === 0 ? 'true' : 'false'} aria-controls={'faqCollapse' + index}>{faq.q}</button>
                      </h3>
                      <div id={'faqCollapse' + index} className={'accordion-collapse collapse ' + (index === 0 ? 'show' : '')} aria-labelledby={'faqHeading' + index} data-bs-parent="#supportFaq"><div className="accordion-body">{faq.a}</div></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-5">
                <div className="support-box">
                  <h3>Request a service</h3>
                  <p>Tell us what your timepiece needs. This form is a front-end demonstration until an email or backend service is connected.</p>
                  <form onSubmit={submitSupport}>
                    <div className="mb-3"><label className="form-label" htmlFor="supportName">Your name</label><input className="form-control" id="supportName" name="name" required placeholder="Full name" /></div>
                    <div className="mb-3"><label className="form-label" htmlFor="supportEmail">Email address</label><input className="form-control" id="supportEmail" name="email" type="email" required placeholder="you@example.com" /></div>
                    <div className="mb-3"><label className="form-label" htmlFor="supportType">What do you need?</label><select className="form-select" id="supportType" required defaultValue=""><option value="" disabled>Select a service</option><option>Repair enquiry</option><option>Appraisal enquiry</option><option>Product guidance</option><option>Other question</option></select></div>
                    <div className="mb-3"><label className="form-label" htmlFor="supportDetails">Details</label><textarea className="form-control" id="supportDetails" required placeholder="Tell us a little about your watch and request"></textarea></div>
                    <button className="btn-gold w-100" type="submit">Submit service request <i className="fa-solid fa-arrow-right"></i></button>
                    {supportSent ? <div className="form-notice" role="status">Demo submitted successfully. Connect a backend to receive real requests.</div> : null}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">A closer look</span>
              <h2>Details worth a second look.</h2>
              <p>Explore a few highlights from the Alberto world. Select an image to view it larger.</p>
            </div>
            <div className="gallery-grid">
              {GALLERY_ITEMS.map((item) => (
                <button className="gallery-item" key={item.title} onClick={() => setLightbox(item)} aria-label={'Open image: ' + item.title}>
                  <img src={item.image} alt={item.title} loading="lazy" /><span><small>{item.label}</small>{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <div className="about-art"><img src="assets/images/hero-watch.svg" alt="Alberto watch design detail" loading="lazy" /><div className="about-art-badge"><div><strong>A</strong>Time, with intention</div></div></div>
              </div>
              <div className="col-lg-6">
                <div className="about-copy">
                  <span className="eyebrow">The Alberto point of view</span>
                  <h2>More than a way to tell time.</h2>
                  <p>Alberto Watch Company is presented as a full-service watch repair, appraisal and retail destination, bringing together a considered selection of luxury timepieces and everyday designs.</p>
                  <p>Our collection celebrates the details that make a watch personal: the movement within, the materials you touch and the feeling it brings to the moments you remember.</p>
                  <div className="about-points">
                    <div className="about-point"><i className="fa-solid fa-check"></i><span>Curated watch and clock styles</span></div>
                    <div className="about-point"><i className="fa-solid fa-check"></i><span>Repair and appraisal enquiries</span></div>
                    <div className="about-point"><i className="fa-solid fa-check"></i><span>Classic and contemporary design</span></div>
                    <div className="about-point"><i className="fa-solid fa-check"></i><span>Personal product guidance</span></div>
                  </div>
                  <button className="btn-gold" onClick={() => goTo('contact')}>Talk to our team <i className="fa-solid fa-arrow-right"></i></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Start a conversation</span>
              <h2>We would love to hear from you.</h2>
              <p>Ask about a timepiece, arrange a visit or tell us how we can help.</p>
            </div>
            <div className="row g-0 shadow">
              <div className="col-lg-5">
                <div className="contact-panel h-100">
                  <span className="eyebrow">Alberto Watches</span>
                  <h3>Every great watch has a story. Let’s start yours.</h3>
                  <p>Update the sample contact details below with the organisation’s actual information before publishing this website.</p>
                  <div className="contact-detail"><i className="fa-regular fa-envelope"></i><span>{BUSINESS.email}</span></div>
                  <div className="contact-detail"><i className="fa-solid fa-phone"></i><span>{BUSINESS.phone}</span></div>
                  <div className="contact-detail"><i className="fa-solid fa-location-dot"></i><span>{BUSINESS.address}</span></div>
                  <div className="footer-social"><a href="#contact" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a><a href="#contact" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a><a href="#contact" aria-label="Pinterest"><i className="fa-brands fa-pinterest-p"></i></a></div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="contact-form-panel h-100">
                  <h3>Send an enquiry</h3>
                  <form onSubmit={submitContact}>
                    <div className="row g-3">
                      <div className="col-md-6"><label className="form-label" htmlFor="contactName">Your name</label><input className="form-control" id="contactName" name="name" required placeholder="Full name" /></div>
                      <div className="col-md-6"><label className="form-label" htmlFor="contactEmail">Email address</label><input className="form-control" id="contactEmail" name="email" type="email" required placeholder="you@example.com" /></div>
                      <div className="col-12"><label className="form-label" htmlFor="contactSubject">Subject</label><select className="form-select" id="contactSubject" required defaultValue=""><option value="" disabled>Choose a topic</option><option>Product enquiry</option><option>Repair or appraisal</option><option>Store visit</option><option>General question</option></select></div>
                      <div className="col-12"><label className="form-label" htmlFor="contactMessage">Message</label><textarea className="form-control" id="contactMessage" name="message" required value={contactMessage} onChange={(event) => { setContactMessage(event.target.value); setContactSent(false); }} placeholder="How can we help you?" /></div>
                      <div className="col-12"><button className="btn-gold" type="submit">Send enquiry <i className="fa-solid fa-paper-plane"></i></button>{contactSent ? <div className="form-notice" role="status">Thank you. This demo has validated your message, but it is not sent to a mailbox until a backend/email service is configured.</div> : null}</div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sitemap-section" id="sitemap">
          <div className="container">
            <div className="row align-items-center g-3">
              <div className="col-lg-3"><h2 className="sitemap-title">Explore Alberto</h2></div>
              <div className="col-lg-9"><div className="sitemap-links">{NAV_ITEMS.map((item) => <a key={item.id} href={'#' + item.id} data-scroll>{item.label}</a>)}</div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-6"><div className="footer-brand">ALBERTO<span>.</span></div><p>Time, crafted beautifully. A considered collection of watches and clocks for the moments that make time meaningful.</p></div>
            <div className="col-6 col-lg-3"><div className="text-gold small fw-bold text-uppercase" style={{letterSpacing: '.12em'}}>Collections</div><div className="d-flex flex-column gap-2 mt-3 small"><a href="#products" data-scroll>Luxury watches</a><a href="#products" data-scroll>Vintage watches</a><a href="#products" data-scroll>Smart watches</a><a href="#products" data-scroll>Clocks</a></div></div>
            <div className="col-6 col-lg-3"><div className="text-gold small fw-bold text-uppercase" style={{letterSpacing: '.12em'}}>Need assistance?</div><div className="d-flex flex-column gap-2 mt-3 small"><a href="#support" data-scroll>Support & service</a><a href="#store-locator" data-scroll>Store locator</a><a href="#contact" data-scroll>Contact us</a><a href="#about" data-scroll>About Alberto</a></div></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} Alberto Watches. Demonstration website for project use.</span><span>Designed with care · Built for every screen</span></div>
        </div>
      </footer>

      <div className="ticker-bar" aria-label="Current date, time and location ticker">
        <div className="ticker-label"><i className="fa-regular fa-clock"></i> Live ticker</div>
        <div className="ticker-track"><div className="ticker-content">
          <div className="ticker-sequence">
            <span><i className="fa-regular fa-calendar"></i>{formattedDate}</span>
            <span><i className="fa-regular fa-clock"></i>{formattedTime}</span>
            <span className="ticker-location"><i className="fa-solid fa-location-dot"></i>{locationLabel}</span>
            <span><i className="fa-regular fa-gem"></i>Alberto Watches · Time, crafted beautifully</span>
          </div>
          <div className="ticker-sequence" aria-hidden="true">
            <span><i className="fa-regular fa-calendar"></i>{formattedDate}</span>
            <span><i className="fa-regular fa-clock"></i>{formattedTime}</span>
            <span className="ticker-location"><i className="fa-solid fa-location-dot"></i>{locationLabel}</span>
            <span><i className="fa-regular fa-gem"></i>Alberto Watches · Time, crafted beautifully</span>
          </div>
        </div></div>
      </div>

      <button className={'back-top ' + (showBackTop ? 'show' : '')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><i className="fa-solid fa-arrow-up"></i></button>

      {selectedProduct ? (
        <div className="modal-backdrop-custom" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}>
          <div className="product-modal" role="dialog" aria-modal="true" aria-labelledby="productModalTitle">
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close product details"><i className="fa-solid fa-xmark"></i></button>
            <div className="product-modal-image"><img src={selectedProduct.image} alt={selectedProduct.name} /></div>
            <div className="product-modal-copy">
              <span className="eyebrow">{selectedProduct.category} · {selectedProduct.id}</span>
              <h2 id="productModalTitle">{selectedProduct.name}</h2>
              <p>{selectedProduct.description}</p>
              <div className="modal-price">{money(selectedProduct.price, selectedProduct.currency)}</div>
              <ul className="modal-specs">
                <li><span>Movement</span><strong>{selectedProduct.movement}</strong></li>
                <li><span>Case</span><strong>{selectedProduct.case}</strong></li>
                <li><span>Strap / style</span><strong>{selectedProduct.strap}</strong></li>
                <li><span>Water resistance</span><strong>{selectedProduct.waterResistance}</strong></li>
              </ul>
              <button className="btn-gold" onClick={() => askAboutProduct(selectedProduct)}>Enquire about this piece <i className="fa-solid fa-arrow-right"></i></button>
              <div className="small text-secondary mt-3">Sample catalogue item. Confirm specifications and pricing before sale.</div>
            </div>
          </div>
        </div>
      ) : null}

      {lightbox ? (
        <div className="modal-backdrop-custom" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLightbox(null); }}>
          <div className="lightbox-image" role="dialog" aria-modal="true" aria-label={lightbox.title}>
            <button className="modal-close" onClick={() => setLightbox(null)} aria-label="Close gallery image"><i className="fa-solid fa-xmark"></i></button>
            <img src={lightbox.image} alt={lightbox.title} /><div className="lightbox-caption">{lightbox.title}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(<App />);
}
