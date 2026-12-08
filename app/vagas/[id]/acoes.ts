"use server";

import { updateTag } from "next/cache";
import { guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(_: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual();
  if (!podeCandidatar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Entre com uma conta de candidata para enviar." };
  }

  // As habilidades são lista: getAll, e não Object.fromEntries (aula 05).
  const analise = EsquemaDaCandidatura.safeParse({
    vagaId: dados.get("vagaId"),
    habilidades: dados.getAll("habilidades").map(String),
  });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores, mensagem: "Revise os campos destacados." };
  }

  /* Nome e e-mail vêm da CONTA (aula 07), e o pessoaId liga a candidatura a
     ela. A checagem "a vaga existe?" da aula 06 sai: quem confere é a API, e
     responde 404 (vaga que não existe) ou 409 (arquivada, ou repetida). */
  const gravou = await guardarCandidatura(analise.data.vagaId, {
    nome: quem.nome,
    email: quem.email,
    habilidades: analise.data.habilidades,
    pessoaId: quem.id,
  });
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };
  }

  // A contagem da vaga e o painel da candidata leram "candidaturas".
  updateTag("candidaturas");
  return {
    ok: true,
    erros: {},
    valores: { nome: quem.nome, habilidades: analise.data.habilidades.join(",") },
    mensagem: "Candidatura enviada!",
  };
}
