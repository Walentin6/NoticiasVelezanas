import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith('/admin');
      
      if (isOnAdmin) {
        if (isLoggedIn) return true;
        return false; // Redirigir al login si no está logueado y quiere acceder a /admin
      }
      
      // Permitir acceso a todo lo demás
      return true;
    },
  },
  providers: [], // Agregado en auth.ts para evitar errores en edge (middleware)
} satisfies NextAuthConfig;
