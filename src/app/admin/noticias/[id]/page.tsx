import { notFound } from "next/navigation";
import EditArticleForm from "./EditArticleForm";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { asc, eq } from "drizzle-orm";

interface EditArticlePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  const resolvedParams = await params;
  const id = Number(resolvedParams.id);

  if (!Number.isFinite(id)) {
    notFound();
  }

  const rows = await db.select().from(articles).where(eq(articles.id, id)).limit(1);
  const article = rows[0];

  const categoryRows = await db.select().from(categories).orderBy(asc(categories.name));

  if (!article) {
    notFound();
  }

  return <EditArticleForm article={article} categories={categoryRows} />;
}
