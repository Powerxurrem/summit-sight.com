import styles from "./portfolio.module.css";

const stages = [
  ["01", "Prepare", "Conversation → versioned draft"],
  ["02", "Authorize", "Human review of scope & limits"],
  ["03", "Produce", "Dependencies & resource windows"],
  ["04", "Inspect", "Exact delivery → independent review"],
];

export function CoordinationDiagram({ compact = false }: { compact?: boolean }) {
  return <figure className={`${styles.diagram} ${compact ? styles.compactDiagram : ""}`} aria-label="Vestaryn workflow architecture">
    <div className={styles.diagramTop}><span>VESTARYN</span><span>COORDINATION LAYER</span></div>
    <div className={styles.diagramNetwork} aria-hidden="true"><svg viewBox="0 0 480 160" fill="none"><path d="M0 130 100 130 190 24 245 91 292 45 390 130 480 130M100 130 190 70 245 112 292 80 390 130M190 24V70M245 91V112M292 45V80" stroke="currentColor" strokeWidth="1"/><path d="M40 151h400M80 10v140M400 10v140" stroke="currentColor" strokeOpacity=".18"/><circle cx="190" cy="24" r="3" fill="currentColor"/><circle cx="292" cy="45" r="3" fill="currentColor"/></svg><span>Specialists connected by a shared process.</span></div>
    <ol className={styles.diagramStages}>{stages.map(([number, title, description]) => <li key={number}><span>{number}</span><div><strong>{title}</strong><p>{description}</p></div><span aria-hidden="true">↓</span></li>)}</ol>
    <div className={styles.diagramDecision}><span className="status-dot"/>Human decision<span>Creative acceptance stays human.</span></div>
    <figcaption>Architecture diagram · simplified from development workflows</figcaption>
  </figure>;
}
