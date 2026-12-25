import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Card } from "@/components/Card";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Picture } from "@/components/Picture";
import { ScaleRoom } from "@/components/ScaleRoom";
import { bySlug, cmText, inchesText, paintings } from "@/content/paintings";
import { site } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => paintings.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/paintings/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = paintings.find((x) => x.slug === slug);
  if (!p) return {};
  const description = [`${p.title}, ${p.year}. Acrylic on canvas${p.size ? `, ${inchesText(p)}` : ""}.`, p.alt].join(" ");
  const images = [{ url: `/paintings/${p.slug}.webp`, width: p.px.w, height: p.px.h, alt: p.alt }];
  return {
    title: p.title,
    description,
    alternates: { canonical: `/paintings/${p.slug}` },
    openGraph: { title: `${p.title} by ${site.name}`, description, images },
    twitter: { card: "summary_large_image", title: `${p.title} by ${site.name}`, description, images },
  };
}

export default async function PaintingPage({ params }: PageProps<"/paintings/[slug]">) {
  const { slug } = await params;
  const index = paintings.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = paintings[index];
  const at = (i: number) => paintings[(i + paintings.length) % paintings.length];
  const related = [...paintings.filter((x) => x.theme === p.theme), ...paintings].filter((x, i, all) => x.slug !== p.slug && all.indexOf(x) === i).slice(0, 3);
  const teal = bySlug("in-your-eyes"), rust = bySlug("eniyan-laso-mi"), blue = bySlug("front-yard-vibe-1");
  const walls = [
    { name: "White", wall: "#dcdfd8", floor: "#8a705c" },
    { name: "Matching", wall: p.wall, floor: p.floor },
    { name: "Teal", wall: teal.wall, floor: teal.floor },
    { name: "Rust", wall: rust.wall, floor: rust.floor },
    { name: "Blue", wall: blue.wall, floor: blue.floor },
  ].filter((w, i, all) => all.findIndex((x) => x.wall === w.wall) === i);

  return (
    <>
      <main id="main">
        <section className={`room detail on-${p.ink}`} style={{ "--wall": p.wall, "--floor": p.floor } as CSSProperties}>
          <Header current="paintings" />
          <div className="detail-in">
            <div className="detail-art" style={{ "--ratio": p.px.w / p.px.h } as CSSProperties}><Picture painting={p} sizes="(max-width: 900px) 92vw, 720px" eager /></div>
            <div className="detail-text">
              <h1 lang={p.meaning ? "yo" : undefined}>{p.title}</h1>
              {p.meaning && <p className="detail-meaning">{p.meaning}</p>}
              <dl>
                <div><dt>Year</dt><dd>{p.year}</dd></div>
                <div><dt>Medium</dt><dd>Acrylic on canvas</dd></div>
                {p.size && <div><dt>Size</dt><dd>{inchesText(p)}<br />{cmText(p)}</dd></div>}
                {p.series && <div><dt>Series</dt><dd>{p.series}</dd></div>}
                {p.sold && <div><dt>Status</dt><dd>Sold</dd></div>}
              </dl>
              <Link className="button" href={`/enquire?painting=${p.slug}`}>{p.sold ? "Ask for something similar" : "Ask about this painting"}</Link>
            </div>
          </div>
        </section>

        {p.words.length > 0 && (
          <section className="words">
            <h2>In the artist’s words</h2>
            <div>{p.words.map((w) => <p key={w}>{w}</p>)}</div>
          </section>
        )}

        {p.size && (
          <section className="on-wall">
            <h2>How big is it?</h2>
            <ScaleRoom painting={p} walls={walls} />
          </section>
        )}

        <section className="related">
          <h2>More paintings</h2>
          <ul className="grid">{related.map((x) => <li key={x.slug}><Card painting={x} sizes="(max-width: 700px) 92vw, 30vw" /></li>)}</ul>
          <nav className="turn" aria-label="Paintings in order">
            <Link href={`/paintings/${at(index - 1).slug}`}><span>Previous</span>{at(index - 1).title}</Link>
            <Link href={`/paintings/${at(index + 1).slug}`}><span>Next</span>{at(index + 1).title}</Link>
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
}
