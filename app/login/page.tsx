import Link from "next/link";
import FormularioDeConta from "@/components/FormularioDeConta";

export default function Login() {
  return (
    <main className="container pagina-form">
      <h1>Entrar</h1>
      <FormularioDeConta />
      <p>Primeira vez aqui? <Link href="/cadastro">Crie sua conta</Link>.</p>
    </main>
  );
}
