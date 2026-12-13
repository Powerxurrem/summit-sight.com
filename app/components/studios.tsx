import Image from "next/image";
import Link from "next/link";
import { approvedStreamingLink, artistName, localStudioMedia, type StudioRelease } from "../lib/studios";
import styles from "../studios/studios.module.css";

export function Cover({ release, priority = false }: { release: StudioRelease; priority?: boolean }) {
  return <div className={styles.cover}>{localStudioMedia(release.artwork, "artwork") ? <Image src={release.artwork} alt={release.artworkAlt} width={1000} height={1000} unoptimized loading={priority ? "eager" : "lazy"}/> : <p>Artwork forthcoming</p>}</div>;
}

export function ReleaseCard({ release }: { release: StudioRelease }) {
  return <article className={styles.releaseCard}><Link href={`/studios/releases/${release.slug}`} aria-label={`Explore ${release.title} by ${artistName(release.artistSlug)}`}><Cover release={release}/><div className={styles.cardMeta}><span>{artistName(release.artistSlug)} / {release.kind}</span><span aria-hidden="true">↗</span></div><h3>{release.title}</h3><p>{release.status}</p></Link></article>;
}

export function SoundtrackCollection({ releases }: { releases: StudioRelease[] }) {
  return <div className={styles.soundtrackGrid}>{releases.map(release => <ReleaseCard key={release.slug} release={release}/>)}</div>;
}

export function ReleaseExtras({ release }: { release: StudioRelease }) {
  const links = release.streamingLinks.filter(link => approvedStreamingLink(link.href));
  const video = release.video;
  return <>{video && localStudioMedia(video.src, "video") && localStudioMedia(video.poster, "artwork") && <section className={styles.extra}><p className={styles.kicker}>THE MOVING IMAGE</p><h2>Watch the story.</h2><video controls playsInline preload="none" poster={video.poster} aria-label={`${release.title} music video`}><source src={video.src}/><p>Your browser does not support this video.</p></video><p>{video.caption}</p></section>}{links.length > 0 && <section className={styles.extra}><h2>Find the music.</h2><div className={styles.actions}>{links.map(link => <a key={link.href} className={styles.outlineButton} href={link.href} rel="noopener noreferrer" target="_blank">{link.label} ↗</a>)}</div></section>}</>;
}
