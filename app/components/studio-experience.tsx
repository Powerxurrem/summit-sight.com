"use client";

import { useState } from "react";
import { environmentCapabilities } from "../lib/vestaryn-architecture";
import styles from "./studio-experience.module.css";

const departments = [
  { id: "A", name: "Research & systems", role: "Find the technical foundation.", copy: "Investigates methods, checks sources and develops the studio’s supporting systems.", handoff: "Verified references and technical guidance" },
  { id: "B", name: "Image & audio", role: "Explore how a world looks and sounds.", copy: "Develops visual and audio studies, with provenance and human review retained.", handoff: "Reviewable image and audio candidates" },
  { id: "C", name: "Character & stage", role: "Give ideas a physical form.", copy: "Works on character form, grooming and spatial foundations in preserved derivatives.", handoff: "Editable character and stage candidates" },
  { id: "D", name: "Web & presentation", role: "Make the work understandable.", copy: "Connects the studio’s work to a clear, evidence-led visitor experience.", handoff: "Local website candidates for human review" },
  { id: "E", name: "Performance", role: "Bring characters into motion.", copy: "Develops native movement and performance studies for review in their intended context.", handoff: "Performance candidates and review evidence" },
  { id: "F", name: "Environment & assets", role: "Build with a craftsperson’s eye.", copy: "Develops architecture, materials and reusable assets, preserving earlier foundations.", handoff: "Versioned native assets and matched visual studies" },
  { id: "G", name: "Visual effects", role: "Give the moment its atmosphere.", copy: "Creates effects and presentation systems that consume the state supplied by gameplay.", handoff: "Scoped effects and integration contracts" },
  { id: "H", name: "Gameplay & integration", role: "Make the interaction work.", copy: "Owns gameplay outcomes and brings approved inputs together into native candidates.", handoff: "Editable integration candidates and native checks" },
  { id: "I", name: "Narrative & continuity", role: "Keep the world coherent.", copy: "Develops narrative intent and continuity while retaining the distinction between proposals and Canon.", handoff: "Source-bound narrative and design proposals" },
  { id: "Q", name: "Independent Quality Council", role: "Ask what the evidence establishes.", copy: "Inspects an identified candidate against a stated contract. Findings can support progress, request revision or remain inconclusive.", handoff: "Independent findings and direct escalation to Human HQ; final acceptance stays human" },
];

export function StudioNetwork() {
  const [selected, setSelected] = useState("F");
  const current = departments.find(d => d.id === selected)!;
  return <div className={styles.network}>
    <div className={styles.networkTop}><div><span className={styles.mini}>HUMAN HQ</span><strong>Creative direction. Reviewed scope. Final authority.</strong></div></div>
    <div className={styles.networkAuthority}><span>Human authorization ↓</span><span>↑ Independent Q reports directly to Human HQ</span></div>
    <div className={styles.networkEnvironment}>
      <div className={styles.environmentHeading}><div><span className={styles.mini}>THE AI PRODUCTION OPERATING ENVIRONMENT</span><h3>Vestaryn</h3></div><span className={styles.smallPill}>Architecture in development</span></div>
      <div className={styles.capabilityGrid}>{environmentCapabilities.map(item => <article id={item.id} key={item.id}><span className={styles.mini}>{item.mark} / {item.short}</span><h3>{item.name}</h3><p>{item.purpose}</p><span className={styles.capabilityState}>{item.state}</span><p className={styles.capabilityBoundary}>{item.boundary}</p></article>)}</div>
      <div className={styles.networkBody}>
        <div className={styles.explorerControls}>
          <div className={styles.productionPanel}><span className={styles.mini}>SPECIALIST DEPARTMENTS A–I / PRODUCTION & CRAFTSMANSHIP</span><div className={styles.departmentGrid} aria-label="Explore production departments A through I">{departments.filter(d => d.id !== "Q").map(d => <button key={d.id} type="button" aria-pressed={selected === d.id} aria-controls="department-detail" onClick={() => setSelected(d.id)}><span>{d.id}</span><strong>{d.name}</strong></button>)}</div></div>
          <aside className={styles.qualityCouncil} id="quality-council"><span className={styles.mini}>INDEPENDENT INSPECTION / SEPARATE FROM PRODUCTION</span><button type="button" aria-pressed={selected === "Q"} aria-controls="department-detail" onClick={() => setSelected("Q")}><span>Q</span><strong>Independent Quality Council</strong><i aria-hidden="true">↗</i></button><p>Q owns its findings and reports directly to Human HQ. It does not report through production. Vesty and the Executive Assistant can surface findings; they cannot rewrite Q’s conclusions.</p><span className={styles.capabilityState}>Implemented · scoped independent inspections</span></aside>
        </div>
        <div className={styles.departmentDetail} id="department-detail" aria-live="polite" aria-atomic="true"><span className={styles.mini}>{current.id === "Q" ? "Q / INDEPENDENT INSPECTION" : `DEPARTMENT ${current.id}`}</span><h3>{current.role}</h3><p>{current.copy}</p><div><span className={styles.mini}>THE HANDOFF</span><p>{current.handoff}</p></div><span className={styles.detailMark} aria-hidden="true">{current.id}</span></div>
      </div>
      <div className={styles.networkFooter}><span>Shared context</span><span>Managed execution</span><span>Independent findings</span><span>Human decisions</span></div>
      <p className={styles.note}>Interactive architecture illustration, with local implementation boundaries shown above. Selection does not contact a department. Nine production identities and Q do not imply simultaneous workers or fully autonomous studio operation.</p>
    </div>
  </div>;
}

