"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [errorMessage, dispatch, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4">
      <div className="w-full max-w-md">
        
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-12 bg-brand rounded-b-md flex items-center justify-center shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-brand to-[#5a141d]" />
              <span className="text-white font-heading font-bold text-xl relative z-10">V</span>
            </div>
          </Link>
        </div>

        <Card className="border-border/50 shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="font-heading text-2xl">Acceso Administrativo</CardTitle>
            <CardDescription>
              Ingresa tus credenciales para gestionar el Portal Velezano.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={dispatch} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Usuario</Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="admin"
                  required
                  autoComplete="username"
                  className="h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Contraseña</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  className="h-11"
                />
              </div>

              {errorMessage && (
                <div className="flex items-center gap-2 p-3 text-sm text-destructive bg-destructive/10 rounded-md">
                  <ShieldAlert className="h-4 w-4" />
                  <p>{errorMessage}</p>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full h-11 bg-brand text-white hover:bg-brand/90 mt-2 font-medium tracking-wide"
                disabled={isPending}
              >
                {isPending ? "Verificando..." : "Ingresar al Panel"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
