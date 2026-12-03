import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { PessoaDaSessao } from "@/lib/permissoes";

export async function usuarioAtual(): Promise<PessoaDaSessao | null> {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;
  return prisma.pessoa.findUnique({
    where: { id },
    select: { id: true, nome: true, email: true, papel: true, empresaSlug: true },
  });
}
