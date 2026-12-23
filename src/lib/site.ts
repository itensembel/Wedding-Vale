export const site = {
  name: "WeddingVale",
  tagline: "Your Dream Wedding, Beautifully Planned",
  description:
    "WeddingVale plans complete Indian weddings: roka to reception, décor, invitations, food, photography, music and destination weddings, all handled by one caring team.",
  url: "https://weddingvale.vercel.app",
  /** The official number, for calls. */
  phoneDisplay: "+91 98104 56558",
  phoneE164: "919810456558",
  /** The number behind every WhatsApp button; also shown as the second contact number. */
  whatsappDisplay: "+91 98111 14797",
  whatsappE164: "919811114797",
  greeting: "Namaste WeddingVale! I'd love to plan my wedding with you.",
} as const;

export type SocialId = "instagram" | "facebook" | "linkedin";

export const socials: readonly { id: SocialId; label: string; href: string }[] = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/weddingvaledelhi/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/weddingvaledelhi/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/wedding-vale-72b848453/" },
];

/** Santa cap on the logo, and falling snow and stars in place of the petals. Set `show` to false after the season. */
export const christmas = { show: true as boolean };

/**
 * The brand-launch strip at the top of every page. Set `show` to false to remove it.
 * `startsAt` is in Indian time; once it passes, the strip says the launch is live.
 */
export const launchEvent = {
  show: false,
  startsAt: "2026-12-06T12:00:00+05:30",
  dateLabel: "6 December 2026",
  shortDateLabel: "6 Dec",
  timeLabel: "12 PM",
  url: "https://wedding-vale-brand-launch.vercel.app/?preview=8f05881957b6",
} as const;

export const nav = [
  { href: "#rituals", label: "Rituals" },
  { href: "#pheras", label: "Seven Pheras" },
  { href: "#services", label: "Services" },
  { href: "#destinations", label: "Destinations" },
  { href: "#gallery", label: "Gallery" },
  { href: "#packages", label: "Packages" },
  { href: "/blog", label: "Blog" },
] as const;

/** Section links are "#id" on the home page and "/#id" on every other page. */
export function navHref(href: string, onHome: boolean): string {
  return href.startsWith("#") && !onHome ? `/${href}` : href;
}

export const ceremonies = [
  "Roka",
  "Sagai",
  "Haldi",
  "Mehendi",
  "Sangeet",
  "Baraat",
  "Pheras",
  "Vidaai",
  "Reception",
] as const;

export const promises = [
  { title: "Clear Budget", text: "One honest plan, shared before we begin. No hidden cost later." },
  { title: "Luxury Look", text: "Five-star styling in every frame, from the gate to the last table." },
  { title: "On-Time Work", text: "Every ritual right on schedule, so the muhurat is never rushed." },
] as const;

export type Ritual = {
  id: string;
  title: string;
  time: string;
  line: string;
  tags: readonly string[];
  image?: { src: string; alt: string };
  art?: "rings" | "dhol" | "car";
  palette: number;
};

export const rituals: readonly Ritual[] = [
  {
    id: "roka",
    title: "Roka & Sagai",
    time: "The first yes",
    line: "Ring platters, a flower wall for your first photos together, and a family lunch that turns two households into one.",
    tags: ["Ring platter", "Flower wall", "Family lunch"],
    art: "rings",
    palette: 0,
  },
  {
    id: "haldi",
    title: "Haldi",
    time: "Morning, in yellow",
    line: "Marigold strings from ceiling to floor, haldi in brass bowls, and a photographer ready for the first yellow hand on a cheek.",
    tags: ["Marigold ladis", "Haldi bowls", "Floral swing"],
    image: { src: "/images/haldi.webp", alt: "Haldi setup with yellow drapes and marigold strings" },
    palette: 1,
  },
  {
    id: "mehendi",
    title: "Mehendi",
    time: "Afternoon, in colour",
    line: "Bright drapes, low cushions, mehendi artists for every aunt in the queue, and a dholki that never quite stops.",
    tags: ["Mehendi artists", "Cushion seating", "Dholki"],
    image: { src: "/images/mehndi.webp", alt: "Mehendi lounge with red, green and orange drapes" },
    palette: 2,
  },
  {
    id: "sangeet",
    title: "Sangeet",
    time: "Night, on stage",
    line: "A real stage, moving lights and a DJ, plus a choreographer who gets even the shy uncle to his cue.",
    tags: ["Stage & lights", "DJ & sound", "Choreography"],
    image: { src: "/images/sangeet.webp", alt: "Family dancing on a lit sangeet stage" },
    palette: 3,
  },
  {
    id: "baraat",
    title: "Baraat",
    time: "The arrival",
    line: "Dhol, band and lights carry the groom to the gate, timed so the milni begins exactly when the family is ready.",
    tags: ["Dhol & band", "Groom's ride", "Milni"],
    art: "dhol",
    palette: 4,
  },
  {
    id: "pheras",
    title: "Pheras",
    time: "The muhurat",
    line: "A flower mandap, pandit ji, and seven rounds of the sacred fire, with every ritual item laid out before the muhurat.",
    tags: ["Flower mandap", "Pandit ji", "Muhurat timing"],
    image: { src: "/images/hill-mandap.webp", alt: "Open-air flower mandap with mountains behind" },
    palette: 5,
  },
  {
    id: "vidaai",
    title: "Vidaai",
    time: "The farewell",
    line: "The softest goodbye of the week, with petals at the door and a flower-dressed car waiting to take her to her new home.",
    tags: ["Petal shower", "Car decoration", "Family send-off"],
    art: "car",
    palette: 6,
  },
  {
    id: "reception",
    title: "Reception",
    time: "A royal evening",
    line: "A grand stage, a dreamy couple entry, fairy lights over dinner, and every corner styled like a film set.",
    tags: ["Couple entry", "Grand stage", "Dinner"],
    image: { src: "/images/reception-lake.webp", alt: "Palace reception venue by a lake at dusk" },
    palette: 7,
  },
];

