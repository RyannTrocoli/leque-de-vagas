import Link from "next/link";
import FormularioDeConta from "@/components/FormularioDeConta";
import MolduraDeConta from "@/components/MolduraDeConta";

export default function Login() {
  return (
    <MolduraDeConta titulo="Entrar na sua conta" contexto="Acompanhe suas candidaturas ou gerencie as vagas da sua empresa.">
      <FormularioDeConta />
      <p className="text-sm text-suave">Primeira vez aqui? <Link className="font-extrabold text-marca underline" href="/cadastro">Crie sua conta</Link>.</p>
    </MolduraDeConta>
  );
}
