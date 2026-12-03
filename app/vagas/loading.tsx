import EsqueletoLista from "@/components/EsqueletoLista";
import EsqueletoNumeros from "@/components/EsqueletoNumeros";

export default function CarregandoVagas() {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] grid gap-8" aria-busy="true">
      <p className="sr-only" role="status">Carregando vagas…</p>
      <EsqueletoNumeros />
      <EsqueletoLista />
    </main>
  );
}
