import { SiteFooter, SiteHeader } from "./site-ui";

export default function NotFound() {
  return <main><SiteHeader /><section className="shell empty-cart"><span>◌</span><p className="eyebrow">Not found</p><h1>This page drifted<br />off the canvas.</h1><p>The artwork, page or link you were looking for is not here yet.</p><a className="button dark" href="/gallery">Return to the gallery ↗</a></section><SiteFooter /></main>;
}
