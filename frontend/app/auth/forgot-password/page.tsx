import { SiteFooter, SiteHeader } from "../../site-ui";

export default function ForgotPasswordPage() {
  return <main><SiteHeader /><section className="single-auth shell"><form className="auth-card"><p className="eyebrow">Password help</p><h1>Reset your password.</h1><p>Enter the email used for your Narissa account. This screen will send the reset email once authentication is connected.</p><label>Email address<input type="email" placeholder="you@example.com" /></label><a className="button dark full" href="/auth/login">Send reset link</a><p className="auth-switch"><a href="/auth/login">Back to sign in</a></p></form></section><SiteFooter /></main>;
}
