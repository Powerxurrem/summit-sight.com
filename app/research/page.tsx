import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, ProjectCTA } from "../components/brand";
import { researchThemes } from "../lib/studio";
import styles from "../chapter.module.css";

export const metadata: Metadata = { title: "Beyond the Frame", description: "Studio research into more expressive worlds, character movement, digital forms and independent creative production.", alternates: { canonical: "/research" } };

export default function Research() {
  return <main id="main"><div className="page-container">
    <section className={styles.intro}><p className="eyebrow">STUDIO RESEARCH / ONGOING EXPLORATION</p><h1>Beyond<br/><em>the Frame.</em></h1><p>Every world, character and scene brings a new question. We are investing in the creative technologies that may help us answer the next one.</p></section>
    <section className={styles.researchFeature}><figure><Image src="/media/about-material-study.webp" alt="Glass and folded metal in warm light, an original AI-generated material study" fill preload sizes="(max-width:760px) 88vw, 44vw"/><figcaption>Visual study · Light, form &amp; possibility</figcaption></figure><div><p className="eyebrow">CURIOSITY WITH A CREATIVE PURPOSE</p><h2>Start with<br/><em>what we want to make.</em></h2><p>A place with atmosphere. A gesture that feels intentional. A scene whose separate parts belong together. Our research starts with these creative needs and returns to the work for perspective.</p><p className={styles.note}>The imagery here is an existing visual study. It illustrates the creative direction, rather than a demonstration of a new geometry system.</p></div></section>
    <section className={styles.section} aria-label="Research directions"><div className={styles.themes}>{researchThemes.map(([number,title,copy])=><article key={number}><span>{number} / RESEARCH DIRECTION</span><h3>{title}</h3><p>{copy}</p></article>)}</div><p className={styles.boundary}>These are active questions and directions of exploration. Selected previews show individual studies; they do not establish finished tools or generally available features. We will share more as the work develops.</p></section>
    <section className={styles.section}><p className="eyebrow">VISIBLE WORK / OPEN QUESTIONS</p><div className={styles.sectionHead}><h2>See where<br/><em>the questions begin.</em></h2><p>Explore the existing creative studies and development stories that give our research a practical context.</p></div><div className={styles.links}><Link href="/crown-of-ashes" className="text-link">World development <Arrow diagonal/></Link><Link href="/work#character-performance" className="text-link">Character performance study <Arrow diagonal/></Link><Link href="/vestaryn" className="text-link">Vestaryn in development <Arrow diagonal/></Link></div></section>
  </div><ProjectCTA/></main>;
}
