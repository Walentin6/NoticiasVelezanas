import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import NewArticleForm from "./NewArticleForm";

export default async function NewArticlePage() {
  const categoryRows = await db.select().from(categories).orderBy(asc(categories.name));

  return <NewArticleForm categories={categoryRows} />;
}
