import Link from "next/link";
import { BriefcaseBusiness, UserRound } from "lucide-react";
import MenuLink from "@/components/MenuLink";

export default function Cabecalho() {
  return (
    <header className="border-b border-linha bg-superficie">
      <div className="mx-auto flex w-[min(calc(100%_-_2rem),80rem)] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 sm:w-[min(calc(100%_-_4rem),80rem)]">
        <Link className="inline-flex min-h-11 items-center gap-2 font-display text-xl font-bold tracking-tight sm:text-2xl" href="/">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-hero text-sobre-hero"><BriefcaseBusiness size={19} aria-hidden /></span>
          Leque de Vagas
        </Link>
        <nav aria-label="Navegação principal" className="order-3 w-full sm:order-0 sm:w-auto">
          <ul className="flex items-center gap-4">
            <li><MenuLink href="/vagas">Vagas</MenuLink></li>
            <li><MenuLink href="/empresas">Empresas</MenuLink></li>
          </ul>
        </nav>
        <Link className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-linha px-2.5 text-sm font-extrabold hover:border-marca sm:px-4" href="/painel">
          <UserRound size={17} aria-hidden /><span>Minha conta</span>
        </Link>
      </div>
    </header>
  );
}
