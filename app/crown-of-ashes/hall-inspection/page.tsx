import type { Metadata } from "next";
import Link from "next/link";
import { HallAnnotations } from "../../components/hall-annotations";
import styles from "../../components/hall-annotations.module.css";

export const metadata: Metadata = { title: "The Hall — Historical visual review", robots: { index: false, follow: false } };

export default function HallInspection() {
  return <main id="main" className={styles.page}><div className={styles.wrap}><Link className={styles.back} href="/crown-of-ashes#evolution">Return to the development story</Link><p className={styles.eyebrow}>INDEPENDENT INSPECTION / HISTORICAL F005 CANDIDATE</p><h1>The Hall,<br/><em>a closer look.</em></h1><p className={styles.lead}>These original observation marks belong to an earlier Hall development study. Explore them over the unchanged source views, then read the separate later-development status. A marked dark region is an observation to investigate; its cause and disposition depend on the associated evidence.</p><HallAnnotations expanded/></div></main>;
}
