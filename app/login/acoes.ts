"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import type { Estado } from "@/lib/tipos";

export async function entrar(_: Estado, dados: FormData): Promise<Estado> {
  const email = String(dados.get("email") ?? "");
  try {
    await signIn("credentials", { email, senha: dados.get("senha"), redirectTo: "/painel" });
  } catch (erro) {
    if (!(erro instanceof AuthError)) throw erro;
    return {
      ok: false, erros: {}, valores: { email },
      mensagem: erro.type === "CredentialsSignin"
        ? "E-mail ou senha não conferem."
        : "Não foi possível entrar. Tente novamente.",
    };
  }
  return { ok: true, erros: {}, valores: {} };
}
