import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioEmpresa from "@/components/FormularioEmpresa";
import { buscarEmpresa } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = { title: "Editar empresa" };

export default async function EditarEmpresa({ params }: Props) {
  const { slug } = await params;
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");
  if (!podeEditarEmpresa(quem, slug)) return <main className="container pagina-form"><h1>Acesso restrito</h1><p>Você só pode editar o perfil da sua empresa.</p><Link href="/painel">Voltar ao painel</Link></main>;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) notFound();

  return (
    <main className="container pagina-form">
      <Link className="link-voltar" href={`/empresas/${slug}`}>← Voltar para {empresa.nome}</Link>
      <header className="topo-pagina">
        <span className="sobretitulo">Perfil da empresa</span>
        <h1>Editar {empresa.nome}</h1>
        <p>O endereco da empresa (slug) nao pode ser alterado porque liga a empresa as vagas publicadas.</p>
      </header>
      <FormularioEmpresa empresa={empresa} />
    </main>
  );
}
