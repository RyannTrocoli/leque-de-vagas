"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import CardDeVaga from "@/components/CardDeVaga";
import type { Vaga } from "@/lib/tipos";

const abas = ["sobre", "vagas"] as const;
type Aba = typeof abas[number];

export default function AbasDaEmpresa({ sobre, vagas }: { sobre: string; vagas: Vaga[] }) {
  const id = useId();
  const [aba, setAba] = useState<Aba>("sobre");
  const botoes = useRef<Partial<Record<Aba, HTMLButtonElement>>>({});

  function navegar(evento: KeyboardEvent<HTMLButtonElement>) {
    let destino: Aba;
    if (evento.key === "Home") destino = "sobre";
    else if (evento.key === "End") destino = "vagas";
    else if (evento.key === "ArrowRight" || evento.key === "ArrowLeft") destino = aba === "sobre" ? "vagas" : "sobre";
    else return;
    evento.preventDefault();
    setAba(destino);
    botoes.current[destino]?.focus();
  }

  return (
    <div className="space-y-5">
      <div className="flex gap-6 border-b border-linha" role="tablist" aria-label="Conteúdo da empresa">
        {abas.map((opcao) => (
          <button
            key={opcao}
            ref={(elemento) => { if (elemento) botoes.current[opcao] = elemento; }}
            type="button"
            role="tab"
            id={`${id}-aba-${opcao}`}
            aria-controls={`${id}-painel-${opcao}`}
            aria-selected={aba === opcao}
            tabIndex={aba === opcao ? 0 : -1}
            className="min-h-11 border-b-2 border-transparent px-1 font-bold text-suave aria-selected:border-marca aria-selected:text-tinta"
            onClick={() => setAba(opcao)}
            onKeyDown={navegar}
          >
            {opcao === "sobre" ? "Sobre" : `Vagas (${vagas.length})`}
          </button>
        ))}
      </div>

      <div hidden={aba !== "sobre"} role="tabpanel" tabIndex={0} id={`${id}-painel-sobre`} aria-labelledby={`${id}-aba-sobre`} className="max-w-[68ch] space-y-4 leading-relaxed text-suave">
        {sobre.split("\n").filter(Boolean).map((paragrafo, indice) => <p key={indice}>{paragrafo}</p>)}
      </div>
      <div hidden={aba !== "vagas"} role="tabpanel" tabIndex={0} id={`${id}-painel-vagas`} aria-labelledby={`${id}-aba-vagas`} className="divide-y divide-linha border-y border-linha">
        <h2 className="sr-only">Vagas da empresa</h2>
        {vagas.length > 0 ? vagas.map((vaga) => <CardDeVaga vaga={vaga} key={vaga.id} />) : (
          <p className="py-5 text-suave">Esta empresa não tem vagas abertas no momento.</p>
        )}
      </div>
    </div>
  );
}