export const vows = [
  "We will nourish each other, every single day.",
  "We will grow strong together, in health and in spirit.",
  "We will share what we earn and what we dream.",
  "We will honour each other's families as our own.",
  "We will raise our children with patience and love.",
  "We will stay side by side through every season.",
  "We will be best friends, for life.",
] as const;

export type ServiceIcon =
  | "venue" | "decor" | "invite" | "camera" | "food" | "music"
  | "makeup" | "baraat" | "guests" | "gift" | "car" | "travel";

export const services: readonly { icon: ServiceIcon; title: string; text: string }[] = [
  { icon: "venue", title: "Venue booking", text: "Palaces, lawns, banquets and resorts, shortlisted to your guest count and budget." },
  { icon: "decor", title: "Décor & florals", text: "Mandaps, stages, entry gates and table styling in fresh flowers." },
  { icon: "invite", title: "Invitations", text: "Gold-foil printed cards and cinematic video invites for WhatsApp." },
  { icon: "camera", title: "Photography & films", text: "Candid photos, a cinematic film, drone shots and a same-day teaser." },
  { icon: "food", title: "Food & live counters", text: "Welcome drinks to desserts, with live counters your guests will queue for." },
  { icon: "music", title: "Sangeet, DJ & sound", text: "Stage, lights, DJ and a choreographer for the family performances." },
  { icon: "makeup", title: "Bridal makeup & styling", text: "Makeup, hair and draping for the bride and her closest circle." },
  { icon: "baraat", title: "Baraat arrangement", text: "Dhol, band, lights and the groom's ride, planned to the minute." },
  { icon: "guests", title: "Guest welcome", text: "Airport pickups, hotel check-ins, welcome kits and a help desk." },
  { icon: "gift", title: "Return gifts", text: "Thoughtful hampers packed, labelled and handed out for you." },
  { icon: "car", title: "Car decoration", text: "Fresh-flower cars for the baraat, the vidaai and the couple's exit." },
  { icon: "travel", title: "Destination travel & stay", text: "Travel and rooms arranged for every guest, wherever the wedding is." },
];

export const destinations = [
  {
    id: "palaces",
    title: "Royal Palaces",
    text: "Heritage palace venues, with full travel and stay for every guest.",
    image: { src: "/images/palace-lake.webp", alt: "Lakeside palace lit up at sunset" },
    tags: ["Heritage venues", "Lake views"],
  },
  {
    id: "beaches",
    title: "Sunset Beaches",
    text: "Vows by the sea, with guest travel and stay fully arranged.",
    image: { src: "/images/beach-arch.webp", alt: "Flower arch on a beach with a petal aisle" },
    tags: ["Petal aisles", "Sea views"],
  },
  {
    id: "hills",
    title: "Hill Stations",
    text: "Open-air mandaps under the sky, with décor that matches the hills.",
    image: { src: "/images/hill-mandap.webp", alt: "Flower mandap in front of snowy mountains" },
    tags: ["Shimla", "Manali", "Mussoorie", "Nainital"],
  },
] as const;

export const gallery = [
  { src: "/images/stage-florals.webp", alt: "Pink floral stage with hanging flowers", label: "Floral stage" },
  { src: "/images/haldi.webp", alt: "Yellow haldi décor with marigold strings", label: "Haldi" },
  { src: "/images/mehndi.webp", alt: "Colourful mehendi lounge", label: "Mehendi" },
  { src: "/images/hill-mandap.webp", alt: "Mountain mandap with flowers", label: "Pheras" },
  { src: "/images/beach-arch.webp", alt: "Beach wedding flower arch", label: "Beach vows" },
  { src: "/images/reception-lake.webp", alt: "Lakeside palace reception at dusk", label: "Reception" },
  { src: "/images/candle-table.webp", alt: "Candlelit dinner table with flowers", label: "Dinner" },
] as const;

export const packages = [
  {
    id: "classic",
    title: "Classic",
    guests: "Up to 100 guests",
    text: "Close family and friends, every ritual done beautifully at a gentler scale.",
    points: ["Roka to reception", "Décor, food & photography", "One planner throughout"],
  },
  {
    id: "grand",
    title: "Grand",
    guests: "Up to 300 guests",
    text: "Every ceremony of the week, each with its own look, music and menu.",
    points: ["All functions styled", "Sangeet stage & DJ", "Guest welcome desk"],
  },
  {
    id: "royal",
    title: "Royal",
    guests: "500+ guests",
    text: "Palaces, beaches or the hills, with travel and stay for everyone you love.",
    points: ["Destination ready", "Travel & stay for guests", "Full on-site team"],
  },
] as const;

export const journey = [
  { title: "Booking Day", text: "A first call, your dates and the feeling you want the week to have." },
  { title: "Theme & Budget", text: "Colours, moodboards and one honest budget, agreed together." },
  { title: "Vendors & Venue", text: "We book, brief and manage every vendor and the venue." },
  { title: "Rituals Week", text: "Haldi to sangeet, each function set up and run on time." },
  { title: "Wedding Day", text: "You take the pheras. We handle everything else." },
] as const;

export const guestOptions = ["Under 100", "100 to 300", "300 to 500", "500+"] as const;
