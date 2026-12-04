export default function EsqueletoLista() {
  return (
    <div className="divide-y divide-linha border-y border-linha" aria-label="Carregando vagas">
      {[1, 2, 3].map((item) => <div className="h-24 w-full bg-linha/40 motion-safe:animate-pulse" key={item} />)}
    </div>
  );
}
