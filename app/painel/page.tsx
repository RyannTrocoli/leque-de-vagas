import Link from "next/link";
import { Building2, BriefcaseBusiness, LogOut, UserRound } from "lucide-react";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { apagar } from "@/app/vagas/[id]/editar/acoes";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { podeArquivar, podeCandidatar, podeEditarEmpresa, podeEditarVaga, podePublicar } from "@/lib/permissoes";
import CardDeVaga from "@/components/CardDeVaga";
import Botao, { estiloBotao } from "@/components/ui/Botao";
import { contarCandidaturas, listarArquivadasDoAutor, listarCandidaturasDe, listarVagasDoAutor } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { apagarConta, desistir } from "./acoes";

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");

  const empresa = podePublicar(quem) ? quem.empresaSlug : null;
  // (aula 09) As duas listas vêm da API, já filtradas por quem está no painel.
  const [vagasDoAutor, arquivadas, candidaturas] = await Promise.all([
    empresa ? listarVagasDoAutor(quem.id) : [],
    empresa ? listarArquivadasDoAutor(quem.id) : [], // frente 1 · aula 10
    podeCandidatar(quem) ? listarCandidaturasDe(quem.id) : [],
  ]);
  /* O _count do Prisma não existe na API. Escolhemos manter o número no painel
     com o contarCandidaturas, um pedido por vaga: uma empresa tem poucas vagas. */
  const totais = await Promise.all(vagasDoAutor.map((vaga) => contarCandidaturas(vaga.id)));
  const vagas = vagasDoAutor.map((vaga, indice) => ({ ...vaga, candidaturas: totais[indice] }));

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
        {/* Frente 3 · aula 10: a conta de quem está na sessão, e só ela. */}
        <section className="grid gap-2 border-t border-linha pt-3" aria-labelledby="apagar-conta">
          <h2 id="apagar-conta" className="text-sm font-extrabold">Apagar a conta</h2>
          <p className="text-xs text-suave">A conta some, e as suas candidaturas vão junto. Não tem volta.</p>
          <BotaoDeApagar acao={apagarConta} pergunta="Apagar a sua conta? As suas candidaturas vão junto." texto="Apagar a minha conta" enviando="Apagando…" />
        </section>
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
                    <p className="text-sm text-suave">{vaga.candidaturas} candidatura(s)</p>
                    {/* Aula 10: o editar mora no painel, como o arquivar. A página da vaga é igual para todo mundo (●). */}
                    {podeEditarVaga(quem, vaga) && <Link className={estiloBotao("secundario")} href={`/vagas/${vaga.id}/editar`}>Editar</Link>}
                    {!vaga.arquivada && podeArquivar(quem, vaga) && (
                      <form action={arquivar}>
                        <input type="hidden" name="id" value={vaga.id} />
                        <BotaoDeEnviar texto="Arquivar" pendente="Arquivando…" variante="perigo" />
                      </form>
                    )}
                    {/* Frente 2 · aula 10: a MESMA ação da página de editar. */}
                    {podeEditarVaga(quem, vaga) && (
                      <BotaoDeApagar
                        acao={apagar.bind(null, vaga.id)}
                        pergunta={`Apagar "${vaga.titulo}"? As candidaturas dela vão junto.`}
                        texto="Apagar"
                        enviando="Apagando…"
                      />
                    )}
                  </div>
                } />
              ))}
            </div>
          )}
        </section>
      )}
      {/* Frente 1 · aula 10: o caminho de volta do arquivar. */}
      {empresa && arquivadas.length > 0 && (
        <section className="space-y-3" aria-labelledby="arquivadas">
          <h2 id="arquivadas">Arquivadas</h2>
          <ul className="grid gap-3">
            {arquivadas.map((vaga) => (
              <li key={vaga.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-linha bg-superficie p-4">
                <Link className="font-bold hover:underline" href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>
                <form action={desarquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar texto="Desarquivar" pendente="Desarquivando…" variante="secundario" />
                </form>
              </li>
            ))}
          </ul>
        </section>
      )}
      {podeCandidatar(quem) && (
        <section className="space-y-4">
          {candidaturas.length === 0 && <div className="grid gap-4 rounded-xl border border-linha bg-superficie p-5"><p className="text-suave">Você ainda não enviou nenhuma candidatura.</p><Link className={estiloBotao("secundario")} href="/vagas">Buscar vagas</Link></div>}
          <ul className="grid gap-3">
            {candidaturas.map((c) => (
              <li key={c.id} className="grid gap-1 rounded-xl border border-linha bg-superficie p-5 [&_a]:underline">
                {/* c.vaga é null quando a vaga foi apagada: aí não há para onde levar. */}
                <span className="font-bold">{c.vaga ? <Link href={`/vagas/${c.vaga.id}`}>{c.vaga.titulo}</Link> : "Vaga removida"}</span>
                {/* enviadaEm chega como texto ISO pelo JSON: o Date nasce aqui. */}
                <span className="text-sm text-suave">{c.vaga?.empresa ?? "—"} · enviada em {new Date(c.enviadaEm).toLocaleDateString("pt-BR")}</span>
                {/* Frente 4 · aula 10: só da própria candidatura; a ação confere na API. */}
                <BotaoDeApagar
                  acao={desistir.bind(null, c.id)}
                  pergunta={`Desistir da candidatura${c.vaga ? ` a "${c.vaga.titulo}"` : ""}?`}
                  texto="Desistir"
                  enviando="Desistindo…"
                />
              </li>
            ))}
          </ul>
        </section>
      )}
      </div>
    </main>
  );
}
