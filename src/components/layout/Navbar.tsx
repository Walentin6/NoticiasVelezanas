import Link from "next/link";
import Image from "next/image";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";

const PRIMARY_SLUGS = ["noticias", "deportes", "academico", "eventos"];

export async function Navbar() {
  const allCategories = await db.select().from(categories).orderBy(asc(categories.name));
  const extraCategories = allCategories.filter(
    (category) => !PRIMARY_SLUGS.includes(category.slug)
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-8">
        <div className="flex flex-1 items-center justify-between">
          
          {/* Mobile Menu */}
          <div className="flex md:hidden">
            <Button variant="ghost" size="icon" className="text-brand">
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-2 mr-6">
            <div className="relative h-10 w-8">
              <Image
                src="/escudo-velez.png"
                alt="Escudo Velezano"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground hidden sm:inline-block">
              Portal <span className="text-brand">Velezano</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="transition-colors hover:text-brand text-foreground">
              Inicio
            </Link>
            <Link href="/noticias" className="transition-colors hover:text-brand text-muted-foreground">
              Noticias
            </Link>
            <Link href="/categorias/deportes" className="transition-colors hover:text-brand text-muted-foreground">
              Deportes
            </Link>
            <Link href="/categorias/academico" className="transition-colors hover:text-brand text-muted-foreground">
              Académico
            </Link>
            <Link href="/categorias/eventos" className="transition-colors hover:text-brand text-muted-foreground">
              Eventos
            </Link>
            {extraCategories.length > 0 && (
              <details className="relative">
                <summary className="cursor-pointer list-none text-muted-foreground hover:text-brand transition-colors">
                  Más
                </summary>
                <div className="absolute left-0 top-7 min-w-[220px] rounded-md border border-border/60 bg-background shadow-lg p-2">
                  {extraCategories.map((category) => (
                    <Link
                      key={category.id}
                      href={`/categorias/${category.slug}`}
                      className="block rounded px-3 py-2 text-sm text-foreground hover:bg-secondary"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </details>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-brand">
              <Search className="h-5 w-5" />
              <span className="sr-only">Buscar</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
