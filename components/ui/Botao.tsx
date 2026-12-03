import type { ComponentProps } from "react";

const variantes = {
  principal: "border-marca bg-marca text-sobre-marca hover:bg-destaque hover:border-destaque hover:text-sobre-destaque",
  secundario: "border-campo bg-transparent text-tinta hover:bg-superficie",
  perigo: "border-perigo text-perigo hover:bg-fundo-perigo",
};

export type Variante = keyof typeof variantes;

export function estiloBotao(variante: Variante = "principal") {
  return `inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-bold disabled:opacity-60 ${variantes[variante]}`;
}

export default function Botao({ variante, className = "", ...props }: ComponentProps<"button"> & { variante?: Variante }) {
  return <button {...props} className={`${estiloBotao(variante)} ${className}`} />;
}
