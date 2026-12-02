"use client";

import { useState } from "react";
import p from "./pages.module.css";

export type ResourceItem = {
  id: string;
  title: string;
  description: string | null;
  file: string | null;
  type: string | null;
};

const LABELS: Record<string, string> = {
  PDF: "PDFs",
  Flyer: "Flyers",
  Document: "Documents",
  Image: "Images",
  Link: "Links",
};

const ICONS: Record<string, React.ReactNode> = {
  PDF: <path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6" />,
  Flyer: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M8 8h8M8 12h8M8 16h5" />
    </>
  ),
  Image: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <circle cx="9" cy="10" r="2" />
      <path d="M21 16l-5-5-8 8" />
    </>
  ),
  Document: (
    <path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z" />
  ),
  Link: (
    <>
      <path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" />
      <path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" />
    </>
  ),
};

/** Resource cards with type filter buttons (only types that have items). */
export default function ResourceList({ items }: { items: ResourceItem[] }) {
  const [filter, setFilter] = useState("all");
  const types = Object.keys(LABELS).filter((t) =>
    items.some((i) => (i.type ?? "Document") === t),
  );
  const shown =
    filter === "all"
      ? items
      : items.filter((i) => (i.type ?? "Document") === filter);

  if (items.length === 0) {
    return (
      <p className={p.empty}>Downloadable resources will appear here soon.</p>
    );
  }

  return (
    <>
      {types.length > 1 && (
        <div className={p.filters} role="group" aria-label="Filter resources">
          {["all", ...types].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={filter === t}
              onClick={() => setFilter(t)}
            >
              {t === "all" ? "All" : LABELS[t]}
            </button>
          ))}
        </div>
      )}
      <div className={p.rgrid}>
        {shown.map((r) => {
          const type = r.type ?? "Document";
          return (
            <article key={r.id} className={p.rcard}>
              <div className={`${p.ricon} ${p[`ricon_${type}`] ?? ""}`}>
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[type] ?? ICONS.Document}
                </svg>
              </div>
              <div className={p.rbody}>
                {r.type && <span className={p.tag}>{r.type}</span>}
                <h3>{r.title}</h3>
                {r.description && <p>{r.description}</p>}
                {r.file && (
                  <a href={r.file} target="_blank" rel="noopener noreferrer">
                    {type === "Link" ? "Visit link →" : "Download / View →"}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
