"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { eq } from "drizzle-orm";

const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");

export async function createCategory(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  if (!name) return;

  const slug = slugify(name);

  await db.insert(categories).values({ name, slug });

  revalidatePath("/admin/categorias");
}

export async function updateCategory(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = String(formData.get("name") || "").trim();
  if (!Number.isFinite(id) || !name) return;

  const slug = slugify(name);

  await db
    .update(categories)
    .set({ name, slug })
    .where(eq(categories.id, id));

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/noticias");
}

export async function deleteCategory(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!Number.isFinite(id)) return;

  await db
    .update(articles)
    .set({ categoryId: null })
    .where(eq(articles.categoryId, id));

  await db.delete(categories).where(eq(categories.id, id));

  revalidatePath("/admin/categorias");
  revalidatePath("/admin/noticias");
}
