"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "./hall-experience.module.css";
import { HallAnnotations } from "./hall-annotations";

const media = "/media/web008/";
const comparisons = [
  { title:"Tower crown", before:"crown-before", after:"crown-after", label:"F005 / retained source", result:"F006 / corrected foundation", copy:"A broad open band beneath the roof was addressed in the corrected foundation. A later independent review recommends closure of the original broad-band finding while retaining a smaller socket residual." },
  { title:"Opening head", before:"head-before", after:"head-after", label:"F005 / retained source", result:"F006 / corrected foundation", copy:"Targeted masonry corrections replace the thin remnants around the opening. A later independent review recommends closure of the original opening-head finding for the inspected candidate." },
  { title:"Oak craftsmanship", before:"oak-before", after:"oak-after", label:"Earlier material study", result:"Preferred material study", copy:"The material pass develops the timber surface while preserving the architectural construction. The oak long-face material is a documented photographic hybrid; material refinement is separate from construction closure." },
];

export function HallComparison() {
  const [selected, setSelected] = useState(0);
  const [position, setPosition] = useState(50);
  const pair = comparisons[selected];
  return <div className={styles.comparison}>
    <div className={styles.controls} aria-label="Choose a development comparison">{comparisons.map((p,i)=><button type="button" key={p.title} onClick={()=>{setSelected(i);setPosition(50);}} aria-pressed={i===selected}>{p.title}</button>)}</div>
    <div className={styles.compareStage}>
      <Image src={media+pair.before+".webp"} alt={`${pair.title}: ${pair.label}`} fill quality={95} sizes="(max-width: 1455px) 88vw, 1280px" className={styles.compareImage}/>
      <div className={styles.afterLayer} style={{clipPath:`inset(0 0 0 ${position}%)`}}><Image src={media+pair.after+".webp"} alt={`${pair.title}: ${pair.result}`} fill quality={95} sizes="(max-width: 1455px) 88vw, 1280px" className={styles.compareImage}/></div>
      <div className={styles.imageLabels}><span>{pair.label}</span><span>{pair.result}</span></div>
      <div className={styles.divider} style={{left:`${position}%`}} aria-hidden="true"><span>↔</span></div>
      <input className={styles.slider} type="range" min="0" max="100" value={position} onChange={event=>setPosition(Number(event.target.value))} aria-label={`${pair.title} before and after divider`} aria-valuetext={`${position}% earlier view, ${100-position}% revised view`}/>
    </div>
    <div className={styles.compareCaption} aria-live="polite"><p>{pair.copy}</p><span>Drag to compare · Arrow keys adjust the divider<br/>Matched source cameras · Native development stills</span></div>
  </div>;
}

const chapters = [
  {title:"The first construction", stage:"EARLY F004 / COVERED-HALL STUDY", image:"hall-first", alt:"Initial covered-hall architectural proportion study", copy:"A covered-hall proportion study explores an early architectural idea. It predates the later open-court footprint and remains a distinct preserved branch in the evolution of the design.", state:"Earlier design branch · Preserved development study"},
  {title:"The blockout, under review", stage:"EARLY BLOCKOUT / VISUAL REVIEW", image:"q14-guarding", alt:"Historical annotated sheet showing incomplete guarding in the early open-court blockout", copy:"The early open-court blockout gives the Hall a coherent footprint. Independent review examines its elevated edges, roof support and windows, recommending revision before detailed architectural development.", state:"Historical blockout review · Revision recommended for this candidate"},
  {title:"The correction brief", stage:"EARLIER REVIEW / TARGETED RECOMMENDATIONS", image:"q14-roof-junctions", alt:"Historical annotated sheet showing roof crossings in the early Hall blockout", copy:"Closer views turn the review into a practical brief: fit roof junctions, investigate surface interfaces and close partition gaps. These sheets record what needed attention in Blockout02 before the later full-Hall candidate.", state:"Historical findings · Recommendations, not evidence of completed corrections"},
  {title:"The Hall of Mastery", stage:"F005 / FULL-HALL CANDIDATE", image:"hall-mastery", alt:"Full Hall of Mastery architectural candidate from an elevated view", copy:"The reviewed foundations and preferred material direction come together in a complete Hall candidate. Gatehouses, court, galleries and roof fields form a larger architectural composition.", state:"Delivered development candidate · Not Canon"},
  {title:"The sky beyond the Hall", stage:"F006 / SAPPHIRE REACH", image:"sapphire-court", alt:"Courtyard beneath the blue Sapphire Reach celestial study", copy:"An isolated derivative combines targeted construction changes with procedural stars, nebulae and a distant world. Sapphire Reach is the producer’s preferred atmosphere among three studies.", state:"Review delivery complete · Artistic acceptance pending"},
  {title:"The Floating Academy", stage:"F007 / FLOATING ACADEMY09", image:"academy-hero", alt:"Actual F007 Floating Academy09 environmental candidate with floating terrain and the inherited Hall", copy:"The corrected Hall now sits in an original floating terrain candidate with a ceremonial approach, cliff walk, gardens, overlooks, satellite islands and waterfall forms. These are native development stills; gameplay and engine integration remain separate work.", state:"Delivered environment candidate · independent review and artistic acceptance remain separate"},
];

