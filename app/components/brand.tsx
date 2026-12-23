import Link from "next/link";

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d={diagonal ? "M5 19 19 5M5 5h14v14" : "M4 12h16m-6-6 6 6-6 6"} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="Summit Sight home"><svg viewBox="0 0 38 34" fill="none" aria-hidden="true"><path d="m2 29 12-23 6 12 5-9 11 20H2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><path d="m9 16 5 3 4-5m3 9 4-3 5 2M14 6l11 23" stroke="currentColor" strokeWidth="1.1"/></svg><span>SUMMIT SIGHT<span className="brand-descriptor">INDEPENDENT CREATIVE TECHNOLOGY STUDIO</span></span></Link>;
}

export function ProjectCTA() {
  return <section className="project-cta page-container"><div><p className="eyebrow">WORLDS / STORIES / CREATIVE POSSIBILITIES</p><h2>What could we<br/><em>explore together?</em></h2></div><Link href="/contact" className="round-cta" aria-label="Discuss an idea"><Arrow diagonal /><span>Let’s talk</span></Link></section>;
}

export function Footer() {
  return <footer className="site-footer page-container"><div className="footer-top"><Brand/><p>Independent thinking.<br/>Creative possibilities.</p><a href="mailto:summit-sight@hotmail.com">Let’s talk <Arrow diagonal /></a></div><nav className="footer-links" aria-label="Further exploration"><Link href="/research">Beyond the Frame</Link><Link href="/vestaryn">Vestaryn</Link><Link href="/studios">Studios</Link><Link href="/projects">All projects</Link><Link href="/work">Visual studies</Link><Link href="/services">Creative capabilities</Link><Link href="/how-it-works">Creative process</Link></nav><div className="footer-bottom"><span>© {new Date().getFullYear()} Summit Sight</span><span>Independent creative technology studio</span><Link href="/contact">Get in touch <Arrow diagonal /></Link></div></footer>;
}
