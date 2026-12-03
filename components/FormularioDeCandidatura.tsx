"use client";

import { useActionState, useId, useState } from "react";
import Link from "next/link";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import Botao from "@/components/ui/Botao";
import { ESTADO_INICIAL } from "@/lib/tipos";

const HABILIDADES = ["HTML", "CSS", "JavaScript", "React", "SQL", "Git", "Python", "Testes"];

type Props = {
  vagaId: string;
  tituloDaVaga: string;
};

export default function FormularioDeCandidatura({ vagaId, tituloDaVaga }: Props) {
  const [estado, acao] = useActionState(enviarCandidatura, ESTADO_INICIAL);
  const [corrigindo, setCorrigindo] = useState(false);
  const erroHabilidades = useId();
  const habilidadesSelecionadas = (estado.valores.habilidades ?? "").split(",").filter(Boolean);

  if (estado.ok && !corrigindo) {
    return (
      <section className="space-y-3 border border-linha bg-superficie p-5">
        <p className="rounded-md bg-fundo-sucesso p-3 font-semibold text-sucesso" role="status">{estado.mensagem}</p>
        <h2>Candidatura recebida</h2>
        <p>
          <strong>{estado.valores.nome}</strong>, sua candidatura para <strong>{tituloDaVaga}</strong> foi registrada.
        </p>
        <p>Você informou {habilidadesSelecionadas.length} habilidade(s).</p>
        <Botao variante="secundario" type="button" onClick={() => setCorrigindo(true)}>
          Corrigir alguma coisa
        </Botao>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <h2>Candidate-se</h2>
      <p className="text-sm text-suave">Você se candidata com o nome e o e-mail da sua conta. <Link className="font-bold underline" href="/login">Entrar</Link></p>
      <form action={acao} className="grid min-w-0 gap-5 border border-linha bg-superficie p-4 sm:p-6" noValidate>
        <input type="hidden" name="vagaId" value={vagaId} />

        {estado.mensagem && !estado.ok && (
          <p className="rounded-md bg-fundo-perigo p-3 font-semibold text-perigo" role="alert">{estado.mensagem}</p>
        )}

        <fieldset className="grid min-w-0 gap-2" aria-describedby={estado.erros.habilidades ? erroHabilidades : undefined}>
          <legend className="mb-2 text-sm font-bold">Habilidades</legend>
          <div className="flex flex-wrap gap-2">
            {HABILIDADES.map((habilidade) => (
              <label className="inline-flex min-h-11 items-center gap-2 rounded-md border border-campo px-3 py-2 text-sm font-semibold has-checked:bg-fundo-sucesso" key={habilidade}>
                <input
                  type="checkbox"
                  className="size-4 shrink-0 accent-marca"
                  name="habilidades"
                  value={habilidade}
                  defaultChecked={habilidadesSelecionadas.includes(habilidade)}
                />
                {habilidade}
              </label>
            ))}
          </div>
          {estado.erros.habilidades && <p id={erroHabilidades} className="text-sm font-semibold text-perigo">{estado.erros.habilidades}</p>}
        </fieldset>

        <BotaoDeEnviar texto="Enviar candidatura" pendente="Enviando…" />
      </form>
    </section>
  );
}
