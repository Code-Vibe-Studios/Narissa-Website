import { notFound } from "next/navigation";
import { ArtworkVisual, SiteFooter, SiteHeader, artworkSeed } from "../../site-ui";

export default async function ArtworkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const artwork = artworkSeed.find((item) => item.slug === slug);
  if (!artwork) notFound();

  const sold = artwork.availability === "Sold";
  const message = sold ? `Hello P. Ravali, I would like to request a similar artwork inspired by ${artwork.title}.` : `Hello P. Ravali, I would like to request ${artwork.title}. Please confirm availability and shipping.`;

  return (
    <main>
      <SiteHeader />
      <section className="shell artwork-detail reveal is-visible">
        <div className="detail-media"><ArtworkVisual tone={artwork.tone} /><div className="thumbnail-row"><span className={`thumb ${artwork.tone}`} /><span className={`thumb ${artwork.tone}`} /><span className="thumb video-thumb">▶</span></div></div>
        <div className="detail-copy"><p className="eyebrow">{artwork.category}</p><span className={sold ? "detail-status sold" : "detail-status"}>{artwork.availability}</span><h1>{artwork.title}</h1><p className="detail-medium">{artwork.medium}</p><strong className="detail-price">{artwork.price}</strong><p className="detail-story">A work made to hold a pause: soft layers, lived-in colour, and small details that reveal themselves slowly. The final piece is signed by P. Ravali and includes a certificate of authenticity.</p><dl className="detail-specs"><div><dt>Medium</dt><dd>{artwork.medium}</dd></div><div><dt>Size</dt><dd>{artwork.size}</dd></div><div><dt>Surface</dt><dd>{artwork.category === "Watercolours" ? "Artist-grade paper" : "Canvas / artist paper"}</dd></div><div><dt>Delivery</dt><dd>Shipping confirmed after enquiry</dd></div></dl><div className="detail-actions"><a className="button dark" href={`https://wa.me/918328119536?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">{sold ? "Request a similar artwork" : "Request this artwork"} ↗</a><button className="button soft">♡ Save to wishlist</button></div><p className="detail-note">Prints are available for selected works above ₹10,000. Size, framing and price are confirmed on WhatsApp.</p></div>
      </section>
      <section className="shell related-section"><div><p className="eyebrow">More to discover</p><h2>Other pieces with a pulse.</h2></div><a href="/gallery" className="arrow-link">See the gallery <span>→</span></a></section>
      <SiteFooter />
    </main>
  );
}
