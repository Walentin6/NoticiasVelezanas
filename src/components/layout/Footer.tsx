import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-secondary mt-16">
      <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="relative h-8 w-6">
                <Image
                  src="/escudo-velez.png"
                  alt="Escudo Velezano"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">
                Portal <span className="text-brand">Velezano</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              El medio de comunicación oficial del Colegio Velezano. Información, eventos, logros académicos y deportivos de nuestra comunidad educativa.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Secciones</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/noticias" className="text-muted-foreground hover:text-brand transition-colors">Todas las noticias</Link>
              </li>
              <li>
                <Link href="/categorias/deportes" className="text-muted-foreground hover:text-brand transition-colors">Deportes</Link>
              </li>
              <li>
                <Link href="/categorias/academico" className="text-muted-foreground hover:text-brand transition-colors">Académico</Link>
              </li>
              <li>
                <Link href="/categorias/eventos" className="text-muted-foreground hover:text-brand transition-colors">Eventos</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-foreground mb-4">Institucional</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-brand transition-colors">Sitio web del colegio</a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-brand transition-colors">Contacto</a>
              </li>
              <li>
                <Link href="/privacidad" className="text-muted-foreground hover:text-brand transition-colors">
                  Politica de privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="text-muted-foreground hover:text-brand transition-colors">
                  Terminos y condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Portal Velezano. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
