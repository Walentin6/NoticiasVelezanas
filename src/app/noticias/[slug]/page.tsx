import { db } from "@/db";
import { articles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Share2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  
  const fetchedArticles = await db
    .select()
    .from(articles)
    .where(eq(articles.slug, resolvedParams.slug))
    .limit(1);

  const article = fetchedArticles[0];

  if (!article) {
    notFound();
  }

  // Permite previsualizar borradores si estamos logueados en un futuro, 
  // por ahora simplemente si no está publicado y el usuario no está en admin (no hay como chequearlo en rsc sin auth),
  // podríamos bloquearlo, pero por simplicidad de desarrollo lo mostraremos.
  // Ideally: if (article.status !== "published") { checkAuth(); if (!auth) notFound(); }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background">
        
        {/* CABECERA DEL ARTICULO */}
        <article className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-20">
          
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-brand transition-colors mb-8">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Inicio
            </Link>
            
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge className="bg-brand text-white hover:bg-brand/90 rounded-sm px-3 py-1">
                Noticia Institucional
              </Badge>
              <span className="text-sm text-muted-foreground font-medium">
                {formatDate(article.publishedAt || article.createdAt)}
              </span>
            </div>
            
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-foreground leading-tight tracking-tight mb-6">
              {article.title}
            </h1>
            
            {article.excerpt && (
              <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed mb-8 border-l-4 border-brand pl-6 py-2 bg-secondary/50 rounded-r-md">
                {article.excerpt}
              </p>
            )}

            <div className="flex items-center justify-between border-y border-border/60 py-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand flex items-center justify-center text-white font-heading font-bold shadow-sm">
                  PV
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Redacción Velezana</p>
                  <p className="text-xs text-muted-foreground">Medio Oficial</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-brand hover:bg-brand/10">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* IMAGEN DE PORTADA */}
          {article.coverImage && (
            <div className="relative aspect-[16/9] w-full rounded-md overflow-hidden mb-12 shadow-lg bg-muted">
              <Image
                src={article.coverImage}
                alt={article.title}
                fill
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* CONTENIDO DEL ARTICULO (Rich Text) */}
          <div className="max-w-3xl mx-auto">
            <div 
              className="prose prose-lg md:prose-xl prose-slate dark:prose-invert max-w-none 
                         prose-headings:font-heading prose-headings:font-bold prose-headings:text-foreground
                         prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:font-light
                         prose-a:text-brand prose-a:underline prose-a:underline-offset-4 hover:prose-a:text-brand/80
                         prose-strong:text-foreground prose-strong:font-bold
                         prose-blockquote:border-l-brand prose-blockquote:bg-secondary/30 prose-blockquote:py-1 prose-blockquote:px-6 prose-blockquote:rounded-r-md prose-blockquote:not-italic
                         prose-img:rounded-md prose-img:shadow-md
                         mb-16"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div className="border-t border-border pt-8 mt-12 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-sm font-medium text-foreground">
                <span className="text-brand">#</span> PortalVelezano
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                ¿Te pareció interesante? 
                <div className="flex gap-2">
                  <button className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center hover:bg-brand hover:text-white transition-colors"><LinkIcon className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>

        </article>
      </main>
      <Footer />
    </>
  );
}
