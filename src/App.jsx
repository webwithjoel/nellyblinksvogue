import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Camera,
  Gift,
  MapPin,
  Menu,
  MessageCircle,
  PackageCheck,
  Pause,
  Play,
  Search,
  Share2,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { business } from './data/business.js';
import { categories } from './data/categories.js';
import { aboutCopy, reviewsCopy } from './data/copy.js';
import {
  getGiftBudgetHint,
  giftBudgetSuggestions,
  giftDeliveryCities,
  giftOccasions,
  giftRecipients,
  giftStyles,
  giftTypes,
} from './data/giftOptions.js';
import { featuredProductIds, formatNaira, products } from './data/products.js';
import { reviews } from './data/reviews.js';
import { createWhatsAppUrl, loadFormData, saveFormData } from './utils/whatsapp.js';
import ProductModal from './components/product/ProductModal.jsx';
import TierTable from './components/product/TierTable.jsx';
import CartProvider from './context/CartContext.jsx';
import useCart from './context/useCart.js';
import CartDrawer from './components/cart/CartDrawer.jsx';
import useDialogFocus from './hooks/useDialogFocus.js';

const whatsappUrl = `https://wa.me/${business.whatsappNumber}`;

function AnnouncementBar() {
  return (
    <div className="announcement">
      Same day or 2 days delivery <span aria-hidden="true">·</span> Payment before delivery{' '}
      <span aria-hidden="true">·</span> Open 24 hours
    </div>
  );
}

