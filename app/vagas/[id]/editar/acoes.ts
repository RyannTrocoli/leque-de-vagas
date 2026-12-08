"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { apagarVaga, buscarVaga, trocarVaga } from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

/* O id vem do .bind da página, e não de um campo escondido. Mesmo assim, a
   ação não confia nele para decidir: busca a vaga, e a vaga diz quem é o dono. */
export async function editarVaga(id: string, _: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  // 0. QUEM ESTÁ CHAMANDO, e DE QUEM é a vaga.
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!vaga) {
    return { ok: false, erros: {}, valores, mensagem: "Esta vaga não existe mais." };
  }
  if (!podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores, mensagem: "Só quem publicou esta vaga pode editar." };
  }

  // 1. DESCONFIE: o mesmo esquema do publicar. O checkbox chega como "on".
  const analise = EsquemaDaVaga.safeParse({
    ...Object.fromEntries(dados),
    aceitaIniciante: dados.get("aceitaIniciante") === "on",
  });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores, mensagem: "Revise os campos destacados." };
  }

  // 2. O PUT. A empresa continua a da vaga: editar não muda por quem ela foi publicada.
  const gravou = await trocarVaga(vaga.id, { ...analise.data, empresaSlug: vaga.empresaSlug });

  // 3. A API RECUSOU? Conversa, de volta para o formulário.
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };
  }

  // 4. AVISE O CACHE, e 5. SAIA, para a vaga, já com o texto novo.
  updateTag("vagas");
  redirect(`/vagas/${vaga.id}`);
}

/* Apagar não recebe formulário: o id vem do .bind, e a ação confere o dono. */
export async function apagar(id: string): Promise<Estado> {
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!vaga || !podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem publicou esta vaga pode apagar." };
  }

  const gravou = await apagarVaga(vaga.id);
  if (!gravou.ok) {
    return { ok: false, erros: {}, valores: {}, mensagem: gravou.mensagem };
  }

  // A vaga e as candidaturas dela: duas etiquetas, porque a API apagou as duas coisas.
  updateTag("vagas");
  updateTag("candidaturas");
  redirect("/painel");
}
