import { NextResponse } from "next/server";
import { getLiveStatus } from "@/lib/probes";

export const dynamic = "force-dynamic";

export async function GET() {
  const status = await getLiveStatus();
  return NextResponse.json(status);
}
