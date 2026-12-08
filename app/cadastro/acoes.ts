"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { signIn } from "@/auth";
import { guardarPessoa } from "@/lib/api";
import { porCampo } from "@/lib/formulario";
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
  // A senha nunca volta para a tela.
  const valores = { nome: String(dados.get("nome") ?? ""), email: String(dados.get("email") ?? "") };
  const resultado = esquema.safeParse({ ...valores, senha: dados.get("senha") });
  if (!resultado.success) {
    return { ok: false, erros: porCampo(resultado.error), valores, mensagem: "Confira os campos destacados." };
  }
  const { nome, email, senha } = resultado.data;

  /* (aula 09) O PAPEL NÃO VEM DO FORMULÁRIO, e nem vai para a API: sem papel,
     ela cria a conta como candidata. O hash, quem faz é ela. O e-mail repetido,
     quem recusa também: 409, com a mensagem embaixo do campo. */
  const gravou = await guardarPessoa({ nome, email, senha });
  if (!gravou.ok) {
    const temCampo = Object.keys(gravou.erros).length > 0;
    return { ok: false, erros: gravou.erros, valores, mensagem: temCampo ? undefined : gravou.mensagem };
  }

  // Cadastrou, já entra: o mesmo signIn da aula 07, que agora confere na API.
  await signIn("credentials", { email, senha, redirectTo: "/painel" });
  return { ok: true, erros: {}, valores: {} };
}
