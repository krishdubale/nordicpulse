import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

interface RegisterBody {
  name?: string;
  email?: string;
  password?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RegisterBody;

    const { name, email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "E-post og passord er påkrevd." },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "En bruker med denne e-postadressen finnes allerede." },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const isAdminUser = email.toLowerCase() === "dubalekrish@gmail.com";

    // Create user
    await prisma.user.create({
      data: {
        name: name || null,
        email,
        password: hashedPassword,
        isAdmin: isAdminUser,
      },
    });

    return NextResponse.json(
      { message: "Bruker opprettet." },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Noe gikk galt. Prøv igjen." },
      { status: 500 }
    );
  }
}
