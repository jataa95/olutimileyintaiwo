"use client";

import { useState, type CSSProperties } from "react";
import type { Painting } from "@/content/paintings";
import { Picture } from "./Picture";

// The room is drawn to scale: this many inches from side to side.
const ROOM = 132;

export function ScaleRoom({ painting: p, walls }: { painting: Painting; walls: { name: string; wall: string; floor: string }[] }) {
  const [pick, setPick] = useState(0);
  if (!p.size) return null;
  const style = { "--wall": walls[pick].wall, "--floor": walls[pick].floor } as CSSProperties;
  return (
    <div className="scale">
      <div className="scale-room" style={style}>
        <div className="scale-floor" />
        <div className="scale-art" style={{ width: `${(p.size.w / ROOM) * 100}%` }}>
          <Picture painting={p} sizes="(max-width: 700px) 45vw, 560px" />
        </div>
        <svg className="scale-cabinet" viewBox="0 0 48 54" style={{ width: `${(48 / ROOM) * 100}%` }} aria-hidden="true">
          <path d="M22 6 15 0M22 6l9-6" stroke="#222" strokeWidth=".4" />
          <rect x="9" y="6" width="28" height="21" rx="1.4" fill="#7a3f22" />
          <rect x="11" y="8" width="19" height="17" rx="2.4" fill="#2a2725" />
          <rect x="12" y="9" width="17" height="15" rx="2.6" fill="#a9aca7" />
          <circle cx="33.5" cy="11" r="1.4" fill="#2a2725" /><circle cx="33.5" cy="15.5" r="1.4" fill="#2a2725" />
          <path d="M32 19.5h3M32 21h3M32 22.5h3" stroke="#2a2725" strokeWidth=".5" />
          <rect x="0" y="27" width="48" height="2" fill="#5a2c17" />
          <rect x="1" y="29" width="46" height="20" fill="#7d4023" />
          <path d="M16.3 29v20M31.6 29v20" stroke="#54280f" strokeWidth=".5" />
          <path d="M14 38v3M18.6 38v3M29.3 38v3" stroke="#e3b45c" strokeWidth=".7" />
          <path d="M3 49h2.6l-.8 5H3.6zM42.4 49H45l-.6 5h-1.2z" fill="#4a2311" />
        </svg>
      </div>
      <div className="scale-controls">
        <p>Drawn to scale. The cabinet is 48 inches (122 cm) wide.</p>
        <div role="group" aria-label="Wall colour">
          {walls.map((w, i) => (
            <button key={w.name} type="button" aria-pressed={pick === i} aria-label={`${w.name} wall`} style={{ background: w.wall }} onClick={() => setPick(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}
