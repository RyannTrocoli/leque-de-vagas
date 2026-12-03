"use server";

import { Prisma } from "@prisma/client";
import { hash } from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { signIn } from "@/auth";
import { prisma } from "@/lib/prisma";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

const esquema = z.object({
  nome: z.string().trim().min(3, "Digite pelo menos 3 caracteres.").max(80),
  email: z.string().trim().toLowerCase().pipe(z.email("Informe um e-mail válido.")),
  senha: z.string().min(8, "Escolha uma senha com pelo menos 8 caracteres.")
    .refine((senha) => Buffer.byteLength(senha) <= 72, "Escolha uma senha mais curta."),
});

export async function cadastrar(_: Estado, dados: FormData): Promise<Estado> {
  if (await usuarioAtual()) redirect("/painel");
  const valores = { nome: String(dados.get("nome") ?? ""), email: String(dados.get("email") ?? "") };
  const resultado = esquema.safeParse({ ...valores, senha: dados.get("senha") });
  if (!resultado.success) {
    const erros = Object.fromEntries(resultado.error.issues.map((erro) => [erro.path[0], erro.message]));
    return { ok: false, erros, valores, mensagem: "Confira os campos destacados." };
  }

  const { nome, email, senha } = resultado.data;
  const senhaHash = await hash(senha, 12);
  try {
    await prisma.pessoa.create({ data: { nome, email, senhaHash, papel: "candidata" } });
  } catch (erro) {
    if (!(erro instanceof Prisma.PrismaClientKnownRequestError) || erro.code !== "P2002") throw erro;
    return { ok: false, valores, erros: { email: "Já existe uma conta com esse e-mail." } };
  }

  await signIn("credentials", { email, senha, redirectTo: "/painel" });
  return { ok: true, erros: {}, valores: {} };
}
