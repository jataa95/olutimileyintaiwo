"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { paintings } from "@/content/paintings";
import { site } from "@/content/site";
import { Picture } from "./Picture";

export function EnquiryFromLink() {
  return <EnquiryForm initial={useSearchParams().get("painting") ?? ""} />;
}

export function EnquiryForm({ initial = "" }: { initial?: string }) {
  const [slug, setSlug] = useState(paintings.some((p) => p.slug === initial) ? initial : "");
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const painting = paintings.find((p) => p.slug === slug);

  const intro = name.trim() ? `Hello Olutimileyin, my name is ${name.trim()}.` : "Hello Olutimileyin.";
  const from = place.trim() ? ` I am in ${place.trim()}.` : "";
  const ask = painting
    ? `I would like to ask about ${painting.title} (${painting.year}). ${painting.sold ? "I see it is sold. Do you have something similar?" : "Is it available, and what are the price and shipping?"}`
    : "I would like to ask about your paintings.";
  const message = [intro + from, ask, note.trim()].filter(Boolean).join("\n\n");
  const edit = (set: (v: string) => void) => (e: { target: { value: string } }) => { set(e.target.value); setState("idle"); };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className="enquiry">
      <form onSubmit={(e) => { e.preventDefault(); void copy(); }}>
        <label>Painting
          <select value={slug} onChange={edit(setSlug)}>
            <option value="">Not sure yet</option>
            {paintings.map((p) => <option key={p.slug} value={p.slug}>{p.title}, {p.year}{p.sold ? " (sold)" : ""}</option>)}
          </select>
        </label>
        <div className="enquiry-pair">
          <label>Your name<input value={name} onChange={edit(setName)} autoComplete="name" /></label>
          <label>City and country<input value={place} onChange={edit(setPlace)} /></label>
        </div>
        <label>Anything else<textarea rows={3} value={note} onChange={edit(setNote)} /></label>
      </form>
      <div className="enquiry-out">
        {painting && <Picture painting={painting} sizes="120px" className="enquiry-thumb" />}
        <h2>Your message</h2>
        <p className="enquiry-message">{message}</p>
        <div className="enquiry-steps">
          <button type="button" className="button" onClick={copy}>{state === "copied" ? "Message copied" : "Copy message"}</button>
          <a className="button button-line" href={site.instagramMessage} target="_blank" rel="noreferrer">Open Instagram chat</a>
          {site.email && <a className="button button-line" href={`mailto:${site.email}?subject=${encodeURIComponent(painting?.title ?? "Your paintings")}&body=${encodeURIComponent(message)}`}>Send by email</a>}
        </div>
        <p role="status" className="enquiry-status">
          {state === "copied" ? "Copied. Now open the chat and paste it." : state === "failed" ? "Your browser blocked copying. Select the message above and copy it by hand." : "Copy the message, then paste it into the chat."}
        </p>
      </div>
    </div>
  );
}
