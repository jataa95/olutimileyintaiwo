export type Theme = "friendship" | "phone" | "self" | "love";

export type Painting = {
  slug: string;
  title: string;
  /** English meaning, where the title is Yoruba. */
  meaning?: string;
  year: number;
  /** Inches, width by height. Missing where the artist has not published a size. */
  size?: { w: number; h: number };
  theme: Theme;
  series?: string;
  sold?: boolean;
  /** Pixel size of the file in /public/paintings. */
  px: { w: number; h: number };
  /** Wall and floor colours taken from the painting, and the text colour that reads on that wall. */
  wall: string;
  floor: string;
  ink: "dark" | "light";
  alt: string;
  /** The artist's own caption, lightly corrected for typing errors. */
  words: string[];
};

export const themes: Record<Theme, string> = {
  friendship: "Friendship",
  phone: "On the phone",
  self: "Self-image",
  love: "Love and family",
};

/** Newest first, in the order the artist posted them. */
export const paintings: Painting[] = [
  {
    slug: "the-company-we-keep", title: "The Company We Keep", year: 2026, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 720, h: 714 }, wall: "#1b6e4a", floor: "#a8998a", ink: "light",
    alt: "Four men talk and laugh in front of a green house. One wears a red suit, one has blue patches on his face and hands, and one sits on a white breeze-block wall.",
    words: ["Beyond the casual encounter, this painting reflects on the importance of companionship and the relationships that shape our perspectives, influence our journeys, and enrich our everyday lives. It reminds us that life becomes more meaningful through genuine connections and that sometimes, the best moments are simply those spent in good company."],
  },
  {
    slug: "uncle-rich-2", title: "Uncle Rich 2", year: 2026, size: { w: 30, h: 30 }, theme: "self",
    px: { w: 715, h: 714 }, wall: "#465d96", floor: "#6c6e6f", ink: "light",
    alt: "A man in a white flat cap, turquoise shirt and red trousers leans on the open door of a yellow car.",
    words: [],
  },
  {
    slug: "good-company-ii", title: "Good Company II", year: 2026, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 720, h: 710 }, wall: "#c08a1c", floor: "#17140e", ink: "dark",
    alt: "Two women stand close together on a pavement in front of a mustard house. One wears a red hat and green jacket, the other a blue dress with green patches on her skin.",
    words: ["Good Company is a reflection on the enduring value of human relationships and a reminder that life’s most meaningful moments are often made beautiful by the people with whom they are shared."],
  },
  {
    slug: "between-friends", title: "Between Friends", year: 2026, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 714, h: 714 }, wall: "#a3968a", floor: "#40589a", ink: "dark",
    alt: "Two men share a bench on a blue and yellow checked floor, legs crossed, smiling. One has green patches on his face and hands.",
    words: ["Between Friends captures a moment of genuine connection, warmth, and shared understanding. Their body language and expressions reveal the comfort that comes from companionship and mutual trust.", "It reflects the simple yet meaningful experiences that strengthen human relationships: moments of conversation, laughter, and presence."],
  },
  {
    slug: "catching-up", title: "Catching Up", year: 2026, size: { w: 30, h: 30 }, theme: "phone",
    px: { w: 716, h: 716 }, wall: "#13a79c", floor: "#b87f0d", ink: "dark",
    alt: "A woman in a yellow headscarf and orange shirt leans on a cabinet, talking on a green telephone. Blue patches cross her face and arms.",
    words: ["Catching Up explores the enduring beauty of human connection through a nostalgic portrayal of a woman immersed in a telephone conversation. Set within a familiar domestic interior, the painting captures a quiet yet meaningful moment of reconnection, where stories are shared, experiences revisited, and relationships strengthened through the simple act of communication."],
  },
  {
    slug: "dreamer-girl", title: "Dreamer Girl", year: 2026, size: { w: 30, h: 30 }, theme: "self",
    px: { w: 716, h: 723 }, wall: "#cf7950", floor: "#6d6560", ink: "dark",
    alt: "A young woman in a red hat, green blouse and full red skirt stands in front of a cream vintage car. Blue patches show on her face, arms and legs.",
    words: ["Dreamer Girl is a portrait of a young woman confidently embracing her uniqueness while journeying toward the future she envisions for herself."],
  },
  {
    slug: "in-your-eyes", title: "In Your Eyes", year: 2026, size: { w: 48, h: 60 }, theme: "love",
    px: { w: 720, h: 903 }, wall: "#12dcc0", floor: "#7a3444", ink: "dark",
    alt: "A couple sit together on a blue scooter in front of a turquoise breeze-block wall, looking into each other’s eyes. She wears a red dress and has blue patches on her skin.",
    words: ["This painting is an invitation to reflect on the people who make us feel understood, valued, and at home. It is a tender portrait of affection, identity, and the enduring power of seeing and being seen."],
  },
  {
    slug: "good-company", title: "Good Company", year: 2026, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 716, h: 714 }, wall: "#f6b52c", floor: "#8f887e", ink: "dark",
    alt: "Two women laugh arm in arm beside a blue car, against a bright yellow wall. One has green patches on her face and arms.",
    words: ["Rooted in everyday human experience, this painting speaks to the importance of connection in a fast changing world. The figures become symbols of unity, individuality, and emotional closeness, reminding us that sometimes the most meaningful moments are the simplest ones shared with others. Through colour, atmosphere, and composition, Good Company celebrates companionship as a form of quiet healing, joy, and emotional grounding."],
  },
  {
    slug: "my-circle", title: "My Circle", year: 2026, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 718, h: 717 }, wall: "#e5c886", floor: "#77281a", ink: "dark",
    alt: "Three men pose outside a cream and oxblood house with a blue boombox at their feet. The man in the middle has blue patches on his face and arms.",
    words: ["The painting reflects on companionship not as performance, but as presence. The comfort of being seen, the ease of being held within a circle, and the subtle harmony that exists between individuality and collective identity."],
  },
  {
    slug: "reaching-out-ii", title: "Reaching Out II", year: 2026, size: { w: 30, h: 30 }, theme: "phone",
    px: { w: 718, h: 716 }, wall: "#dba751", floor: "#6b3320", ink: "dark",
    alt: "A man in a red and white striped shirt laughs into a blue telephone on a blue sofa. Green patches cross his face and hands.",
    words: ["This painting explores the quiet urgency of human connection, the instinct to bridge distance, whether emotional, physical or psychological. The gesture of reaching out becomes both literal and symbolic, a movement toward understanding, toward comfort, toward the possibility of being received. Within the composition, space is not empty but charged. It pauses between intention and response."],
  },
  {
    slug: "front-yard-vibe-1", title: "Front-Yard Vibe 1", year: 2025, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 720, h: 716 }, wall: "#2f86b8", floor: "#d3c3b1", ink: "dark",
    alt: "Four women stand in front of a blue house in coral, yellow, purple and red. One has green patches on her face and arm.",
    words: ["A quiet moment of connection between four friends unfolds in a familiar front yard setting. Through relaxed gestures and shared presence, this painting captures friendship in its most natural form: unforced, intimate, and grounded in everyday life. It reflects the subtle harmony between individuality and togetherness, where comfort, trust, and belonging quietly exist."],
  },
  {
    slug: "friends-for-life", title: "Friends for Life", year: 2025, size: { w: 30, h: 30 }, theme: "friendship",
    px: { w: 719, h: 707 }, wall: "#5d6b85", floor: "#d9940f", ink: "light",
    alt: "Three men talk beside an orange car. The man in the middle, in an orange shirt, has blue patches on his face and arms.",
    words: ["This beautiful piece speaks to loyalty and emotional resilience, reminding us that true friendship is not defined by similarity, but by the willingness to stand together, grow together, and remain connected despite the passage of time."],
  },
  {
    slug: "uncle-rich", title: "Uncle Rich", year: 2025, size: { w: 30, h: 30 }, theme: "phone", sold: true,
    px: { w: 718, h: 716 }, wall: "#4fa0d0", floor: "#5d3123", ink: "dark",
    alt: "A man in a yellow blazer holds an early mobile phone to his ear, beside an old television and a fan. Green patches mark his face and hands.",
    words: [],
  },
  {
    slug: "in-between-words", title: "In Between Words", year: 2025, size: { w: 42, h: 36 }, theme: "friendship",
    px: { w: 720, h: 610 }, wall: "#4ea6cf", floor: "#8e3d1f", ink: "dark",
    alt: "Two women talk across a living room with a television between them. The woman in yellow has green patches on her face and arms.",
    words: ["This piece celebrates the quiet power of connection and the beauty of identity reclaimed. It is a testament to the fact that growth often happens not in grand declarations, but in the spaces in between words.", "At the heart of this piece is the woman in yellow, her vitiligo rendered with tenderness, transforming what might be seen as difference into a striking emblem of self-acceptance. Her posture and engaged expression suggest the courage to speak her truth, while her companion listens with warmth and understanding."],
  },
  {
    slug: "framing-confidence", title: "Framing Confidence", year: 2025, size: { w: 30, h: 36 }, theme: "self",
    px: { w: 718, h: 858 }, wall: "#ff6d1a", floor: "#b30606", ink: "dark",
    alt: "A woman with a round afro and a lilac off-shoulder blouse holds a camera to her eye against a bright orange wall. Bright blue patches cover her face, shoulder and arms.",
    words: ["This painting tells a layered story about self-image in an age of constant visibility. My subject reclaims her narrative through the lens of a camera, a tool that can both objectify and empower.", "In this moment, she is not merely the subject, she is the author, the observer, the artist. Her vitiligo is neither hidden nor highlighted for pity, it is simply part of her, boldly integrated into the visual language of the painting."],
  },
  {
    slug: "guardian-angel", title: "Guardian Angel", year: 2025, size: { w: 36, h: 48 }, theme: "love",
    px: { w: 717, h: 954 }, wall: "#d8332c", floor: "#7d7067", ink: "light",
    alt: "A father with a thin gold halo steadies his son on a blue bicycle, in front of a red striped wall. The boy has green patches on his face and arms.",
    words: ["In this heartwarming piece, I capture the sacred simplicity of a father’s love: steady, guiding, and deeply present. The image of a father teaching his son to ride a bicycle becomes a metaphor for life itself: how we wobble, how we learn, and how we grow because someone cared enough to walk beside us.", "The golden halo above the father’s head subtly canonizes him, not in grandeur, but in quiet, everyday heroism. His outstretched hand doesn’t just support the bicycle, it upholds a generation. Set against a bold red striped background, evoking love, strength, and memory.", "This painting becomes more than just a moment. It becomes a legacy."],
  },
  {
    slug: "the-bloom-of-becoming", title: "The Bloom of Becoming", year: 2025, size: { w: 36, h: 48 }, theme: "self",
    px: { w: 718, h: 951 }, wall: "#2c6b42", floor: "#8a705c", ink: "light",
    alt: "A woman in a yellow wrap dress and purple hat smiles with her eyes closed in front of climbing red roses. Bright blue patches cover her face and hands.",
    words: ["The Bloom of Becoming is a reflection on self-love and emotional awakening. This piece celebrates the beauty of vitiligo as a vivid expression of personal growth, pride, and the quiet power of embracing one’s true self."],
  },
  {
    slug: "mutual-gathering", title: "Mutual Gathering", year: 2025, size: { w: 36, h: 48 }, theme: "friendship", series: "Echoes of Safe Beginning",
    px: { w: 720, h: 896 }, wall: "#e8a02a", floor: "#a8958a", ink: "dark",
    alt: "Six boys gather around a home-made pool table on an upturned bucket. The boy in red has green patches on his neck, arms and legs.",
    words: ["In the quiet corners of childhood, where laughter echoed against the fences and afternoons stretched endlessly, we found each other. We gathered not by invitation, but by instinct. By the weathered fence at the back of the house, playtime became a ritual. It was there, in the soft dust and open air, that we learned trust, courage, and the joy of simply being.", "Those moments, unpolished and wild, built the safety we still seek, the confidence we still carry. Mutual Gathering is a tribute to that clarity, that happiness: the simple truth that togetherness can shape us, forever."],
  },
  {
    slug: "self-admiration", title: "Self Admiration", year: 2025, size: { w: 60, h: 48 }, theme: "self",
    px: { w: 720, h: 572 }, wall: "#1ba3c4", floor: "#a34b2c", ink: "dark",
    alt: "A woman in a purple dress sits on a rust-coloured rug in a living room, smiling. Green patches cover her face, arms and legs.",
    words: ["Before one could be fully committed to the affairs of life, one has to take the first step of self-love.", "“Love yourself first and everything else falls into line.”"],
  },
  {
    slug: "eniyan-laso-mi", title: "Eniyan l’aso mi", meaning: "My Confidant", year: 2024, size: { w: 48, h: 60 }, theme: "friendship",
    px: { w: 713, h: 807 }, wall: "#c96a3a", floor: "#0b7fbd", ink: "dark",
    alt: "Two women sit side by side on wooden chairs on a blue and white checked floor. The woman in pink has deep blue patches over her face, chest and arms.",
    words: ["The Yoruba conception of “eniyan l’aso mi”, meaning “humans are my clothing”, represents the deep cultural belief in the importance of having reliable people for support, encouragement, guidance and love when needed.", "The importance of having someone close to your heart that shares your desires, flaws and beliefs helps to create a positive connection within one and one’s environment."],
  },
  {
    slug: "cordial-friendship", title: "Cordial Friendship", year: 2024, size: { w: 60, h: 48 }, theme: "friendship",
    px: { w: 716, h: 572 }, wall: "#2b7a68", floor: "#b08a68", ink: "light",
    alt: "Three men gather around a red motorcycle in front of a green house. The man in the white shirt has green patches on his face and hand.",
    words: ["Friendship is the best ship which can lead you on a world tour. True friends are hard to find, harder to leave and impossible to forget. For good friends to come my way, this is what I pray! You are a rare find, a friend like you is one of a kind."],
  },
  {
    slug: "blue-diva", title: "Blue-Diva", year: 2023, theme: "self",
    px: { w: 508, h: 713 }, wall: "#ecd6a4", floor: "#2b2723", ink: "dark",
    alt: "A woman with cropped blonde hair and grey sunglasses looks over her shoulder, blossom branches behind her. Blue patches cover her face, shoulder and arms.",
    words: [],
  },
  {
    slug: "let-us-collide", title: "Let Us Collide", year: 2023, size: { w: 39.4, h: 39.4 }, theme: "love",
    px: { w: 715, h: 713 }, wall: "#4a3b33", floor: "#7d3f1e", ink: "light",
    alt: "A couple lean towards each other over drinks in a dark bar. Her vitiligo is painted in its natural pink.",
    words: ["Do you have a map or a compass? I’m lost in your eyes."],
  },
];

export const bySlug = (slug: string) => {
  const painting = paintings.find((p) => p.slug === slug);
  if (!painting) throw new Error(`Unknown painting: ${slug}`);
  return painting;
};

const cm = (inches: number) => Math.round(inches * 2.54);

export const inchesText = (p: Painting) => (p.size ? `${Math.round(p.size.w)} × ${Math.round(p.size.h)} in` : null);
export const cmText = (p: Painting) => (p.size ? `${cm(p.size.w)} × ${cm(p.size.h)} cm` : null);
