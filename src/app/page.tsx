import { CatalogSearch } from "@/components/CatalogSearch";
import { GoalsBoard } from "@/components/GoalsBoard";
import { StatusPanel } from "@/components/StatusPanel";
import { budgetTiers } from "@/data/catalog";
import { goals } from "@/data/goals";
import { hardware, knownIssues, priorities, stack } from "@/data/profile";

export default function Home() {
  return (
    <main className="shell">
      <header className="hero">
        <p className="pill">hybrid lab · cost · speed · privacy</p>
        <h1 className="brand">AI Stack Lab</h1>
        <p className="tagline">
          Your Open WebUI + OpenManus + Groq cockpit on this laptop — live service
          status, hardware truth, goal paths, and what to download next.
        </p>
        <div className="hero-meta">
          <span className="pill">{hardware.machine}</span>
          <span className="pill">{hardware.ramGb}GB RAM · no dGPU</span>
          <span className="pill">preset: {stack.activePreset}</span>
          <span className="pill">
            prefer {priorities.cost} cost · {priorities.speed} speed · {priorities.privacy} privacy
          </span>
        </div>
      </header>

      <div className="grid">
        <StatusPanel />

        <section className="panel" aria-labelledby="hw-heading">
          <div className="panel-head">
            <h2 id="hw-heading">Machine & stack</h2>
          </div>
          <ul className="spec-list">
            <li>
              <span>CPU</span>
              <div>{hardware.cpu}</div>
            </li>
            <li>
              <span>GPU</span>
              <div>{hardware.gpu}</div>
            </li>
            <li>
              <span>Front-end</span>
              <div>
                {stack.frontend.name} → {stack.frontend.url}
              </div>
            </li>
            <li>
              <span>Agent</span>
              <div>
                {stack.agent.name} ({stack.agent.condaEnv})
              </div>
            </li>
            <li>
              <span>Bridge</span>
              <div>{stack.bridge.name}</div>
            </li>
            <li>
              <span>Inference</span>
              <div>
                {stack.backend.primary} · {stack.backend.primaryModel}
              </div>
            </li>
          </ul>
          <p className="note">{hardware.inferenceNotes}</p>
          <p className="preset">{stack.activePreset}</p>

          <div className="issues">
            {knownIssues.map((issue) => (
              <article key={issue.id} className="issue">
                <h3>{issue.title}</h3>
                <p>
                  Suspected: {issue.suspected}. Fix: {issue.fix}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="grid-wide">
        <GoalsBoard goals={goals} />
      </div>

      <div className="grid-wide">
        <section className="panel" aria-labelledby="budget-heading">
          <div className="panel-head">
            <h2 id="budget-heading">Price ranges</h2>
            <p className="muted tight">{priorities.tension}</p>
          </div>
          <div className="budget-grid">
            {budgetTiers.map((tier) => (
              <article key={tier.id} className="budget-card">
                <h3>{tier.name}</h3>
                <p className="range">{tier.range}</p>
                <p className="muted">{tier.focus}</p>
                <ul>
                  {tier.buys.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="grid-wide">
        <CatalogSearch />
      </div>
    </main>
  );
}
