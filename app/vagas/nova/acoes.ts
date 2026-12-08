"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { guardarVaga } from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import type { Estado } from "@/lib/tipos";

export async function criarVaga(_: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  // 0. QUEM ESTÁ CHAMANDO? (aula 07)
  const quem = await usuarioAtual();
  if (!podePublicar(quem)) {
    return { ok: false, erros: {}, valores, mensagem: "Entre com uma conta de empresa para publicar." };
  }

  // 1. DESCONFIE — o safeParse de sempre. O checkbox chega como "on": vira booleano aqui.
  const analise = EsquemaDaVaga.safeParse({
    ...Object.fromEntries(dados),
    aceitaIniciante: dados.get("aceitaIniciante") === "on",
  });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores, mensagem: "Revise os campos destacados." };
  }

  // 2. FAÇA O TRABALHO, agora na API. O id, a data e o nome da empresa, quem dá
  //    é ela; por qual empresa se publica continua vindo da sessão (aula 07).
  const gravou = await guardarVaga({ ...analise.data, empresaSlug: quem.empresaSlug }, quem.id);

  // 3. A API RECUSOU? É conversa: os campos dela voltam para o formulário.
  if (!gravou.ok) {
    return { ok: false, erros: gravou.erros, valores, mensagem: gravou.mensagem };
  }

  // 4. AVISE O CACHE pela etiqueta: o mural, a empresa, o início e o painel buscam de novo.
  updateTag("vagas");

  // 5. SAIA — para o endereço que a API deu.
  redirect(`/vagas/${gravou.dado.id}`);
}
