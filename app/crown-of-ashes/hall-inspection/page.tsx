import type { Metadata } from "next";
import Link from "next/link";
import { HallAnnotations } from "../../components/hall-annotations";
import styles from "../../components/hall-annotations.module.css";

export const metadata: Metadata = { title: "The Hall — Original Q018 inspection marks", robots: { index: false, follow: false } };

export default function HallInspection() {
  return <main id="main" className={styles.page}><div className={styles.wrap}><Link className={styles.back} href="/crown-of-ashes#evolution">Return to the development story</Link><p className={styles.eyebrow}>INDEPENDENT INSPECTION / HISTORICAL F005 CANDIDATE</p><h1>The Hall,<br/><em>through Q’s eyes.</em></h1><p className={styles.lead}>The original Q018 observation marks belong to the inspected F005 Review10 candidate. Explore them over the unchanged source views, then read the separate later-development status. A marked dark region is an observation to investigate; its cause and disposition depend on the associated evidence.</p><HallAnnotations expanded/></div></main>;
}
