import type { ComponentProps, ReactNode } from "react";

type Rotulo = { rotulo: string; erro?: string; name: string; id?: string };

export const estiloCampo = "w-full min-w-0 rounded-md border border-campo bg-superficie px-3 py-2.5 text-tinta placeholder:text-suave aria-invalid:border-perigo";

function RotuloCampo({ rotulo, erro, id, children }: Omit<Rotulo, "name"> & { id: string; children: ReactNode }) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <label className="text-sm font-bold" htmlFor={id}>{rotulo}</label>
      {children}
      {erro && <p id={`${id}-erro`} className="text-sm font-semibold text-perigo">{erro}</p>}
    </div>
  );
}

function atributos(id: string, erro?: string) {
  return { id, className: estiloCampo, "aria-invalid": !!erro, "aria-describedby": erro ? `${id}-erro` : undefined };
}

export function Campo({ rotulo, erro, id, name, ...props }: ComponentProps<"input"> & Rotulo) {
  const campo = id ?? name;
  return <RotuloCampo rotulo={rotulo} erro={erro} id={campo}><input {...props} name={name} {...atributos(campo, erro)} /></RotuloCampo>;
}

export function CampoLongo({ rotulo, erro, id, name, ...props }: ComponentProps<"textarea"> & Rotulo) {
  const campo = id ?? name;
  return <RotuloCampo rotulo={rotulo} erro={erro} id={campo}><textarea {...props} name={name} {...atributos(campo, erro)} /></RotuloCampo>;
}

export function Selecao({ rotulo, erro, id, name, ...props }: ComponentProps<"select"> & Rotulo) {
  const campo = id ?? name;
  return <RotuloCampo rotulo={rotulo} erro={erro} id={campo}><select {...props} name={name} {...atributos(campo, erro)} /></RotuloCampo>;
}
