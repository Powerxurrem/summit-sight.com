import styles from "./vestaryn-layers.module.css";

const responsibilities = [
  ["Managed production", "Routes approved tasks and checks which prerequisites must finish first."],
  ["Departmental communication", "Carries questions, clarification, progress and blockers between specialists."],
  ["Resource coordination", "Books declared compute, memory and shared tools within reviewed time and spending limits."],
  ["Sources & history", "Connects exact input versions to deliveries, attempts, diagnostics and decisions."],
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
];

export function VestarynLayers() {
  return <figure className={styles.diagram} aria-label="Vestaryn architecture: human direction, Vesty, coordinated departments and independent inspection" aria-describedby="vestaryn-layer-caption">
    <div className={styles.hq}>
      <p className={styles.label}>01 / HUMAN DIRECTION</p>
      <h3>HQ</h3>
      <p>Sets direction. Authorizes exact production scope.<br/>Decides final acceptance.</p>
    </div>

    <div className={styles.connector}>
      <span><span aria-hidden="true">↓</span> Briefs & authorization</span>
      <span><span aria-hidden="true">↑</span> Proposals, evidence & escalation</span>
    </div>

    <div className={styles.orchestrator}>
      <div className={styles.director}>
        <div><p className={styles.label}>THE CONVERSATIONAL DIRECTOR</p><h3>Vesty</h3></div>
        <p>Discuss the goal. Retrieve sources. Clarify requirements. Prepare a versioned plan for HQ to review.</p>
        <span>Conversation prepares the work. Human approval authorizes it.</span>
      </div>
      <div className={styles.layerHeading}>
        <div><p className={styles.label}>02 / CONTROL & COORDINATION</p><h3>Vestaryn</h3></div>
        <p>The controller checks authority, <br/>coordinates execution and records outcomes.</p>
      </div>
      <div className={styles.responsibilities}>{responsibilities.map(([title, copy]) => <div key={title}><h4>{title}</h4><p>{copy}</p></div>)}</div>
    </div>

    <div className={styles.connector}>
      <span><span aria-hidden="true">↓</span> Authorized assignments</span>
      <span><span aria-hidden="true">↑</span> Specialist outputs, Q findings & blockers</span>
    </div>

    <div className={styles.specialists}>
      <div className={styles.layerHeading}>
        <div><p className={styles.label}>SPECIALIST EXECUTION</p><h3>Nine production departments.</h3></div>
        <p>Different skills. <br/>One explicit assignment per worker.</p>
      </div>
      <ul className={styles.departments}>{departments.map(([id, name]) => <li key={id}><span aria-hidden="true">{id}</span><span><span className={styles.departmentId}>Department {id}</span><strong>{name}</strong></span></li>)}</ul>
      <div className={styles.communication}><span aria-hidden="true">↔</span><p><strong>A shared communication channel</strong>Questions, replies and checkpoints are recorded and routed through Vestaryn.</p><span aria-hidden="true">↔</span></div>
    </div>

    <div className={styles.connector}><span><span aria-hidden="true">↓</span> Exact outputs, with evidence and limitations</span></div>
    <div className={styles.review}>
      <div><p className={styles.label}>03 / DELIVERY</p><h3>Registered outputs</h3><p>Identify the exact files and version produced. Registration records a delivery; acceptance is a separate decision.</p></div>
      <div className={styles.inspection}><p className={styles.label}>DEPARTMENT Q / INDEPENDENT INSPECTION</p><h3>A separate pair of eyes.</h3><p>The tenth department checks the exact candidate using permitted methods. Findings and untested requirements stay visible.</p></div>
      <div><p className={styles.label}>HUMAN DECISION</p><h3>Back to HQ</h3><p>Review the output, inspection and open questions. Decide acceptance, further work or a stop.</p></div>
    </div>
    <div className={styles.history}><p className={styles.label}>RETAINED OPERATIONAL HISTORY</p><p>Approved scope <span aria-hidden="true">→</span> Attempts & blockers <span aria-hidden="true">→</span> Deliveries <span aria-hidden="true">→</span> Q findings <span aria-hidden="true">→</span> HQ decisions</p></div>

    <figcaption id="vestaryn-layer-caption" className={styles.caption}>
      <p><strong>Independent review stays independent.</strong> Q performs technical inspection separately from the producer. Vestaryn coordinates the review and preserves its findings. HQ retains approval and the final decision.</p>
      <p>Simplified development architecture, not a live activity display. Ten departmental identities do not mean ten simultaneous workers. Availability, resource bookings and native workloads require project-specific validation.</p>
    </figcaption>
  </figure>;
}
