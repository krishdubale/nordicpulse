"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[æ]/g, "ae")
    .replace(/[ø]/g, "o")
    .replace(/[å]/g, "a")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

function calculateReadingTime(html: string): number {
  const text = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = text.split(" ").filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export async function updateArticle(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) throw new Error("Unauthorized");

  const id = formData.get("id") as string;
  const headline = formData.get("headline") as string;
  const intro = formData.get("intro") as string;
  const body = formData.get("body") as string;
  const categoryId = formData.get("categoryId") as string;
  const featuredImage = formData.get("featuredImage") as string;
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const status = formData.get("status") as string;
  const scheduledAtRaw = formData.get("scheduledAt") as string;
  let slug = formData.get("slug") as string;

  if (!id || !headline || !body || !categoryId) {
    throw new Error("Missing required fields");
  }

  if (!slug) {
    slug = slugify(headline);
  }

  const readingTime = calculateReadingTime(body);

  const publishedAt = status === "published" ? new Date() : null;
  const scheduledAt = status === "scheduled" && scheduledAtRaw
    ? new Date(scheduledAtRaw)
    : null;

  await prisma.article.update({
    where: { id },
    data: {
      headline,
      slug,
      intro: intro || "",
      body,
      categoryId,
      featuredImage: featuredImage || null,
      metaTitle: metaTitle || null,
      metaDescription: metaDescription || null,
      status,
      readingTime,
      publishedAt,
      scheduledAt,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/articles");
  revalidatePath("/admin/dashboard");
  redirect("/admin/articles");
}

export async function deleteArticle(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) throw new Error("Unauthorized");

  const id = formData.get("id") as string;
  if (!id) throw new Error("Missing article ID");

  await prisma.article.delete({ where: { id } });

  revalidatePath("/");
  revalidatePath("/admin/articles");
  revalidatePath("/admin/dashboard");
  redirect("/admin/articles");
}
