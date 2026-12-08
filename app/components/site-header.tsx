"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Compass, Menu, X } from "lucide-react";

const links = [
  { href: "/destinations/india", label: "Destinations" },
  { href: "/#packages", label: "Tours & retreats" },
  { href: "/experiences", label: "Experiences" },
  { href: "/group-departures", label: "Group tours" },
  { href: "/wellness/india", label: "Wellness across India" },
  { href: "/blog", label: "Travel journal" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="site-brand" aria-label="India Beyond home" onClick={() => setOpen(false)}>
      <span className="site-brand-icon"><Compass size={22}/></span>
      <span>INDIA <b>BEYOND</b><small>TRAVEL DIFFERENTLY</small></span>
    </Link>
    <nav className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
      {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      <Link className="site-mobile-host" href="/wellness/host-a-retreat" onClick={() => setOpen(false)}>Host a retreat <ArrowRight size={14}/></Link>
    </nav>
    <div className="site-header-actions">
      <Link className="site-contact" href="mailto:hello@indiabeyond.in">Contact</Link>
      <Link className="site-host-cta" href="/wellness/host-a-retreat">Host a retreat <ArrowRight size={14}/></Link>
      <button className="site-menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button>
    </div>
  </header>;
}
