import { useState, useEffect, useRef } from "react";
import BoxNasiSelector from "./components/BoxNasiSelector";
import BoxJajanSelector from "./components/BoxJajanSelector";
import Cart from "./components/Cart";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Contact from "./components/contact";
import { nasiBox, snackBox, siteData } from "./data/data";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Intersection Observer for reveal animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Function to observe all reveal elements
    const observeElements = () => {
      const revealElements = document.querySelectorAll('.reveal');
      revealElements.forEach(el => observer.observe(el));
    };

    observeElements();

    // Re-observe on DOM changes (in case components render late)
    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === item.id && p.type === item.type);

      if (exist) {
        return prev.map((p) =>
          p.id === item.id && p.type === item.type ? { ...p, qty: p.qty + item.qty } : p,
        );
      }

      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id, type) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.type === type)));
  };

  return (
    <div className="app">
      <Header 
        scrolled={scrolled} 
        cartCount={cart.reduce((acc, item) => acc + item.qty, 0)} 
        onCartClick={() => setIsCartOpen(true)} 
        data={siteData.footer.navLinks}
      />

      <section className="hero">
        <div className="hero-bg">
          <img 
            src={siteData.hero.bgImage} 
            alt="Masakin Hero" 
          />
        </div>
        <div className="container">
          <div className="hero-content reveal">
            <div className="hero-tag">
              {siteData.hero.tagline}
            </div>
            <h1>{siteData.hero.title.split('Berharga.')[0]}<em>Berharga.</em></h1>
            <p>{siteData.hero.description}</p>
            <div className="hero-actions">
              <a href="#menu" className="btn btn-primary">{siteData.hero.ctaPrimary}</a>
              <a href="#about" className="btn btn-outline">{siteData.hero.ctaSecondary}</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-title reveal">
            <span className="section-eyebrow">{siteData.about.eyebrow}</span>
            <h2>{siteData.about.title}</h2>
            <div className="divider"></div>
            <p>{siteData.about.description}</p>
          </div>
          
          <div className="info-grid">
            {siteData.about.cards.map((card, idx) => (
              <div key={idx} className="info-card reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="info-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
            ))}
          </div>

          <div className="stats-strip reveal mt-80">
            {siteData.about.stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-number">{stat.number}<sup>{stat.suffix}</sup></div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main id="menu" className="container section">
        <div className="section-title reveal">
          <span className="section-eyebrow">{siteData.menu.nasi.eyebrow}</span>
          <h2>{siteData.menu.nasi.title}</h2>
          <div className="divider"></div>
          <p>{siteData.menu.nasi.description}</p>
        </div>
        <BoxNasiSelector data={nasiBox} addToCart={addToCart} />

        <div className="section-title reveal mt-140">
          <span className="section-eyebrow">{siteData.menu.snack.eyebrow}</span>
          <h2>{siteData.menu.snack.title}</h2>
          <div className="divider"></div>
          <p>{siteData.menu.snack.description}</p>
        </div>
        <BoxJajanSelector data={snackBox} addToCart={addToCart} />
      </main>

      <section className="section section-alt">
        <div className="container">
          <div className="section-title reveal">
            <span className="section-eyebrow">Testimonials</span>
            <h2>Apa Kata Mereka?</h2>
            <div className="divider"></div>
          </div>
          
          <div className="testimonials-grid">
            {siteData.testimonials.map((t, idx) => (
              <div key={idx} className="testimonial-card reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{t.quote}</p>
                <div className="testimonial-author">
                  <img src={t.image} alt={t.author} className="author-img" />
                  <div className="author-info">
                    <h4>{t.author}</h4>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <span className="section-eyebrow">Our Gallery</span>
            <h2>Momen & Kreasi Kami</h2>
            <div className="divider"></div>
          </div>
          
          <div className="gallery-grid">
            {siteData.gallery.map((g, idx) => (
              <div key={idx} className="gallery-item reveal" style={{ animationDelay: `${idx * 0.1}s` }}>
                <img src={g.image} alt={g.title} />
                <div className="gallery-overlay">
                  <div>
                    <h4>{g.title}</h4>
                    <p>{g.subtitle}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact data={siteData.contact} />

      <Cart 
        cart={cart} 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        removeFromCart={removeFromCart}
        wa={siteData.contact.wa}
      />

      <Footer data={siteData.footer} />
    </div>
  );
}

export default App;



