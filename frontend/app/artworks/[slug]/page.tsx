import { notFound } from "next/navigation";
import { ArtworkVisual, SiteFooter, SiteHeader } from "../../site-ui";
import {
  NarissaApiError,
  formatAvailability,
  formatInr,
  getPublicArtwork,
  toneForCategory,
  type ArtworkDetail,
} from "../../lib/narissa-api";

export default async function ArtworkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let artwork: ArtworkDetail;
  try {
    artwork = await getPublicArtwork(slug);
  } catch (error) {
    if (error instanceof NarissaApiError && error.status === 404) notFound();
    throw error;
  }

  const sold = artwork.availability === "SOLD";
  const message = sold
    ? `Hello P. Ravali, I would like to request a similar artwork inspired by ${artwork.title}.`
    : `Hello P. Ravali, I would like to request ${artwork.title}. Please confirm availability and shipping.`;

  return (
    <main>
      <SiteHeader />
      <section className="shell artwork-detail reveal is-visible">
        <div className="detail-media"><ArtworkVisual tone={toneForCategory(artwork.category)} /><div className="thumbnail-row"><span className={`thumb ${toneForCategory(artwork.category)}`} /><span className={`thumb ${toneForCategory(artwork.category)}`} />{artwork.media.some((media) => media.type === "VIDEO") && <span className="thumb video-thumb">▶</span>}</div></div>
        <div className="detail-copy"><p className="eyebrow">{artwork.category}</p><span className={sold ? "detail-status sold" : "detail-status"}>{formatAvailability(artwork.availability)}</span><h1>{artwork.title}</h1><p className="detail-medium">{artwork.medium}</p><strong className="detail-price">{formatInr(artwork.priceInr)}</strong><p className="detail-story">{artwork.description ?? "A signed original by P. Ravali, made slowly and finished with care."}</p><dl className="detail-specs"><div><dt>Medium</dt><dd>{artwork.medium}</dd></div><div><dt>Size</dt><dd>{artwork.size ?? "Confirmed with the artist"}</dd></div><div><dt>Surface</dt><dd>{artwork.substrate ?? "Artist-selected surface"}</dd></div><div><dt>Year</dt><dd>{artwork.yearCreated ?? "—"}</dd></div><div><dt>Delivery</dt><dd>Shipping confirmed after enquiry</dd></div><div><dt>Certificate</dt><dd>Included with original artwork</dd></div></dl><div className="detail-actions"><a className="button dark" href={`https://wa.me/918328119536?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">{sold ? "Request a similar artwork" : "Request this artwork"} ↗</a><button className="button soft">♡ Save to wishlist</button></div><p className="detail-note">{artwork.printAvailable ? "Prints may be requested on WhatsApp; size, framing and price are confirmed with the artist." : "This artwork is currently offered as an original only."}</p></div>
      </section>
      <section className="shell related-section"><div><p className="eyebrow">More to discover</p><h2>Other pieces with a pulse.</h2></div><a href="/gallery" className="arrow-link">See the gallery <span>→</span></a></section>
      <SiteFooter />
    </main>
  );
}
