import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover, ReleaseCard } from "../../../components/studios";
import { PlayTrack } from "../../../components/studios-player";
import { artists, artistBySlug, releases } from "../../../lib/studios";
import styles from "../../studios.module.css";

export function generateStaticParams() { return artists.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const artist = artistBySlug(slug); if (!artist) notFound();
  return { title: `${artist.name} / Studios`, description: artist.line, alternates: { canonical: `/studios/artists/${slug}` } };
}
export default async function ArtistPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const artist = artistBySlug(slug); if (!artist) notFound();
  const collection = releases.filter(release => release.artistSlug === slug);
  const debut = collection.find(release => release.kind === "Album");
  const listening = debut ?? collection.find(release => release.tracks.some(track => track.audio));
  const featured = listening?.tracks.find(track => track.id === listening.featuredTrackId) ?? listening?.tracks[0];
  const cover = listening ?? collection[0];
  const groups = [{id:"collections",title:"Development collections",kinds:["Collection"]},{id:"albums",title:"Albums & singles",kinds:["Album","Single"]},{id:"experiments",title:"Experimental collections",kinds:["Experimental"]},{id:"soundtracks",title:"Original Soundtracks",kinds:["Soundtrack"]}];
  return <><div className={styles.breadcrumb}><Link href="/studios#artists">Studios / Artists</Link><span> / {artist.name}</span></div><section className={styles.profileHero}><div><p className={styles.kicker}>VIRTUAL ARTIST / {artist.name}</p><h1 className={styles.artistTitle}>{artist.name}</h1><p className={styles.artistLine}>{artist.line}</p><p className={styles.biography}>{artist.biography}</p><div className={styles.tags}>{artist.influences.map(influence => <span key={influence}>{influence}</span>)}</div>{listening ? <div className={styles.actions}><PlayTrack release={listening} trackId={featured?.id} className={styles.solidButton}>Play {featured?.title ?? listening.title}</PlayTrack><Link href={`/studios/releases/${listening.slug}`} className={styles.quietLink}>Explore {listening.title}</Link></div> : cover && <Link href={`/studios/releases/${cover.slug}`} className={styles.outlineButton}>Explore {cover.title}</Link>}<nav className={styles.collectionNav} aria-label={`${artist.name} collections`}>{groups.filter(group => collection.some(release => group.kinds.includes(release.kind))).map(group => <Link key={group.id} href={`#${group.id}`}>{group.title} ↓</Link>)}</nav></div><div className={styles.profileArt}>{artist.portrait ? <div className={styles.portraitFrame}><Image src={artist.portrait.src} alt={artist.portrait.alt} width={artist.portrait.width} height={artist.portrait.height} unoptimized loading="eager" sizes="(max-width:760px) 89vw, 48vw"/></div> : cover && <Cover release={cover} priority/>}</div></section>{groups.map(group => {
    const items = collection.filter(release => group.kinds.includes(release.kind));
    if (!items.length) return null;
    return <section id={group.id} key={group.id} className={`${styles.section} ${group.id === "experiments" ? styles.experimentalSection : ""}`}><div className={styles.sectionHead}><div><p className={styles.kicker}>{artist.name} / THE COLLECTION</p><h2>{group.title}</h2></div><p>{group.id === "collections" ? "Three recordings. A little theatre, a little trouble, and a story for every occasion." : group.id === "experiments" ? "A separate space for selected experimental recordings and different directions." : group.id === "soundtracks" ? "Music credited to LENA for worlds in development." : slug === "lena" ? "After Sunset: seven selected recordings, in album order." : "Release concepts without supplied audio. The selected recordings are in their own collection above."}</p></div><div className={styles.releaseGrid}>{items.map(release => <ReleaseCard key={release.slug} release={release}/>)}</div></section>;
  })}</>;
}
