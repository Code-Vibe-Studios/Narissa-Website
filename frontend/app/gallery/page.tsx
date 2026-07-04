"use client";

import { useState } from "react";
import { ArtworkVisual, SiteFooter, SiteHeader, artworkSeed } from "../site-ui";

const filters = ["All works", "Portraits", "Charcoal Art", "Paintings", "Pastel Art", "Watercolours", "Crafts"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All works");
  const works = filter === "All works" ? artworkSeed : artworkSeed.filter((item) => item.category === filter);

  return (
    <main>
      <SiteHeader />
      <section className="inner-hero shell reveal is-visible"><p className="eyebrow">The complete collection</p><h1>Art for the way<br />you want to feel.</h1><p>Browse original works, sold pieces, and made-to-order inspiration. Every artwork has its own story and material detail.</p></section>
      <section className="shell inner-section gallery-route reveal is-visible">
        <div className="gallery-toolbar"><div className="filter-bar">{filters.map((item) => <button key={item} className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>)}</div><span>{works.length} works</span></div>
        <div className="route-art-grid">{works.map((work) => <article className="route-art-card" key={work.slug}><a href={`/artworks/${work.slug}`}><ArtworkVisual tone={work.tone} /><span className={`availability ${work.availability === "Sold" ? "sold" : ""}`}>{work.availability}</span></a><div><span className="art-category">{work.category}</span><h2>{work.title}</h2><p>{work.medium} · {work.size}</p><strong>{work.price}</strong><a className="mini-link" href={`/artworks/${work.slug}`}>View artwork →</a></div></article>)}</div>
        {works.length === 0 && <div className="empty-gallery">This category is being prepared. <a href="https://wa.me/918328119536" target="_blank" rel="noreferrer">Enquire on WhatsApp →</a></div>}
      </section>
      <SiteFooter />
    </main>
  );
}
