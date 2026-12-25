import Link from "next/link";
import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { HangingWall } from "@/components/HangingWall";
import { Header } from "@/components/Header";
import { Picture } from "@/components/Picture";
import { bySlug, paintings } from "@/content/paintings";

/** The paintings on the moving wall, and what each one makes the headline say. */
const hero = ([
  ["good-company", "Good company"],
  ["in-your-eyes", "Sweethearts"],
  ["the-company-we-keep", "Old friends"],
  ["guardian-angel", "Fathers"],
  ["dreamer-girl", "Dreamers"],
  ["the-bloom-of-becoming", "Self-love"],
  ["my-circle", "Close circles"],
  ["uncle-rich-2", "Rich uncles"],
  ["self-admiration", "Confidence"],
] as const).map(([slug, phrase]) => ({ painting: bySlug(slug), phrase }));
const calls = ["catching-up", "reaching-out-ii", "uncle-rich"].map(bySlug);

/** Close-ups: a square cut from each file, in pixels from the top left. Blue skin first, then green. */
const closeUps: [string, number, number, number][] = [
  ["in-your-eyes", 212, 122, 170], ["framing-confidence", 180, 150, 225], ["the-bloom-of-becoming", 325, 140, 190], ["eniyan-laso-mi", 445, 38, 170],
  ["uncle-rich", 338, 40, 175], ["reaching-out-ii", 232, 95, 190], ["self-admiration", 425, 82, 170], ["between-friends", 288, 38, 165],
];

const room = (slug: string) => {
  const p = bySlug(slug);
  return { p, style: { "--wall": p.wall, "--floor": p.floor } as CSSProperties };
};

/** The coiled cord of an old telephone, drawn as a row of loops. */
const cord = Array.from({ length: 1601 }, (_, i) => {
  const t = (i / 1600) * 120 * Math.PI;
  return `${i ? "L" : "M"}${((t / (120 * Math.PI)) * 1600 - 9 * Math.sin(t)).toFixed(1)} ${(40 + 22 * Math.sin(t / 40) - 9 * Math.cos(t)).toFixed(1)}`;
}).join("");

export default function Home() {
  const confidence = room("framing-confidence");
  const confidant = room("eniyan-laso-mi");
  return (
    <>
      <HangingWall
        items={hero}
        headline="Good company, painted in Lagos"
        tail="painted in Lagos"
        intro="Acrylic paintings by Olutimileyin Taiwo: friends, phone calls and front yards, with vitiligo painted in bold blue and green."
      >
        <Header />
      </HangingWall>

      <main>
        <section className="skin">
          <div className="skin-text">
            <h2>Skin in full colour</h2>
            <p>Vitiligo takes the colour out of skin. In these paintings it puts colour in. Look for the blue and the green: on a cheek, a wrist, a hand around a telephone.</p>
            <p>On Instagram, Olutimileyin goes by “The Vitiligo Guy”.</p>
            <Link className="button" href="/about">About the artist</Link>
          </div>
          <ul className="skin-tiles">
            {closeUps.map(([slug, x, y, s]) => {
              const p = bySlug(slug);
              return (
                <li key={slug}>
                  <Link href={`/paintings/${slug}`} aria-label={`${p.title}, close-up`}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- pre-compressed file, positioned as a close-up */}
                    <img src={`/paintings/${slug}.webp`} alt="" loading="lazy" style={{ width: `${(p.px.w / s) * 100}%`, left: `${(-x / s) * 100}%`, top: `${(-y / s) * 100}%` }} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="room quote on-dark" style={confidence.style}>
          <Link className="quote-art" href={`/paintings/${confidence.p.slug}`}><Picture painting={confidence.p} sizes="(max-width: 900px) 92vw, 600px" /></Link>
          <figure>
            <blockquote>Her vitiligo is neither hidden nor highlighted for pity, it is simply part of her.</blockquote>
            <figcaption>The artist on <Link href={`/paintings/${confidence.p.slug}`}>{confidence.p.title}</Link>, {confidence.p.year}</figcaption>
          </figure>
        </section>

        <section className="calls">
          <h2>Three people on the phone</h2>
          <div className="calls-line">
            <svg viewBox="0 0 1600 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d={cord} /></svg>
            <ul>
              {calls.map((p) => (
                <li key={p.slug}>
                  <Link className="card" href={`/paintings/${p.slug}`}>
                    <Picture painting={p} sizes="(max-width: 700px) 92vw, 30vw" />
                    <span className="card-text"><b>{p.title}</b><span>{p.year}{p.sold && <em className="sold">Sold</em>}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="room proverb on-dark" style={confidant.style}>
          <div className="proverb-text">
            <h2 lang="yo">Eniyan l’aso mi</h2>
            <p className="proverb-meaning">Humans are my clothing.</p>
            <p>A Yoruba saying about having reliable people for support, encouragement, guidance and love when needed. It gives this painting its name.</p>
            <Link className="button" href={`/paintings/${confidant.p.slug}`}>See the painting</Link>
          </div>
          <Link className="proverb-art" href={`/paintings/${confidant.p.slug}`}><Picture painting={confidant.p} sizes="(max-width: 900px) 92vw, 640px" /></Link>
          <div className="checks" aria-hidden="true" />
        </section>

        <section className="more">
          <h2>From 2023 to now</h2>
          <Link className="button" href="/paintings">See all {paintings.length} paintings</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
