import type { Metadata } from "next";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import "@fontsource-variable/manrope";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Leque de Vagas", template: "%s · Leque de Vagas" },
  description: "Vagas de tecnologia para quem esta entrando na area.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-marca focus:px-4 focus:py-3 focus:text-sobre-marca" href="#conteudo">Pular para o conteúdo</a>
        <Cabecalho />
        <div id="conteudo" tabIndex={-1} className="min-h-[70vh] py-5 sm:py-8">{children}</div>
        <Rodape />
      </body>
    </html>
  );
}
