import Link from "next/link";
import { Building2, BriefcaseBusiness, LogOut, UserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { arquivar } from "@/app/vagas/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { podeArquivar, podeCandidatar, podeEditarEmpresa, podePublicar } from "@/lib/permissoes";
import CardDeVaga from "@/components/CardDeVaga";
import Botao, { estiloBotao } from "@/components/ui/Botao";
import { prisma } from "@/lib/prisma";
import { usuarioAtual } from "@/lib/sessao";

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");

  const empresa = podePublicar(quem) ? quem.empresaSlug : null;
  const [vagas, candidaturas] = await Promise.all([
    empresa ? prisma.vaga.findMany({
      where: { autorId: quem.id },
      orderBy: { criadaEm: "desc" },
      select: { id: true, titulo: true, autorId: true, arquivada: true, _count: { select: { candidaturas: true } } },
    }) : [],
    podeCandidatar(quem) ? prisma.candidatura.findMany({
      where: { pessoaId: quem.id },
      orderBy: { criadaEm: "desc" },
      select: { id: true, vaga: { select: { id: true, titulo: true, arquivada: true } } },
    }) : [],
  ]);

  return (
    <main className="mx-auto grid w-[min(calc(100%_-_2rem),72rem)] items-start gap-5 sm:w-[min(calc(100%_-_4rem),72rem)] md:grid-cols-[15.5rem_minmax(0,1fr)]">
      <header className="grid gap-4 rounded-2xl border border-linha bg-superficie p-5">
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-papel text-marca">{empresa ? <Building2 size={20} aria-hidden /> : <UserRound size={20} aria-hidden />}</span>
          <div className="min-w-0">
            <p className="break-words font-extrabold">{quem.nome}</p>
            <p className="text-xs text-suave">{empresa ? "Conta de empresa" : "Conta de candidata"}</p>
          </div>
        </div>
        {empresa && podeEditarEmpresa(quem, empresa) && <Link className="flex min-h-11 items-center gap-2 border-t border-linha pt-3 text-sm font-bold text-marca hover:underline" href={`/empresas/${empresa}/editar`}>Editar perfil da empresa</Link>}
        <form action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}>
          <Botao type="submit" variante="secundario"><LogOut size={16} aria-hidden /> Sair</Botao>
        </form>
      </header>
      <div className="grid min-w-0 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-7">
        <h1>{empresa ? "Suas vagas" : "Suas candidaturas"}</h1>
        {empresa && <Link className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-destaque px-4 text-sm font-bold text-sobre-destaque hover:underline" href="/vagas/nova"><BriefcaseBusiness size={17} aria-hidden /> Publicar vaga</Link>}
      </div>
      {empresa && (
        <section className="space-y-4">
          <h2 className="sr-only">Vagas que você publicou</h2>
          {vagas.length === 0 ? <p className="rounded-xl border border-linha bg-superficie p-5 text-suave">Você ainda não publicou nenhuma vaga.</p> : (
            <div className="grid gap-3">
              {vagas.map((vaga) => (
                <CardDeVaga key={vaga.id} vaga={vaga} acao={
                  <div className="flex flex-wrap items-center gap-4">
                    <p className="text-sm text-suave">{vaga._count.candidaturas} candidatura(s)</p>
                    {!vaga.arquivada && podeArquivar(quem, vaga) && (
                      <form action={arquivar}>
                        <input type="hidden" name="id" value={vaga.id} />
                        <BotaoDeEnviar texto="Arquivar" pendente="Arquivando…" variante="perigo" />
                      </form>
                    )}
                  </div>
                } />
              ))}
            </div>
          )}
        </section>
      )}
      {podeCandidatar(quem) && (
        <section className="space-y-4">
          {candidaturas.length === 0 && <div className="grid gap-4 rounded-xl border border-linha bg-superficie p-5"><p className="text-suave">Você ainda não enviou nenhuma candidatura.</p><Link className={estiloBotao("secundario")} href="/vagas">Buscar vagas</Link></div>}
          <ul className="grid gap-3">
            {candidaturas.map(({ id, vaga }) => (
              <li key={id} className="rounded-xl border border-linha bg-superficie p-5 font-bold [&_a]:underline">
                {vaga.arquivada ? `${vaga.titulo} · Arquivada` : <Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>}
              </li>
            ))}
          </ul>
        </section>
      )}
      </div>
    </main>
  );
}
