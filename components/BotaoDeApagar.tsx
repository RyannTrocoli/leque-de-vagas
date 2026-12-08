"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

type Props = {
  acao: (estadoAnterior: Estado) => Promise<Estado>;
  pergunta: string;
  texto: string;
  enviando: string;
};

/* (aula 10) Apagar não tem volta, então o navegador pergunta antes. O confirm é
   conveniência: a tranca continua na ação, no servidor. As quatro frentes usam
   este botão: apagar a vaga, apagar a conta e desistir da candidatura. */
export default function BotaoDeApagar({ acao, pergunta, texto, enviando }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  return (
    <form
      action={acaoDoForm}
      className="grid gap-2"
      onSubmit={(evento) => {
        // Cancelar no confirm cancela o envio: a ação nem é chamada.
        if (!confirm(pergunta)) evento.preventDefault();
      }}
    >
      <BotaoDeEnviar texto={texto} pendente={enviando} variante="perigo" />
      {estado.mensagem && <p role="alert" className="text-sm font-semibold text-perigo">{estado.mensagem}</p>}
    </form>
  );
}
