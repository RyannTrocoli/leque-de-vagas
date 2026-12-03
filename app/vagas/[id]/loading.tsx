export default function CarregandoVaga() {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-4xl space-y-8" aria-busy="true" aria-label="Carregando vaga">
      <div className="h-5 w-56 max-w-full bg-linha/40 motion-safe:animate-pulse" />
      <article>
        <div className="h-5 w-56 max-w-full bg-linha/40 motion-safe:animate-pulse" />
        <div className="h-24 w-full bg-linha/40 motion-safe:animate-pulse" />
        <div className="h-24 w-full bg-linha/40 motion-safe:animate-pulse" />
      </article>
    </main>
  );
}
