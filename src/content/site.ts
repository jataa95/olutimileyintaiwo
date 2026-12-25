const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Olutimileyin Taiwo",
  fullName: "Taiwo Samuel Olutimileyin",
  place: "Lagos, Nigeria",
  handle: "olutimileyintaiwo",
  instagram: "https://www.instagram.com/olutimileyintaiwo/",
  instagramMessage: "https://ig.me/m/olutimileyintaiwo",
  threads: "https://www.threads.net/@olutimileyintaiwo",
  /** Leave empty until the artist supplies one. Once set, the enquiry page also offers email. */
  email: "",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (host ? `https://${host}` : "http://localhost:3000"),
};
