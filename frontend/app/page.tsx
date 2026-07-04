"use client";

import { useState } from "react";

const whatsappNumber = "918328119536";

const artworks = [
  { title: "Golden Pause", medium: "Oil pastel on canvas · 20 × 24 in", price: 12000, hue: "ochre" },
  { title: "Still Becoming", medium: "Charcoal on paper · A3", price: 6000, hue: "plum" },
  { title: "Garden Window", medium: "Watercolour on paper · A2", price: 10000, hue: "sage", sold: true },
  { title: "Blue Hour", medium: "Acrylic on canvas · 18 × 24 in", price: 15000, hue: "rose" },
];

const rateOptions = {
  without: { label: "Without materials", rate: 350 },
  with: { label: "With materials", rate: 450 },
  textured: { label: "Textured art", rate: 550 },
};

type RateType = keyof typeof rateOptions;

function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function openWhatsApp(message: string) {
  window.open(
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState<(typeof artworks)[number] | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(8);
  const [rateType, setRateType] = useState<RateType>("with");

  const estimate = Math.max(width, 0) * Math.max(height, 0) * rateOptions[rateType].rate;

  function toggleSaved(title: string) {
    setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  }

  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Narissa home">
          <svg className="albatross" viewBox="0 0 96 42" aria-hidden="true">
            <path d="M4 24c13-8 23-9 32-4 8 5 16 1 25-5 9-6 18-7 29 1" />
            <path d="M20 24c7 2 13 1 19-3" />
          </svg>
          <span><strong>Narissa</strong><em>by P. Ravali</em></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#gallery">Gallery</a>
          <a href="#custom">Custom Art</a>
          <a href="#murals">Wall Murals</a>
          <a href="#artist">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <button className="plain-icon" aria-label="Wishlist">♡</button>
          <button className="bag" onClick={() => openWhatsApp("Hello P. Ravali, I would like help purchasing an artwork from Narissa.")}>Bag <span>0</span></button>
          <button className="mobile-trigger" aria-label="Open navigation" onClick={() => setMenuOpen(true)}>☰</button>
        </div>
      </header>

      {menuOpen && (
        <aside className="mobile-menu">
          <div className="mobile-menu-top"><span>Narissa</span><button aria-label="Close navigation" onClick={() => setMenuOpen(false)}>×</button></div>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery <span>↗</span></a>
          <a href="#custom" onClick={() => setMenuOpen(false)}>Custom Art <span>↗</span></a>
          <a href="#murals" onClick={() => setMenuOpen(false)}>Wall Murals <span>↗</span></a>
          <a href="#artist" onClick={() => setMenuOpen(false)}>About the Artist <span>↗</span></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact <span>↗</span></a>
        </aside>
      )}

      <section id="top" className="hero shell">
        <div className="hero-copy fade-up">
          <p className="eyebrow">Narissa by P. Ravali</p>
          <h1>Art that brings<br />emotion to life.</h1>
          <p className="hero-description">Original artworks, expressive portraits, and murals that make a space feel deeply yours.</p>
          <div className="button-row">
            <a href="#gallery" className="button dark">Explore collection <span>↗</span></a>
            <button className="button soft" onClick={() => openWhatsApp("Hello P. Ravali, I would like to discuss an artwork or custom art idea.")}>Message on WhatsApp <span>↗</span></button>
          </div>
          <p className="hero-footnote">Made in Hyderabad · Available worldwide</p>
        </div>

        <div className="hero-reel fade-in">
          <div className="reel-sun" />
          <div className="reel-moon" />
          <div className="reel-stroke first" />
          <div className="reel-stroke second" />
          <button className="reel-play" aria-label="Play featured reel">▶</button>
          <div className="reel-caption"><span>Featured reel</span><strong>Your work. Your walls. Your feeling.</strong></div>
          <small>Hero reel is editable from admin</small>
        </div>
      </section>

      <section id="gallery" className="shell section gallery-section">
        <div className="section-heading">
          <div><p className="eyebrow">Selected works</p><h2>Collect a piece<br />of feeling.</h2></div>
          <p>Every original is signed, carefully packed, and accompanied by a certificate of authenticity.</p>
        </div>

        <div className="art-grid">
          {artworks.map((artwork) => (
            <article className="art-card" key={artwork.title}>
              <button className={`art-visual ${artwork.hue}`} onClick={() => setSelectedArtwork(artwork)} aria-label={`View ${artwork.title}`}>
                <span className="orb" /><span className="stroke one" /><span className="stroke two" />
                {artwork.sold && <span className="sold-label">Sold</span>}
                <span className="visual-action">View artwork ↗</span>
              </button>
              <div className="art-info">
                <div><h3>{artwork.title}</h3><p>{artwork.medium}</p><strong>{money(artwork.price)}</strong></div>
                <button className={saved.includes(artwork.title) ? "heart active" : "heart"} onClick={() => toggleSaved(artwork.title)} aria-label={`Save ${artwork.title}`}>♡</button>
              </div>
            </article>
          ))}
        </div>
        <div className="gallery-bottom"><button className="arrow-link" onClick={() => openWhatsApp("Hello P. Ravali, I would like to browse the full Narissa art collection.")}>See all artworks <span>→</span></button><p>Sold pieces remain visible and can inspire a similar custom work.</p></div>
      </section>

      <section id="murals" className="mural-section">
        <div className="shell mural-layout">
          <div className="mural-copy">
            <p className="eyebrow light">Wall murals · Hyderabad</p>
            <h2>Give your walls<br />a point of view.</h2>
            <p>For homes, cafés, studios, children’s rooms, and spaces that deserve something more personal.</p>
            <div className="mural-prices"><span>₹350 / sq ft without materials</span><span>₹450 / sq ft with materials</span><span>₹550 / sq ft textured art</span></div>
          </div>

          <div className="estimator">
            <p className="eyebrow">Instant starting estimate</p>
            <h3>Tell us about your wall.</h3>
            <div className="measurements">
              <label>Wall width<input type="number" min="0" value={width} onChange={(event) => setWidth(Number(event.target.value) || 0)} /><small>feet</small></label>
              <label>Wall height<input type="number" min="0" value={height} onChange={(event) => setHeight(Number(event.target.value) || 0)} /><small>feet</small></label>
            </div>
            <div className="rate-list">
              {(Object.entries(rateOptions) as [RateType, (typeof rateOptions)[RateType]][]).map(([key, option]) => (
                <button key={key} className={key === rateType ? "rate active" : "rate"} onClick={() => setRateType(key)}><span>{key === rateType ? "●" : "○"}</span>{option.label}<strong>₹{option.rate}/sq ft</strong></button>
              ))}
            </div>
            <div className="estimate"><span>Estimated artwork price</span><strong>{money(estimate)}</strong></div>
            <button className="button dark full" onClick={() => openWhatsApp(`Hello P. Ravali, I am interested in a ${rateOptions[rateType].label.toLowerCase()} mural. Wall size: ${width} ft × ${height} ft. Estimated starting amount: ${money(estimate)}. Please help me with a consultation.`)}>Message for mural consultation <span>↗</span></button>
            <small className="hint">Preparation, repairs, special equipment, travel, and site-specific needs may cost extra.</small>
          </div>
        </div>
      </section>

      <section id="custom" className="shell section custom-section">
        <div className="custom-art"><span className="paper first" /><span className="paper second" /><span className="custom-mark" /></div>
        <div className="custom-copy">
          <p className="eyebrow">Custom art</p>
          <h2>Turn the personal<br />into a piece of art.</h2>
          <p>Portraits, charcoal works, paintings, gifts, and pieces made around the people and moments you want to keep close.</p>
          <div className="starting-prices"><div><span>Charcoal works</span><strong>A4 from ₹4,000 · A3 from ₹6,000</strong></div><div><span>Coloured works</span><strong>A4 from ₹5,000 · A3 from ₹8,000</strong></div></div>
          <button className="button dark" onClick={() => openWhatsApp("Hello P. Ravali, I would like to commission custom artwork. Art type: __. Preferred size: __. Medium: __. Budget: __. City/country: __. Deadline: __. I will share reference images here.")}>Start a custom-art conversation <span>↗</span></button>
        </div>
      </section>

      <section id="artist" className="shell section artist-section">
        <div className="artist-portrait"><span className="portrait-halo" /><p>Artist portrait<br />uploaded from admin</p></div>
        <div className="artist-copy"><p className="eyebrow">The artist</p><h2>Built slowly,<br />made with feeling.</h2><p>P. Ravali is a self-taught artist who began with a hobby after her M.Tech in Structural Dynamics and Earthquake Engineering. Over three years, she turned that instinct into a practice — learning, making, and building Narissa one thoughtful piece at a time.</p><p>Her work brings emotion to life through detail, softness, and a quiet sense of story.</p><a href="#contact" className="arrow-link">Meet P. Ravali <span>→</span></a></div>
      </section>

      <section id="contact" className="contact-section">
        <div className="shell contact-layout"><div><p className="eyebrow light">Narissa by P. Ravali</p><h2>Have an idea<br />waiting for colour?</h2></div><div className="contact-links"><button className="button soft" onClick={() => openWhatsApp("Hello P. Ravali, I found Narissa online and would like to talk about an artwork.")}>Message on WhatsApp <span>↗</span></button><a href="mailto:narissaartscrafts@gmail.com">narissaartscrafts@gmail.com</a><a href="https://www.instagram.com/narissa_arts_n_crafts" target="_blank" rel="noreferrer">@narissa_arts_n_crafts</a></div></div>
      </section>

      <footer className="shell footer"><span>© {new Date().getFullYear()} Narissa by P. Ravali</span><div><a href="#top">Privacy</a><a href="#top">Shipping</a><a href="#top">Returns</a></div></footer>

      {selectedArtwork && (
        <div className="modal-backdrop" onClick={() => setSelectedArtwork(null)}>
          <div className="art-modal" role="dialog" aria-modal="true" aria-label={selectedArtwork.title} onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedArtwork(null)} aria-label="Close artwork">×</button>
            <div className={`modal-image ${selectedArtwork.hue}`}><span className="orb" /><span className="stroke one" /><span className="stroke two" /></div>
            <div className="modal-copy"><p className="eyebrow">Original artwork</p><h2>{selectedArtwork.title}</h2><p>{selectedArtwork.medium}</p><strong>{money(selectedArtwork.price)}</strong><p>Signed original with certificate of authenticity. Shipping and payment are confirmed over WhatsApp after your request.</p><div className="button-row"><button className="button dark" onClick={() => openWhatsApp(`Hello P. Ravali, I would like to ${selectedArtwork.sold ? "request a similar artwork" : "request this artwork"}: “${selectedArtwork.title}”.`)}>{selectedArtwork.sold ? "Request similar artwork" : "Request this artwork"} <span>↗</span></button><button className="button soft" onClick={() => openWhatsApp(`Hello P. Ravali, I would like to request a print of “${selectedArtwork.title}”. Please share print options.`)}>Request print</button></div></div>
          </div>
        </div>
      )}
    </main>
  );
}
