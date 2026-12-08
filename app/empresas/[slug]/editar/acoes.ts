"use server";

import { updateTag } from "next/cache";
import { guardarEmpresa } from "@/lib/api";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

/* O slug vem do .bind da página, e não de um campo escondido: o navegador não
   tem o que trocar. Com useActionState o Next chama (slug, estadoAnterior, formData). */
export async function salvarEmpresa(slug: string, _: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  // QUEM está pedindo, e QUAL empresa: só quem fala por ela edita (aula 07).
  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    return { ok: false, erros: {}, valores, mensagem: "Você não pode editar o perfil desta empresa." };
  }

  // Toda Server Action é um endereço público: valida antes de usar qualquer dado.
  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores, mensagem: "Revise os campos destacados." };
  }

  // (aula 09) Na API. O upsert da aula 06 sai: a empresa já existe lá, e o PUT troca o perfil.
  const gravou = await guardarEmpresa(slug, analise.data);
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };
  }

  // Duas etiquetas: a página da empresa leu "empresas", e o mural leu "vagas"
  // (a API troca o nome da empresa dentro das vagas dela também).
  updateTag("empresas");
  updateTag("vagas");

  // Sem redirect: a pessoa continua editando, então o sucesso aparece no lugar.
  return { ok: true, erros: {}, valores, mensagem: "Perfil salvo." };
}
