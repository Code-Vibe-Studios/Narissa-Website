import { SiteFooter, SiteHeader } from "../../site-ui";

export default function LoginPage() {
  return <main><SiteHeader /><section className="auth-page shell"><div className="auth-aside"><p className="eyebrow">Welcome back</p><h1>Your saved<br />pieces await.</h1><p>Sign in to view wishlist items, saved addresses and order updates.</p><a href="/gallery" className="arrow-link">Explore the gallery <span>→</span></a></div><form className="auth-card"><p className="eyebrow">Customer sign in</p><h2>Welcome back.</h2><label>Email<input type="email" placeholder="you@example.com" /></label><label>Password<input type="password" placeholder="Your password" /></label><a className="field-link" href="/auth/forgot-password">Forgot password?</a><a className="button dark full" href="/account">Sign in</a><p className="auth-switch">New to Narissa? <a href="/auth/sign-up">Create an account</a></p></form></section><SiteFooter /></main>;
}
