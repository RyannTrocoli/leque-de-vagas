"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { arquivarVaga } from "@/lib/api";
import { EsquemaDoArquivo } from "@/lib/esquemas";
import { podeArquivar } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";
import { usuarioAtual } from "@/lib/sessao";

export async function arquivar(dados: FormData): Promise<void> {
  const resultado = EsquemaDoArquivo.safeParse({ id: dados.get("id") });
  if (!resultado.success) return;

  const quem = await usuarioAtual();
  if (!quem) return;
  const vaga = await prisma.vaga.findUnique({
    where: { id: resultado.data.id },
    select: { autorId: true },
  });
  if (!vaga || !podeArquivar(quem, vaga)) return;
  await arquivarVaga(resultado.data.id, quem.id);
  revalidateTag("vagas", "max");
  revalidatePath("/vagas");
  revalidatePath(`/vagas/${resultado.data.id}`);
  revalidatePath("/empresas/[slug]", "page");
  revalidatePath("/empresas");
  revalidatePath("/painel");
}
