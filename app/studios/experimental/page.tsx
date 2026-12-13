import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "../../components/studios";
import { PlayTrack, StudiosPlayer } from "../../components/studios-player";
import { releaseBySlug } from "../../lib/studios";
import styles from "../studios.module.css";

export const metadata: Metadata = { title: "The Experimental Sessions / Studios", description: "Six selected LENA recordings exploring different directions beyond the album.", alternates: { canonical: "/studios/experimental" } };
export default function ExperimentalPage() {
  const release = releaseBySlug("experimental-sessions")!;
  return <><div className={styles.breadcrumb}><Link href="/studios">Studios</Link><span> / Experimental</span></div><section className={`${styles.releaseHero} ${styles.experimentalHero}`}><Cover release={release} priority/><div className={styles.releaseIntro}><p className={styles.kicker}>OFF THE RECORD / EXPERIMENTAL RECORDINGS</p><Link className={styles.releaseArtist} href="/studios/artists/lena">LENA ↗</Link><h1>The Experimental<br/><em>Sessions.</em></h1><p>Six recordings. Different directions. A space for the ideas beyond the album to find their own way.</p><span className={styles.smallPrint}>SEPARATE EXPERIMENTAL COLLECTION / SIX RECORDINGS</span><div className={styles.actions}><PlayTrack release={release} className={styles.solidButton}>Listen from the beginning</PlayTrack><Link href="/studios/releases/after-sunset" className={styles.quietLink}>Return to the debut album ↗</Link></div></div></section><section className={styles.listeningSection}><div className={styles.listeningHeading}><div><p className={styles.kicker}>SIX SELECTED RECORDINGS</p><h2>Room to <em>explore.</em></h2></div><p>A collection presented separately from LENA&apos;s debut album. Six recordings with room to explore.</p></div><StudiosPlayer release={release}/></section></>;
}
