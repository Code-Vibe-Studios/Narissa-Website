export default function AdminPage() {
  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <a href="/" className="admin-brand">Narissa <span>Artist console</span></a>
        <nav>
          <a className="selected" href="#overview">Overview</a>
          <a href="#artworks">Artworks</a>
          <a href="#orders">Orders</a>
          <a href="#enquiries">Enquiries</a>
          <a href="#content">Website content</a>
          <a href="#settings">Settings</a>
        </nav>
        <small>Visual shell only. Phone-OTP login and real data will be connected after frontend approval.</small>
      </aside>
      <section className="admin-main" id="overview">
        <header className="admin-topbar"><div><p>Friday, 4 July</p><h1>Good afternoon, Ravali.</h1></div><a href="/" className="admin-view-site">View site ↗</a></header>
        <div className="admin-stats"><article><span>New enquiries</span><strong>08</strong><small>+3 this week</small></article><article><span>Order requests</span><strong>03</strong><small>Awaiting review</small></article><article><span>Artwork views</span><strong>1,248</strong><small>Last 30 days</small></article><article><span>Revenue</span><strong>₹0</strong><small>Connect orders later</small></article></div>
        <section className="admin-panel" id="artworks"><div className="admin-panel-heading"><div><p>Artwork library</p><h2>Keep the gallery alive.</h2></div><button>+ Add artwork</button></div><div className="admin-art-grid"><article className="admin-art ochre"><span>Golden Pause</span></article><article className="admin-art plum"><span>Still Becoming</span></article><article className="admin-art sage"><span>Garden Window · Sold</span></article></div></section>
        <section className="admin-row"><article className="admin-panel" id="orders"><div className="admin-panel-heading"><div><p>Latest order requests</p><h2>Needs your attention</h2></div><a href="#orders">View all</a></div><div className="admin-list"><div><span>Golden Pause</span><small>Hyderabad · Awaiting artist confirmation</small><strong>₹12,000</strong></div><div><span>Custom portrait</span><small>Bengaluru · WhatsApp enquiry</small><strong>New</strong></div><div><span>Garden Window print</span><small>Dubai · Print request</small><strong>New</strong></div></div></article><article className="admin-panel" id="content"><div className="admin-panel-heading"><div><p>Website editor</p><h2>Today&apos;s canvas</h2></div><a href="#content">Open editor</a></div><div className="admin-content-list"><span>Hero reel <em>Replace media</em></span><span>Featured artworks <em>Select works</em></span><span>Instagram highlights <em>Add posts</em></span><span>Policies & FAQ <em>Edit copy</em></span></div></article></section>
      </section>
    </main>
  );
}
