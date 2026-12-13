import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover, ReleaseCard, ReleaseExtras } from "../../../components/studios";
import { PlayTrack, StudiosPlayer } from "../../../components/studios-player";
import { artistName, releaseBySlug, releases } from "../../../lib/studios";
import styles from "../../studios.module.css";

export function generateStaticParams() { return releases.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const release = releaseBySlug(slug); if (!release) notFound();
  return { title: `${release.title} / Studios`, description: release.description, alternates: { canonical: `/studios/releases/${slug}` } };
}
export default async function ReleasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const release = releaseBySlug(slug); if (!release) notFound();
  const experimental = release.kind === "Experimental";
  const collectionHref = experimental ? "/studios/experimental" : release.kind === "Soundtrack" ? "/studios/soundtracks" : "/studios#records";
  const collectionLabel = experimental ? "Experimental" : release.kind === "Soundtrack" ? "Original Soundtracks" : "Records";
  const featured = release.tracks.find(track => track.id === release.featuredTrackId);
  const related = releases.filter(item => item.artistSlug === release.artistSlug && item.slug !== slug);
  return <><nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/studios">Studios</Link><span> / </span><Link href={collectionHref}>{collectionLabel}</Link><span> / {release.title}</span></nav><section className={`${styles.releaseHero} ${experimental ? styles.experimentalHero : ""}`}><Cover release={release} priority/><div className={styles.releaseIntro}><p className={styles.kicker}>{release.kind.toUpperCase()} / {release.status.toUpperCase()}</p><Link className={styles.releaseArtist} href={`/studios/artists/${release.artistSlug}`}>{artistName(release.artistSlug)} ↗</Link><h1>{release.title}</h1><p>{release.description}</p><span className={styles.smallPrint}>{release.tracks.length} {release.tracklistStatus === "confirmed" ? "" : "PROPOSED "}TRACKS</span>{release.tracks.some(track => track.audio) && <div className={styles.actions}><PlayTrack release={release} trackId={release.featuredTrackId} className={styles.solidButton}>{featured ? `Play ${featured.title}` : "Play collection"}</PlayTrack><Link href="#recordings" className={styles.quietLink}>Track list ↓</Link></div>}</div></section>
    {featured && <section className={styles.spotlight}><div><p className={styles.kicker}>THE FEATURED RECORDING / TRACK {String(release.tracks.findIndex(track => track.id === featured.id) + 1).padStart(2, "0")}</p><h2>{featured.title}</h2><p>Start here, or listen to the recordings in order below.</p></div><PlayTrack release={release} trackId={featured.id} className={styles.outlineButton}>Listen ▷</PlayTrack></section>}
    <section id="recordings" className={styles.listeningSection} aria-label={`${release.title} track collection`}><div className={styles.listeningHeading}><div><p className={styles.kicker}>THE LISTENING ROOM</p><h2>{experimental ? <>Room to <em>explore.</em></> : <>Take a <em>moment.</em></>}</h2></div><p>{release.tracks.some(track => track.audio) ? "Play a recording and explore. Your music continues as you browse Summit Sight." : "This concept is taking shape. Recordings have not been supplied; the proposed titles remain development placeholders."}</p></div><StudiosPlayer release={release}/></section><ReleaseExtras release={release}/>
    {release.kind === "Soundtrack" && <section className={styles.worldLink}><p className={styles.kicker}>BEHIND THE RECORDING</p><h2>A world in the making.</h2><p>Explore the development of Crown of Ashes, from its early architecture to its floating academy.</p><Link href="/crown-of-ashes" className={styles.outlineButton}>Discover Crown of Ashes ↗</Link></section>}
    {related.length > 0 && <section className={styles.section}><div className={styles.sectionHead}><div><p className={styles.kicker}>CONTINUE EXPLORING</p><h2>More from <em>{artistName(release.artistSlug)}.</em></h2></div><Link className={styles.quietLink} href={`/studios/artists/${release.artistSlug}`}>Artist profile ↗</Link></div><div className={styles.releaseGrid}>{related.map(item => <ReleaseCard key={item.slug} release={item}/>)}</div></section>}
  </>;
}
