import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioEmpresa from "@/components/FormularioEmpresa";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";
import { salvarEmpresa } from "./acoes";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = { title: "Editar empresa" };

export default async function EditarEmpresa({ params }: Props) {
  const { slug } = await params;
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");
  if (!podeEditarEmpresa(quem, slug)) return <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-2xl space-y-6"><h1>Acesso restrito</h1><p>Você só pode editar o perfil da sua empresa.</p><Link href="/painel">Voltar ao painel</Link></main>;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) notFound();

  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-2xl space-y-6">
      <header className="grid gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-7">
        <Link className="w-fit text-sm font-bold text-suave-hero hover:underline focus-visible:outline-destaque" href="/painel">Voltar ao painel</Link>
        <h1>Editar {empresa.nome}</h1>
      </header>
      {/* O slug fica preso na ação pelo .bind, no servidor: o navegador não tem campo para trocar. */}
      <FormularioEmpresa empresa={empresa} acao={salvarEmpresa.bind(null, empresa.slug)} />
    </main>
  );
}
