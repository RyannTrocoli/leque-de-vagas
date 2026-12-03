"use server";

import { revalidatePath } from "next/cache";
import { guardarCandidatura } from "@/lib/api";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import type { Estado } from "@/lib/tipos";
import { podeCandidatar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function enviarCandidatura(_: Estado, dados: FormData): Promise<Estado> {
  const quem = await usuarioAtual();
  if (!podeCandidatar(quem)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Entre com uma conta de candidata para enviar." };
  }
  const valores = {
    vagaId: String(dados.get("vagaId") ?? ""),
    habilidades: dados.getAll("habilidades").map(String),
  };

  const resultado = EsquemaDaCandidatura.safeParse(valores);
  if (!resultado.success) {
    const erros = resultado.error.flatten().fieldErrors;
    return {
      ok: false,
      erros: Object.fromEntries(
        Object.entries(erros).map(([campo, mensagens]) => [campo, mensagens?.[0] ?? "Valor inválido."]),
      ),
      valores: {
        vagaId: valores.vagaId,
        habilidades: valores.habilidades.join(","),
      },
      mensagem: "Revise os campos destacados.",
    };
  }

  const guardou = await guardarCandidatura({
    ...resultado.data,
    nome: quem.nome,
    email: quem.email,
  }, quem.id);
  if (!guardou) {
    return {
      ok: false,
      erros: {},
      valores: {
        vagaId: resultado.data.vagaId,
        habilidades: resultado.data.habilidades.join(","),
      },
      mensagem: "Essa vaga não está mais disponível.",
    };
  }

  revalidatePath(`/vagas/${resultado.data.vagaId}`);
  revalidatePath("/painel");

  return {
    ok: true,
    erros: {},
    valores: {
      vagaId: resultado.data.vagaId,
      nome: quem.nome,
      habilidades: resultado.data.habilidades.join(","),
    },
    mensagem: "Candidatura enviada com sucesso.",
  };
}
