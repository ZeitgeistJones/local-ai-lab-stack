"use client";

import { useMemo, useState } from "react";
import type { Goal, PathTier } from "@/data/goals";

const tierOrder: PathTier[] = ["now", "cheap", "upgrade"];

export function GoalsBoard({ goals }: { goals: Goal[] }) {
  const [active, setActive] = useState<string>(goals[0]?.id ?? "");
  const [tier, setTier] = useState<PathTier>("now");

  const goal = useMemo(
    () => goals.find((g) => g.id === active) ?? goals[0],
    [goals, active],
  );

  const path = goal?.paths.find((p) => p.tier === tier) ?? goal?.paths[0];

  if (!goal || !path) return null;

  return (
    <section className="panel goals-panel" aria-labelledby="goals-heading">
      <div className="panel-head">
        <h2 id="goals-heading">Goals → paths</h2>
        <p className="muted tight">Pick a want, then a spend tier</p>
      </div>

      <div className="goal-tabs" role="tablist" aria-label="Goals">
        {goals.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={g.id === goal.id}
            className={g.id === goal.id ? "tab on" : "tab"}
            onClick={() => setActive(g.id)}
          >
            {g.title}
          </button>
        ))}
      </div>

      <div className="goal-body">
        <p className="goal-blurb">{goal.blurb}</p>
        <p className="local-tag">
          Local on this laptop:{" "}
          <strong>{goal.localFeasible ? "partially" : "not really"}</strong>
        </p>

        <div className="tier-row" role="tablist" aria-label="Budget tier">
          {tierOrder.map((t) => (
            <button
              key={t}
              type="button"
              className={tier === t ? "tier on" : "tier"}
              onClick={() => setTier(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="path-card">
          <div className="path-meta">
            <h3>{path.label}</h3>
            <ul className="meta-pills">
              <li>{path.cost}</li>
              <li>{path.speed} speed</li>
              <li>{path.privacy}</li>
            </ul>
          </div>
          <div className="path-cols">
            <div>
              <h4>Stack</h4>
              <ul>
                {path.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Next steps</h4>
              <ol>
                {path.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
