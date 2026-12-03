import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, BriefcaseBusiness, Compass, Database, Layers3, Search, Terminal } from "lucide-react";
import { listarVagas } from "@/lib/api";
import CardDeVaga from "@/components/CardDeVaga";

const areas = [
  { nome: "Front-end", icone: Layers3 },
  { nome: "Back-end", icone: Terminal },
  { nome: "Dados", icone: Database },
  { nome: "Design", icone: Compass },
];

export default async function Home() {
  const vagas = await listarVagas();
  return (
    <main>
      <section className="mx-auto grid w-[calc(100%_-_2rem)] max-w-[80rem] overflow-hidden rounded-[1.75rem] bg-hero text-sobre-hero lg:w-[calc(100%_-_4rem)] lg:grid-cols-[1.13fr_1fr]">
        <div className="relative z-1 flex flex-col justify-center p-6 sm:p-12 xl:p-15">
          <h1 className="max-w-[12ch] text-[clamp(2.8rem,6vw,5.9rem)] font-bold leading-[0.95]">
            Seu começo em <span className="text-destaque">tech.</span>
          </h1>
          <p className="mt-5 max-w-[38ch] text-base leading-relaxed text-suave-hero sm:text-lg">
            Busque estágios e vagas que aceitam quem está começando.
          </p>
          <form action="/vagas" className="mt-8 flex max-w-lg flex-wrap items-center gap-2 rounded-xl bg-superficie p-2 text-tinta">
            <label htmlFor="busca-inicio" className="sr-only">Buscar por cargo, empresa ou local</label>
            <div className="flex min-w-[12rem] flex-1 items-center gap-2 px-2">
              <Search className="size-5 shrink-0 text-suave" aria-hidden />
              <input id="busca-inicio" name="busca" type="search" className="min-h-11 w-full min-w-0 rounded-sm bg-transparent text-base placeholder:text-suave" placeholder="Cargo, empresa ou local" />
            </div>
            <button type="submit" className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-destaque px-4 py-2 font-extrabold text-sobre-destaque hover:bg-marca hover:text-sobre-marca sm:w-auto">
              Buscar vagas <ArrowRight size={18} aria-hidden />
            </button>
          </form>
        </div>
        <div className="relative min-h-[17rem] overflow-hidden bg-hero-foto sm:min-h-[23rem] lg:min-h-[34rem]">
          <Image src="/inicio-equipe.webp" alt="" fill preload sizes="(max-width: 1023px) 100vw, 50vw" className="object-cover object-[center_43%]" />
          <div className="absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-destaque text-sobre-destaque sm:right-6 sm:bottom-6 sm:size-17" aria-hidden>
            <ArrowDownRight className="size-7 sm:size-9" />
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-[calc(100%_-_2rem)] max-w-[74rem] gap-12 pt-8 sm:w-[calc(100%_-_4rem)] sm:gap-16 sm:pt-11">
        <section className="grid gap-4" aria-labelledby="areas-inicio">
          <h2 id="areas-inicio" className="text-2xl font-bold sm:text-3xl">Escolha uma área</h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {areas.map(({ nome, icone: Icone }) => (
              <li key={nome}>
                <Link href={`/vagas?area=${encodeURIComponent(nome)}`} className="group flex min-h-17 items-center justify-between gap-2 rounded-xl border border-linha bg-superficie px-3 py-2 font-extrabold hover:border-marca sm:px-4">
                  <span className="flex min-w-0 items-center gap-2"><Icone className="size-5 shrink-0 text-marca" aria-hidden />{nome}</span>
                  <ArrowRight className="hidden size-4 shrink-0 group-hover:translate-x-0.5 sm:block" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid gap-5" aria-labelledby="vagas-recentes">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="vagas-recentes" className="text-3xl font-bold sm:text-4xl">No mural agora</h2>
            <Link className="inline-flex min-h-11 items-center gap-2 font-bold text-marca hover:underline" href="/vagas">Ver todas as vagas <ArrowRight size={18} aria-hidden /></Link>
          </div>
          {vagas.length ? (
            <div className="grid items-stretch gap-3 lg:grid-cols-3">
              {vagas.slice(0, 3).map((vaga) => <CardDeVaga key={vaga.id} vaga={vaga} />)}
            </div>
          ) : <p className="text-suave">Nenhuma vaga aberta no momento.</p>}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-linha bg-superficie p-5 sm:p-8" aria-labelledby="empresas-inicio">
          <div className="flex items-start gap-4">
            <BriefcaseBusiness className="mt-1 size-6 shrink-0 text-marca" aria-hidden />
            <div>
              <h2 id="empresas-inicio" className="text-2xl font-bold">Quer publicar uma vaga?</h2>
              <p className="mt-2 text-sm text-suave">Entre com a conta da sua empresa.</p>
            </div>
          </div>
          <Link className="inline-flex min-h-11 items-center gap-2 font-bold text-marca hover:underline" href="/painel">Acessar painel <ArrowRight size={18} aria-hidden /></Link>
        </section>
      </div>
    </main>
  );
}
