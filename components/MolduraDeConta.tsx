import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";

export default function MolduraDeConta({ titulo, contexto, children }: {
  titulo: string;
  contexto: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto grid w-[min(calc(100%_-_2rem),65rem)] overflow-hidden rounded-2xl border border-linha bg-superficie md:grid-cols-[0.8fr_1fr]">
      <header className="flex flex-col justify-between gap-5 bg-hero p-5 text-sobre-hero sm:p-8 lg:p-10">
        <Link href="/" className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold text-suave-hero hover:underline focus-visible:outline-destaque"><ArrowLeft size={16} aria-hidden /> Voltar ao início</Link>
        <div className="grid gap-3">
          <h1 className="text-3xl sm:text-4xl">{titulo}</h1>
          <p className="max-w-[32ch] leading-relaxed text-suave-hero">{contexto}</p>
        </div>
      </header>
      <div className="grid gap-5 p-5 sm:p-8 lg:p-10">{children}</div>
    </main>
  );
}
