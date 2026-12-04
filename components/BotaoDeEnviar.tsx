"use client";

import { useFormStatus } from "react-dom";
import Botao, { type Variante } from "@/components/ui/Botao";

type Props = {
  texto: string;
  pendente: string;
  variante?: Variante;
};

export default function BotaoDeEnviar({ texto, pendente, variante }: Props) {
  const { pending } = useFormStatus();

  return (
    <Botao type="submit" variante={variante} disabled={pending}>
      {pending ? pendente : texto}
    </Botao>
  );
}
