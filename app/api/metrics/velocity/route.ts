import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    current: 15,
    target: 100,
    byMetro: {
      austin: 9,
      dallas: 4,
      houston: 2,
    },
    last30Days: Array.from({ length: 30 }, (_, i) => ({
      day: i + 1,
      installs: Math.floor(Math.random() * 12 + 9), // 9-21 range
    })),
  });
}
