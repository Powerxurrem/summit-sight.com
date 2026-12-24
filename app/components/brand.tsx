import Link from "next/link";
import { categories } from "../lib/catalogue";
import styles from "./brand.module.css";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Brand({ onNavigate }: { onNavigate?: () => void }) {
  return <Link className="brand" href="/" onClick={onNavigate} aria-label="Summit Sight home"><svg viewBox="0 0 38 34" fill="none" aria-hidden="true"><path d="m2 29 12-23 6 12 5-9 11 20H2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m9 16 5 3 4-5m3 9 4-3 5 2M14 6l11 23" stroke="currentColor" strokeWidth="1.1"/></svg><span>SUMMIT SIGHT<span className="brand-descriptor">INDEPENDENT CREATIVE TECHNOLOGY STUDIO</span></span></Link>;
}

export function ProjectCTA() {
  return <section className="project-cta page-container"><div><p className="eyebrow">WORLDS / STORIES / CREATIVE POSSIBILITIES</p><h2>What could we<br/><em>explore together?</em></h2></div><Link href="/contact" className="round-cta" aria-label="Discuss an idea"><Arrow diagonal /><span>Let’s talk</span></Link></section>;
}

const footerGroups = [
  {
    name: "Catalogue",
    links: [["/catalogue", "All products"], ...categories.map(category => [`/catalogue/${category.id}`, category.id === "studios" ? "Studios catalogue" : category.title] as const)],
  },
  {
    name: "Creative studio",
    links: [["/studios", "Summit Sight Studios"], ["/crown-of-ashes", "Crown of Ashes"], ["/work", "Cinematic portfolio"], ["/research", "Beyond the Frame"], ["/vestaryn", "Vestaryn"], ["/projects", "All projects"]],
  },
  {
    name: "About & inquiries",
    links: [["/about", "About Summit Sight"], ["/services", "Creative capabilities"], ["/how-it-works", "Creative process"], ["/contact?service=custom-product", "Request a custom product"], ["/contact", "Contact"]],
  },
] as const;

export function Footer() {
  return (
    <footer className={`site-footer page-container ${styles.footer}`}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}><Brand/><p>Digital products, original worlds and creative possibilities.</p><a href="mailto:summit-sight@hotmail.com">summit-sight@hotmail.com <Arrow diagonal/></a></div>
        <nav className={styles.footerNavigation} aria-label="Further exploration">
          {footerGroups.map(group => <div key={group.name} className={styles.footerGroup}><h2>{group.name}</h2><ul>{group.links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></div>)}
        </nav>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Summit Sight</span><span>Independent creative technology studio</span><Link href="/contact">Get in touch <Arrow diagonal /></Link></div>
    </footer>
  );
}
