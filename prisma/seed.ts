import { prisma } from "../src/utils/prisma.js";

async function main() {
  console.log("Seeding database...");

  // Create some extra empty user members to make the team avatars count look realistic
  const fakeUsers = await Promise.all([
    prisma.user.upsert({ where: { email: "maria@example.com" }, update: {}, create: { name: "Maria Garcia", email: "maria@example.com" } }),
    prisma.user.upsert({ where: { email: "alex@example.com" }, update: {}, create: { name: "Alex Chen", email: "alex@example.com" } }),
    prisma.user.upsert({ where: { email: "sarah@example.com" }, update: {}, create: { name: "Sarah Smith", email: "sarah@example.com" } }),
  ]);

  // Find users who have no created teams
  const usersToSeed = await prisma.user.findMany({
    where: {
      createdTeams: {
        none: {}
      },
      email: {
        notIn: ["maria@example.com", "alex@example.com", "sarah@example.com"]
      }
    }
  });

  if (usersToSeed.length === 0) {
    console.log("All real users already have seeded data!");
    return;
  }

  for (const user of usersToSeed) {
    console.log(`Seeding data for user: ${user.name} (${user.email})`);

    // Create 3 Teams
    const teams = await Promise.all([
      prisma.team.create({
        data: {
          name: "Marketing Team",
          description: "Focus on Q3 strategies and outreach",
          userId: user.id,
          members: { create: { userId: user.id, role: "ADMIN" } },
        },
      }),
      prisma.team.create({
        data: {
          name: "Product Design",
          description: "Design system and UI/UX reviews",
          userId: user.id,
          members: { create: { userId: user.id, role: "ADMIN" } },
        },
      }),
      prisma.team.create({
        data: {
          name: "Sales",
          description: "Client onboarding and presentations",
          userId: user.id,
          members: { create: { userId: user.id, role: "ADMIN" } },
        },
      }),
    ]);

    // Add fake users to Marketing Team
    await prisma.teamMember.createMany({
      data: fakeUsers.map((u) => ({ teamId: teams[0].id, userId: u.id, role: "MEMBER" })),
    });

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    await prisma.task.createMany({
      data: [
        { teamId: teams[0].id, userId: user.id, title: "Finalize Q3 Marketing Strategy", description: "Review metrics.", dueDate: today, status: "TODO", priority: "HIGH" },
        { teamId: teams[1].id, userId: user.id, title: "Review Design System Updates", description: "Check tokens.", dueDate: today, status: "IN_PROGRESS", priority: "MEDIUM" },
        { teamId: teams[2].id, userId: user.id, title: "Client Onboarding Call Preparation", description: "Gather materials.", dueDate: today, status: "TODO", priority: "LOW" },
        { teamId: teams[0].id, userId: user.id, title: "Draft weekly newsletter", description: "Write content.", dueDate: tomorrow, status: "TODO", priority: "MEDIUM" },
      ],
    });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
