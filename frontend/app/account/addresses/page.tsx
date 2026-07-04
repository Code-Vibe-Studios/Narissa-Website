import { AccountNav, SiteFooter, SiteHeader } from "../../site-ui";

export default function AddressesPage() {
  return <main><SiteHeader /><section className="shell account-page"><div className="account-head"><div><p className="eyebrow">My Narissa</p><h1>Delivery<br />addresses.</h1></div><button className="button dark">Add address</button></div><div className="account-layout"><AccountNav active="Addresses" /><div className="account-content"><section className="address-card"><div><span className="status-pill">Default</span><h2>Home</h2><p>Mounish PV<br />123, Example Road<br />Hyderabad, Telangana 500000<br />India</p></div><div><button className="mini-link">Edit</button><button className="mini-link">Remove</button></div></section><section className="empty-address"><span>+</span><h2>Add another delivery address</h2><p>Save addresses for simpler order requests later.</p></section></div></div></section><SiteFooter /></main>;
}
