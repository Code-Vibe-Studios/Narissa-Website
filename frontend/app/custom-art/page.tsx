import { SiteFooter, SiteHeader, WHATSAPP_URL } from "../site-ui";

export default function CustomArtPage() {
  const text = "Hello P. Ravali, I would like to commission custom artwork. Art type: __. Preferred size: __. Medium: __. Budget: __. City/country: __. Deadline: __. I will share reference images here.";
  return (
    <main>
      <SiteHeader />
      <section className="split-intro shell reveal is-visible">
        <div><p className="eyebrow">Custom art</p><h1>A feeling, made<br />just for you.</h1><p>Portraits, drawings, paintings, meaningful gifts, and pieces created around your people, spaces, and milestones.</p><a className="button dark" href={`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Start on WhatsApp ↗</a></div>
        <div className="custom-hero-art"><span /><span /><b /></div>
      </section>
      <section className="shell price-guide reveal is-visible"><div><p className="eyebrow">Starting prices</p><h2>A simple place to begin.</h2></div><div className="price-table"><div><span>Charcoal</span><strong>A4 ₹4,000</strong><strong>A3 ₹6,000</strong><strong>A2 ₹8,000</strong><strong>A1 ₹12,000</strong></div><div><span>Coloured work</span><strong>A4 ₹5,000</strong><strong>A3 ₹8,000</strong><strong>A2 ₹10,000</strong><strong>A1 ₹15,000</strong></div></div><p className="subtle-copy">Starting prices vary with complexity, medium, detailing, framing, and delivery requirements.</p></section>
      <section className="process-section"><div className="shell"><p className="eyebrow light">The Narissa process</p><h2>Made with you,<br />not just for you.</h2><div className="process-grid"><article><span>01</span><h3>Tell the story</h3><p>Share the art type, preferred size, medium, budget, deadline and references on WhatsApp.</p></article><article><span>02</span><h3>Receive a personal quote</h3><p>P. Ravali confirms the final quote, framing choices and a realistic timeline.</p></article><article><span>03</span><h3>Approve and begin</h3><p>After approval and payment confirmation, the artwork begins with personal updates.</p></article></div></div></section>
      <section className="shell inquiry-banner reveal is-visible"><div><p className="eyebrow">Ready when you are</p><h2>Let’s turn your idea<br />into something lasting.</h2></div><a className="button dark" href={`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">Message P. Ravali ↗</a></section>
      <SiteFooter />
    </main>
  );
}
