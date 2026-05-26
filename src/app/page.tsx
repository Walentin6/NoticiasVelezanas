import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { db } from "@/db";
import { articles } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { formatDate } from "@/lib/utils";

export default async function Home() {
  // Fetch only published articles, ordered by the most recent ones
  const publishedArticles = await db
    .select()
    .from(articles)
    .where(eq(articles.status, "published"))
    .orderBy(desc(articles.publishedAt))
    .limit(7);

  const heroArticle = publishedArticles[0];
  const gridArticles = publishedArticles.slice(1);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        
        {/* HERO SECTION */}
        {heroArticle ? (
          <section className="relative w-full bg-secondary py-12 md:py-20">
            <div className="container mx-auto px-4 md:px-8">
              <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                
                <div className="order-2 md:order-1 space-y-6 max-w-xl">
                  <Badge className="bg-brand text-white hover:bg-brand/90 font-medium tracking-wide rounded-sm px-3 py-1">
                    Destacado
                  </Badge>
                  <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-foreground">
                    <Link href={`/noticias/${heroArticle.slug}`} className="hover:text-brand transition-colors">
                      {heroArticle.title}
                    </Link>
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {heroArticle.excerpt || "Lee más sobre esta importante noticia en nuestro portal."}
                  </p>
                  <div className="flex items-center gap-4 pt-4">
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Portal Velezano</p>
                      <p className="text-muted-foreground">{formatDate(heroArticle.publishedAt)}</p>
                    </div>
                  </div>
                </div>

                <div className="order-1 md:order-2 relative aspect-[4/3] md:aspect-square lg:aspect-[4/3] w-full overflow-hidden rounded-md shadow-2xl">
                  {heroArticle.coverImage ? (
                    // Using unoptimized to allow any external URL while keeping the prototype simple
                    <Image
                      src={heroArticle.coverImage}
                      alt={heroArticle.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                  ) : (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <span className="text-brand font-heading text-4xl opacity-20">V</span>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </section>
        ) : (
          <section className="relative w-full bg-secondary py-20 text-center">
            <div className="container mx-auto px-4">
              <h1 className="font-heading text-4xl font-bold text-foreground mb-4">Bienvenido al Portal Velezano</h1>
              <p className="text-muted-foreground max-w-lg mx-auto">Próximamente publicaremos nuestras primeras noticias. Mantente al tanto de las novedades del colegio.</p>
            </div>
          </section>
        )}

        {/* LATEST NEWS GRID */}
        {gridArticles.length > 0 && (
          <section className="py-16 md:py-24 container mx-auto px-4 md:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="font-heading text-3xl font-bold text-foreground">Últimas Noticias</h2>
                <div className="w-16 h-1 bg-brand mt-4"></div>
              </div>
              <Link href="/noticias" className="hidden md:block text-sm font-medium text-brand hover:underline">
                Ver todas &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              
              {gridArticles.map((article) => (
                <Link key={article.id} href={`/noticias/${article.slug}`}>
                  <article className="group cursor-pointer h-full flex flex-col">
                    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-md mb-6 bg-muted">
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
                        <Badge variant="secondary" className="bg-white/90 text-foreground backdrop-blur-sm rounded-sm shadow-sm">
                          Noticia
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
            
            <div className="mt-12 text-center md:hidden">
              <Link href="/noticias">
                <Button variant="outline" className="w-full text-brand border-brand hover:bg-brand hover:text-white">
                  Ver todas las noticias
                </Button>
              </Link>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
