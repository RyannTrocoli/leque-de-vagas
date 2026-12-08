import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { buscarVaga } from "@/lib/api";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { apagar, editarVaga } from "./acoes";

export const metadata: Metadata = { title: "Editar vaga" };

type Props = { params: Promise<{ id: string }> };

/* (aula 10) Esta página é ƒ, dinâmica: o que ela mostra depende de quem pediu.
   A página da vaga, /vagas/[id], continua ●, igual para todo mundo, e por isso
   o link de editar mora no painel, e não nela. */
export default async function EditarVaga({ params }: Props) {
  const { id } = await params;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);

  if (!quem) redirect("/login");
  if (!vaga) notFound();

  const moldura = "mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-2xl space-y-6";
  // A mesma regra da ação: a página usa para decidir o que desenhar, a ação para decidir se faz.
  if (!podeEditarVaga(quem, vaga)) {
    return (
      <main className={moldura}>
        <h1>Acesso restrito</h1>
        <p>Só quem publicou esta vaga pode editar.</p>
        <Link className="font-bold text-marca underline" href="/painel">Voltar ao painel</Link>
      </main>
    );
  }

  return (
    <main className={moldura}>
      <header className="grid gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-7">
        <Link className="w-fit text-sm font-bold text-suave-hero hover:underline focus-visible:outline-destaque" href="/painel">Voltar ao painel</Link>
        <h1>Editar a vaga</h1>
        <p className="text-suave-hero">Publicada pela <strong>{vaga.empresa}</strong>.</p>
      </header>

      {/* O id fica preso na ação pelo .bind, no servidor: o navegador não tem campo para trocar. */}
      <FormularioDeVaga acao={editarVaga.bind(null, vaga.id)} vaga={vaga} botao="Salvar alterações" enviando="Salvando…" />

      <section className="grid gap-3 rounded-2xl border border-linha bg-superficie p-5" aria-labelledby="apagar-vaga">
        <h2 id="apagar-vaga">Apagar</h2>
        <p className="text-sm text-suave">
          A vaga some do mural, e as candidaturas dela vão junto. Não tem volta: se ela só fechou, arquive pelo painel.
        </p>
        <BotaoDeApagar
          acao={apagar.bind(null, vaga.id)}
          pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
          texto="Apagar a vaga"
          enviando="Apagando…"
        />
      </section>
    </main>
  );
}
