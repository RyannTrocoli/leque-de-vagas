"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = { href: string; children: React.ReactNode };

export default function MenuLink({ href, children }: Props) {
  const caminho = usePathname();
  // A secao inteira fica ativa (/vagas/1 acende "Vagas"); a home e tratada a parte
  // porque todo caminho comeca com "/".
  const ativo = href === "/" ? caminho === "/" : caminho === href || caminho.startsWith(`${href}/`);

  return (
    <Link href={href} className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-extrabold text-suave hover:bg-papel hover:text-tinta aria-[current=page]:bg-papel aria-[current=page]:text-marca" aria-current={ativo ? "page" : undefined}>
      {children}
    </Link>
  );
}
