"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Arrow, Brand } from "./brand";
import styles from "./header.module.css";

const links = [
  { href: "/catalogue", label: "Catalogue" },
  { href: "/catalogue/assets", label: "Assets", section: true },
  { href: "/catalogue/tools", label: "Tools", section: true },
  { href: "/catalogue/games", label: "Games", section: true },
  { href: "/studios", label: "Studios", section: true },
  { href: "/work", label: "Portfolio" },
  { href: "/about", label: "About" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={`site-header ${styles.header}`}>
      <div className="header-inner">
        <Brand onNavigate={closeMenu}/>
        <nav id="main-navigation" aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}
          onKeyDown={event => {
            if (event.key === "Escape") {
              closeMenu();
              menuButton.current?.focus();
            }
          }}>
          {links.map(({ href, label, section }) => {
            const current = pathname === href || Boolean(section && pathname.startsWith(`${href}/`)) || (href === "/studios" && (pathname === "/catalogue/studios" || pathname.startsWith("/catalogue/studios/")));
            return <Link key={href} href={href} onClick={closeMenu} aria-current={current ? (pathname === href ? "page" : "location") : undefined}>{label}</Link>;
          })}
          <Link className={styles.mobileContact} href="/contact?service=custom-product" onClick={closeMenu} aria-current={pathname === "/contact" ? "page" : undefined}>Custom inquiry <Arrow diagonal/></Link>
        </nav>
        <Link className="header-cta" href="/contact?service=custom-product" onClick={closeMenu} aria-current={pathname === "/contact" ? "page" : undefined}>Custom inquiry <Arrow diagonal/></Link>
        <button ref={menuButton} className="menu-toggle" aria-expanded={open} aria-controls="main-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(previous => !previous)} onKeyDown={event => { if (event.key === "Escape") closeMenu(); }}>
          <span/><span className={open ? "cross" : ""}/>
        </button>
      </div>
    </header>
  );
}
