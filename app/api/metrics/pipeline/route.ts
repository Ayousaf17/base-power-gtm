import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    byMetro: {
      austin: {
        websiteVisit: 800, addressQual: 420, photoSubmission: 220,
        engineeringReview: 160, planSelection: 95, agreementSigned: 62,
        permitting: 35, installation: 18, onboarded: 12,
      },
      dallas: {
        websiteVisit: 650, addressQual: 310, photoSubmission: 160,
        engineeringReview: 115, planSelection: 72, agreementSigned: 48,
        permitting: 28, installation: 14, onboarded: 9,
      },
      houston: {
        websiteVisit: 420, addressQual: 180, photoSubmission: 95,
        engineeringReview: 68, planSelection: 40, agreementSigned: 28,
        permitting: 15, installation: 8, onboarded: 6,
      },
    },
  });
}