function Header({ cartCount, onCartOpen, onWholesaleNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const menuRef = useDialogFocus({ open: menuOpen, onClose: closeMenu });

  return (
    <>
      <header className="site-header">
        <button
          className="icon-button"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <a className="wordmark" href="#home" aria-label="NellyBlinksVogue home">
          <img src="/images/logo-mark.png" alt="" />
          <span>NellyBlinksVogue</span>
        </a>
        <button
          className="icon-button cart-button"
          type="button"
          aria-label={`Shopping cart, ${cartCount} items`}
          onClick={onCartOpen}
        >
          <ShoppingBag size={21} />
          <span className="cart-count" aria-label={`${cartCount} items`}>{cartCount}</span>
        </button>
      </header>
      {menuOpen && (
        <div className="menu-backdrop" onClick={closeMenu}>
          <nav
            ref={menuRef}
            className="mobile-menu"
            aria-label="Main navigation"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="menu-heading">
              <span>Explore</span>
              <button type="button" className="icon-button" aria-label="Close menu" onClick={closeMenu}>
                <X size={21} />
              </button>
            </div>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#shop" onClick={closeMenu}>Shop Categories</a>
            <a href="#gift-finder" onClick={closeMenu}>Gift Finder</a>
            <a href="#search" onClick={closeMenu}>Search</a>
            <a href="#featured" onClick={closeMenu}>Featured</a>
            <a href="#shop" onClick={() => { closeMenu(); onWholesaleNavigate(); }}>Wholesale</a>
            <a href="#reviews" onClick={closeMenu}>Reviews</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <div className="menu-socials">
              <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Camera size={19} />
              </a>
              <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Share2 size={19} />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle size={19} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-inner">
        <div className="hero-media">
          <div className="hero-arch">
            <img
              src="/images/set-filigree-gold.jpg"
              alt="Gold filigree jewelry set with necklace, earrings, ring and cuff"
            />
          </div>
          <div className="hero-watch">
            <img src="/images/watch-dragon-gold.jpg" alt="Gold wristwatch with a blue dial" />
          </div>
          <span className="hero-sparkle sparkle-one" aria-hidden="true">✦</span>
          <span className="hero-sparkle sparkle-two" aria-hidden="true">✧</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">{business.descriptor}</p>
          <h1>Luxury That <em>Speaks</em> Elegance</h1>
          <p className="hero-description">
            Jewelry, watches and outfits chosen to make every moment feel special. Retail and
            wholesale, delivered to your door.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="#shop">
              Shop Jewelry <ArrowRight size={17} />
            </a>
            <a className="button button-outline" href="#gift-finder">
              Plan a Gift
            </a>
          </div>
          <a className="scroll-cue" href="#shop">
            Discover more <ArrowDown size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onChoose }) {
  const badge = product.wholesale ? 'Wholesale' : product.clothingBadge;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <button
          className="product-image-button"
          type="button"
          aria-label={`View options for ${product.title}`}
          onClick={() => onChoose(product)}
        >
          <img
            className="product-image"
            src={`/images/${product.image}`}
            alt=""
            loading="lazy"
            style={{ objectPosition: product.category === 'Clothing' ? 'top' : 'center' }}
          />
        </button>
        {badge && (
          <span className={`product-badge ${product.wholesale ? 'badge-wholesale' : product.clothingBadge === 'Made to Order' ? 'badge-made' : 'badge-ready'}`}>
            {badge}
          </span>
        )}
      </div>
      <div className="product-card-copy">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-card-bottom">
          <span className="product-price">
            {product.wholesale ? `From ${formatNaira(product.tiers[0].price)} / piece` : formatNaira(product.price)}
          </span>
          <button type="button" className="add-button" aria-label={`Choose options for ${product.title}`} onClick={() => onChoose(product)}>
            Add to Cart <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

function WholesalePanel() {
  const requestUrl = createWhatsAppUrl(
    business.whatsappNumber,
    'Hello NellyBlinksVogue, please send me the full wholesale product list. Thank you!',
  );
  const wholesaleProducts = products.filter((product) => product.wholesale);

  return (
    <div className="wholesale-content" id="wholesale">
      <div className="wholesale-intro">
        <span className="section-eyebrow">RETAIL & WHOLESALE</span>
        <h3>Buying in bulk?</h3>
        <p>Wholesale pricing starts from 6 pieces. The more you buy, the lower the price per piece.</p>
      </div>
      <div className="wholesale-grid">
        {wholesaleProducts.map((product) => (
          <article className="wholesale-product" key={product.id}>
            <img src={`/images/${product.image}`} alt={product.title} loading="lazy" />
            <div className="wholesale-product-copy">
              <span className="product-badge badge-wholesale">Wholesale</span>
              <h4>{product.title}</h4>
              <p>{product.description}</p>
              <TierTable product={product} />
              <p className="retail-reference">
                Retail price <s>{formatNaira(product.retailPrice)}</s> per piece
              </p>
            </div>
          </article>
        ))}
      </div>
      <a className="button whatsapp-button" href={requestUrl} target="_blank" rel="noreferrer">
        <MessageCircle size={18} /> Request Full Wholesale List on WhatsApp
      </a>
    </div>
  );
}

function CategoryPanel({ category, onClose, onChoose }) {
  const categoryProducts = products.filter((product) => product.category === category.name);
  return (
    <section className="category-panel" aria-live="polite">
      <div className="panel-heading">
        <button className="back-button" type="button" onClick={onClose}>
          <ArrowLeft size={17} /> All categories
        </button>
        <h2>{category.name}</h2>
        {category.name !== 'Wholesale' && <p>{categoryProducts.length} thoughtfully chosen pieces</p>}
      </div>
      {category.name === 'Wholesale' ? (
        <WholesalePanel />
      ) : (
        <div className="product-grid">
          {categoryProducts.map((product) => <ProductCard key={product.id} product={product} onChoose={onChoose} />)}
        </div>
      )}
    </section>
  );
}

function Categories({ onChoose, selectedCategory, onSelectCategory }) {
  const selected = categories.find((category) => category.name === selectedCategory);

  return (
    <section className="section categories-section" id="shop">
      <div className="section-heading">
        <span className="section-eyebrow">A LITTLE SOMETHING FOR EVERY MOMENT</span>
        <h2>Shop by Category</h2>
        <p>Find the piece that finishes your look.</p>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <button
            className="category-card"
            type="button"
            key={category.name}
            style={{ backgroundImage: `linear-gradient(0deg, rgb(28 23 18 / 78%), rgb(28 23 18 / 5%) 75%), url("/images/${category.image}")` }}
            onClick={() => onSelectCategory(category.name)}
            aria-label={`Browse ${category.name}`}
          >
            <span className="category-copy">
              {category.tag && <span className="category-tag">{category.tag}</span>}
              <span className="category-name">{category.name}</span>
              <span className="category-count">{category.itemCount} pieces</span>
            </span>
            <span className="category-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
          </button>
        ))}
      </div>
      {selected && <CategoryPanel category={selected} onClose={() => onSelectCategory(null)} onChoose={onChoose} />}
    </section>
  );
}

function GiftFinderSection({ onOpen }) {
  return (
    <section className="gift-section" id="gift-finder">
      <div className="gift-section-inner">
        <div className="gift-section-media">
          <img src="/images/ring-rose-gold-solitaire.jpg" alt="Rose gold solitaire ring in a gift box" loading="lazy" />
          <span className="gift-image-seal"><Gift size={22} /></span>
        </div>
        <div className="gift-section-copy">
          <span className="section-eyebrow">GIFTS</span>
          <h2>Creating Memories, One Thoughtful Gift at a Time</h2>
          <p>
            Tell us who it is for, the occasion and your budget. We will curate the perfect pieces,
            wrap them beautifully and deliver them.
          </p>
          <ul className="gift-points">
            <li><Sparkles size={17} /> Meaningful gifts</li>
            <li><PackageCheck size={17} /> Beautifully wrapped</li>
            <li><Gift size={17} /> Delivered to their door</li>
          </ul>
          <button className="button button-dark" type="button" onClick={onOpen}>Plan a Gift</button>
        </div>
      </div>
    </section>
  );
}

function GiftModal({ onClose }) {
  const [form, setForm] = useState(() => loadFormData('nbv-gift-form') || {
    who: '',
    occasion: '',
    type: 'Surprise me',
    budget: '',
    style: [],
    date: '',
    city: '',
    note: '',
    packaging: false,
    name: '',
    phone: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useDialogFocus({ open: true, onClose });

  const updateForm = (field, value) => {
    const updated = { ...form, [field]: value };
    setForm(updated);
    saveFormData('nbv-gift-form', updated);
  };

  const toggleStyle = (style) => {
    const styles = form.style.includes(style)
      ? form.style.filter((item) => item !== style)
      : [...form.style, style];
    updateForm('style', styles);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      'Hello NellyBlinksVogue 👋',
      'I would like help choosing a gift.',
      '',
      `*Name:* ${form.name}`,
      `*Phone:* ${form.phone}`,
      `*Gift for:* ${form.who}`,
      `*Occasion:* ${form.occasion}`,
      `*Type of gift:* ${form.type || 'Not specified'}`,
      `*Budget:* ${formatNaira(Number(form.budget))}`,
      `*Style:* ${form.style.length ? form.style.join(', ') : 'Not specified'}`,
      `*Date needed:* ${form.date || 'Not specified'}`,
      `*Delivery:* ${form.city}`,
      `Luxury gift packaging: ${form.packaging ? 'Yes' : 'No'}`,
      '',
      `Gift note: ${form.note || 'None'}`,
      '',
      'Please suggest options within my budget. Thank you!',
    ].join('\n');

    saveFormData('nbv-gift-form', form);
    window.open(createWhatsAppUrl(business.whatsappNumber, message), '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section ref={dialogRef} className="gift-modal" role="dialog" aria-modal="true" aria-labelledby="gift-modal-title">
        <div className="gift-modal-header">
          <div>
            <span className="section-eyebrow">A THOUGHTFUL SURPRISE</span>
            <h2 id="gift-modal-title">Plan a Gift</h2>
          </div>
          <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close gift form">
            <X size={21} />
          </button>
        </div>
        {submitted ? (
          <div className="gift-thank-you" role="status">
            <span className="thank-you-icon"><Check size={24} /></span>
            <h3>Thank you for thinking of us.</h3>
            <p>We have your gift request. Send the message in WhatsApp and we will reply with curated options.</p>
            <button type="button" className="button button-dark" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form className="gift-form" onSubmit={handleSubmit}>
            <label>
              Who is the gift for? <span className="required-mark">*</span>
              <select required value={form.who} onChange={(event) => updateForm('who', event.target.value)}>
                <option value="">Choose someone</option>
                {giftRecipients.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Occasion <span className="required-mark">*</span>
              <select required value={form.occasion} onChange={(event) => updateForm('occasion', event.target.value)}>
                <option value="">Choose an occasion</option>
                {giftOccasions.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Type of gift
              <select value={form.type} onChange={(event) => updateForm('type', event.target.value)}>
                {giftTypes.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>
              Budget (₦) <span className="required-mark">*</span>
              <span className="budget-input">
                <span>₦</span>
                <input
                  type="number"
                  min="2000"
                  step="500"
                  required
                  value={form.budget}
                  onChange={(event) => updateForm('budget', event.target.value)}
                  placeholder="At least 2,000"
                />
              </span>
              {getGiftBudgetHint(form.budget) && <small className="form-hint">{getGiftBudgetHint(form.budget)}</small>}
            </label>
            <div className="form-field">
              <span className="field-label">Quick budget</span>
              <div className="chip-row">
                {giftBudgetSuggestions.map((amount) => (
                  <button
                    className={`choice-chip ${Number(form.budget) === amount ? 'is-selected' : ''}`}
                    type="button"
                    key={amount}
                    onClick={() => updateForm('budget', String(amount))}
                  >
                    {formatNaira(amount)}
                  </button>
                ))}
              </div>
            </div>
            <fieldset className="form-field style-field">
              <legend>Their style <span className="optional-label">Optional</span></legend>
              <div className="chip-row">
                {giftStyles.map((style) => (
                  <button
                    className={`choice-chip ${form.style.includes(style) ? 'is-selected' : ''}`}
                    type="button"
                    key={style}
                    aria-pressed={form.style.includes(style)}
                    onClick={() => toggleStyle(style)}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </fieldset>
            <label>
              Date needed
              <input type="date" value={form.date} onChange={(event) => updateForm('date', event.target.value)} />
            </label>
            <label>
              Delivery city
              <select value={form.city} onChange={(event) => updateForm('city', event.target.value)}>
                <option value="">Choose a delivery location</option>
                {giftDeliveryCities.map((city) => <option key={city}>{city}</option>)}
              </select>
            </label>
            <label className="form-full">
              Add a gift note <span className="optional-label">Optional</span>
              <textarea rows="3" value={form.note} onChange={(event) => updateForm('note', event.target.value)} placeholder="We will write it on a card" />
            </label>
            <label className="checkbox-field form-full">
              <input type="checkbox" checked={form.packaging} onChange={(event) => updateForm('packaging', event.target.checked)} />
              <span>Luxury gift packaging <small>+{formatNaira(1500)} (informational)</small></span>
            </label>
            <label>
              Your name <span className="required-mark">*</span>
              <input required autoComplete="name" value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Your name" />
            </label>
            <label>
              WhatsApp number <span className="required-mark">*</span>
              <input required type="tel" autoComplete="tel" value={form.phone} onChange={(event) => updateForm('phone', event.target.value)} placeholder="+234" />
            </label>
            <button className="button whatsapp-button gift-submit form-full" type="submit">
              <MessageCircle size={18} /> Send My Gift Request on WhatsApp
            </button>
          </form>
        )}
      </section>
    </div>
  );
}

function SearchSection({ onChoose }) {
  const [query, setQuery] = useState('');
  const searchResults = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return [];
    return products.filter((product) => [
      product.title,
      product.description,
      product.category,
      ...product.tags,
      ...(product.clothingBadge ? [product.clothingBadge] : []),
      ...(product.wholesale ? ['wholesale'] : []),
    ].join(' ').toLocaleLowerCase().includes(needle));
  }, [query]);

  return (
    <section className="section search-section" id="search">
      <div className="section-heading">
        <span className="section-eyebrow">A PIECE THAT FEELS LIKE YOU</span>
        <h2>Find Your Piece</h2>
      </div>
      <div className="search-control">
        <Search size={20} aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search rings, watches, dresses…"
          aria-label="Search products"
        />
        {query && (
          <button type="button" className="clear-search" onClick={() => setQuery('')}>Clear</button>
        )}
      </div>
      {query.trim() && (
        <div className="search-results" aria-live="polite">
          <p className="results-count">{searchResults.length} {searchResults.length === 1 ? 'piece' : 'pieces'} found</p>
          {searchResults.length ? (
            <div className="product-grid">
              {searchResults.map((product) => <ProductCard key={product.id} product={product} onChoose={onChoose} />)}
            </div>
          ) : (
            <div className="no-results">
              <p>No pieces found for “{query}”. Try a different search or ask us on WhatsApp.</p>
              <a href={createWhatsAppUrl(business.whatsappNumber, `Hello NellyBlinksVogue, I am looking for: ${query}`)} target="_blank" rel="noreferrer">
                Message us on WhatsApp <ArrowRight size={16} />
              </a>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function Featured({ onChoose }) {
  const featuredProducts = featuredProductIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <section className="section featured-section" id="featured">
      <div className="section-heading">
        <span className="section-eyebrow">SELECTED WITH LOVE</span>
        <h2>New & Loved</h2>
        <p>Real prices, ordered in a few taps.</p>
        <small className="samples-note">Some prices are samples.</small>
      </div>
      <div className="product-grid">
        {featuredProducts.map((product) => <ProductCard key={product.id} product={product} onChoose={onChoose} />)}
      </div>
    </section>
  );
}

function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );
  const touchStartX = useRef(null);
  const activeReview = reviews[activeIndex];

  useEffect(() => {
    if (paused) return undefined;
    const timerId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 5000);

    return () => window.clearInterval(timerId);
  }, [paused]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + reviews.length) % reviews.length);
  };
  const showNext = () => {
    setActiveIndex((index) => (index + 1) % reviews.length);
  };

  return (
    <section className="section reviews-section" id="reviews">
      <div className="section-heading">
        <span className="section-eyebrow">KIND WORDS, KEPT CLOSE</span>
        <h2>{reviewsCopy.heading}</h2>
        <p>{reviewsCopy.description}</p>
      </div>
      <div
        className="reviews-carousel"
        role="region"
        aria-roledescription="carousel"
        aria-label={reviewsCopy.heading}
        onTouchStart={(event) => {
          touchStartX.current = event.changedTouches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const difference = event.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(difference) >= 50) {
            if (difference > 0) showPrevious();
            else showNext();
          }
        }}
      >
        <button
          className="carousel-arrow carousel-previous"
          type="button"
          onClick={showPrevious}
          aria-label="Previous customer review"
        >
          <ChevronLeft size={21} />
        </button>
        <figure className="review-card" aria-live={paused ? 'polite' : 'off'}>
          <img
            src={`/images/${activeReview.image}`}
            alt={activeReview.alt}
            key={activeReview.image}
          />
          <figcaption>{reviewsCopy.caption}</figcaption>
        </figure>
        <button
          className="carousel-arrow carousel-next"
          type="button"
          onClick={showNext}
          aria-label="Next customer review"
        >
          <ChevronRight size={21} />
        </button>
      </div>
      <div className="carousel-controls">
        <div className="carousel-dots" aria-label="Choose a customer review">
          {reviews.map((review, index) => (
            <button
              className={`carousel-dot ${index === activeIndex ? 'is-active' : ''}`}
              type="button"
              key={review.image}
              aria-label={`Show review ${index + 1} of ${reviews.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="carousel-toggle"
          aria-label={paused ? 'Play customer reviews' : 'Pause customer reviews'}
          aria-pressed={paused}
          onClick={() => setPaused((wasPaused) => !wasPaused)}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>
    </section>
  );
}

function About() {
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;

  return (
    <section className="about-section" id="about">
      <div className="about-inner">
        <div className="about-portrait">
          <img src="/images/owner-portrait.jpg" alt="NellyBlinksVogue founder wearing a navy floral outfit" loading="lazy" />
          <span className="portrait-ring" aria-hidden="true" />
        </div>
        <div className="about-copy">
          <span className="section-eyebrow">THE HEART BEHIND THE DETAILS</span>
          <h2>{aboutCopy.heading}</h2>
          <p>{aboutCopy.body}</p>
          <div className="about-address-card">
            <div className="address-pin" aria-hidden="true"><MapPin size={20} /></div>
            <div>
              <span className="address-label">VISIT US</span>
              <p>{aboutCopy.addressLabel}</p>
            </div>
          </div>
          <div className="about-actions">
            <a className="button button-dark" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions <ArrowRight size={16} />
            </a>
            <a className="button about-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={17} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <img src="/images/logo-mark.png" alt="NBV crown monogram" />
          <div>
            <p className="footer-wordmark">{business.name}</p>
            <p className="footer-tagline">{business.tagline}</p>
          </div>
        </div>
        <div className="footer-details">
          <p>{business.address}</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp · {business.whatsappDisplay}
          </a>
          <p>{business.hours}</p>
          <p>{business.deliveryNote}</p>
        </div>
        <div className="footer-links">
          <a href={business.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <Camera size={19} />
          </a>
          <a href={business.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <Share2 size={19} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>Payment before delivery. Same day or 2 days delivery.</span>
        <span>© {new Date().getFullYear()} NellyBlinksVogue</span>
      </div>
    </footer>
  );
}

function Storefront() {
  const [giftModalOpen, setGiftModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { cartCount, addLine } = useCart();

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const closeGiftModal = useCallback(() => setGiftModalOpen(false), []);
  const closeProductModal = useCallback(() => setSelectedProduct(null), []);
  const addProductToCart = useCallback((line) => {
    addLine(line);
    setSelectedProduct(null);
  }, [addLine]);
  const openWholesale = useCallback(() => setSelectedCategory('Wholesale'), []);

  return (
    <>
      <AnnouncementBar />
      <Header
        cartCount={cartCount}
        onCartOpen={openCart}
        onWholesaleNavigate={openWholesale}
      />
      <main>
        <Hero />
        <Categories
          onChoose={setSelectedProduct}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <GiftFinderSection onOpen={() => setGiftModalOpen(true)} />
        <SearchSection onChoose={setSelectedProduct} />
        <Featured onChoose={setSelectedProduct} />
        <Reviews />
        <About />
      </main>
      <Footer />
      <a
        className="floating-whatsapp"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={23} />
        <span>Chat with us</span>
      </a>
      {giftModalOpen && <GiftModal onClose={closeGiftModal} />}
      {selectedProduct && (
        <ProductModal
          key={selectedProduct.id}
          product={selectedProduct}
          onClose={closeProductModal}
          onAdd={addProductToCart}
        />
      )}
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <Storefront />
    </CartProvider>
  );
}

export default App;
