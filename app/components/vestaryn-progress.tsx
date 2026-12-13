import portfolio from "./portfolio.module.css";
import styles from "./vestaryn-progress.module.css";

const handoffs = [
  ["I", "Narrative", "Defines the intended interaction and continuity."],
  ["C", "Character & stage", "Supplies spatial references for assembly."],
  ["G", "Native effects", "Supplies six mesh and material packages."],
  ["H", "Gameplay", "Owns the integration, state and native checks."],
];

const lessons = [
  {
    title: "Give inspection a workable contract.",
    found: "Both Q workers reached their five-minute limit. Some requested conclusions also needed methods outside the permitted inspection scope.",
    changed: "New missions name an evidence owner and permitted method for each requirement. Versioned execution profiles make the time allowance explicit.",
    open: "The historical inspection remains incomplete. Longer time choices have not yet been validated by a long-duration production trial.",
  },
  {
    title: "Spend effort on the result.",
    found: "Repeated checks, a path-format false alarm and a report-writing error consumed time. A process could close without registering a useful delivery.",
    changed: "An eight-part mission format separates outcome, inputs, deliverables and boundaries. Existing deterministic reporting tools are reused.",
    open: "These changes need comparable new tasks to establish their effect on completion time and quality. No efficiency gain is claimed yet.",
  },
  {
    title: "Keep conversation and execution distinct.",
    found: "Production already ran in background workers, but conversation and supervision still shared one application process.",
    changed: "Reviewed settings now distinguish worker time, finalization reserve and resource/native deadlines. Requested and actual session settings remain separate.",
    open: "A separately hosted supervisor, durable events between services and survival through an application restart remain future development.",
  },
];

export function VestarynProgress() {
  return <section id="engineering-progress" className={portfolio.section} aria-labelledby="engineering-progress-title">
    <div className={portfolio.sectionHead}>
      <div><p className="eyebrow">ENGINEERING IN PRACTICE / 7–8 DECEMBER 2026</p><h2 id="engineering-progress-title">Real work.<br/><em>Useful lessons.</em></h2></div>
      <p>A native Unreal assembly moved beyond planning. The operational assessment then examined what the wider production and inspection cycle revealed.</p>
    </div>

    <article id="native-assembly" className={portfolio.case}>
      <div>
        <span className={portfolio.status}>R17 / NATIVE UNREAL ASSEMBLY</span>
        <h3>Specialist inputs.<br/>One editable candidate.</h3>
        <p>Little Leaf brought narrative requirements, stage references, native effects and gameplay together inside Unreal Engine 5.7.4. The completed production stage registered an editable project archive and a silent walkthrough video.</p>
        <div className={portfolio.caseMetric}><div><strong>26 / 26</strong><span>scripted walkthrough checks reported passing</span></div><div><strong>11 / 11</strong><span>save/reload checks reported passing</span></div></div>
        <p className={portfolio.boundary}>Development candidate / not Canon. The assembly is delivered; the overall project was cancelled with inspection interrupted. Proxy characters, scripted input and an automated camera do not establish human playability or artistic acceptance.</p>
      </div>
      <div>
        <p className="eyebrow">THE HANDOFFS BEHIND THE RESULT</p>
        <ul className={styles.handoffs}>{handoffs.map(([id, title, copy]) => <li key={id}><span aria-hidden="true">{id}</span><div><h4>{title} <small>/ Department {id}</small></h4><p>{copy}</p></div></li>)}</ul>
        <details className={portfolio.details}><summary>What the native evidence establishes</summary><p>The producer’s report and retained receipts record scripted movement and interaction checks, save/reload cases, rendered internal captures and a separate offscreen startup/render check with a clean engine exit. The editable archive, timed capture record and encoded walkthrough were retained. This website review did not rerun Unreal or assess the complete video in motion.</p><p>An earlier offscreen shutdown path failed to find a visible window. The separately authorized R17 correction used the installed engine’s timed exit, retained the existing gameplay and source assets, and recorded a normal exit. The stated time is engine tick time, not an exact wall-clock duration.</p></details>
        <details className={portfolio.details}><summary>Why delivery did not mean acceptance</summary><p>The original factory Q attempt timed out. A separate Q attempt also timed out; its saved report was INCONCLUSIVE, with some criteria satisfied and others untested. Neither produced a registered Q delivery. Those artifacts and interruptions remain in history; they are not a completed inspection or an acceptance decision.</p></details>
      </div>
    </article>

    <article id="operational-assessment" className={styles.assessment} aria-labelledby="assessment-title">
      <div className={portfolio.sectionHead}>
        <div><p className="eyebrow">V021 / THE ART OF SIMPLICITY</p><h3 id="assessment-title">Improve the way the work gets done.</h3></div>
        <p>The assessment examined the records and controller code. Subsequent V021A/B work implemented the first changes, activated the updated backend and exercised one approved short documentation task.</p>
      </div>
      <div className={styles.lessons}>{lessons.map(lesson => <section key={lesson.title} className={styles.lesson}><h4>{lesson.title}</h4><div><p className={styles.label}>WHAT SURFACED</p><p>{lesson.found}</p></div><div><p className={styles.label}>WHAT CHANGED</p><p>{lesson.changed}</p></div><div><p className={styles.label}>WHAT REMAINS OPEN</p><p>{lesson.open}</p></div></section>)}</div>
      <p className={portfolio.sourceNote}>A bounded live task verified one configuration and delivery path. It did not repeat the Unreal assembly, complete its Q inspection or prove long-running reliability. Historical approvals, attempts and findings were preserved.</p>
    </article>
  </section>;
}

export function VestarynEvidence() {
  return <div className={styles.evidence} aria-label="Demonstrated capability and future development">
    <article><p className={styles.label}>DEMONSTRATED</p><h3>Bounded working paths.</h3><p>Conversational source retrieval and drafts. Managed departmental exchanges. CPU media production with independent decode. A registered native Unreal assembly candidate.</p><a href="#engineering-progress">Explore the engineering examples <span aria-hidden="true">↗</span></a></article>
    <article><p className={styles.label}>IMPLEMENTED / LIMITED LIVE EXERCISE</p><h3>Clearer operating controls.</h3><p>Versioned profiles, structured missions, evidence responsibilities and separate deadlines. Activated and exercised in one short live documentation task, alongside isolated tests.</p><a href="#operational-assessment">See what V021 changed <span aria-hidden="true">↗</span></a></article>
    <article><p className={styles.label}>FUTURE DEVELOPMENT</p><h3>More independent execution.</h3><p>A separately hosted supervisor, durable cross-service events and restart recovery. Longer workloads and responsive conversation during them still need dedicated validation.</p><a href="#limits">Read the evidence boundaries <span aria-hidden="true">↗</span></a></article>
  </div>;
}
