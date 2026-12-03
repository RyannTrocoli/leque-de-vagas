import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import { listarEmpresas, listarVagas } from "@/lib/api";

export const metadata: Metadata = {
  title: "Empresas",
  description: "Conheca as empresas que publicam vagas de entrada no Leque de Vagas.",
};

export default async function PaginaDeEmpresas() {
  const [empresas, vagas] = await Promise.all([listarEmpresas(), listarVagas()]);

  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] grid gap-8">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-8">
        <div className="grid gap-2"><h1>Conheça as empresas</h1><p className="text-suave-hero">{empresas.length} empresas no Leque de Vagas</p></div>
        <Building2 size={44} className="hidden text-destaque sm:block" aria-hidden />
      </header>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {empresas.map((empresa) => {
          const total = vagas.filter((vaga) => vaga.empresaSlug === empresa.slug).length;
          return (
            <article className="grid grid-rows-[auto_1fr_auto] gap-4 rounded-2xl border border-linha bg-superficie p-5" key={empresa.slug}>
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-papel text-sm font-extrabold text-marca" aria-hidden>{empresa.nome.split(/\s+/).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase()}</span>
                <h2 className="text-xl">{empresa.nome}</h2>
              </div>
              <p className="line-clamp-3 text-sm leading-relaxed text-suave">{empresa.sobre.split("\n")[0]}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-linha pt-3">
                <span className="text-sm font-bold text-suave">{total} {total === 1 ? "vaga aberta" : "vagas abertas"}</span>
                <Link className="inline-flex min-h-11 items-center gap-1 text-sm font-extrabold text-marca hover:underline" href={`/empresas/${empresa.slug}`} aria-label={`Ver perfil de ${empresa.nome}`}>Ver perfil <ArrowUpRight size={16} aria-hidden /></Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
