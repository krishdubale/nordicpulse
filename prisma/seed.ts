import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const adminEmail = "dubalekrish@gmail.com";
  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const hash = await bcrypt.hash("nordicpassword123", 10);
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hash,
        name: "Admin",
        isAdmin: true,
      },
    });
    console.log("Admin user created: dubalekrish@gmail.com");
  } else {
    console.log("Admin user already exists.");
  }

  // Seed 9 Norwegian categories
  const categories = [
    { name: "Norge", slug: "norge", description: "Nyheter fra Norge" },
    { name: "Politikk", slug: "politikk", description: "Norsk og internasjonal politikk" },
    { name: "Økonomi", slug: "okonomi", description: "Økonomi og næringsliv" },
    { name: "Teknologi", slug: "teknologi", description: "Teknologi og innovasjon" },
    { name: "Helse", slug: "helse", description: "Helse og medisin" },
    { name: "Kultur", slug: "kultur", description: "Kunst, kultur og underholdning" },
    { name: "Sport", slug: "sport", description: "Sport og idrett" },
    { name: "Verden", slug: "verden", description: "Nyheter fra verden" },
    { name: "Været", slug: "vaeret", description: "Vær og klima" },
  ];

  for (const cat of categories) {
    const existing = await prisma.category.findUnique({ where: { slug: cat.slug } });
    if (!existing) {
      await prisma.category.create({ data: cat });
      console.log(`Category created: ${cat.name}`);
    }
  }

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
