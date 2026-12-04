import Link from "next/link";
import FormularioDeConta from "@/components/FormularioDeConta";
import MolduraDeConta from "@/components/MolduraDeConta";

export default function Cadastro() {
  return (
    <MolduraDeConta titulo="Crie sua conta" contexto="Use seu perfil para se candidatar e acompanhar as vagas para as quais você se inscreveu.">
      <FormularioDeConta cadastro />
      <p className="text-sm text-suave">Já tem conta? <Link className="font-extrabold text-marca underline" href="/login">Entre</Link>.</p>
    </MolduraDeConta>
  );
}
