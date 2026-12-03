import FormularioNovaVaga from "@/components/FormularioNovaVaga";
import { redirect } from "next/navigation";
import { podePublicar } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/sessao";

export default async function NovaVaga() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/login");
  if (!podePublicar(quem)) redirect("/painel");
  return (
    <main className="container pagina-form">
      <h1>Publicar vaga</h1>
      <FormularioNovaVaga />
    </main>
  );
}
