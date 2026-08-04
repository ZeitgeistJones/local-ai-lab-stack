import { NextResponse } from "next/server";
import { hardware, knownIssues, priorities, stack } from "@/data/profile";
import { goals } from "@/data/goals";
import { budgetTiers } from "@/data/catalog";

export async function GET() {
  return NextResponse.json({
    hardware,
    stack,
    knownIssues,
    priorities,
    goals,
    budgetTiers,
  });
}
