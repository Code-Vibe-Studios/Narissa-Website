"use client";

import { useState } from "react";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const links = [["Gallery", "/gallery"], ["Custom Art", "/custom-art"], ["Wall Murals", "/wall-murals"], ["About P. Ravali", "/about"], ["Contact", "/contact"], ["My account", "/account"]];
  return <>
    <button className="mobile-trigger" aria-label="Open navigation" onClick={() => setOpen(true)}>☰</button>
    {open && <aside className="mobile-menu"><div className="mobile-menu-top"><span>Narissa</span><button aria-label="Close navigation" onClick={() => setOpen(false)}>×</button></div>{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<span>↗</span></a>)}</aside>}
  </>;
}
