"use client";

import { useState } from "react";
import { SiteFooter, SiteHeader, WHATSAPP_URL } from "../site-ui";

export default function WallMuralsPage() {
  const [width, setWidth] = useState(10);
  const [height, setHeight] = useState(8);
  const [rate, setRate] = useState(450);
  const total = Math.max(0, width) * Math.max(0, height) * rate;
  const message = `Hello P. Ravali, I am interested in a wall mural. Wall size: ${width} ft × ${height} ft. Rate selected: ₹${rate}/sq ft. Estimated artwork amount: ₹${total.toLocaleString("en-IN")}. Please help me with a consultation.`;
  return (
    <main>
      <SiteHeader />
      <section className="mural-page-hero"><div className="shell reveal is-visible"><p className="eyebrow light">Wall murals · Hyderabad only</p><h1>Give the room<br />a point of view.</h1><p>Murals for homes, cafés, workspaces, children’s rooms, and walls waiting for a little more character.</p><a className="button soft" href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Book a mural conversation ↗</a></div></section>
      <section className="shell inner-section mural-portfolio reveal is-visible"><div className="section-heading"><div><p className="eyebrow">Mural portfolio</p><h2>Walls with a story.</h2></div><p>Before-and-after projects, final dimensions, location and client reviews will be managed from the artist console.</p></div><div className="mural-project-grid"><article className="mural-project one"><span>Home mural</span><strong>Bedroom · Hyderabad</strong></article><article className="mural-project two"><span>Café mural</span><strong>Feature wall · Hyderabad</strong></article><article className="mural-project three"><span>Kids’ room mural</span><strong>Playful custom scene · Hyderabad</strong></article></div></section>
      <section className="mural-estimate-section"><div className="shell mural-estimate-layout"><div><p className="eyebrow">Estimate your wall</p><h2>Start with<br />the space.</h2><p>Wall preparation, repairs, special equipment, travel and site-specific requirements may be extra.</p><div className="mural-rate-cards"><span>₹350/sq ft without materials</span><span>₹450/sq ft with materials</span><span>₹550/sq ft textured art</span></div></div><div className="estimator"><p className="eyebrow">Instant starting estimate</p><h3>Tell us about your wall.</h3><div className="measurements"><label>Wall width<input type="number" value={width} min="0" onChange={(event) => setWidth(Number(event.target.value) || 0)} /><small>feet</small></label><label>Wall height<input type="number" value={height} min="0" onChange={(event) => setHeight(Number(event.target.value) || 0)} /><small>feet</small></label></div><div className="rate-list"><button className={rate === 350 ? "rate active" : "rate"} onClick={() => setRate(350)}><span>{rate === 350 ? "●" : "○"}</span>Without materials<strong>₹350/sq ft</strong></button><button className={rate === 450 ? "rate active" : "rate"} onClick={() => setRate(450)}><span>{rate === 450 ? "●" : "○"}</span>With materials<strong>₹450/sq ft</strong></button><button className={rate === 550 ? "rate active" : "rate"} onClick={() => setRate(550)}><span>{rate === 550 ? "●" : "○"}</span>Textured art<strong>₹550/sq ft</strong></button></div><div className="estimate"><span>Estimated artwork price</span><strong>₹{total.toLocaleString("en-IN")}</strong></div><a className="button dark full" href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Message for consultation ↗</a></div></div></section>
      <section className="shell faq-strip reveal is-visible"><article><span>Service area</span><strong>Hyderabad only</strong></article><article><span>Materials</span><strong>Chosen with you</strong></article><article><span>Timeline</span><strong>Confirmed after consultation</strong></article><article><span>GST</span><strong>Not currently applicable</strong></article></section>
      <SiteFooter />
    </main>
  );
}
