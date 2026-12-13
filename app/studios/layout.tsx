import type { Metadata } from "next";
import Link from "next/link";
import styles from "./studios.module.css";

export const metadata: Metadata = {
  title: "Studios", description: "Original music, virtual artists and soundtracks. A new creative entertainment division of Summit Sight.",
  alternates: { canonical: "/studios" }, robots: { index: true, follow: true },
};

export default function StudiosLayout({ children }: { children: React.ReactNode }) {
  return <main id="main" className={styles.studios}>
    <div className={styles.masthead}><Link href="/studios" className={styles.wordmark}>SUMMIT SIGHT <span>STUDIOS</span></Link><nav aria-label="Studios navigation"><Link href="/studios#records">The records</Link><Link href="/studios/experimental">Experimental</Link><Link href="/studios/soundtracks">Soundtracks</Link><Link href="/studios#artists">The artists</Link></nav></div>
    {children}
  </main>;
}
