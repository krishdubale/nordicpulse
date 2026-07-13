import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = "dubalekrish@gmail.com";
  const password = "nordicpassword123";
  const hash = await bcrypt.hash(password, 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email,
        password: hash,
        name: "Admin"
      }
    });
    console.log("Admin user created.");
  } else {
    console.log("Admin user already exists.");
  }
}

main().finally(() => prisma.$disconnect());
