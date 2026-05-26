import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PrivacyPolicyPage() {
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
                Politica de Privacidad
              </h1>
              <p className="text-muted-foreground mt-3">
                Informacion sobre como recopilamos y usamos los datos en el Portal Velezano.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4 md:px-8">
            <div className="prose prose-slate max-w-none">
              <h2>1. Responsable</h2>
              <p>
                Portal Velezano es el medio oficial del Colegio Velezano. Para consultas
                sobre privacidad, utiliza los canales institucionales del colegio.
              </p>

              <h2>2. Datos que recopilamos</h2>
              <p>
                Podemos recopilar datos basicos de navegacion (cookies tecnicas, registros
                de acceso y estadisticas anonimas) para mejorar el servicio.
              </p>

              <h2>3. Uso de la informacion</h2>
              <p>
                Usamos la informacion para operar el sitio, mejorar la experiencia de los
                usuarios y garantizar la seguridad del servicio.
              </p>

              <h2>4. Cookies</h2>
              <p>
                El sitio puede usar cookies tecnicas necesarias para el funcionamiento
                del portal y el acceso administrativo.
              </p>

              <h2>5. Compartir datos</h2>
              <p>
                No compartimos datos personales con terceros salvo requerimiento legal
                o proveedores esenciales para operar el servicio.
              </p>

              <h2>6. Actualizaciones</h2>
              <p>
                Esta politica puede actualizarse. La version vigente estara publicada en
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