const blockoutReviews = [
  [
    {label:"Guarding", image:"q14-guarding", width:1600, height:1450, title:"Complete the elevated edges", copy:"The original sheet locates incomplete guarding around stairs and gallery ends, with a recommendation to complete the edge protection while retaining the intended openings."},
    {label:"Roof support", image:"q14-roof-bearing", width:1600, height:1320, title:"Resolve the roof support", copy:"Annotated views and producer measurements identify roof-bearing and eave-coverage questions. The recommendation is to establish a clear support concept; this is not structural certification."},
    {label:"Windows", image:"q14-window", width:1600, height:1110, title:"Let the windows remain open", copy:"The sheet records eight buttresses obstructing windows and recommends coordinating the support grid with the openings."},
  ],
  [
    {label:"Roof crossings", image:"q14-roof-junctions", width:1600, height:1420, title:"Fit the roof junctions", copy:"The original marks identify unfitted crossings at the court corners and call for intentional, supported junctions."},
    {label:"Surface interfaces", image:"q14-interfaces", width:1600, height:1240, title:"Investigate the repeating bands", copy:"Repeated arcade bands raise questions about coplanar interfaces. The rendering cause remained provisional; this sheet does not establish disconnected columns."},
    {label:"Partition gaps", image:"q14-partitions", width:1600, height:1320, title:"Finish the partition endpoints", copy:"Producer dimensions and Q arithmetic identify eight 100 mm partition gaps. The recommendation is to fit the endpoints while preserving the door openings."},
  ],
];

export function HallTimeline() {
  const [chapter, setChapter] = useState(0);
  const [review, setReview] = useState(0);
  const item = chapters[chapter];
  const reviewGroup = chapter === 1 ? blockoutReviews[0] : chapter === 2 ? blockoutReviews[1] : undefined;
  const finding = reviewGroup?.[review];
  const image = finding?.image ?? item.image;
  return <div className={styles.timeline}>
    <div className={styles.chapterList} aria-label="Choose a development chapter">{chapters.map((entry, index) => <button type="button" aria-pressed={index === chapter} onClick={() => {setChapter(index);setReview(0);}} key={entry.title}><span className={styles.chapterDot}/><span>{entry.title}</span></button>)}</div>
    <div className={styles.chapterVisual} style={finding ? {aspectRatio:`${finding.width} / ${finding.height}`} : undefined}><Image src={media + image + ".webp"} alt={finding ? `Historical annotated review sheet: ${finding.title}` : item.alt} fill unoptimized sizes="(max-width: 700px) 88vw, (max-width: 1000px) calc(88vw - 232px), (max-width: 1455px) calc(88vw - 282px), 998px"/>{!finding && <a className={styles.fullResolution} href={media + image + ".webp"} target="_blank" rel="noreferrer" aria-label={`Open full-resolution image: ${item.title}`}>View full-resolution image</a>}</div>
    <div className={styles.chapterCopy} aria-live="polite"><span>{item.stage}</span><h3>{item.title}</h3><p>{item.copy}</p>
      {reviewGroup && finding && <div className={styles.blockoutReview}>
        <div className={styles.reviewChoices} role="group" aria-label="Choose an historical review sheet">{reviewGroup.map((entry,index) => <button type="button" key={entry.image} aria-pressed={index === review} onClick={() => setReview(index)}>{entry.label}</button>)}</div>
        <h4>{finding.title}</h4><p>{finding.copy}</p>
        <a className={styles.reviewSource} href={media + image + ".webp"} target="_blank" rel="noreferrer">Open original-size annotated sheet <span>({finding.width} × {finding.height})</span></a>
        <p className={styles.reviewMethod}>Q014 examined supplied stills, drawings and producer measurements. This review did not include a native Blender or Unreal session. These are findings on the early Blockout02 candidate, not a statement of the later Hall’s condition.</p>
      </div>}
      <strong>{item.state}</strong>{item.image === "hall-mastery" && <HallAnnotations/>}</div>
  </div>;
}

