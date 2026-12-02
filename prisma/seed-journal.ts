/**
 * Seed journal guides + sample approved reviews.
 * Usage: npm run db:seed-journal
 */
import { PrismaClient } from "@prisma/client";
import { seedJournalContent } from "../src/lib/seed-journal";

function dbUrl() {
  const base = process.env.DATABASE_URL || "";
  if (!base) return base;
  const sep = base.includes("?") ? "&" : "?";
  if (/connection_limit=/i.test(base)) return base;
  return `${base}${sep}connection_limit=1&pool_timeout=60`;
}

const prisma = new PrismaClient({
  datasources: { db: { url: dbUrl() } },
});

async function main() {
  const result = await seedJournalContent(prisma);
  console.log("Journal + reviews seeded:", result);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
