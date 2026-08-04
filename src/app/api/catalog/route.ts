import { NextResponse } from "next/server";
import { downloadables } from "@/data/catalog";
import { goals } from "@/data/goals";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const goal = searchParams.get("goal");
  const localOnly = searchParams.get("local") === "1";

  let items = downloadables;

  if (goal) {
    items = items.filter((d) => d.goals.includes(goal));
  }
  if (localOnly) {
    items = items.filter((d) => d.fitsHardware && (d.kind === "ollama" || d.kind === "tool" || d.kind === "service"));
  }
  if (q) {
    items = items.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.why.toLowerCase().includes(q) ||
        d.kind.includes(q),
    );
  }

  const goalHints = goals
    .filter((g) => !goal || g.id === goal)
    .map((g) => ({
      id: g.id,
      title: g.title,
      nowStack: g.paths.find((p) => p.tier === "now")?.stack ?? [],
    }));

  return NextResponse.json({ items, goalHints, query: q || null });
}
