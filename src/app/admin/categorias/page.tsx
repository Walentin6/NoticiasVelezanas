import { db } from "@/db";
import { categories } from "@/db/schema";
import { desc } from "drizzle-orm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createCategory, deleteCategory, updateCategory } from "@/app/actions/categories";
import { Tags } from "lucide-react";

export default async function AdminCategoriesPage() {
  const rows = await db.select().from(categories).orderBy(desc(categories.createdAt));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">
          Categorias
        </h1>
        <p className="text-muted-foreground mt-1">Gestiona las categorias del portal.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="border-border/50 shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="font-heading text-lg">Listado</CardTitle>
            <Badge variant="secondary" className="bg-secondary">
              {rows.length} total
            </Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            {rows.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-md border border-dashed border-border py-16 text-center">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-muted-foreground">
                  <Tags className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground">
                  Sin categorias aun
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Crea la primera categoria para organizar el contenido.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-md border border-border/50">
                <div className="grid grid-cols-1">
                  {rows.map((category) => (
                    <div
                      key={category.id}
                      className="flex flex-col gap-3 border-b border-border/40 bg-background px-4 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="font-heading text-base font-semibold text-foreground">
                          {category.name}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{category.slug}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <form action={updateCategory} className="flex items-center gap-2">
                          <input type="hidden" name="id" value={category.id} />
                          <Input
                            name="name"
                            defaultValue={category.name}
                            className="h-8 w-48"
                          />
                          <Button type="submit" variant="outline" size="sm">
                            Guardar
                          </Button>
                        </form>
                        <form action={deleteCategory}>
                          <input type="hidden" name="id" value={category.id} />
                          <Button type="submit" variant="destructive" size="sm">
                            Eliminar
                          </Button>
                        </form>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 shadow-sm">
          <CardHeader>
            <CardTitle className="font-heading text-lg">Nueva categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={createCategory} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input id="name" name="name" placeholder="Ej: Deportes" required />
              </div>
              <Button type="submit" className="bg-brand text-white hover:bg-brand/90">
                Crear categoria
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
