import Link from "next/link";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { desc, eq, like, or, sql } from "drizzle-orm";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Plus, Search } from "lucide-react";
import { deleteArticle } from "@/app/actions/articles";

interface AdminArticlesPageProps {
  searchParams?: Promise<{ q?: string; status?: string } | undefined>;
}

export default async function AdminArticlesPage({ searchParams }: AdminArticlesPageProps) {
  const resolvedParams = (await searchParams) ?? {};
  const query = resolvedParams.q?.trim() || "";
  const status = resolvedParams.status === "published" || resolvedParams.status === "draft"
    ? resolvedParams.status
    : "";

  const rows = await db
    .select({
      id: articles.id,
      title: articles.title,
      slug: articles.slug,
      excerpt: articles.excerpt,
      content: articles.content,
      coverImage: articles.coverImage,
      status: articles.status,
      publishedAt: articles.publishedAt,
      createdAt: articles.createdAt,
      categoryName: categories.name,
    })
    .from(articles)
    .leftJoin(categories, eq(articles.categoryId, categories.id))
    .where(
      sql`
        (${status === "" ? sql`1 = 1` : eq(articles.status, status)})
        AND (${query === "" ? sql`1 = 1` : or(like(articles.title, `%${query}%`), like(articles.slug, `%${query}%`))})
      `
    )
    .orderBy(desc(articles.createdAt));

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
            Noticias
          </h1>
          <p className="text-muted-foreground mt-1">
            Gestiona las noticias del portal.
          </p>
        </div>
        <Link href="/admin/noticias/nueva">
          <Button className="bg-brand text-white hover:bg-brand/90 shadow-md">
            <Plus className="mr-2 h-4 w-4" />
            Nueva Noticia
          </Button>
        </Link>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-heading text-lg">Listado</CardTitle>
          <Badge variant="secondary" className="bg-secondary">
            {rows.length} total
          </Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          <form className="grid gap-3 rounded-md border border-border/50 p-4 sm:grid-cols-[1fr_180px_120px] sm:items-end">
            <div className="space-y-2">
              <Label htmlFor="q">Buscar</Label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  id="q"
                  name="q"
                  defaultValue={query}
                  placeholder="Titulo o slug"
                  className="pl-9"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Estado</Label>
              <select
                id="status"
                name="status"
                defaultValue={status}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="">Todos</option>
                <option value="published">Publicadas</option>
                <option value="draft">Borradores</option>
              </select>
            </div>
            <Button variant="outline" type="submit" className="h-9">
              Filtrar
            </Button>
          </form>

          {rows.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-16 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">
                Sin noticias aun
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Crea la primera noticia para verla aqui.
              </p>
              <Link href="/admin/noticias/nueva" className="mt-4">
                <Button variant="outline">Crear noticia</Button>
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-md border border-border/50">
              <div className="grid grid-cols-1 gap-4">
                {rows.map((article) => {
                  const statusLabel =
                    article.status === "published" ? "Publicada" : "Borrador";
                  const statusVariant =
                    article.status === "published" ? "default" : "secondary";

                  return (
                    <div
                      key={article.id}
                      className="flex flex-col gap-3 border-b border-border/40 bg-background px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate font-heading text-base font-semibold text-foreground">
                            {article.title}
                          </h3>
                          <Badge
                            variant={statusVariant}
                            className={
                              article.status === "published"
                                ? "bg-brand text-white"
                                : "bg-secondary"
                            }
                          >
                            {statusLabel}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {article.slug}
                          {article.categoryName ? ` · ${article.categoryName}` : ""}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {article.status === "published"
                            ? `Publicado: ${formatDate(article.publishedAt)}`
                            : `Creado: ${formatDate(article.createdAt)}`}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link href={`/noticias/${article.slug}`}>
                          <Button variant="outline" size="sm">
                            Ver
                          </Button>
                        </Link>
                        <Link href={`/admin/noticias/${article.id}`}>
                          <Button variant="ghost" size="sm">
                            Editar
                          </Button>
                        </Link>
                        <form action={deleteArticle}>
                          <input type="hidden" name="id" value={article.id} />
                          <Button variant="destructive" size="sm" type="submit">
                            Eliminar
                          </Button>
                        </form>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
