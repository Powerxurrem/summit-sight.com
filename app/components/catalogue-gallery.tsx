"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductMedia } from "../lib/catalogue";
import styles from "./catalogue.module.css";

export function CatalogueGallery({ items, title }: { items: ProductMedia[]; title: string }) {
  const [active, setActive] = useState(0);
  const current = items[active];
  const multiple = items.length > 1;

  function move(direction: number) {
    setActive(index => (index + direction + items.length) % items.length);
  }

  return (
    <figure className={styles.gallery} aria-label={`${title} media gallery`}>
      <div className={styles.galleryStage}>
        {current ? current.kind === "image" ? <Image key={current.src} src={current.src} alt={current.alt} fill sizes="(max-width:900px) 90vw, 58vw" unoptimized={current.src.startsWith("/media/catalogue/")} loading={active === 0 ? "eager" : "lazy"} className={styles.galleryImage}/> : <video key={current.src} src={current.src} poster={current.poster} aria-label={current.alt} controls playsInline preload="metadata">{current.captions && <track default kind="captions" src={current.captions} srcLang="en" label="English"/>}</video> : <div className={styles.textCover}><span>Summit Sight</span><strong>{title}</strong></div>}
      </div>
      {current && <figcaption className={styles.galleryCaption}><span aria-live="polite">{current.alt}</span>{multiple && <span>{active + 1} / {items.length}</span>}</figcaption>}
      {multiple && <div className={styles.galleryControls}>
        <button type="button" className={styles.galleryArrow} aria-label="Previous gallery image" onClick={() => move(-1)}>←</button>
        <div className={styles.thumbnails} role="group" aria-label="Select a gallery item" onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            const direction = event.key === "ArrowLeft" ? -1 : 1;
            const index = (active + direction + items.length) % items.length;
            setActive(index);
            event.currentTarget.querySelectorAll<HTMLButtonElement>("button")[index]?.focus();
          }
        }}>
          {items.map((item, index) => {
            const src = item.kind === "image" ? item.src : item.poster;
            return <button key={item.src} type="button" className={styles.thumbnail} aria-label={`View ${item.kind} ${index + 1}: ${item.alt}`} aria-pressed={index === active} onClick={() => setActive(index)}>{src ? <Image src={src} alt="" fill sizes="100px" className={styles.coverImage}/> : <span aria-hidden="true">▷</span>}</button>;
          })}
        </div>
        <button type="button" className={styles.galleryArrow} aria-label="Next gallery image" onClick={() => move(1)}>→</button>
      </div>}
    </figure>
  );
}
