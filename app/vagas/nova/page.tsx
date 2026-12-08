import FormularioDeVaga from "@/components/FormularioDeVaga";
import Link from "next/link";
import { redirect } from "next/navigation";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { criarVaga } from "./acoes";

export default async function NovaVaga() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");
  if (!podePublicar(quem)) redirect("/painel");
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-2xl space-y-6">
      <header className="grid gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-7">
        <Link className="w-fit text-sm font-bold text-suave-hero hover:underline focus-visible:outline-destaque" href="/painel">Voltar ao painel</Link>
        <h1>Publicar vaga</h1>
      </header>
      <FormularioDeVaga acao={criarVaga} botao="Publicar vaga" enviando="Publicando…" />
    </main>
  );
}
