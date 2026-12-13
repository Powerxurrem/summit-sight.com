"use client";

import Link from "next/link";
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from "react";
import { artistName, localStudioMedia, releases, type StudioRelease } from "../lib/studios";
import { createStudiosAudio, initialAudioSnapshot } from "../lib/studios-audio";
import styles from "./studios-player.module.css";

const catalogue = releases.flatMap(release => release.tracks.filter(track => track.audio && localStudioMedia(track.audio.src, "audio")).map(track => ({ release, track, entry: { id: `${release.slug}:${track.id}`, source: track.audio!.src, collectionId: release.slug } })));
const entries = catalogue.map(item => item.entry);
type Controller = ReturnType<typeof createStudiosAudio>;
type Playback = { state: ReturnType<typeof initialAudioSnapshot>; selected: boolean; controller: RefObject<Controller | null>; choose: (release: StudioRelease, trackId?: string) => void };
const Context = createContext<Playback | null>(null);
function usePlayback() { const value = useContext(Context); if (!value) throw new Error("Studios controls require their shared layout"); return value; }
function timestamp(value: number | null) { if (value === null || !Number.isFinite(value)) return "—:——"; const seconds = Math.max(0, Math.floor(value)); return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`; }
function Icon({ name }: { name: "play" | "pause" | "previous" | "next" | "volume" | "muted" }) {
  const paths = { play: "M8 5v14l11-7L8 5Z", pause: "M8 5v14M16 5v14", previous: "M6 5v14M18 5 8 12l10 7V5Z", next: "M18 5v14M6 5l10 7-10 7V5Z", volume: "M11 5 6 9H3v6h3l5 4V5ZM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14", muted: "M11 5 6 9H3v6h3l5 4V5ZM16 9l5 6M21 9l-5 6" };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}

export function StudiosPlaybackProvider({ children }: { children: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const controller = useRef<Controller | null>(null);
  const [state, setState] = useState(() => initialAudioSnapshot(entries));
  const [selected, setSelected] = useState(false);
  useEffect(() => {
    if (!audio.current) return;
    const owner = createStudiosAudio(audio.current, entries, setState, { deferSource: true });
    controller.current = owner;
    return () => { owner.dispose(); controller.current = null; };
  }, []);
  const value: Playback = { state, selected, controller, choose(release, trackId) {
    const index = catalogue.findIndex(item => item.release.slug === release.slug && (!trackId || item.track.id === trackId));
    if (index < 0 || !controller.current) return;
    setSelected(true);
    controller.current.select(index, true);
  } };
  return <Context.Provider value={value}>{children}<audio ref={audio} preload="none"/><MiniPlayer/></Context.Provider>;
}

export function PlayTrack({ release, trackId, children, className }: { release: StudioRelease; trackId?: string; children?: ReactNode; className?: string }) {
  const playback = usePlayback();
  const playable = release.tracks.some(track => track.audio && (!trackId || track.id === trackId));
  return <button type="button" className={className} disabled={!playable} onClick={() => playback.choose(release, trackId)}>{children ?? "Play collection"}</button>;
}

function Transport({ compact = false }: { compact?: boolean }) {
  const { state, controller } = usePlayback();
  const id = useId();
  const current = catalogue[state.index];
  if (!current) return null;
  const active = state.status === "playing" || state.status === "loading";
  const before = catalogue[state.index - 1]?.release.slug === current.release.slug;
  const after = catalogue[state.index + 1]?.release.slug === current.release.slug;
  return <div className={compact ? styles.compactTransport : styles.fullTransport}>
    <div className={styles.transport}><button className={styles.iconButton} type="button" aria-label="Previous track" disabled={!before} onClick={() => controller.current?.move(-1)}><Icon name="previous"/></button><button className={styles.playButton} type="button" aria-label={active ? "Pause playback" : "Resume playback"} onClick={() => controller.current?.toggle()}><Icon name={active ? "pause" : "play"}/></button><button className={styles.iconButton} type="button" aria-label="Next track" disabled={!after} onClick={() => controller.current?.move(1)}><Icon name="next"/></button></div>
    <div className={styles.sharedSeek}><label className={styles.srOnly} htmlFor={`${id}-seek`}>Seek within {current.track.title}</label><span aria-hidden="true">{timestamp(state.elapsed)}</span><input id={`${id}-seek`} type="range" min="0" max={state.duration ?? 1} step="0.1" value={state.duration ? Math.min(state.elapsed, state.duration) : 0} disabled={state.duration === null || state.status === "error"} aria-valuetext={`${timestamp(state.elapsed)} of ${timestamp(state.duration)}`} onChange={event => controller.current?.seek(Number(event.target.value))}/><span aria-hidden="true">{timestamp(state.duration ?? current.track.durationSeconds ?? null)}</span></div>
    <div className={styles.volume}><button className={styles.iconButton} type="button" aria-label={state.muted || state.volume === 0 ? "Unmute" : "Mute"} aria-pressed={state.muted || state.volume === 0} onClick={() => controller.current?.mute()}><Icon name={state.muted || state.volume === 0 ? "muted" : "volume"}/></button>{!compact && <><label className={styles.srOnly} htmlFor={`${id}-volume`}>Volume</label><input id={`${id}-volume`} type="range" min="0" max="1" step="0.01" value={state.muted ? 0 : state.volume} aria-valuetext={`${Math.round((state.muted ? 0 : state.volume) * 100)} percent`} onChange={event => controller.current?.volume(Number(event.target.value))}/></>}</div>
    {state.error && <div className={styles.error} role="alert"><p>{state.error}</p><button type="button" onClick={() => controller.current?.retry()}>Retry audio</button></div>}
  </div>;
}

function MiniPlayer() {
  const { state, selected } = usePlayback();
  if (!selected) return null;
  const current = catalogue[state.index];
  if (!current) return null;
  return <><div className={styles.miniSpace}/><aside className={`${styles.miniPlayer} ${styles.player}`} aria-label="Persistent Studios mini-player"><div className={styles.miniIdentity}><span className={styles.miniLabel}>NOW LISTENING</span><Link className={styles.miniTitle} href={`/studios/releases/${current.release.slug}`}>{current.track.title}</Link><span className={styles.miniCredit}><Link href={`/studios/artists/${current.release.artistSlug}`}>{artistName(current.release.artistSlug)}</Link><span> / </span><Link href={`/studios/releases/${current.release.slug}`}>{current.release.title}</Link></span></div><Transport compact/><span className={styles.srOnly} role="status">{state.status === "loading" ? "Loading recording" : state.status === "playing" ? "Playing" : state.status === "error" ? "Audio unavailable" : "Paused"}</span></aside></>;
}

export function StudiosPlayer({ release }: { release: StudioRelease }) {
  const playback = usePlayback();
  const current = playback.selected ? catalogue[playback.state.index] : null;
  const owns = current?.release.slug === release.slug;
  const active = playback.state.status === "playing" || playback.state.status === "loading";
  return <section className={styles.player} aria-label={`${release.title} music player`}>
    <noscript><p className={styles.disclosure}>Enable JavaScript to play the music.</p></noscript>
    <div className={styles.nowPlaying}><div><p className={styles.eyebrow}>THE RECORDINGS / {release.tracks.length} TRACKS</p><h3>{owns ? current.track.title : release.title}</h3><p className={styles.trackNote}>{owns ? "Selected in your mini-player" : "Choose a recording. Music follows you around Summit Sight."}</p></div><PlayTrack release={release} className={styles.collectionButton}>Play from the beginning</PlayTrack></div>
    {owns && <Transport/>}
    <ol className={styles.trackList} aria-label={`${release.title} track selection`}>{release.tracks.map((track, index) => {
      const available = Boolean(track.audio && localStudioMedia(track.audio.src, "audio"));
      const selected = owns && current.track.id === track.id;
      return <li key={track.id}><button type="button" className={`${styles.track} ${selected ? styles.selected : ""}`} disabled={!available} aria-pressed={Boolean(selected)} aria-label={`${selected && active ? "Pause" : "Play"} ${track.title}`} onClick={() => selected && active ? playback.controller.current?.toggle() : playback.choose(release, track.id)}><span className={styles.trackNumber}>{String(index + 1).padStart(2, "0")}</span><span className={styles.trackText}><span className={styles.trackTitle}>{track.title}{release.featuredTrackId === track.id && <span className={styles.featuredBadge}>FEATURED</span>}</span><span className={styles.trackNote}>{available ? artistName(release.artistSlug) : track.note}</span></span><span className={styles.trackState}>{available ? timestamp(track.durationSeconds ?? null) : "Audio to come"}{selected && <span className={styles.selectedLabel}>{active ? " Playing" : " Selected"}</span>}</span></button></li>;
    })}</ol>
    <p className={styles.credit}>{release.tracks.some(track => track.audio) ? `${artistName(release.artistSlug)} · Playback continues while you browse Summit Sight.` : "Recordings have not been supplied for this development concept."}</p>
  </section>;
}
