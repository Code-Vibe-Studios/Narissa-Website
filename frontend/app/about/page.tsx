import { SiteFooter, SiteHeader } from "../site-ui";

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <section className="about-hero shell reveal is-visible"><div className="about-portrait"><span /><p>P. Ravali<br />Artist portrait from admin</p></div><div><p className="eyebrow">About P. Ravali</p><h1>Built from curiosity,<br />made with heart.</h1><p>P. Ravali is a self-taught artist who began creating after her M.Tech in Structural Dynamics and Earthquake Engineering. What started as a hobby grew, piece by piece, into a practice and profession shaped entirely by her own learning and persistence.</p><p>For the last three years she has been building Narissa through portraits, paintings, paper works, crafts and murals that bring emotion to life through detail, skill and sincerity.</p><a className="button dark" href="/contact">Talk to the artist ↗</a></div></section>
      <section className="about-principles"><div className="shell"><p className="eyebrow light">The Narissa way</p><h2>Art should feel<br />like it belongs.</h2><div className="principle-grid"><article><span>01</span><h3>Emotion first</h3><p>Every artwork begins with a feeling, a memory or a mood worth holding on to.</p></article><article><span>02</span><h3>Made with care</h3><p>Original work, material choice and finishing receive the time they deserve.</p></article><article><span>03</span><h3>Personal always</h3><p>Custom clients speak directly with P. Ravali from the first idea to the final piece.</p></article></div></div></section>
      <section className="shell inner-section timeline-section reveal is-visible"><p className="eyebrow">The journey</p><div className="timeline"><article><span>Then</span><h3>A hobby after M.Tech</h3><p>Art became a quiet place to learn, experiment and create.</p></article><article><span>Over time</span><h3>Self-taught, step by step</h3><p>New media, commissions and the confidence to create something personal.</p></article><article><span>Now</span><h3>Narissa by P. Ravali</h3><p>A growing art practice creating work for collectors, homes and memorable spaces.</p></article></div></section>
      <SiteFooter />
    </main>
  );
}
