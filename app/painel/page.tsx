import Link from "next/link";
import { redirect } from "next/navigation";
import { signOut } from "@/auth";
import { arquivar } from "@/app/vagas/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { podeArquivar, podeCandidatar, podeEditarEmpresa, podePublicar } from "@/lib/permissoes";
import { prisma } from "@/lib/prisma";
import { usuarioAtual } from "@/lib/sessao";

export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");

  const empresa = podePublicar(quem) ? quem.empresaSlug : null;
  const [vagas, candidaturas] = await Promise.all([
    empresa ? prisma.vaga.findMany({
      where: { autorId: quem.id },
      orderBy: { criadaEm: "desc" },
      select: { id: true, titulo: true, autorId: true, arquivada: true, _count: { select: { candidaturas: true } } },
    }) : [],
    podeCandidatar(quem) ? prisma.candidatura.findMany({
      where: { pessoaId: quem.id },
      orderBy: { criadaEm: "desc" },
      select: { id: true, vaga: { select: { id: true, titulo: true, arquivada: true } } },
    }) : [],
  ]);

  return (
    <main className="container pagina-listagem">
      <h1>Minha conta</h1>
      <p>{quem.nome}</p>
      <form action={async () => {
        "use server";
        await signOut({ redirectTo: "/" });
      }}>
        <button type="submit" className="botao botao-secundario">Sair</button>
      </form>
      {empresa && (
        <section>
          <h2>Suas vagas</h2>
          <p><Link href="/vagas/nova">Publicar vaga</Link></p>
          {podeEditarEmpresa(quem, empresa) && <p><Link href={`/empresas/${empresa}/editar`}>Editar perfil da empresa</Link></p>}
          {vagas.length === 0 && <p>Você ainda não publicou nenhuma vaga.</p>}
          <ul>
            {vagas.map((vaga) => (
              <li key={vaga.id}>
                {vaga.arquivada ? vaga.titulo : <Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>}
                {" · "}{vaga._count.candidaturas} candidatura(s){vaga.arquivada && " · Arquivada"}
                {!vaga.arquivada && podeArquivar(quem, vaga) && (
                  <form action={arquivar}>
                    <input type="hidden" name="id" value={vaga.id} />
                    <BotaoDeEnviar texto="Arquivar" pendente="Arquivando…" className="botao-texto perigo" />
                  </form>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      {podeCandidatar(quem) && (
        <section>
          <h2>Suas candidaturas</h2>
          {candidaturas.length === 0 && <p>Você ainda não enviou nenhuma candidatura.</p>}
          <ul>
            {candidaturas.map(({ id, vaga }) => (
              <li key={id}>
                {vaga.arquivada ? `${vaga.titulo} · Arquivada` : <Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
