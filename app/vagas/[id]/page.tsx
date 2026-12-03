import Link from "next/link";
import { notFound } from "next/navigation";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";
import { buscarVaga, contarCandidaturasDaVaga, listarVagas } from "@/lib/api";

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return (await listarVagas()).map((vaga) => ({ id: vaga.id }));
}

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);
  if (!vaga) notFound();
  const totalDeCandidaturas = await contarCandidaturasDaVaga(vaga.id);

  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] space-y-7">
      <Link className="inline-block text-sm font-bold text-suave hover:underline" href="/vagas">Voltar para as vagas</Link>
      <header className="grid gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:p-8">
        <Link className="w-fit font-bold text-suave-hero underline" href={`/empresas/${vaga.empresaSlug}`}>{vaga.empresa}</Link>
        <h1 className="max-w-[23ch]">{vaga.titulo}</h1>
        <a href="#candidatura" className="inline-flex min-h-11 w-fit items-center rounded-lg bg-destaque px-4 font-extrabold text-sobre-destaque hover:underline">Ir para candidatura</a>
      </header>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="order-2 grid content-start gap-7 lg:order-1">
          <section className="space-y-3">
            <h2>Descrição</h2>
            <DescricaoDaVaga texto={vaga.descricao} />
          </section>
          <div id="candidatura" className="scroll-mt-6"><FormularioDeCandidatura vagaId={vaga.id} tituloDaVaga={vaga.titulo} /></div>
        </article>
        <aside aria-label="Informações da vaga" className="order-1 grid content-start gap-4 rounded-2xl border border-linha bg-superficie p-5 lg:order-2 lg:self-start">
          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm [&_dt]:font-bold [&_dd]:text-suave">
            <dt>Área</dt><dd>{vaga.area}</dd>
            <dt>Senioridade</dt><dd>{vaga.senioridade}</dd>
            <dt>Local</dt><dd>{vaga.local}</dd>
          </dl>
          {vaga.aceitaIniciante && <p className="w-fit rounded-sm bg-fundo-sucesso px-2 py-1 text-xs font-bold text-sucesso">Aceita quem está começando</p>}
          <p className="text-sm text-suave">{totalDeCandidaturas} candidatura(s) recebida(s)</p>
          <BotaoCopiarLink />
        </aside>
      </div>
    </main>
  );
}
