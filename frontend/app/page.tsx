const whatsapp = "https://wa.me/918328119536";

export default function Home() {
  return (
    <main style={{ background: "#f6efe5", color: "#24211d", minHeight: "100vh", fontFamily: "Georgia, serif" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "24px 5vw", borderBottom: "1px solid #dfd2c4" }}>
        <a href="#top" style={{ color: "inherit", textDecoration: "none" }}>
          <strong style={{ display: "block", fontSize: 26, letterSpacing: 1 }}>Narissa</strong>
          <span style={{ fontSize: 13, fontStyle: "italic" }}>by P. Ravali</span>
        </a>
        <nav style={{ display: "flex", gap: 24, fontFamily: "Arial, sans-serif", fontSize: 13 }}>
          <a href="#gallery">Gallery</a><a href="#murals">Wall Murals</a><a href="#custom">Custom Art</a><a href="#contact">Contact</a>
        </nav>
      </header>
      <section id="top" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, padding: "10vw 8vw", alignItems: "center" }}>
        <div>
          <p style={{ textTransform: "uppercase", letterSpacing: 2, fontFamily: "Arial, sans-serif", fontSize: 11, color: "#8d7968" }}>Narissa by P. Ravali</p>
          <h1 style={{ fontSize: "clamp(56px, 7vw, 108px)", fontWeight: 400, lineHeight: 0.95, margin: "20px 0" }}>Art that brings<br />emotion to life.</h1>
          <p style={{ maxWidth: 430, fontFamily: "Arial, sans-serif", fontSize: 16, lineHeight: 1.6, color: "#5b554d" }}>Original artworks, expressive portraits, and murals that make a space feel deeply yours.</p>
          <div style={{ display: "flex", gap: 14, marginTop: 30 }}><a href="#gallery" style={{ background: "#24211d", color: "white", padding: "15px 20px", borderRadius: 28, textDecoration: "none", fontFamily: "Arial, sans-serif", fontSize: 13 }}>Explore collection ↗</a><a href={whatsapp} target="_blank" rel="noreferrer" style={{ background: "#e8ded2", color: "#24211d", padding: "15px 20px", borderRadius: 28, textDecoration: "none", fontFamily: "Arial, sans-serif", fontSize: 13 }}>Message on WhatsApp ↗</a></div>
        </div>
        <div style={{ minHeight: 460, borderRadius: 28, position: "relative", overflow: "hidden", background: "linear-gradient(135deg,#6d4f62,#d69989)" }}>
          <span style={{ position: "absolute", width: 310, height: 310, background: "#d9ad5d", borderRadius: "50%", left: "18%", top: "10%" }} /><span style={{ position: "absolute", width: 130, height: 130, background: "#f6efe5", borderRadius: "50%", left: "45%", top: "33%" }} />
          <span style={{ position: "absolute", bottom: 30, left: 30, color: "white", fontFamily: "Arial, sans-serif", fontSize: 13 }}>Cinematic hero reel — replace from admin</span>
        </div>
      </section>
    </main>
  );
}
