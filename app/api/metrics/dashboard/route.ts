import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    installVelocity: {
      current: 15,
      target: 100,
      trend: [8, 9, 11, 10, 13, 14, 12, 15, 16, 15, 17, 15, 18, 15],
    },
    pipelineRatio: {
      activeLeads: 1870,
      weeklyInstallCapacity: 105,
      backlogWeeks: 17.8,
    },
    conversionByStage: [
      { stage: "Website Visit", count: 1870, pct: 100 },
      { stage: "Address Qual", count: 910, pct: 48.7 },
      { stage: "Photo Submission", count: 475, pct: 25.4 },
      { stage: "Engineering Review", count: 343, pct: 18.3 },
      { stage: "Plan Selection", count: 207, pct: 11.1 },
      { stage: "Agreement Signed", count: 138, pct: 7.4 },
      { stage: "Permitting", count: 78, pct: 4.2 },
      { stage: "Installation", count: 40, pct: 2.1 },
      { stage: "Onboarded", count: 27, pct: 1.4 },
    ],
    cacByChannel: [
      { channel: "Referral", cac: 180, leads: 520 },
      { channel: "Lennar", cac: 340, leads: 380 },
      { channel: "Door-to-Door", cac: 620, leads: 290 },
      { channel: "Paid", cac: 890, leads: 440 },
      { channel: "Organic", cac: 95, leads: 240 },
    ],
    revenuePerMember: {
      current: 115,
      gridServices: 87,
      electricity: 20,
      subscription: 8,
      trend: [98, 102, 105, 108, 110, 112, 114, 115, 116, 115, 117, 115, 118, 115],
    },
    waitlistVsCapacity: {
      austin: { waitlist: 8200, weeklySlots: 60 },
      dallas: { waitlist: 4100, weeklySlots: 28 },
      houston: { waitlist: 2700, weeklySlots: 17 },
    },
  });
}
