import { cache } from "react";
import { auth } from "@/auth";
import { buscarPessoa } from "@/lib/api";
import type { PessoaDaSessao } from "@/lib/permissoes";

/* QUEM ESTÁ AÍ? O crachá diz o id; a API diz o resto. O `cache` do React faz a
   pergunta UMA vez por pedido, por mais que a página e a ação perguntem. */
export const usuarioAtual = cache(async (): Promise<PessoaDaSessao | null> => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;
  return buscarPessoa(id);
});
