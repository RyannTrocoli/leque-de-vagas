"use server";

import { updateTag } from "next/cache";
import { arquivarVaga, buscarVaga } from "@/lib/api";
import { EsquemaDoArquivo } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export async function arquivar(dados: FormData): Promise<void> {
  const analise = EsquemaDoArquivo.safeParse({ id: dados.get("id") });
  if (!analise.success) return;

  /* O id continua num campo escondido, e continua trocável. A ação não confia
     nele para decidir: busca a vaga na API, e a vaga diz quem é o autor. */
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga || !podeArquivar(quem, vaga)) return;

  await arquivarVaga(vaga.id);
  // O mural, os números e o painel leram "vagas": todos buscam de novo.
  updateTag("vagas");
}
