"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, MapPin, SearchX, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import CardDeVaga from "@/components/CardDeVaga";
import Filtros from "@/components/Filtros";
import PainelDeslizante from "@/components/ui/PainelDeslizante";
import { estiloBotao } from "@/components/ui/Botao";
import type { Vaga } from "@/lib/tipos";

function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR").trim();
}

export default function MuralDeVagas({ vagas }: { vagas: Vaga[] }) {
  const params = useSearchParams();
  const busca = params.get("busca") ?? "";
  const area = params.get("area") ?? "Todas";
  return <Catalogo key={JSON.stringify([busca, area])} vagas={vagas} buscaInicial={busca} areaInicial={area} />;
}

function Catalogo({ vagas, buscaInicial, areaInicial }: { vagas: Vaga[]; buscaInicial: string; areaInicial: string }) {
  const [busca, setBusca] = useState(buscaInicial);
  const [area, setArea] = useState(areaInicial);
  const [iniciante, setIniciante] = useState(false);
  const [selecionada, setSelecionada] = useState<string>();
  const areas = ["Todas", ...Array.from(new Set([...vagas.map((vaga) => vaga.area), areaInicial])).filter((opcao) => opcao !== "Todas").sort()];
  const termo = normalizar(busca);
  const visiveis = vagas.filter((vaga) => {
    const conteudo = normalizar(`${vaga.titulo} ${vaga.empresa} ${vaga.local} ${vaga.senioridade} ${vaga.area}`);
    return (area === "Todas" || vaga.area === area) && (!iniciante || vaga.aceitaIniciante) && conteudo.includes(termo);
  });
  const ativa = visiveis.find((vaga) => vaga.id === selecionada) ?? visiveis[0];
  const filtros = { area, aoMudarArea: setArea, areas, iniciante, aoMudarIniciante: setIniciante };
  const filtrosAtivos = Number(area !== "Todas") + Number(iniciante);

  function limpar() {
    setBusca("");
    setArea("Todas");
    setIniciante(false);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex min-w-[12rem] flex-1 items-center gap-2 rounded-xl border border-campo bg-superficie px-3">
          <span className="sr-only">Buscar vagas</span>
          <input type="search" value={busca} onChange={(evento) => setBusca(evento.target.value)} placeholder="Cargo, empresa ou local" className="min-h-12 w-full min-w-0 rounded-sm bg-transparent text-base placeholder:text-suave" />
        </label>
        <PainelDeslizante titulo="Filtros de vagas" descricao="Refine a busca por área e experiência." gatilho={<><SlidersHorizontal size={18} aria-hidden /> Filtros{filtrosAtivos > 0 ? ` (${filtrosAtivos})` : ""}</>}>
          <Filtros {...filtros} />
        </PainelDeslizante>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-suave">
        <p aria-live="polite" aria-atomic="true"><strong className="text-tinta">{visiveis.length} de {vagas.length} vagas</strong></p>
        {(filtrosAtivos > 0 || busca) && <button type="button" onClick={limpar} className="min-h-11 font-bold text-marca hover:underline">Limpar filtros</button>}
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(16rem,0.83fr)_minmax(0,1.17fr)]">
        <section aria-labelledby="resultados" className="grid gap-2">
          <h2 id="resultados" className="sr-only">Resultados da busca</h2>
          {visiveis.map((vaga) => (
            <CardDeVaga key={vaga.id} vaga={vaga} selecionada={ativa?.id === vaga.id} aoSelecionar={() => setSelecionada(vaga.id)} />
          ))}
        </section>
        {ativa && (
          <section aria-labelledby="previa-vaga" className="sticky top-5 hidden min-w-0 gap-5 rounded-2xl border border-linha bg-superficie p-7 lg:grid">
            <p className="text-sm font-extrabold text-marca">{ativa.empresa}</p>
            <h2 id="previa-vaga" className="text-4xl">{ativa.titulo}</h2>
            <div className="flex flex-wrap gap-3 text-sm font-bold text-suave">
              <span className="flex items-center gap-1.5"><MapPin size={16} aria-hidden />{ativa.local}</span>
              <span className="flex items-center gap-1.5"><BriefcaseBusiness size={16} aria-hidden />{ativa.senioridade}</span>
            </div>
            {ativa.aceitaIniciante && <p className="w-fit rounded-md bg-fundo-sucesso px-2 py-1 text-xs font-bold text-sucesso">Aceita iniciantes</p>}
            <div className="grid gap-2 border-t border-linha pt-5">
              <h3 className="font-extrabold">Sobre a vaga</h3>
              <p className="line-clamp-5 whitespace-pre-line leading-relaxed text-suave">{ativa.descricao}</p>
            </div>
            <Link className={estiloBotao()} href={`/vagas/${ativa.id}`}>Ver vaga e candidatura <ArrowRight size={17} aria-hidden /></Link>
          </section>
        )}
      </div>
      {!ativa && (
        <div className="grid justify-items-center gap-2 rounded-2xl border border-linha bg-superficie p-8 text-center">
          <SearchX size={28} className="text-marca" aria-hidden />
          <p className="font-extrabold">Nenhuma vaga encontrada</p>
          <p className="text-sm text-suave">Altere a busca ou limpe os filtros.</p>
        </div>
      )}
    </div>
  );
}
