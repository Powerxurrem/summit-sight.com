import styles from "./vestaryn-layers.module.css";

const responsibilities = [
  ["Project drafting", "Turns conversations into versioned, reviewable proposals."],
  ["Source binding", "Pins exact source and delivery file identities."],
  ["Routing", "Directs authorized assignments to the relevant specialists."],
  ["Dependencies", "Connects eligible stages to their required upstream deliveries."],
  ["Resources", "Schedules recorded CPU, RAM, VRAM and exclusive-resource claims."],
  ["Communications", "Carries departmental questions, replies and checkpoints."],
  ["History", "Retains revisions, diagnostics, attempts and escalation."],
  ["Independent inspection", "Routes exact deliveries to Q and preserves its separate findings."],
];

const departments = [
  ["A", "Studio systems"],
  ["B", "Media production"],
  ["C", "Character & stage"],
  ["D", "Website"],
  ["E", "Character performance"],
  ["F", "Assets & architecture"],
  ["G", "Native effects"],
  ["H", "Gameplay"],
  ["I", "Narrative"],
  ["Q", "Independent inspection"],
];

export function VestarynLayers() {
  return <figure className={styles.diagram} aria-label="HQ, Vestaryn and specialist departments: layered orchestration architecture" aria-describedby="vestaryn-layer-caption">
    <div className={styles.hq}>
      <p className={styles.label}>HUMAN AUTHORITY</p>
      <h3>HQ</h3>
      <p>Sets direction. Authorizes exact production scope.<br/>Decides final acceptance.</p>
    </div>

    <div className={styles.connector}>
      <span><span aria-hidden="true">↓</span> Briefs & authorization</span>
      <span><span aria-hidden="true">↑</span> Proposals, evidence & escalation</span>
    </div>

    <div className={styles.orchestrator}>
      <div className={styles.layerHeading}>
        <div><p className={styles.label}>THE ORCHESTRATION LAYER</p><h3>Vestaryn</h3></div>
        <p>Prepares, coordinates <br/>and records the work.</p>
      </div>
      <div className={styles.responsibilities}>{responsibilities.map(([title, copy]) => <div key={title}><h4>{title}</h4><p>{copy}</p></div>)}</div>
    </div>

    <div className={styles.connector}>
      <span><span aria-hidden="true">↓</span> Authorized assignments</span>
      <span><span aria-hidden="true">↑</span> Specialist outputs, Q findings & blockers</span>
    </div>

    <div className={styles.specialists}>
      <div className={styles.layerHeading}>
        <div><p className={styles.label}>SPECIALIST EXECUTION & INSPECTION</p><h3>Departments</h3></div>
        <p>Apply specialist skills. <br/>Return outputs and findings.</p>
      </div>
      <ul className={styles.departments}>{departments.map(([id, name]) => <li key={id} className={id === "Q" ? styles.inspection : undefined}><span aria-hidden="true">{id}</span><span><span className={styles.departmentId}>Department {id}</span><strong>{name}</strong></span></li>)}</ul>
    </div>

    <figcaption id="vestaryn-layer-caption" className={styles.caption}>
      <p><strong>Independent review stays independent.</strong> Q performs technical inspection separately from the producer. Vestaryn coordinates the review and preserves its findings. HQ retains approval and the final decision.</p>
      <p>Simplified development architecture. Ten departmental identities are connected; managed communications have been demonstrated with two. Resource bookings are recorded policies, and native workloads require project-specific validation.</p>
    </figcaption>
  </figure>;
}
