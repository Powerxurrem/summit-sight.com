"use client";

import Image from "next/image";
import { useState } from "react";
import { academyViews, academyImage, type AcademyVersion } from "../lib/floating-academy";
import styles from "./floating-academy.module.css";

export function FloatingAcademy() {
  const [selected, setSelected] = useState(0);
  const [version, setVersion] = useState<AcademyVersion>("f008");
  const current = academyViews[selected];
  const source = academyImage(current.id, version);
  const latest = version === "f008";
  return <div className={styles.experience}>
    <div className={styles.tabs} role="group" aria-label="Explore thirteen Floating Academy views">{academyViews.map((view, index) => <button type="button" key={view.id} aria-pressed={selected === index} onClick={() => setSelected(index)}>{view.label}</button>)}</div>
    <div className={styles.comparisonBar}><div role="group" aria-label="Compare academy development versions"><button type="button" aria-pressed={latest} onClick={() => setVersion("f008")}>Latest / F008</button><button type="button" aria-pressed={!latest} onClick={() => setVersion("f007")}>Earlier / F007</button></div><p>Same camera. Earlier foundation, latest landscape.</p></div>
    <div className={styles.image}><Image key={source} src={source} alt={`${current.label} — actual ${latest ? "F008 Living Landscape08" : "F007 Floating Academy09"} native development still`} fill unoptimized sizes="(max-width:1455px) 88vw, 1280px"/><a href={source} target="_blank" rel="noreferrer">Open full-resolution view</a></div>
    <div className={styles.caption} aria-live="polite"><span>{latest ? "F008 / LIVING LANDSCAPE08" : "F007 / FLOATING ACADEMY09"} / NATIVE STILL{current.supplemental ? " / NEW MATCHED CAMERA" : ""}</span><h3>{current.title}</h3><p>{latest ? current.copy : "The preserved Academy09 foundation, shown from the same recorded camera as the latest F008 image. Switch to Latest to inspect the nature treatment."}</p></div>
  </div>;
}
