import Link from "next/link";
import { environmentCapabilities, productionDepartments } from "../lib/vestaryn-architecture";
import styles from "./vestaryn-environment.module.css";

export function VestarynEnvironment({ compact = false }: { compact?: boolean }) {
  return <figure className={`${styles.diagram} ${compact ? styles.compact : ""}`} aria-label="Vestaryn production environment, directed by Human HQ, with independent Q reporting directly to HQ">
    <div className={styles.hq}><span className={styles.label}>HUMAN HQ</span><strong>Creative direction & final authority</strong></div>
    <div className={styles.authority}><span>Reviewed scope ↓</span><span className={styles.escalation}>↑ Q reports directly to HQ</span></div>
    <div className={styles.environment}>
      <div className={styles.environmentTitle}><div><span className={styles.label}>THE PRODUCTION OPERATING ENVIRONMENT</span><strong>Vestaryn</strong></div><span className={styles.version}>IN DEVELOPMENT</span></div>
      <div className={styles.services}>{environmentCapabilities.map(item => <Link key={item.id} href={`/vestaryn#${item.id}`} className={item.id === "execution-controller" ? styles.controller : ""}><span className={styles.serviceMark} aria-hidden="true">{item.mark}</span><div><strong>{item.name}</strong><small>{item.short}</small></div><span className={styles.linkArrow} aria-hidden="true">↗</span></Link>)}</div>
      <div className={styles.sharedBus}><span/><p>Shared context · explicit handoffs · retained evidence</p><span/></div>
      <div className={styles.workLanes}>
        <Link href="/vestaryn#studio" className={styles.production}><span className={styles.label}>PRODUCTION & CRAFT</span><strong>Specialist departments</strong><div className={styles.letters} aria-label="Departments A through I">{productionDepartments.map(id => <span key={id}>{id}</span>)}</div></Link>
        <Link href="/vestaryn#quality-council" className={styles.quality}><span className={styles.label}>INDEPENDENT INSPECTION</span><strong><span>Q</span> Quality Council</strong><small>Own findings. Direct HQ escalation.</small></Link>
      </div>
    </div>
    <figcaption>Architecture illustration · capabilities have different maturity levels.<br/>Human-directed local development; fully autonomous studio operation is not established.</figcaption>
  </figure>;
}
