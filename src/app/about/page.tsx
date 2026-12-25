import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Picture } from "@/components/Picture";
import { bySlug, paintings } from "@/content/paintings";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Olutimileyin Taiwo is a visual artist in Lagos, Nigeria, painting friendship, self-image and vitiligo in acrylic on canvas.",
  alternates: { canonical: "/about" },
};

const years = [...new Set(paintings.map((p) => p.year))].sort((a, b) => a - b);

export default function AboutPage() {
  const face = bySlug("uncle-rich");
  return (
    <>
      <main id="main">
        <section className={`room detail on-${face.ink}`} style={{ "--wall": face.wall, "--floor": face.floor } as CSSProperties}>
          <Header current="about" />
          <div className="detail-in">
            <div className="detail-art" style={{ "--ratio": 1 } as CSSProperties}><Picture painting={face} sizes="(max-width: 900px) 92vw, 720px" eager /></div>
            <div className="detail-text about-text">
              <h1>Olutimileyin Taiwo</h1>
              <p>Taiwo Samuel Olutimileyin is a visual artist in Lagos, Nigeria, working in acrylic on canvas.</p>
              <p>The paintings are full of people who are glad to see each other. They lean on cars, share a bench, call an old friend. Many of them have vitiligo, painted in bright blue or green.</p>
              <p className="about-note">Pictured: <Link href={`/paintings/${face.slug}`}>{face.title}</Link>, the face of the artist’s Instagram.</p>
              <a className="button" href={site.instagram}>Follow on Instagram</a>
            </div>
          </div>
        </section>

        <section className="words">
          <h2>In the artist’s words</h2>
          <div>
            <p>Growth often happens not in grand declarations, but in the spaces in between words.</p>
            <p className="words-from">On <Link href="/paintings/in-between-words">In Between Words</Link></p>
            <p>The comfort of being seen, the ease of being held within a circle.</p>
            <p className="words-from">On <Link href="/paintings/my-circle">My Circle</Link></p>
            <p>The beauty of vitiligo as a vivid expression of personal growth, pride, and the quiet power of embracing one’s true self.</p>
            <p className="words-from">On <Link href="/paintings/the-bloom-of-becoming">The Bloom of Becoming</Link></p>
          </div>
        </section>

        <section className="years">
          <h2>Year by year</h2>
          {years.map((y) => (
            <div key={y} className="year">
              <h3>{y}</h3>
              <ul>
                {paintings.filter((p) => p.year === y).map((p) => (
                  <li key={p.slug}><Link href={`/paintings/${p.slug}`} aria-label={p.title}><Picture painting={p} sizes="200px" /></Link></li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
