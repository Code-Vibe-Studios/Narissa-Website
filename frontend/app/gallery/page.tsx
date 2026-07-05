"use client";

import { useEffect, useMemo, useState } from "react";
import { ArtworkVisual, SiteFooter, SiteHeader } from "../site-ui";
import {
  ArtworkSummary,
  formatAvailability,
  formatInr,
  getPublicArtworks,
  toneForCategory,
} from "../lib/narissa-api";

const filters = ["All works", "Portraits", "Charcoal Art", "Paintings", "Pastel Art", "Watercolours", "Crafts"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All works");
  const [artworks, setArtworks] = useState<ArtworkSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    getPublicArtworks()
      .then((response) => {
        if (active) setArtworks(response);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const works = useMemo(
    () => filter === "All works" ? artworks : artworks.filter((item) => item.category === filter),
    [artworks, filter],
  );

  return (
    <main>
      <SiteHeader />
      <section className="inner-hero shell reveal is-visible"><p className="eyebrow">The complete collection</p><h1>Art for the way<br />you want to feel.</h1><p>Browse original works, sold pieces, and made-to-order inspiration. Every artwork has its own story and material detail.</p></section>
      <section className="shell inner-section gallery-route reveal is-visible">
        <div className="gallery-toolbar"><div className="filter-bar">{filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div><span>{loading ? "Loading works…" : `${works.length} works`}</span></div>

        {loading && <div className="empty-gallery">Loading Narissa’s current collection…</div>}
        {error && <div className="empty-gallery">The gallery could not reach the local API. Confirm that the backend is running on <code>http://localhost:8080</code>, then refresh this page.</div>}

        {!loading && !error && <div className="route-art-grid">{works.map((work) => <article className="route-art-card" key={work.slug}><a href={`/artworks/${work.slug}`}><ArtworkVisual tone={toneForCategory(work.category)} /><span className={`availability ${work.availability === "SOLD" ? "sold" : ""}`}>{formatAvailability(work.availability)}</span></a><div><span className="art-category">{work.category}</span><h2>{work.title}</h2><p>{work.medium}{work.size ? ` · ${work.size}` : ""}</p><strong>{formatInr(work.priceInr)}</strong><a className="mini-link" href={`/artworks/${work.slug}`}>View artwork →</a></div></article>)}</div>}
        {!loading && !error && works.length === 0 && <div className="empty-gallery">This category is being prepared. <a href="https://wa.me/918328119536" target="_blank" rel="noreferrer">Enquire on WhatsApp →</a></div>}
      </section>
      <SiteFooter />
    </main>
  );
}
