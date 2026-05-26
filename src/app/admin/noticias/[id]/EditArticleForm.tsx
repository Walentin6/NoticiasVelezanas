"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { ArrowLeft, Save, Eye, Image as ImageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { updateArticle } from "@/app/actions/articles";

const articleSchema = z.object({
  title: z.string().min(5, "El titulo debe tener al menos 5 caracteres"),
  slug: z.string().min(5, "El slug es obligatorio"),
  excerpt: z
    .string()
    .max(200, "El resumen no puede superar los 200 caracteres")
    .optional(),
  content: z.string().min(20, "El contenido es obligatorio"),
  coverImage: z
    .string()
    .refine(
      (value) =>
        value === "" || value.startsWith("/") || /^https?:\/\//i.test(value),
      "Debe ser una URL valida"
    )
    .optional()
    .or(z.literal("")),
  status: z.enum(["draft", "published"]),
  categoryId: z.number().optional(),
});

type ArticleFormValues = z.infer<typeof articleSchema>;

interface EditArticleFormProps {
  article: {
    id: number;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    coverImage: string | null;
    status: "draft" | "published";
    categoryId: number | null;
  };
  categories: { id: number; name: string }[];
}

export default function EditArticleForm({ article, categories }: EditArticleFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCoverUploading, setIsCoverUploading] = useState(false);
  const [coverDragActive, setCoverDragActive] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ArticleFormValues>({
    resolver: zodResolver(articleSchema),
    defaultValues: {
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt ?? "",
      content: article.content,
      coverImage: article.coverImage ?? "",
      status: article.status,
      categoryId: article.categoryId ?? undefined,
    },
  });

  const content = watch("content");
  const coverImage = watch("coverImage");

  const uploadCoverImage = async (file: File) => {
    setIsCoverUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Upload failed");
      }

      const data = await res.json();
      if (data?.url) {
        setValue("coverImage", data.url, { shouldValidate: true });
      }
    } catch (error) {
      console.error(error);
      alert("No se pudo subir la imagen de portada.");
    } finally {
      setIsCoverUploading(false);
    }
  };

  const handleCoverInputChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    await uploadCoverImage(file);
    event.target.value = "";
  };

  const handleCoverDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setCoverDragActive(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    await uploadCoverImage(file);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setValue("title", title);
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    setValue("slug", slug, { shouldValidate: true });
  };

  const onSubmit = async (data: ArticleFormValues) => {
    setIsSubmitting(true);
    try {
      const res = await updateArticle({
        id: article.id,
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt || "",
        content: data.content,
        coverImage: data.coverImage || "",
        status: data.status,
        categoryId: data.categoryId,
      });

      if (res.success) {
        router.push("/admin/noticias");
        router.refresh();
      } else {
        alert("Error al actualizar la noticia.");
      }
    } catch (error) {
      console.error(error);
      alert("Error inesperado.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/admin/noticias">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="font-heading text-2xl font-bold text-foreground">
            Editar Noticia
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            className="text-foreground"
            onClick={() => {
              setValue("status", "draft");
              handleSubmit(onSubmit)();
            }}
            disabled={isSubmitting}
          >
            <Save className="h-4 w-4 mr-2" />
            Guardar Borrador
          </Button>
          <Button
            type="button"
            className="bg-brand text-white hover:bg-brand/90"
            onClick={() => {
              setValue("status", "published");
              handleSubmit(onSubmit)();
            }}
            disabled={isSubmitting}
          >
            <Eye className="h-4 w-4 mr-2" />
            Publicar Ahora
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base">
                  Titulo de la Noticia
                </Label>
                <Input
                  id="title"
                  placeholder="Ej: El equipo de voley se consagra campeon..."
                  className="font-heading text-lg h-12 border-muted-foreground/30 focus-visible:border-brand focus-visible:ring-brand"
                  {...register("title")}
                  onChange={handleTitleChange}
                />
                {errors.title && (
                  <p className="text-sm text-destructive">{errors.title.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <RichTextEditor
                  value={content}
                  onChange={(val) => setValue("content", val, { shouldValidate: true })}
                />
                {errors.content && (
                  <p className="text-sm text-destructive">{errors.content.message}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/50 shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <Label className="font-heading font-semibold text-base flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  Imagen de Portada
                </Label>
                {coverImage ? (
                  <div className="relative aspect-video rounded-md overflow-hidden border border-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={coverImage} alt="Portada" className="object-cover w-full h-full" />
                    <Button
                      size="sm"
                      variant="destructive"
                      className="absolute top-2 right-2 h-7"
                      onClick={() => setValue("coverImage", "")}
                    >
                      Quitar
                    </Button>
                  </div>
                ) : (
                  <div
                    className={`aspect-video rounded-md border-2 border-dashed flex items-center justify-center text-sm transition-colors ${
                      coverDragActive
                        ? "border-brand bg-brand/5 text-brand"
                        : "border-border bg-muted/50 text-muted-foreground"
                    }`}
                    onDragOver={(event) => {
                      event.preventDefault();
                      setCoverDragActive(true);
                    }}
                    onDragLeave={() => setCoverDragActive(false)}
                    onDrop={handleCoverDrop}
                  >
                    {isCoverUploading ? "Subiendo..." : "Arrastra una imagen aqui"}
                  </div>
                )}
                <div className="space-y-1">
                  <div className="flex flex-col gap-2">
                    <Input
                      type="file"
                      accept="image/*"
                      className="h-9 text-sm"
                      onChange={handleCoverInputChange}
                      disabled={isCoverUploading}
                    />
                    <Input
                      placeholder="URL de la imagen (Ej: https://...)"
                      className="h-9 text-sm"
                      {...register("coverImage")}
                    />
                  </div>
                  {errors.coverImage && (
                    <p className="text-xs text-destructive">{errors.coverImage.message}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Puedes subir o pegar una URL directa.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="categoryId">Categoria</Label>
                <select
                  id="categoryId"
                  {...register("categoryId", { valueAsNumber: true })}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="">Sin categoria</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Enlace Permanente (Slug)</Label>
                <div className="flex bg-muted rounded-md border border-border px-3 py-2 items-center text-sm">
                  <span className="text-muted-foreground truncate max-w-[100px]">portal.com/</span>
                  <input
                    id="slug"
                    className="bg-transparent border-none outline-none text-foreground flex-1 min-w-0"
                    {...register("slug")}
                  />
                </div>
                {errors.slug && (
                  <p className="text-xs text-destructive">{errors.slug.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="excerpt">Resumen (Opcional)</Label>
                <Textarea
                  id="excerpt"
                  placeholder="Aparecera en las tarjetas de la pagina principal..."
                  className="resize-none h-24"
                  {...register("excerpt")}
                />
                {errors.excerpt && (
                  <p className="text-xs text-destructive">{errors.excerpt.message}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
