"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Arrow, Brand } from "./brand";
import styles from "./header.module.css";

const links = [["/", "Home"], ["/vestaryn", "Vestaryn"], ["/crown-of-ashes", "Crown of Ashes"], ["/studios", "Studios"], ["/work", "Work"], ["/research", "Research"], ["/projects", "Projects"], ["/about", "About"], ["/contact", "Contact"]];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className={`site-header ${styles.header}`}><div className="header-inner"><Brand/><nav id="main-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"} onKeyDown={event => { if(event.key === "Escape") { setOpen(false); document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); } }}>{links.map(([href,label]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={(pathname === href || (href === "/studios" && pathname.startsWith("/studios/"))) ? "page" : undefined}>{label}</Link>)}</nav><Link className="header-cta" href="/contact">Let’s talk <Arrow diagonal /></Link><button className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}><span/><span className={open ? "cross" : ""}/></button></div></header>;
}
