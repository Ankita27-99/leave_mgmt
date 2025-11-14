import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Plain-text passwords (no bcrypt)
  const adminPassword = "admin123";
  const userPassword = "user123";

  // Create Admin
  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
      password: adminPassword, // plain
      role: "ADMIN",
      totalLeaves: 30,
      leavesTaken: 0,
    },
  });

  // Create Normal User
  await prisma.user.upsert({
    where: { email: "user@example.com" },
    update: {},
    create: {
      name: "Test User",
      email: "user@example.com",
      password: userPassword, // plain
      role: "USER",
      totalLeaves: 18,
      leavesTaken: 0,
    },
  });

  console.log("✅ Seeding completed!");
}

main()
  .then(() => prisma.$disconnect())
  .catch(err => {
    console.error(err);
    prisma.$disconnect();
    process.exit(1);
  });
