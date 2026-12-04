"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import Botao from "@/components/ui/Botao";

const LIMITE = 180;

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();
  const precisaCortar = texto.length > LIMITE;
  const textoVisivel = aberta || !precisaCortar ? texto : `${texto.slice(0, LIMITE).trim()}…`;

  return (
    <div className="space-y-3">
      <p id={id} className="whitespace-pre-line leading-relaxed text-suave">{textoVisivel}</p>
      {precisaCortar && (
        <Botao className="group" variante="secundario" type="button" aria-expanded={aberta} aria-controls={id} onClick={() => setAberta((valor) => !valor)}>
          {aberta ? "Ver menos" : "Ver mais"}
          <ChevronDown size={16} className="group-aria-expanded:rotate-180" aria-hidden />
        </Botao>
      )}
    </div>
  );
}
