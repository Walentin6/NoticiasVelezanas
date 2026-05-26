import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  const categoryRows = await db
    .select()
    .from(categories)
    .where(eq(categories.slug, slug))
    .limit(1);
  const category = categoryRows[0];

  if (!category) {
    notFound();
  }

  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      excerpt: articles.excerpt,
      coverImage: articles.coverImage,
      publishedAt: articles.publishedAt,
    })
    .from(articles)
    .where(
      and(eq(articles.status, "published"), eq(articles.categoryId, category.id))
    )
    .orderBy(desc(articles.publishedAt));

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/40 border-b border-border/60">
          <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-brand uppercase tracking-[0.2em]">
                Categoria
              </p>
              <h1 className="font-heading text-4xl md:text-5xl font-black text-foreground mt-3">
                {category.name}
              </h1>
              <p className="text-muted-foreground mt-3">
                Noticias relacionadas con {category.name}.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-8">
            {rows.length === 0 ? (
              <div className="rounded-md border border-dashed border-border py-16 text-center">
                <p className="text-muted-foreground">
                  No hay noticias publicadas en esta categoria.
                </p>
              </div>
            ) : (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {rows.map((article) => (
                  <Link key={article.id} href={`/noticias/${article.slug}`}>
                    <article className="group h-full flex flex-col">
                      <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md mb-5 bg-muted">
                        {article.coverImage ? (
                          <Image
                            src={article.coverImage}
                            alt={article.title}
                            fill
                            unoptimized
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <span className="text-brand font-heading text-3xl opacity-20">V</span>
                          </div>
                        )}
                        <div className="absolute top-4 left-4">
                          <Badge variant="secondary" className="bg-white/90 text-foreground">
                            {category.name}
                          </Badge>
                        </div>
                      </div>
                      <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-brand transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-muted-foreground line-clamp-3 mb-4 flex-1">
                        {article.excerpt || "Sin resumen disponible."}
                      </p>
                      <div className="text-xs text-muted-foreground font-medium mt-auto">
                        {formatDate(article.publishedAt)}
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
