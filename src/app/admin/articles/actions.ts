"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";


export async function deleteArticle(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.isAdmin) throw new Error("Unauthorized");

  const id = formData.get("id") as string;
  if (!id) throw new Error("Missing article ID");

  await prisma.article.delete({ where: { id } });

  revalidatePath("/admin/articles");
  revalidatePath("/");
}
