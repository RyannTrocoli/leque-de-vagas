"use client";

export default function ErroDaVaga({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-4xl space-y-8">
      <div className="grid gap-2 border border-dashed border-linha p-6 text-suave">
        <h1>Não foi possível carregar esta vaga</h1>
        <p>Ocorreu um problema ao buscar os dados. Tente novamente em alguns instantes.</p>
        <div>
          <button className="inline-flex min-h-11 w-fit items-center justify-center rounded-md border border-marca bg-marca px-4 py-2 text-sm font-bold text-sobre-marca hover:bg-destaque hover:text-sobre-destaque" type="button" onClick={() => reset()}>
            Tentar novamente
          </button>
        </div>
      </div>
    </main>
  );
}
