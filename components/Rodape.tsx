import Link from "next/link";

export default function Rodape() {
  return (
    <footer className="border-t border-linha text-sm text-suave">
      <div className="mx-auto w-[min(calc(100%_-_2rem),72rem)] sm:w-[min(calc(100%_-_4rem),72rem)] flex flex-wrap justify-between gap-4 py-6 [&_nav]:flex [&_nav]:gap-4 [&_a:hover]:underline">
        <p>Leque de Vagas</p>
        <nav aria-label="Links institucionais">
          <Link href="/termos">Termos</Link>
          <Link href="/privacidade">Privacidade</Link>
        </nav>
      </div>
    </footer>
  );
}
