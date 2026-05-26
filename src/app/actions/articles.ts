"use server";

import { db } from "@/db";
import { articles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function createArticle(data: {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  status: "draft" | "published";
  categoryId?: number;
}) {
  try {
    await db.insert(articles).values({
      ...data,
      categoryId: data.categoryId ?? null,
      publishedAt: data.status === "published" ? new Date().toISOString() : null,
    });

    revalidatePath("/admin/noticias");
    revalidatePath("/");
    
    return { success: true };
  } catch (error) {
    console.error("Error creating article:", error);
    return { success: false, error: "Failed to create article" };
  }
}

export async function updateArticle(data: {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  status: "draft" | "published";
  categoryId?: number;
}) {
  try {
    await db
      .update(articles)
      .set({
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        coverImage: data.coverImage,
        status: data.status,
        categoryId: data.categoryId ?? null,
        publishedAt: data.status === "published" ? new Date().toISOString() : null,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(articles.id, data.id));

    revalidatePath("/admin/noticias");
    revalidatePath("/");
    revalidatePath(`/noticias/${data.slug}`);

    return { success: true };
  } catch (error) {
    console.error("Error updating article:", error);
    return { success: false, error: "Failed to update article" };
  }
}

export async function deleteArticle(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;

  await db.delete(articles).where(eq(articles.id, id));

  revalidatePath("/admin/noticias");
  revalidatePath("/");
}
