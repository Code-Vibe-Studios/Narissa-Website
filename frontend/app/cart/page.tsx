"use client";

import { useState } from "react";
import { ArtworkVisual, SiteFooter, SiteHeader } from "../site-ui";

export default function CartPage() {
  const [country, setCountry] = useState("India");
  const [item, setItem] = useState(true);
  const base = 12000;
  const international = country !== "India";
  const total = international ? base * 1.6 : base;
  return <main><SiteHeader /><section className="shell cart-page reveal is-visible"><div className="cart-heading"><div><p className="eyebrow">Your art bag</p><h1>One step closer<br />to your piece.</h1></div><a href="/gallery" className="arrow-link">Keep exploring <span>→</span></a></div>{item ? <div className="cart-layout"><section className="cart-items"><article className="cart-item"><div className="cart-art"><ArtworkVisual tone="ochre" compact /></div><div className="cart-item-copy"><span className="art-category">Paintings · Original</span><h2>Golden Pause</h2><p>Oil pastel on canvas · 20 × 24 in</p><strong>₹12,000</strong><button onClick={() => setItem(false)}>Remove</button></div></article><p className="cart-notice">Originals are not reserved until P. Ravali confirms availability and your WhatsApp order request is sent.</p></section><aside className="order-summary"><p className="eyebrow">Order request</p><h2>Delivery details</h2><label>Delivery country<select value={country} onChange={(event) => setCountry(event.target.value)}><option>India</option><option>United Arab Emirates</option><option>United Kingdom</option><option>United States</option><option>Australia</option><option>Other country</option></select></label>{international && <div className="international-note">International price is the base INR price +60%. Shipping is confirmed separately.</div>}<div className="summary-line"><span>Artwork</span><strong>₹12,000</strong></div>{international && <div className="summary-line"><span>International uplift</span><strong>₹7,200</strong></div>}<div className="summary-total"><span>Artwork total</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><a className="button dark full" href={`/checkout?country=${encodeURIComponent(country)}`}>Place order request ↗</a><small>Only prepaid orders. Final shipping and payment instructions are arranged over WhatsApp.</small></aside></div> : <div className="empty-cart"><span>♡</span><h2>Your bag is waiting.</h2><p>Save the work you love, then come back when you’re ready.</p><a className="button dark" href="/gallery">Explore the gallery ↗</a></div>}</section><SiteFooter /></main>;
}
