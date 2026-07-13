import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(request: Request): Promise<NextResponse> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const form = await request.formData();
  const file = form.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  // If BLOB_READ_WRITE_TOKEN is not set, fall back to a local placeholder
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    // Development fallback: return a placeholder URL
    return NextResponse.json({
      url: `/api/placeholder?w=800&h=450&text=${encodeURIComponent(file.name)}`,
    });
  }

  const blob = await put(file.name, file, {
    access: "public",
  });

  return NextResponse.json({ url: blob.url });
}
