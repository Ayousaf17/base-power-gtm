import { PrismaClient } from "../app/generated/prisma/client";

const prisma = new PrismaClient();

const METROS = ["austin", "dallas", "houston"] as const;
const CHANNELS = ["referral", "lennar", "door_to_door", "paid", "organic"] as const;
const STAGES = [
  "website_visit",
  "address_qual",
  "photo_submission",
  "engineering_review",
  "plan_selection",
  "agreement_signed",
  "permitting",
  "installation",
  "onboarded",
] as const;

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function randomInt(min: number, max: number) {
  return Math.floor(randomBetween(min, max + 1));
}

function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
}

async function main() {
  console.log("Seeding Base Power GTM mock data...");

  // Clear existing data
  await prisma.pipelineSnapshot.deleteMany();
  await prisma.lead.deleteMany();
  await prisma.install.deleteMany();
  await prisma.member.deleteMany();

  // --- MEMBERS (current base ~3,200 members) ---
  // Average monthly revenue: $115/month
  // Grid services: ~$87 (87% of battery revenue, which is most)
  // Electricity margin: ~$20
  // Subscription: $8 (approx)
  const memberData = [];
  for (let i = 0; i < 3200; i++) {
    const metro = METROS[randomInt(0, 2)];
    const installDaysAgo = randomInt(30, 730); // installed in last 2 years
    const gridServices = randomBetween(70, 105);
    const electricity = randomBetween(12, 28);
    const subscription = 8;
    memberData.push({
      metro,
      monthlyRevenue: gridServices + electricity + subscription,
      gridServices,
      electricity,
      subscription,
      installDate: daysAgo(installDaysAgo),
    });
  }
  await prisma.member.createMany({ data: memberData });
  console.log("✓ Members seeded:", memberData.length);

  // --- INSTALLS (last 90 days, ~15/day avg) ---
  const installData = [];
  for (let d = 0; d < 90; d++) {
    const dailyInstalls = randomInt(10, 22); // current pace ~15/day
    for (let i = 0; i < dailyInstalls; i++) {
      installData.push({
        metro: METROS[randomInt(0, 2)],
        date: daysAgo(d),
        memberRevenue: randomBetween(95, 135),
      });
    }
  }
  await prisma.install.createMany({ data: installData });
  console.log("✓ Installs seeded:", installData.length);

  // --- LEADS (pipeline funnel) ---
  // Conversion rates: realistic for residential energy
  // Website → Onboarded ≈ 3-5% overall conversion
  const leadData = [];
  const stageCounts: Record<string, number[]> = {
    website_visit:      [800, 650, 420],  // [austin, dallas, houston]
    address_qual:       [420, 310, 180],
    photo_submission:   [220, 160, 95],
    engineering_review: [160, 115, 68],
    plan_selection:     [95, 72, 40],
    agreement_signed:   [62, 48, 28],
    permitting:         [35, 28, 15],
    installation:       [18, 14, 8],
    onboarded:          [12, 9, 6],
  };

  for (const [stage, counts] of Object.entries(stageCounts)) {
    METROS.forEach((metro, idx) => {
      const count = counts[idx];
      for (let i = 0; i < count; i++) {
        leadData.push({
          metro,
          channel: CHANNELS[randomInt(0, 4)],
          stage,
          createdAt: daysAgo(randomInt(1, 60)),
        });
      }
    });
  }
  await prisma.lead.createMany({ data: leadData });
  console.log("✓ Leads seeded:", leadData.length);

  // --- PIPELINE SNAPSHOTS (last 30 days) ---
  const snapshotData = [];
  for (let d = 0; d < 30; d++) {
    for (const metro of METROS) {
      const multiplier = metro === "austin" ? 1.0 : metro === "dallas" ? 0.75 : 0.45;
      snapshotData.push({
        date: daysAgo(d),
        metro,
        websiteVisit:      Math.round(800 * multiplier + randomInt(-30, 30)),
        addressQual:       Math.round(420 * multiplier + randomInt(-15, 15)),
        photoSubmission:   Math.round(220 * multiplier + randomInt(-10, 10)),
        engineeringReview: Math.round(160 * multiplier + randomInt(-8, 8)),
        planSelection:     Math.round(95 * multiplier + randomInt(-5, 5)),
        agreementSigned:   Math.round(62 * multiplier + randomInt(-4, 4)),
        permitting:        Math.round(35 * multiplier + randomInt(-3, 3)),
        installation:      Math.round(18 * multiplier + randomInt(-2, 2)),
        onboarded:         Math.round(12 * multiplier + randomInt(-1, 1)),
      });
    }
  }
  await prisma.pipelineSnapshot.createMany({ data: snapshotData });
  console.log("✓ Pipeline snapshots seeded:", snapshotData.length);

  console.log("\nSeed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
