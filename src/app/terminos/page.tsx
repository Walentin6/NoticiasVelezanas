import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/40 border-b border-border/60">
          <div className="container mx-auto px-4 md:px-8 py-12 md:py-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-brand uppercase tracking-[0.2em]">
                Legal
              </p>
              <h1 className="font-heading text-4xl md:text-5xl font-black text-foreground mt-3">
                Terminos y Condiciones
              </h1>
              <p className="text-muted-foreground mt-3">
                Condiciones de uso del Portal Velezano.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-8">
            <div className="prose prose-slate max-w-none">
              <h2>1. Uso del sitio</h2>
              <p>
                El contenido del portal es informativo. El uso del sitio implica la
                aceptacion de estos terminos.
              </p>

              <h2>2. Propiedad del contenido</h2>
              <p>
                Los textos, imagenes y materiales publicados pertenecen al Colegio Velezano
                o se usan con autorizacion. No se permite su reutilizacion sin permiso.
              </p>

              <h2>3. Enlaces externos</h2>
              <p>
                El portal puede contener enlaces a sitios de terceros. No somos responsables
                por sus contenidos o politicas.
              </p>

              <h2>4. Acceso administrativo</h2>
              <p>
                El acceso de edicion esta restringido. El uso indebido puede resultar en
                la revocacion de acceso.
              </p>

              <h2>5. Cambios</h2>
              <p>
                Podemos modificar estos terminos. La version vigente estara publicada en
                esta pagina.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
