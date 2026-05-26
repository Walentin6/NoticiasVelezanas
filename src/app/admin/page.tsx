import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Tags, CheckCircle, Clock } from "lucide-react";
import Link from "next/link";
import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export default async function AdminDashboard() {
  const [{ totalArticles }] = await db
    .select({ totalArticles: sql<number>`count(*)` })
    .from(articles);

  const [{ publishedArticles }] = await db
    .select({ publishedArticles: sql<number>`count(*)` })
    .from(articles)
    .where(eq(articles.status, "published"));

  const [{ draftArticles }] = await db
    .select({ draftArticles: sql<number>`count(*)` })
    .from(articles)
    .where(eq(articles.status, "draft"));

  const [{ totalCategories }] = await db
    .select({ totalCategories: sql<number>`count(*)` })
    .from(categories);

  const recentDrafts = await db
    .select({
      id: articles.id,
      title: articles.title,
      createdAt: articles.createdAt,
    })
    .from(articles)
    .where(eq(articles.status, "draft"))
    .orderBy(desc(articles.createdAt))
    .limit(3);
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">Panel de Control</h1>
          <p className="text-muted-foreground mt-1">Resumen del Portal Velezano.</p>
        </div>
        <Link href="/admin/noticias/nueva">
          <Button className="bg-brand hover:bg-brand/90 text-white shadow-md transition-all">
            Nueva Noticia
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Noticias Totales</CardTitle>
            <FileText className="h-4 w-4 text-brand" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalArticles}</div>
            <p className="text-xs text-muted-foreground mt-1">Total en el sistema</p>
          </CardContent>
        </Card>
        
        <Card className="shadow-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Publicadas</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{publishedArticles}</div>
            <p className="text-xs text-muted-foreground mt-1">Visibles en el portal</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Borradores</CardTitle>
            <Clock className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{draftArticles}</div>
            <p className="text-xs text-muted-foreground mt-1">Pendientes de revisión</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Categorías</CardTitle>
            <Tags className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{totalCategories}</div>
            <p className="text-xs text-muted-foreground mt-1">Activas</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="shadow-sm border-border/50 h-full">
          <CardHeader>
            <CardTitle className="font-heading text-lg">Borradores Recientes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentDrafts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay borradores recientes.</p>
            ) : (
              recentDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="flex items-center justify-between p-3 bg-secondary rounded-md border border-border/50"
                >
                  <div>
                    <p className="font-medium text-sm text-foreground">{draft.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">ID: {draft.id}</p>
                  </div>
                  <Link href={`/admin/noticias/${draft.id}`}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-brand hover:bg-brand/10"
                    >
                      Editar
                    </Button>
                  </Link>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
