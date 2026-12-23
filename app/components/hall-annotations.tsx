"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { hallInspection } from "../lib/hall-inspection";
import styles from "./hall-annotations.module.css";

const media = "/media/web008/";

export function HallAnnotations({ expanded = false }: { expanded?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(true);
  const view = hallInspection[selected];

  return <section className={styles.inspection} aria-label="Historical visual review annotations">
    <div className={styles.heading}><div><span>HISTORICAL HALL STUDY / VISUAL REVIEW</span><h4>The inspection marks, in context.</h4></div><button type="button" className={styles.toggle} aria-pressed={visible} onClick={() => setVisible(!visible)}>{visible ? "Hide inspection marks" : "Show inspection marks"}</button></div>
    <div className={styles.tabs} aria-label="Choose an annotated inspection view">{hallInspection.map((item, index) => <button key={item.id} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}</div>
    <div className={styles.stage}>
      <Image src={media + view.image} alt={view.title + " — original historical development render"} fill unoptimized sizes="(max-width: 700px) 88vw, 1200px"/>
      {visible && <Image src={media + view.overlay} alt="" aria-hidden="true" className={styles.overlay} fill unoptimized/>}
    </div>
    <div className={styles.caption} aria-live="polite"><h5>{view.title}</h5><p>{view.caption}</p><div className={styles.current}><span>LATER DEVELOPMENT / SEPARATE STATUS</span><p>{view.currentStatus}</p></div></div>
    <div className={styles.links}>{!expanded && <Link href="/crown-of-ashes/hall-inspection">View the larger annotated review</Link>}<a href={media + view.image} target="_blank" rel="noreferrer">Open unmarked native image</a><a href={media + "hall-mastery-annotated.webp"} target="_blank" rel="noreferrer">Six-view labelled contact sheet</a></div>
    <p className={styles.note}>The original SVG marks are layered over their exact source renders, in the original 1200 × 800 coordinate space. These preserve the historical observations; later findings and corrections retain their own status.</p>
  </section>;
}
