"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [otp, setOtp] = useState(false);
  return <main className="admin-login-page"><section className="admin-login-card"><a className="admin-login-brand" href="/">Narissa <span>Artist console</span></a>{otp ? <><p className="eyebrow">Two-step verification</p><h1>Enter the code<br />sent to your phone.</h1><p>Phone OTP is required for P. Ravali’s admin account.</p><div className="otp-inputs"><input maxLength={1} autoFocus /><input maxLength={1} /><input maxLength={1} /><input maxLength={1} /><input maxLength={1} /><input maxLength={1} /></div><a href="/admin" className="button dark full">Verify and continue ↗</a><button className="text-button" onClick={() => setOtp(false)}>Use a different sign in</button></> : <><p className="eyebrow">Artist admin</p><h1>Welcome back,<br />Ravali.</h1><p>Manage artworks, messages, orders and the Narissa website from one place.</p><label>Email<input type="email" placeholder="artist email" /></label><label>Password<input type="password" placeholder="password" /></label><button className="button dark full" onClick={() => setOtp(true)}>Continue with phone OTP ↗</button><a className="field-link" href="/">Return to website</a></>}</section></main>;
}
