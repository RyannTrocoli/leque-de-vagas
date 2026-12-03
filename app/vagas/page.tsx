import type { Metadata } from "next";
import { Suspense } from "react";
import EsqueletoLista from "@/components/EsqueletoLista";
import EsqueletoNumeros from "@/components/EsqueletoNumeros";
import ListagemDeVagas from "@/components/ListagemDeVagas";
import NumerosDoCatalogo from "@/components/NumerosDoCatalogo";

export const metadata: Metadata = { title: "Vagas", description: "Busque e filtre vagas de entrada em tecnologia." };

export default function PaginaDeVagas() {
  return (
    <main className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] grid gap-8">
      <header className="grid gap-4 rounded-2xl bg-hero p-5 text-sobre-hero sm:flex sm:items-end sm:justify-between sm:p-8">
        <h1>Explore as vagas</h1>
        <div className="text-suave-hero [&_*]:text-inherit">
        <Suspense fallback={<EsqueletoNumeros />}><NumerosDoCatalogo /></Suspense>
        </div>
      </header>
      <Suspense fallback={<EsqueletoLista />}><ListagemDeVagas /></Suspense>
    </main>
  );
}
