export type StudioArtist = {
  slug: string;
  name: string;
  category: string;
  line: string;
  biography: string;
  influences: string[];
  artwork: string;
  portrait?: { src: string; width: number; height: number; alt: string };
  accent: string;
};

export type StudioTrack = {
  id: string;
  title: string;
  note: string;
  durationSeconds?: number;
  audio?: { src: string; kind: "synthetic-demo" | "approved"; credit: string };
};

export type StudioRelease = {
  slug: string;
  artistSlug: string;
  title: string;
  kind: "Album" | "Single" | "Soundtrack" | "Experimental" | "Collection";
  featuredTrackId?: string;
  status: string;
  description: string;
  artwork: string;
  artworkAlt: string;
  artworkStatus?: "development" | "approved";
  tracklistStatus?: "proposed" | "confirmed";
  tracks: StudioTrack[];
  // Populate only after separate HQ approval. No third-party embeds or SDKs.
  streamingLinks: { label: string; href: string }[];
  video?: { src: string; poster: string; caption: string };
};

export const artists: StudioArtist[] = [
  {
    slug: "lena", name: "LENA", category: "R&B / deep house / after hours",
    line: "For the hours that belong to you.",
    biography: "LENA's first record is here. Explore the seven songs of After Sunset, step into the separate Experimental Sessions, or discover her recording for Crown of Ashes. Listen here on Summit Sight Studios.",
    influences: ["R&B", "Deep house", "Atmospheric electronic", "Afro house", "Celtic influences"],
    artwork: "/media/studios/artwork/after-sunset.svg", accent: "ember",
    portrait: { src: "/media/studios/artwork/lena-archmage.webp", width: 1672, height: 941, alt: "LENA in embroidered archmage robes on a moonlit academy terrace, holding a small golden arcane light" },
  },
  {
    slug: "rook", name: "ROOK", category: "Theatre / character / storytelling",
    line: "A little theatre. A little trouble.",
    biography: "An aristocrat with a mischievous streak and a story for every occasion. Three recordings open ROOK's listening room: Captain of the Couch, I remember the rain, and What An Unfortunate Fate. Three stories, told his way.",
    influences: ["Theatrical storytelling", "Aristocratic wit", "Mischief"],
    artwork: "/media/studios/artwork/rook-selected-recordings.svg", accent: "plum",
    portrait: { src: "/media/studios/artwork/rook-profile.png", width: 1672, height: 941, alt: "ROOK reclining in a regal lounge chair, raising a glass beneath warm neon lights" },
  },
];

// Durations measured from the selected source MP3 audio streams by ffprobe.
function recording(id: string, title: string, durationSeconds: number, artist = "LENA"): StudioTrack {
  return { id, title, durationSeconds, note: `${artist} · Selected recording`, audio: { src: `/media/studios/audio/${id}.mp3`, kind: "approved", credit: `${artist} · Selected recording.` } };
}

export const releases: StudioRelease[] = [
  {
    slug: "after-sunset", artistSlug: "lena", title: "After Sunset", kind: "Album",
    status: "Debut album", description: "Seven songs, from Salt on My Skin to One More Sunrise. Featuring Midnight in Paradise. LENA's opening chapter.",
    featuredTrackId: "midnight-in-paradise", tracklistStatus: "confirmed", artworkStatus: "development",
    artwork: "/media/studios/artwork/after-sunset.svg", artworkAlt: "Album artwork: an amber sun over a midnight ocean with an elongated golden reflection and LENA After Sunset typography",
    tracks: [
      recording("salt-on-my-skin", "Salt on My Skin", 232),
      recording("body-language", "Body Language", 207.16),
      recording("midnight-in-paradise", "Midnight in Paradise", 299.2),
      recording("lost-in-the-blue", "Lost in the Blue", 264.64),
      recording("under-your-spell", "Under Your Spell", 293.28),
      recording("northern-lights", "Northern Lights", 292.36),
      recording("one-more-sunrise", "One More Sunrise", 242),
    ], streamingLinks: [],
  },
  {
    slug: "experimental-sessions", artistSlug: "lena", title: "The Experimental Sessions", kind: "Experimental",
    status: "Experimental collection", description: "Six selected recordings. Different directions. A separate collection beyond the debut album.",
    artwork: "/media/studios/artwork/experimental-sessions.svg", artworkAlt: "Album artwork: mint orbital rings and a flowing signal on a plum field, with six markers for six recordings",
    artworkStatus: "development", tracklistStatus: "confirmed",
    tracks: [
      recording("a-light-upon-the-water", "A Light Upon the Water", 268.96),
      recording("daughter-of-the-north", "Daughter of the North", 249.92),
      recording("royal-trouble", "Royal Trouble", 223.2),
      recording("set-the-night-on-fire", "Set the Night on Fire", 181.6),
      recording("the-crown-can-wait", "The Crown Can Wait", 262.72),
      recording("velvet-and-sin", "Velvet and Sin", 250.88),
    ], streamingLinks: [],
  },
  {
    slug: "rook-selected-recordings", artistSlug: "rook", title: "Selected Recordings", kind: "Collection",
    status: "Three selected recordings", description: "Captain of the Couch, I remember the rain, and What An Unfortunate Fate. Three ROOK recordings, brought together in one collection.",
    featuredTrackId: "rook-i-remember-the-rain", artworkStatus: "development", tracklistStatus: "confirmed",
    artwork: "/media/studios/artwork/rook-selected-recordings.svg", artworkAlt: "Album artwork: a golden theatrical arch, a ribbon emblem and three rising notes on deep plum, with ROOK Selected Recordings typography",
    tracks: [
      recording("rook-captain-of-the-couch", "Captain of the Couch", 250, "ROOK"),
      recording("rook-i-remember-the-rain", "I remember the rain", 298.8, "ROOK"),
      recording("rook-what-an-unfortunate-fate", "What An Unfortunate Fate", 247.04, "ROOK"),
    ], streamingLinks: [],
  },
  {
    slug: "crown-of-ashes", artistSlug: "lena", title: "Crown of Ashes", kind: "Soundtrack",
    status: "Original soundtrack", description: "Crown of Ashes, credited to LENA. Original music for a world still becoming.",
    tracklistStatus: "confirmed",
    artwork: "/media/studios/artwork/crown-of-ashes-sapphire.webp", artworkAlt: "Crown of Ashes original soundtrack by LENA: the Floating Academy beneath the blue planet of Sapphire Reach, with ivory serif lettering",
    tracks: [recording("crown-of-ashes", "Crown of Ashes", 292.6)], streamingLinks: [],
  },
];

export function artistBySlug(slug: string) { return artists.find(artist => artist.slug === slug); }
export function releaseBySlug(slug: string) { return releases.find(release => release.slug === slug); }
export function artistName(slug: string) { return artistBySlug(slug)?.name ?? "Original Soundtracks"; }
export function localStudioMedia(src: string, folder: "audio" | "video" | "artwork") {
  const extensions = { audio: "wav|mp3|m4a|ogg", video: "mp4|webm", artwork: "webp|png|jpg|svg" };
  return new RegExp(`^/media/studios/${folder}/[a-zA-Z0-9_-]+\\.(?:${extensions[folder]})$`).test(src);
}
export function approvedStreamingLink(href: string) {
  try { const url = new URL(href); return url.protocol === "https:" && !url.username && !url.password; } catch { return false; }
}
