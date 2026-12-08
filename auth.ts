import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import { conferirLogin } from "@/lib/api";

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
      // A ÚNICA função que decide se a pessoa é quem diz ser. null = não conferiu.
      async authorize(dados) {
        const resultado = credenciais.safeParse(dados);
        if (!resultado.success) return null;
        // (aula 09) Quem confere agora é a API, no POST /sessoes. O bcrypt e o prisma saíram daqui.
        const pessoa = await conferirLogin(resultado.data.email, resultado.data.senha);
        if (!pessoa) return null;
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
