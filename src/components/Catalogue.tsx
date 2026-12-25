"use client";

import { useState } from "react";
import { paintings, themes, type Theme } from "@/content/paintings";
import { Card } from "./Card";

export function Catalogue() {
  const [theme, setTheme] = useState<Theme | "all">("all");
  const shown = paintings.filter((p) => theme === "all" || p.theme === theme);
  const options: [Theme | "all", string][] = [["all", "All"], ...(Object.entries(themes) as [Theme, string][])];
  return (
    <>
      <div className="filters" role="group" aria-label="Filter paintings">
        {options.map(([key, label]) => (
          <button key={key} type="button" aria-pressed={theme === key} onClick={() => setTheme(key)}>
            {label} <span>{key === "all" ? paintings.length : paintings.filter((p) => p.theme === key).length}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" role="status">{shown.length} paintings shown</p>
      <ul className="grid">
        {shown.map((p) => <li key={p.slug}><Card painting={p} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 30vw" /></li>)}
      </ul>
    </>
  );
}
