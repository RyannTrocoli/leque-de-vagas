import { buscarNumeros } from "@/lib/api";

export default async function NumerosDoCatalogo() {
  // (aula 09) A API conta, no GET /numeros: nenhuma vaga atravessa a rede para virar um total.
  const numeros = await buscarNumeros();
  return (
    <div className="flex flex-wrap gap-x-3 text-sm text-suave tabular-nums" aria-live="polite">
      <strong>{numeros.total} vagas abertas</strong>
      <span>{numeros.aceitamIniciante} aceitam quem está começando</span>
    </div>
  );
}
