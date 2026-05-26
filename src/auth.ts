import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "./auth.config";

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'Admin Login',
      credentials: {
        username: { label: "Usuario", type: "text", placeholder: "admin" },
        password: { label: "Contraseña", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
        const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "password123";

        // En un caso real, la contraseña debería estar encriptada (ej: bcrypt).
        // Aquí, como es un solo admin mediante variables de entorno, comparamos directo.
        if (
          credentials.username === ADMIN_USERNAME && 
          credentials.password === ADMIN_PASSWORD
        ) {
          // Usuario válido
          return { id: "1", name: "Administrador Velezano", email: "admin@velezano.edu" };
        }

        return null;
      },
    }),
  ],
});
