import Link from "next/link";
import { LayoutDashboard, FileText, Tags, Settings, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-muted/50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-background border-r border-border flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <Link href="/" className="font-heading font-bold text-lg text-foreground flex items-center gap-2">
            <div className="w-6 h-8 bg-brand rounded-b-sm flex items-center justify-center">
              <span className="text-white text-xs">V</span>
            </div>
            Admin
          </Link>
        </div>
        <nav className="flex-1 py-6 px-4 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md bg-brand/10 text-brand font-medium">
            <LayoutDashboard className="h-5 w-5" />
            Dashboard
          </Link>
          <Link href="/admin/noticias" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
            <FileText className="h-5 w-5" />
            Noticias
          </Link>
          <Link href="/admin/categorias" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
            <Tags className="h-5 w-5" />
            Categorías
          </Link>
          <Link href="/admin/configuracion" className="flex items-center gap-3 px-3 py-2 rounded-md text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors">
            <Settings className="h-5 w-5" />
            Configuración
          </Link>
        </nav>
        <div className="p-4 border-t border-border">
          <form action={logout}>
            <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-muted-foreground hover:text-destructive transition-colors text-left">
              <LogOut className="h-5 w-5" />
              Cerrar Sesión
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
