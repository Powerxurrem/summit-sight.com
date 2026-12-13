import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AtmosphereReveal, HallComparison, HallTimeline } from "../components/hall-experience";
import { FloatingAcademy } from "../components/floating-academy";
import styles from "./world.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/crown-of-ashes" },
  title: "Crown of Ashes — The making of a world",
  description: "Explore the Floating Academy and the earlier architectural studies behind Crown of Ashes. A world in development.",
  robots: { index: true, follow: true },
};

export default function CrownOfAshes() {
  return <main id="main" className={styles.page}>
    <section className={styles.hero}>
      <Image src="/media/web009d-f008/f008-hero-sky.webp" alt="The F008 Floating Academy suspended beneath Sapphire Reach, with the Hall above layered cliffs and waterfall forms" fill preload unoptimized sizes="100vw" className={styles.heroImage}/>
      <div className={styles.heroShade}/>
      <div className={styles.heroCopy}><p className={styles.eyebrow}>SUMMIT SIGHT / A WORLD IN DEVELOPMENT</p><p className={styles.wordmark}>CROWN <span>OF</span> ASHES</p><h1>The making<br/>of a <em>world.</em></h1><p>From a hall of stone and timber<br/>to an island beneath another sky.</p><a href="#direction" className={styles.heroButton}>Explore the Floating Academy</a></div>
      <div className={styles.heroCaption}><span>THE FLOATING ACADEMY / F008 LIVING LANDSCAPE08</span><p>Actual development still · Environment candidate · Not gameplay</p></div>
    </section>
    <nav className={styles.navigation} aria-label="Crown of Ashes sections"><a href="#direction">The Floating Academy</a><a href="#evolution">Earlier development</a><a href="#craftsmanship">Craft &amp; inspection</a><a href="#boundaries">Status &amp; sources</a></nav>
    <section id="hall" className={styles.overview} aria-label="About Crown of Ashes"><p>The Hall of Mastery began as an architectural study. It now sits within the Floating Academy: paths, gardens, cliffs and water taking shape around a preserved foundation. These are native development stills from a world in progress.</p></section>
    <section className={styles.section} id="direction"><div className={styles.sectionHead}><div><p className={styles.eyebrow}>F008 / THE ART OF NATURE</p><h2>The island is finding<br/><em>its nature.</em></h2></div><p>Explore thirteen views of the latest landscape. Switch between F008 and the earlier Academy09 foundation to compare the same recorded camera.</p></div><div id="details"><FloatingAcademy/></div></section>
    <section className={styles.section} id="evolution"><div className={styles.sectionHead}><div><p className={styles.eyebrow}>EARLIER DEVELOPMENT / F004–F007</p><h2>The work<br/><em>beneath the world.</em></h2></div><p>Open a chapter to explore the architecture, material decisions and atmosphere studies that led here. These earlier candidates remain separate from the current academy.</p></div>
      <details className={styles.historyPanel}><summary>The Hall becomes an island <span>Architecture &amp; development history</span></summary><div className={styles.historyContent}><HallTimeline/></div></details>
      <details className={styles.historyPanel}><summary id="celestial">Finding the sky <span>Earlier F006 atmosphere studies</span></summary><div className={styles.historyContent}><p className={styles.historyNote}>Three earlier courtyard studies explore the celestial direction. Sapphire Reach carries forward into the academy; the alternatives remain preserved art-direction studies.</p><AtmosphereReveal/></div></details>
      <details className={styles.historyPanel}><summary id="craftsmanship">Closer to the craft <span>Earlier Hall comparisons &amp; independent inspection</span></summary><div className={styles.historyContent}><p className={styles.historyNote}>These matched masonry and timber studies belong to the earlier Hall development. Their inspection findings describe the identified F005/F006 candidates, rather than verification of F008.</p><HallComparison/><div className={styles.inspectionSummary}><div><h3>Inspection gives the next step a shape.</h3><p>Q019 recommended closure of the original opening-head and broad crown-band findings for the inspected F006 foundation, while retaining a smaller crown-socket residual and holding wall-foot contact closure. F007 subsequently reported a targeted contact correction in a separate received foundation; that producer report does not supply independent closure.</p><p>The original Q018 marks belong to the historical F005 Review10 candidate and remain available in their own inspection view.</p></div><Link href="/crown-of-ashes/hall-inspection">Open the original Q018 inspection ↗</Link></div></div></details>
      <p className={styles.workshopLink}>Behind the creative work: <Link href="/vestaryn">explore Vestaryn and the specialist workflow ↗</Link></p>
    </section>
    <section className={styles.boundaries} id="boundaries"><details><summary>Development status, image provenance and source credits</summary><p>The featured academy is F008 Living Landscape08, a development candidate / NOT_CANON. Its thirteen matched pairs comprise twelve original F007 camera poses and one separately labelled inward-facing paired pose. The current native identity, capture ledger and image hashes were checked for this local website. The web copies retain source dimensions and decoded pixels; no new native inspection, render or image retouching was performed.</p><p>Earlier architecture, material and atmosphere studies remain preserved. Q018 marks refer to F005 Review10; the Q019 findings above refer to the inspected F006 foundation. Historical inspection, producer verification and human artistic acceptance are distinct.</p><p>Source credit: White Oak Veneer by Jenelle van Heerden / Poly Haven, with a retained CC0 record. F008 nature studies use documented CC0 sources from Poly Haven (tree_small_02, grass_medium_01, fern_02, shrub_04 and rock_face_02) and ambientCG (Rock063 and Ground037). Original sources and native candidates remain preserved.</p><p>The landscape is unfinished. Sparse planting, repeated landform families and authored static water remain refinement work. These stills do not establish movement, collision, traversal, fluid simulation, engine support or performance. Bridge spans remain unbuilt, and the landscape and artistic direction continue to evolve.</p></details></section>
  </main>;
}