const atmospheres = [
  {name:"Sapphire Reach",image:"sky-sapphire-court",text:"Cool sapphire nebulae, mineral blues and warm architectural light. The producer’s preferred direction; artistic acceptance remains pending.",color:"#7fb4d0"},
  {name:"Amethyst Veil",image:"amethyst-court",text:"A violet celestial study from the same courtyard camera. An alternative atmosphere, preserved for comparison rather than presented as a selected world.",color:"#b7a0d4"},
  {name:"Ember Horizon",image:"ember-court",text:"A warmer nebula palette from the same courtyard camera. Another art-direction alternative in the F006 review collection.",color:"#c29b80"},
];

export function AtmosphereReveal() {
  const [selected,setSelected]=useState(0);
  return <div className={styles.reveal}><div className={styles.revealStage}>{atmospheres.map((a,i)=><Image key={a.name} src={media+a.image+".webp"} alt={`${a.name} native courtyard atmosphere study`} fill unoptimized sizes="(max-width: 1090px) 88vw, 960px" className={i===selected?styles.revealed:styles.hiddenSky} aria-hidden={i!==selected}/>)}<a className={styles.fullResolution} href={media+atmospheres[selected].image+".webp"} target="_blank" rel="noreferrer" aria-label={`Open original-size ${atmospheres[selected].name} study`}>Open native sky study</a></div><div className={styles.revealFooter}><div className={styles.atmospheres} aria-label="Choose a celestial atmosphere">{atmospheres.map((a,i)=><button type="button" key={a.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><i style={{background:a.color}}/>{a.name}</button>)}</div><p aria-live="polite">{atmospheres[selected].text}</p></div><p className={styles.disclosure}>Original matched studies: 960 × 640, served without resizing or additional lossy compression. Actual native stills from the same F006 trial camera; the final gallery uses later, larger Sapphire review renders.</p></div>;
}

const gallery = [
  {image:"sapphire-court", title:"The court",text:"Architecture at player height, under the preferred celestial study."},
  {image:"sapphire-gallery", title:"The gallery",text:"Warm lanterns and framed views connect the interior edge to the sky."},
  {image:"sapphire-interior", title:"The chamber",text:"A dimmer architectural shell. Furnishing and interactive readability remain open."},
  {image:"stone-detail", title:"The material language",text:"Limestone, inlay and measured surface detail from the earlier material study."},
];

export function HallGallery() {
  const [open,setOpen]=useState<number|null>(null);
  const triggers=useRef<Array<HTMLButtonElement|null>>([]);
  function close(){const previous=open;setOpen(null);if(previous!==null)triggers.current[previous]?.focus();}
  return <><div className={styles.gallery}>{gallery.map((g,i)=><button type="button" ref={element=>{triggers.current[i]=element;}} key={g.image} onClick={()=>setOpen(i)} aria-label={`Enlarge ${g.title.toLowerCase()}`}><div><Image src={media+g.image+".webp"} alt={g.title+" — actual development render"} fill quality={95} sizes="(max-width: 700px) 88vw, (max-width: 1455px) 44vw, 626px"/></div><span><strong>{g.title}</strong><i aria-hidden="true">＋</i></span><p>{g.text}</p></button>)}</div>{open!==null&&<div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={gallery[open].title} onKeyDown={event=>{if(event.key==="Escape")close();if(event.key==="Tab"){event.preventDefault();}}} onClick={close}><button type="button" autoFocus onClick={event=>{event.stopPropagation();close();}} aria-label="Close enlarged image">Close image ×</button><div className={styles.lightboxImage}><Image src={media+gallery[open].image+".webp"} alt={gallery[open].title+" — enlarged development still"} fill unoptimized sizes="95vw" style={{objectFit:"contain"}}/></div><p>{gallery[open].text}</p></div>}</>;
}
