"use client";

/* (aula 09) Desde que as vagas moram na API, ela pode estar fora do ar. O throw
   do ler() no lib/api.ts chega aqui: o mural mostra este aviso, e não uma
   página em branco. Recusa da API (422, 409) não chega aqui: essa volta para o
   formulário. */
export default function ErroDoMural({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] max-w-4xl space-y-8">
      <div className="grid gap-2 border border-dashed border-linha p-6 text-suave">
        <h1>Não foi possível carregar as vagas</h1>
        <p>O serviço que guarda as vagas não respondeu. Tente novamente em alguns instantes.</p>
        <div>
          <button className="inline-flex min-h-11 w-fit items-center justify-center rounded-md border border-marca bg-marca px-4 py-2 text-sm font-bold text-sobre-marca hover:bg-destaque hover:text-sobre-destaque" type="button" onClick={() => reset()}>
            Tentar novamente
          </button>
        </div>
      </div>
    </main>
  );
}
