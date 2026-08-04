"use client";

import { useEffect, useState } from "react";
import type { Downloadable } from "@/data/catalog";

export function CatalogSearch() {
  const [q, setQ] = useState("");
  const [localOnly, setLocalOnly] = useState(false);
  const [items, setItems] = useState<Downloadable[]>([]);
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (localOnly) params.set("local", "1");
    const t = setTimeout(() => {
      void fetch(`/api/catalog?${params}`)
        .then((r) => r.json())
        .then((d: { items: Downloadable[] }) => setItems(d.items));
    }, 150);
    return () => clearTimeout(t);
  }, [q, localOnly]);

  async function copyCmd(cmd: string, id: string) {
    await navigator.clipboard.writeText(cmd);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <section className="panel" aria-labelledby="catalog-heading">
      <div className="panel-head">
        <h2 id="catalog-heading">Find & download</h2>
        <label className="check">
          <input
            type="checkbox"
            checked={localOnly}
            onChange={(e) => setLocalOnly(e.target.checked)}
          />
          Fits this laptop
        </label>
      </div>
      <input
        className="search"
        placeholder="Search models, tools, APIs…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search catalog"
      />
      <ul className="catalog-list">
        {items.map((item) => (
          <li key={item.id} className={item.fitsHardware ? "" : "dim"}>
            <div className="catalog-top">
              <strong>{item.name}</strong>
              <span className="kind">{item.kind}</span>
              {!item.fitsHardware && <span className="warn-pill">heavy for 16GB</span>}
            </div>
            <p className="muted">{item.why}</p>
            <div className="catalog-actions">
              {item.command && (
                <button
                  type="button"
                  className="ghost-btn"
                  onClick={() => void copyCmd(item.command!, item.id)}
                >
                  {copied === item.id ? "Copied" : "Copy command"}
                </button>
              )}
              {item.url && (
                <a className="ghost-btn linkish" href={item.url} target="_blank" rel="noreferrer">
                  Open site
                </a>
              )}
              {item.command && <code className="cmd">{item.command}</code>}
            </div>
          </li>
        ))}
        {items.length === 0 && <li className="muted">No matches</li>}
      </ul>
    </section>
  );
}
