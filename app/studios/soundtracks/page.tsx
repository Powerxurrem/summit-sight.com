import type { Metadata } from "next";
import Link from "next/link";
import { SoundtrackCollection } from "../../components/studios";
import { PlayTrack } from "../../components/studios-player";
import { releases, releaseBySlug } from "../../lib/studios";
import styles from "../studios.module.css";

export const metadata: Metadata = { title: "Original Soundtracks / Studios", description: "Crown of Ashes by LENA. Original music for a world in the making.", alternates: { canonical: "/studios/soundtracks" } };
export default function SoundtracksPage() {
  const crown = releaseBySlug("crown-of-ashes")!;
  return <><section className={styles.collectionIntro}><p className={styles.kicker}>SUMMIT SIGHT / ORIGINAL SOUNDTRACKS</p><h1>Worlds you<br/>can <em>hear.</em></h1><p>Crown of Ashes, credited to <Link href="/studios/artists/lena">LENA ↗</Link>. Our first recording in the original soundtrack collection.</p><div className={styles.actions}><PlayTrack release={crown} className={styles.solidButton}>Play Crown of Ashes ▷</PlayTrack><Link href="/studios/releases/crown-of-ashes" className={styles.quietLink}>Explore the recording ↗</Link></div><span className={styles.smallPrint}>ORIGINAL SOUNDTRACK / LENA</span></section><section className={styles.section} aria-label="Soundtrack collection"><SoundtrackCollection releases={releases.filter(release => release.kind === "Soundtrack")}/></section><div className={styles.futureNote}><span>THE COLLECTION CONTINUES</span><p>New worlds. New stories. Their soundtracks will find a home here.</p></div></>;
}
