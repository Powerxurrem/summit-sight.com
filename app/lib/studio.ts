export const studioDisciplines = [
  ["Games & worlds", "Original worlds in development, bringing narrative, spaces and atmosphere together."],
  ["Cinematic storytelling", "Short visual studies exploring camera, light, rhythm and transformation."],
  ["Characters & animation", "Character creation and performance studies, with movement as an ongoing creative question."],
  ["Environments & digital assets", "Architectural craft and modular environment development, from individual parts to a coherent place."],
  ["Sound & music", "Original recordings, character voices and soundtracks through Summit Sight Studios."],
  ["Creative technology", "Experimental production approaches shaped by the practical demands of making the work."],
] as const;

export const selectedWork = [
  { title: "A world taking shape.", category: "CROWN OF ASHES / WORLDS", status: "WORLD IN DEVELOPMENT", image: "/media/web009d-f008/f008-hero-sky.webp", alt: "A floating academy and waterfalls beneath a blue planet", copy: "A hall of stone and timber. An island beneath another sky. Follow the evolving Floating Academy.", href: "/crown-of-ashes", action: "Enter the world" },
  { title: "A moment of presence.", category: "CINEMA LAB / PERFORMANCE", status: "AI-GENERATED STUDY", image: "/media/character-studies/lena-poster-v2.webp", alt: "Lena in the original short character performance study", copy: "Voice, expression and the space between words. A short character study within the cinematic collection.", href: "/work#character-performance", action: "Watch the studies" },
  { title: "For the after hours.", category: "SUMMIT SIGHT STUDIOS / MUSIC", status: "SELECTED RECORDINGS", image: "/media/studios/artwork/lena-archmage.webp", alt: "LENA in archmage robes on a moonlit terrace", copy: "LENA, ROOK and the worlds between them. Original recordings, experiments and a soundtrack for a world still becoming.", href: "/studios", action: "Enter the listening room" },
] as const;

export const researchThemes = [
  ["01", "Worlds with expression.", "How can light, atmosphere and scene composition make a digital place feel more distinctive? Our environment studies give that question a visible form."],
  ["02", "Movement with intention.", "The smallest gesture can change a performance. More natural character movement remains an active direction of exploration, beyond the generated performance studies shown here."],
  ["03", "Geometry with purpose.", "We are investigating ways to support the shaping and refinement of digital forms. The aim is useful creative control; the underlying methods remain in development."],
  ["04", "Parts that become places.", "Modular composition asks how separate pieces can support a convincing whole. Architectural and environment development keeps the focus on proportion, detail and coherence."],
  ["05", "A more considered process.", "Independent production spans many disciplines. We are exploring how tools can help an idea retain its context while people direct, review and refine the result."],
] as const;
