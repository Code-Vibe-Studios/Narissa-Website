export const WHATSAPP_URL = "https://wa.me/918328119536";

export const artworkSeed = [
  { slug: "golden-pause", title: "Golden Pause", category: "Paintings", medium: "Oil pastel on canvas", size: "20 × 24 in", price: "₹12,000", tone: "ochre", availability: "Available" },
  { slug: "still-becoming", title: "Still Becoming", category: "Charcoal Art", medium: "Charcoal on paper", size: "A3", price: "₹6,000", tone: "plum", availability: "Available" },
  { slug: "garden-window", title: "Garden Window", category: "Watercolours", medium: "Watercolour on paper", size: "A2", price: "₹10,000", tone: "sage", availability: "Sold" },
  { slug: "blue-hour", title: "Blue Hour", category: "Pastel Art", medium: "Acrylic and pastel", size: "18 × 24 in", price: "₹15,000", tone: "rose", availability: "Available" },
  { slug: "a-familiar-face", title: "A Familiar Face", category: "Portraits", medium: "Coloured portrait", size: "A3", price: "₹8,000", tone: "portrait", availability: "Made to order" },
  { slug: "little-rituals", title: "Little Rituals", category: "Crafts", medium: "Mixed-media craft", size: "12 × 16 in", price: "₹4,500", tone: "craft", availability: "Available" },
];

export function SiteHeader() {
  return (
    <>
      <link rel="stylesheet" href="/route2.css" />
      <header className="site-header inner-header">
        <a href="/" className="brand" aria-label="Narissa home"><svg className="albatross" viewBox="0 0 96 42" aria-hidden="true"><path d="M4 24c13-8 23-9 32-4 8 5 16 1 25-5 9-6 18-7 29 1" /><path d="M20 24c7 2 13 1 19-3" /></svg><span><strong>Narissa</strong><em>by P. Ravali</em></span></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="/gallery">Gallery</a><a href="/custom-art">Custom Art</a><a href="/wall-murals">Wall Murals</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
        <div className="nav-actions"><a className="plain-icon" href="/account/wishlist" aria-label="Wishlist">♡</a><a className="bag" href="/cart">Bag <span>0</span></a><a className="account-link" href="/account">My account</a></div>
      </header>
    </>
  );
}

export function SiteFooter() { return <footer className="shell footer inner-footer"><span>© {new Date().getFullYear()} Narissa by P. Ravali</span><div><a href="/faq">FAQ</a><a href="/policies/shipping">Shipping</a><a href="/policies/returns">Returns</a><a href="/policies/privacy">Privacy</a><a href="/admin/login">Artist admin</a></div></footer>; }
export function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) { return <section className="inner-hero shell reveal is-visible"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></section>; }
export function ArtworkVisual({ tone, compact = false }: { tone: string; compact?: boolean }) { return <div className={`art-visual ${tone} ${compact ? "compact-art" : ""}`}><span className="orb" /><span className="stroke one" /><span className="stroke two" /></div>; }
export function AccountNav({ active }: { active: string }) { const entries = [["Overview", "/account"], ["Orders", "/account/orders"], ["Wishlist", "/account/wishlist"], ["Addresses", "/account/addresses"], ["Profile", "/account/profile"]]; return <nav className="account-nav">{entries.map(([label, href]) => <a key={label} href={href} className={active === label ? "active" : ""}>{label}</a>)}</nav>; }
