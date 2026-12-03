import Link from "next/link";
import FormularioDeConta from "@/components/FormularioDeConta";

export default function Cadastro() {
  return (
    <main className="container pagina-form">
      <h1>Criar conta de candidata</h1>
      <FormularioDeConta cadastro />
      <p>Já tem conta? <Link href="/login">Entre</Link>.</p>
    </main>
  );
}
