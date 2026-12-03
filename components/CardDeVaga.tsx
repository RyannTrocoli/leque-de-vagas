import Link from "next/link";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import type { Vaga } from "@/lib/tipos";

type Resumo = Pick<Vaga, "id" | "titulo"> & Partial<Vaga> & { arquivada?: boolean };

export default function CardDeVaga({ vaga, acao, selecionada, aoSelecionar }: {
  vaga: Resumo;
  acao?: ReactNode;
  selecionada?: boolean;
  aoSelecionar?: () => void;
}) {
  const nome = vaga.empresa?.split(/\s+/).slice(0, 2).map((palavra) => palavra[0]).join("").toUpperCase();
  return (
    <article data-selecionada={selecionada} className="grid min-w-0 content-start gap-3 rounded-xl border border-linha bg-superficie p-4 data-[selecionada=true]:border-marca data-[selecionada=true]:lg:ring-1 data-[selecionada=true]:lg:ring-marca sm:p-5">
      <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-papel text-xs font-extrabold text-marca" aria-hidden>
          {nome || <Building2 size={19} />}
        </span>
        <div className="min-w-0">
          {vaga.empresa && <p className="text-xs font-bold text-suave">{vaga.empresa}</p>}
          <h3 className="mt-1 break-words font-display text-lg font-bold leading-tight">
            {vaga.arquivada ? vaga.titulo : aoSelecionar ? (
              <>
                <button type="button" aria-pressed={selecionada} onClick={aoSelecionar} className="hidden min-h-8 text-left hover:text-marca hover:underline lg:inline-block">{vaga.titulo}</button>
                <Link className="inline-flex items-start gap-2 hover:underline lg:hidden" href={`/vagas/${vaga.id}`}>{vaga.titulo}<ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden /></Link>
              </>
            ) : <Link className="inline-flex items-start gap-2 hover:underline" href={`/vagas/${vaga.id}`}>{vaga.titulo}<ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden /></Link>}
          </h3>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-bold text-suave">
        {vaga.local && <span className="inline-flex items-center gap-1"><MapPin size={14} aria-hidden />{vaga.local}</span>}
        {vaga.senioridade && <span>{vaga.senioridade}</span>}
        {vaga.arquivada && <span>Arquivada</span>}
        {vaga.aceitaIniciante && <span className="rounded-md bg-fundo-sucesso px-2 py-1 text-sucesso">Aceita iniciantes</span>}
      </div>
      {acao}
    </article>
  );
}
