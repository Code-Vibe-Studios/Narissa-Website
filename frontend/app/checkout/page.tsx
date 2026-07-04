import { SiteFooter, SiteHeader } from "../site-ui";

export default function CheckoutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="shell checkout-page reveal is-visible">
        <div>
          <p className="eyebrow">Order request</p>
          <h1>Details for<br />your delivery.</h1>
          <p>After the request, WhatsApp opens with your order summary. P. Ravali confirms availability, shipping cost and payment instructions personally.</p>
        </div>
        <form className="checkout-form">
          <label>Full name<input required placeholder="Your full name" /></label>
          <label>Email<input required type="email" placeholder="you@example.com" /></label>
          <label>Phone / WhatsApp<input required placeholder="Country code and number" /></label>
          <label>Delivery country<select defaultValue="India"><option>India</option><option>United Arab Emirates</option><option>United Kingdom</option><option>United States</option><option>Australia</option><option>Other country</option></select></label>
          <label className="full-field">Delivery address<textarea required rows={4} placeholder="House number, street, city, state, postal code" /></label>
          <div className="checkout-total"><span>Golden Pause · original artwork</span><strong>₹12,000</strong></div>
          <p className="form-note">Shipping is confirmed after the artist reviews your order request. Only prepaid orders are accepted.</p>
          <a className="button dark full" href="https://wa.me/918328119536" target="_blank" rel="noreferrer">Open WhatsApp order request ↗</a>
        </form>
      </section>
      <SiteFooter />
    </main>
  );
}
