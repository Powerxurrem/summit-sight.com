import Image from "next/image";
import Link from "next/link";
import { Arrow, ProjectCTA } from "./components/brand";
import { studioDisciplines, selectedWork } from "./lib/studio";
import styles from "./chapter.module.css";

export default function Home() {
  return <main id="main">
    <section className={styles.hero}>
      <Image src="/media/web009d-f008/f008-hero-sky.webp" alt="The Floating Academy beneath the blue planet of Sapphire Reach" fill preload sizes="100vw" className={styles.heroImage}/>
      <div className={styles.shade}/>
      <div className={`page-container ${styles.heroCopy}`}>
        <p className="eyebrow">INDEPENDENT CREATIVE TECHNOLOGY STUDIO</p>
        <h1>Beyond<br/><em>the summit.</em></h1>
        <p>Worlds to enter. Stories to feel.<br/>New ways to bring them to life.</p>
        <div className={styles.actions}><Link href="#selected-work" className="button button-light">Explore the work <Arrow diagonal/></Link><Link href="/research" className="text-link">Beyond the Frame <Arrow/></Link></div>
      </div>
      <div className={`page-container ${styles.heroFoot}`}><span>IMAGINATION / CRAFT / EXPLORATION</span><Link href="/crown-of-ashes">Crown of Ashes · Development still ↗</Link></div>
    </section>
    <section className={`page-container ${styles.statement}`}><p className="eyebrow">THE NEXT CHAPTER</p><div><h2>Creative worlds.<br/><em>Technical curiosity.</em></h2><p>Summit Sight brings original game and world development, cinematic storytelling, character creation, animation, environments and music into one independent studio. The work shapes the questions. Research opens up new possibilities.</p></div></section>
    <span id="explore"/><section id="selected-work" className={`page-container ${styles.section}`}>
      <div className={styles.sectionHead}><div><p className="eyebrow">01 / A FEW DOORS INTO THE STUDIO</p><h2>Step into<br/><em>the work.</em></h2></div><p>Original recordings, worlds in development and visual experiments. Each has a different story—and its own stage of development.</p></div>
      <div className={styles.cards}>{selectedWork.map(work => <article key={work.title}><Link href={work.href} className={styles.card}><div className={styles.cardImage}><Image src={work.image} alt={work.alt} fill sizes="(max-width:760px) 88vw, 29vw"/><span>{work.status}</span></div><div className={styles.cardCopy}><p className="eyebrow">{work.category}</p><h3>{work.title}</h3><p>{work.copy}</p><span className="text-link">{work.action}<Arrow diagonal/></span></div></Link></article>)}</div>
    </section>
    <section className={`page-container ${styles.section}`}><div className={styles.sectionHead}><div><p className="eyebrow">02 / ACROSS DISCIPLINES</p><h2>Different crafts.<br/><em>A shared imagination.</em></h2></div><Link href="/services" className="text-link">Creative capabilities <Arrow diagonal/></Link></div><div className={styles.disciplines}>{studioDisciplines.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
    <section className={`page-container ${styles.section}`}><div className={styles.researchFeature}><figure><Image src="/media/about-material-study.webp" alt="An original AI-generated study of glass, brushed metal and warm light" fill sizes="(max-width:760px) 88vw, 44vw"/><figcaption>Light, form &amp; possibility · AI-generated study</figcaption></figure><div><p className="eyebrow">03 / BEYOND THE FRAME</p><h2>The next question<br/><em>is part of the work.</em></h2><p>More expressive worlds. More natural movement. Thoughtful ways to shape and assemble a scene. We are exploring the creative technologies behind the things we want to make.</p><p className={styles.note}>Ongoing research, shared through selected studies.</p><Link href="/research" className="text-link">Follow our curiosity <Arrow diagonal/></Link></div></div></section>
    <section id="flagship" className={`page-container ${styles.section} ${styles.vestaryn}`}><div><p className="eyebrow">VESTARYN / IN DEVELOPMENT</p><h2>Room for the work.<br/><em>Continuity for the idea.</em></h2></div><div><p>Vestaryn explores how creative production can carry its context from an initial conversation to a considered result. An evolving production environment, shaped by the studio&apos;s own work and guided by people.</p><Link href="/vestaryn" className="text-link">Discover Vestaryn <Arrow diagonal/></Link></div></section>
    <ProjectCTA/>
  </main>;
}
