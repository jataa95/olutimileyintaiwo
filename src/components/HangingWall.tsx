"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import type { Painting } from "@/content/paintings";
import { Picture } from "./Picture";

type Item = { painting: Painting; phrase: string };
type Coat = { id: number; index: number; back: boolean };

const HOLD = 3800;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Paintings stand along an endless wall that moves by itself. Whichever painting leads steps forward,
 * the wall is rolled in its colours, and the headline takes its phrase.
 */
export function HangingWall({ items, headline, tail, intro, children }: { items: Item[]; headline: string; tail: string; intro: string; children: ReactNode }) {
  const count = items.length;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, left: 0 });
  const touching = useRef(false);
  const [coats, setCoats] = useState<Coat[]>([{ id: 0, index: 0, back: false }]);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(true);

  const current = coats[coats.length - 1];
  const lead = current.index;
  const previous = coats.length > 1 ? coats[coats.length - 2] : null;

  const goTo = useCallback((slot: number) => {
    const el = track.current;
    const li = el?.children[slot] as HTMLElement | undefined;
    const first = el?.children[0] as HTMLElement | undefined;
    if (el && li && first) el.scrollTo({ left: li.offsetLeft - first.offsetLeft, behavior: calm() ? "auto" : "smooth" });
  }, []);

  /** Slot nearest the left margin, counting both copies of the row. */
  const nearest = useCallback(() => {
    const el = track.current;
    if (!el) return 0;
    const slots = [...el.children] as HTMLElement[];
    let best = 0;
    const gap = (i: number) => Math.abs(slots[i].offsetLeft - slots[0].offsetLeft - el.scrollLeft);
    for (let i = 1; i < slots.length; i++) if (gap(i) < gap(best)) best = i;
    return best;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const setWidth = () => (el.children[count] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;
    let frame = 0, settle = 0, last = el.scrollLeft, lean = 0, target = 0;

    // The row is rendered twice. At rest, hop to the matching spot that leaves room to move both ways.
    const recentre = () => {
      if (drag.current.on || touching.current) return;
      const width = setWidth();
      const left = el.scrollLeft;
      if (left < 2) el.scrollLeft = left + width;
      else if (left > width + 2) el.scrollLeft = left - width;
      else return;
      last = el.scrollLeft;
    };
    // Paintings lean against the direction of travel, then stand straight again.
    const tick = () => {
      lean += (target - lean) * 0.18;
      target *= 0.8;
      const resting = Math.abs(lean) < 0.02 && Math.abs(target) < 0.02;
      el.style.setProperty("--lean", resting ? "0deg" : `${lean.toFixed(2)}deg`);
      frame = resting ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      const moved = el.scrollLeft - last;
      last = el.scrollLeft;
      if (Math.abs(moved) < setWidth() / 2) {
        if (!calm()) {
          target = Math.max(-3.5, Math.min(3.5, moved * 0.12));
          frame ||= requestAnimationFrame(tick);
        }
        const index = nearest() % count;
        setCoats((c) => {
          const top = c[c.length - 1];
          return top.index === index ? c : [...c, { id: top.id + 1, index, back: moved < 0 }];
        });
      }
      clearTimeout(settle);
      settle = window.setTimeout(recentre, 160);
    };
    const touch = (on: boolean) => () => {
      touching.current = on;
      setHeld(on);
      if (!on) { clearTimeout(settle); settle = window.setTimeout(recentre, 260); }
    };
    const down = touch(true), up = touch(false);

    recentre();
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("touchstart", down, { passive: true });
    el.addEventListener("touchend", up);
    el.addEventListener("touchcancel", up);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("touchstart", down);
      el.removeEventListener("touchend", up);
      el.removeEventListener("touchcancel", up);
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, [count, nearest]);

  // Only move while the hero can be seen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const watch = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { threshold: 0.3 });
    watch.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => { watch.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);

  useEffect(() => {
    if (!playing || held || !visible || calm()) return;
    const timer = setTimeout(() => goTo(nearest() + 1), HOLD);
    return () => clearTimeout(timer);
  }, [playing, held, visible, lead, goTo, nearest]);

  const onDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !track.current) return;
    drag.current = { on: true, moved: false, x: e.clientX, left: track.current.scrollLeft };
  };
  const onMove = (e: PointerEvent) => {
    const el = track.current, d = drag.current;
    if (!el || !d.on) return;
    const by = e.clientX - d.x;
    if (!d.moved && Math.abs(by) > 5) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    }
    if (d.moved) el.scrollLeft = d.left - by;
  };
  const onUp = () => {
    const el = track.current, d = drag.current;
    if (!el || !d.on) return;
    d.on = false;
    if (d.moved) { el.classList.remove("is-dragging"); goTo(nearest()); }
  };

  return (
    <section ref={section} className={`hero on-${items[lead].painting.ink}`}>
      <div className="coats" aria-hidden="true">
        {coats.map((c) => (
          <div
            key={c.id}
            className={`coat${c.id ? " coat-new" : ""}${c.back ? " coat-back" : ""}`}
            style={{ "--wall": items[c.index].painting.wall, "--floor": items[c.index].painting.floor } as CSSProperties}
            // Once a coat is dry, the ones beneath it can go.
            onAnimationEnd={(e) => { if ((e.target as HTMLElement).dataset.last) setCoats((all) => all.filter((x) => x.id >= c.id)); }}
          >
            <i /><i /><i /><i data-last="true" /><b />
          </div>
        ))}
      </div>

      {children}

      <div className="hero-text" id="main">
        <h1 aria-label={headline}>
          <span className="phrase" aria-hidden="true">
            {previous && <span key={previous.id} className="phrase-out">{items[previous.index].phrase},</span>}
            <span key={current.id} className={current.id ? "phrase-in" : undefined}>{items[lead].phrase},</span>
          </span>
          <span className="tail" aria-hidden="true">{tail}</span>
        </h1>
        <div>
          <p>{intro}</p>
          <div className="hang-controls">
            <button type="button" onClick={() => goTo(nearest() - 1)} aria-label="Previous painting"><Icon d="M21 12H4M11 5l-7 7 7 7" /></button>
            <button type="button" onClick={() => goTo(nearest() + 1)} aria-label="Next painting"><Icon d="M3 12h17M13 5l7 7-7 7" /></button>
            <button type="button" className="hang-play" onClick={() => setPlaying((v) => !v)} aria-label={playing ? "Pause the moving wall" : "Play the moving wall"}>
              <Icon d={playing ? "M8 5v14M16 5v14" : "M7 4l12 8-12 8z"} />
            </button>
          </div>
        </div>
      </div>

      <div className="hang">
        <ul
          ref={track}
          className="hang-track"
          aria-label="Selected paintings"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setHeld(true); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") { setHeld(false); if (!drag.current.moved) onUp(); } }}
          onFocus={(e) => { if (e.target.matches(":focus-visible")) setHeld(true); }}
          onBlur={() => setHeld(false)}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } }}
        >
          {[0, 1].flatMap((copy) => items.map(({ painting: p }, i) => (
            <li key={`${copy}-${p.slug}`} aria-hidden={copy ? true : undefined} className={`${i === lead ? "is-lead" : ""}${i < 4 ? " arrives" : ""}`} style={{ "--ratio": p.px.w / p.px.h, "--i": i } as CSSProperties}>
              <Link href={`/paintings/${p.slug}`} tabIndex={copy ? -1 : undefined}>
                <Picture painting={p} sizes="(max-width: 700px) 78vw, 560px" eager={i < 4} />
                <span className="hang-label"><b>{p.title}</b> {p.year}</span>
              </Link>
            </li>
          )))}
        </ul>
      </div>
    </section>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d={d} /></svg>
  );
}
