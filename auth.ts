import { compare } from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const credenciais = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email()),
  senha: z.string().min(8).refine((senha) => Buffer.byteLength(senha) <= 72),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      credentials: { email: {}, senha: {} },
      async authorize(dados) {
        const resultado = credenciais.safeParse(dados);
        if (!resultado.success) return null;
        const pessoa = await prisma.pessoa.findUnique({ where: { email: resultado.data.email } });
        if (!pessoa || !(await compare(resultado.data.senha, pessoa.senhaHash))) return null;
        return { id: pessoa.id };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      return { sub: user?.id ?? token.sub };
    },
    session({ session, token }) {
      return { expires: session.expires, user: { id: token.sub } };
    },
  },
});
