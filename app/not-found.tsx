import Link from "next/link";

export default function PaginaNaoEncontrada() {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)]">
      <div className="grid gap-2 border border-dashed border-linha p-6 text-suave">
        <h1>Página não encontrada</h1>
        <p>O endereço acessado não existe no Leque de Vagas.</p>
        <p>
          <Link className="inline-flex min-h-11 w-fit items-center justify-center rounded-md border border-marca bg-marca px-4 py-2 text-sm font-bold text-sobre-marca hover:bg-destaque hover:text-sobre-destaque" href="/">Voltar para o início</Link>
        </p>
      </div>
    </main>
  );
}