const scenarios = [
  { title: "A delivery arrives", before: ["Environment team: the revised hall is ready.", "A second note adds the preview images.", "Which candidate is ready, and what still needs review?"], heading: "One candidate. One review context.", status: "Delivery to review", summary: "Related notices can be associated with the identified project and delivery. The original messages remain available.", held: "Review the candidate. A delivery receipt does not grant artistic acceptance." },
  { title: "An issue is repaired", before: ["A technical check failed.", "A later message reports a correction.", "The old warning is still in the history."], heading: "Keep the repair and its history.", status: "Recorded interpretation", summary: "A source-bound assessment can record that a later repair addresses a historical issue, while preserving the original failure and its evidence.", held: "Interpretation is assisted. Uncertain or stale evidence stays unresolved." },
  { title: "Q has a finding", before: ["Production supplies a revised candidate.", "Q supports one correction, with another issue still open.", "Can the next workshop proceed?"], heading: "Progress, with the finding attached.", status: "Human attention", summary: "Independent findings stay visible beside production progress. A scoped closure does not erase unrelated open findings.", held: "Q can escalate directly to Human HQ. A person decides the next scope; inspection does not grant creative approval." },
];

export function CommunicationExample() {
  const [active, setActive] = useState(0);
  const item = scenarios[active];
  return <div className={styles.communication}>
    <div className={styles.segmented} aria-label="Choose a communication example">{scenarios.map((s, i) => <button type="button" key={s.title} aria-pressed={active === i} onClick={() => setActive(i)}>{s.title}</button>)}</div>
    <div className={styles.beforeAfter}>
      <div className={styles.rawMessages}><span className={styles.mini}>BEFORE / SCATTERED CONTEXT</span>{item.before.map((line,i) => <div key={line}><span>{i === 2 ? "Review question" : "Studio message"}</span><p>{line}</p></div>)}</div>
      <div className={styles.reconciled} aria-live="polite"><div className={styles.summaryHead}><span className={styles.mini}>WITH EXECUTIVE ASSISTANT</span><span className={styles.smallPill}>{item.status}</span></div><h3>{item.heading}</h3><p>{item.summary}</p><div className={styles.decision}><span className={styles.mini}>WHAT STAYS WITH A PERSON</span><p>{item.held}</p></div><span className={styles.sourceChip}>Original sources retained</span><span className={styles.sourceChip}>Processing history retained</span></div>
    </div>
    <p className={styles.note}>Illustrative interface recreation with fictional messages. Administrative processing is implemented; semantic interpretation has been assisted. No live inbox, automatic reply or production action is connected.</p>
  </div>;
}

const workflow = [
  ["Direction", "Define what good means.", "A person sets the creative intent and reviews the scope, sources, output and boundaries before authorizing work.", "Human authority"],
  ["Production", "Make an identifiable candidate.", "Specialists work within the approved scope. Resource claims and dependencies help coordinate the workstation; outputs are registered with exact identities.", "Bounded execution"],
  ["Inspection", "Check the actual result.", "A separate Q inspection uses explicit criteria and permitted methods. A finding can recommend acceptance, revision or an inconclusive outcome.", "Independent evidence"],
  ["Refinement", "Correct what the evidence reveals.", "Targeted revisions preserve the original. Reinspection is tied to the revised candidate; unrelated successful work and historical failures remain visible.", "Versioned correction"],
  ["Human review", "Decide what comes next.", "Technical findings inform the decision. Artistic acceptance, release and Canon remain distinct human decisions; no delivery or inspection can award them automatically.", "Creative control"],
];

export function ProductionWorkflow() {
  const [step, setStep] = useState(0);
  return <div className={styles.workflow}><div className={styles.workflowSteps} aria-label="Explore the production workflow">{workflow.map((w,i) => <button type="button" key={w[0]} aria-pressed={step === i} onClick={() => setStep(i)}><span className={styles.stepSymbol} aria-hidden="true">{["◇","▱","◎","↻","✦"][i]}</span><strong>{w[0]}</strong></button>)}</div><div className={styles.workflowDetail} aria-live="polite"><span className={styles.mini}>{workflow[step][3]}</span><h3>{workflow[step][1]}</h3><p>{workflow[step][2]}</p></div></div>;
}
