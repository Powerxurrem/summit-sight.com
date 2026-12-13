export type AudioEntry = { id: string; source: string | null; collectionId?: string };
export type AudioSnapshot = {
  index: number; status: "idle" | "loading" | "playing" | "paused" | "error";
  elapsed: number; duration: number | null; volume: number; muted: boolean; error: string | null;
};
export function initialAudioSnapshot(entries: AudioEntry[]): AudioSnapshot {
  return { index: Math.max(0, entries.findIndex(entry => entry.source)), status: "idle", elapsed: 0, duration: null, volume: .65, muted: false, error: null };
}

// One layout-owned audio element, with automatic advance bounded to its collection.
export function createStudiosAudio(audio: HTMLAudioElement, entries: AudioEntry[], publish: (state: AudioSnapshot) => void, options: { deferSource?: boolean } = {}) {
  let state = initialAudioSnapshot(entries);
  let revision = 0, disposed = false, wantsPlayback = false, lastVolume = state.volume;
  const update = (patch: Partial<AudioSnapshot>) => { state = { ...state, ...patch }; if (!disposed) publish(state); };
  const source = () => entries[state.index]?.source;
  const measure = () => update({ elapsed: Number.isFinite(audio.currentTime) ? Math.max(0, audio.currentTime) : 0, duration: Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : null });
  const stop = () => { revision++; wantsPlayback = false; audio.pause(); update({ status: "paused" }); };
  async function play() {
    if (disposed || !source()) return;
    if (audio.getAttribute("src") !== source()) select(state.index);
    const request = ++revision;
    wantsPlayback = true;
    if (audio.ended) audio.currentTime = 0;
    update({ status: "loading", error: null });
    try {
      await audio.play();
      if (disposed || request !== revision) { if (!wantsPlayback) audio.pause(); return; }
      if (wantsPlayback) update({ status: audio.paused ? "loading" : "playing" });
    } catch (error) {
      if (disposed || request !== revision) return;
      wantsPlayback = false;
      update({ status: "error", error: error instanceof Error && error.name === "NotAllowedError" ? "Your browser blocked playback. Press Retry to try again." : "This audio could not play. Retry or select another track." });
    }
  }
  function select(index: number, start = false) {
    if (disposed || !entries[index]?.source) return;
    if (index === state.index && audio.getAttribute("src") === source()) { if (start) void play(); return; }
    revision++; wantsPlayback = false; audio.pause();
    update({ index, status: "idle", elapsed: 0, duration: null, error: null });
    audio.src = entries[index].source!;
    audio.load();
    if (start) void play();
  }
  function adjacent(direction: number) {
    for (let index = state.index + direction; index >= 0 && index < entries.length; index += direction) {
      if (entries[index].collectionId !== entries[state.index]?.collectionId) break;
      if (entries[index].source) return index;
    }
    return -1;
  }
  const onPlaying = () => { if (!wantsPlayback) { audio.pause(); return; } update({ status: "playing", error: null }); };
  const onPause = () => { if (state.status !== "error") update({ status: "paused" }); };
  const onReady = () => { measure(); if (!wantsPlayback && state.status !== "error") update({ status: "idle" }); };
  const onWaiting = () => { if (wantsPlayback) update({ status: "loading" }); };
  const onError = () => { revision++; wantsPlayback = false; update({ status: "error", error: "This audio is unavailable. Retry or select another track." }); };
  const onEnded = () => { measure(); if (!wantsPlayback) return; const next = adjacent(1); if (next >= 0) select(next, true); else stop(); };
  const onVolume = () => update({ volume: audio.volume, muted: audio.muted });
  const events: [string, EventListener][] = [["loadedmetadata",onReady],["durationchange",measure],["timeupdate",measure],["playing",onPlaying],["play",onPlaying],["pause",onPause],["waiting",onWaiting],["canplay",onReady],["error",onError],["ended",onEnded],["volumechange",onVolume]];
  for (const [event, listener] of events) audio.addEventListener(event, listener);
  audio.volume = state.volume;
  if (source() && !options.deferSource) select(state.index); else update({});
  return {
    play,
    toggle() { if (wantsPlayback || !audio.paused) stop(); else void play(); },
    select,
    move(direction: 1 | -1) { const next = adjacent(direction); if (next >= 0) select(next, wantsPlayback); },
    seek(value: number) { if (state.duration && Number.isFinite(value)) { audio.currentTime = Math.max(0, Math.min(state.duration, value)); measure(); } },
    volume(value: number) { if (!Number.isFinite(value)) return; const next = Math.max(0, Math.min(1, value)); if (next > 0) lastVolume = next; audio.volume = next; audio.muted = next === 0; onVolume(); },
    mute() { if (audio.muted || audio.volume === 0) { audio.volume = audio.volume || lastVolume; audio.muted = false; } else { lastVolume = audio.volume; audio.muted = true; } onVolume(); },
    retry() { if (!source()) return; revision++; wantsPlayback = false; audio.pause(); audio.load(); update({elapsed:0,duration:null,error:null}); void play(); },
    dispose() { disposed = true; revision++; wantsPlayback = false; for (const [event, listener] of events) audio.removeEventListener(event, listener); audio.pause(); audio.removeAttribute("src"); audio.load(); },
  };
}
