import Link from "next/link";
import { inchesText, type Painting } from "@/content/paintings";
import { Picture } from "./Picture";

export function Card({ painting: p, sizes }: { painting: Painting; sizes: string }) {
  return (
    <Link className="card" href={`/paintings/${p.slug}`}>
      <Picture painting={p} sizes={sizes} />
      <span className="card-text">
        <b>{p.title}</b>
        <span>{[p.year, inchesText(p)].filter(Boolean).join(", ")}{p.sold && <em className="sold">Sold</em>}</span>
      </span>
    </Link>
  );
}
