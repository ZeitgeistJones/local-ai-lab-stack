"use client";

import { useCallback, useEffect, useState } from "react";

type ServiceState = "up" | "down" | "unknown";

interface ServiceStatus {
  id: string;
  name: string;
  state: ServiceState;
  detail?: string;
  url?: string;
}

interface StatusPayload {
  services: ServiceStatus[];
  ollamaModels: string[];
  checkedAt: string;
}

const stateColor: Record<ServiceState, string> = {
  up: "var(--ok)",
  down: "var(--bad)",
  unknown: "var(--warn)",
};

export function StatusPanel() {
  const [data, setData] = useState<StatusPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/status", { cache: "no-store" });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setData(await res.json());
    } catch (e) {
      setError(e instanceof Error ? e.message : "failed to probe");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const id = setInterval(() => void refresh(), 20000);
    return () => clearInterval(id);
  }, [refresh]);

  return (
    <section className="panel" aria-labelledby="status-heading">
      <div className="panel-head">
        <h2 id="status-heading">Live stack</h2>
        <button type="button" className="ghost-btn" onClick={() => void refresh()} disabled={loading}>
          {loading ? "Probing…" : "Refresh"}
        </button>
      </div>
      {error && <p className="error-line">{error}</p>}
      <ul className="status-grid">
        {(data?.services ?? []).map((s) => (
          <li key={s.id} className="status-item">
            <span className="pulse" style={{ background: stateColor[s.state] }} aria-hidden />
            <div>
              <div className="status-name">
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.name}
                  </a>
                ) : (
                  s.name
                )}
                <span className="state-label">{s.state}</span>
              </div>
              {s.detail && <p className="muted">{s.detail}</p>}
            </div>
          </li>
        ))}
      </ul>
      {data && data.ollamaModels.length > 0 && (
        <div className="model-chips">
          <span className="chip-label">Ollama models</span>
          {data.ollamaModels.map((m) => (
            <code key={m} className="chip">
              {m}
            </code>
          ))}
        </div>
      )}
      {data && (
        <p className="timestamp muted">Checked {new Date(data.checkedAt).toLocaleTimeString()}</p>
      )}
    </section>
  );
}
