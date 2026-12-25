"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Painting } from "@/content/paintings";
import { Picture } from "./Picture";

/** Paintings stand along one wall. The wall and floor take the colours of whichever painting leads. */
export function HangingWall({ paintings, title, intro, children }: { paintings: Painting[]; title: string; intro: string; children: ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [lead, setLead] = useState(0);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      const items = [...el.children] as HTMLElement[];
      // The leading spot drifts from the left edge to the right edge, so the last painting gets its turn too.
      const progress = max > 0 ? el.scrollLeft / max : 0;
      const first = items[0].offsetWidth / 2;
      const spot = el.scrollLeft + first + progress * (el.clientWidth - first * 2);
      let best = 0;
      items.forEach((item, i) => {
        const d = (n: HTMLElement) => Math.abs(n.offsetLeft - el.offsetLeft + n.offsetWidth / 2 - spot);
        if (d(item) < d(items[best])) best = i;
      });
      setLead(best);
      setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    const onScroll = () => { frame ||= requestAnimationFrame(read); };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (el.children[0] as HTMLElement).offsetWidth * 1.1, behavior: reduce ? "auto" : "smooth" });
  };

  const p = paintings[lead];
  return (
    <section className={`room hero on-${p.ink}`} style={{ "--wall": p.wall, "--floor": p.floor } as CSSProperties}>
      {children}
      <div className="hero-text" id="main">
        <h1>{title}</h1>
        <div>
          <p>{intro}</p>
          <div className="hang-controls">
              <button type="button" onClick={() => step(-1)} disabled={ends.start} aria-label="Previous painting"><Arrow back /></button>
              <button type="button" onClick={() => step(1)} disabled={ends.end} aria-label="Next painting"><Arrow /></button>
          </div>
        </div>
      </div>
      <div className="hang">
        <div className="hang-floor" aria-hidden="true" />
        <ul ref={track} className="hang-track" aria-label="Selected paintings">
          {paintings.map((item, i) => (
            <li key={item.slug} style={{ "--ratio": item.px.w / item.px.h } as CSSProperties}>
              <Link href={`/paintings/${item.slug}`}>
                <Picture painting={item} sizes="(max-width: 700px) 78vw, 560px" eager={i < 3} />
                <span className="hang-label"><b>{item.title}</b> {item.year}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M3 12h17M13 5l7 7-7 7" />
    </svg>
  );
}
