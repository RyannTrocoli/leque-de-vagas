"use client";

import { useActionState } from "react";
import { Campo } from "@/components/ui/Campo";
import { cadastrar } from "@/app/cadastro/acoes";
import { entrar } from "@/app/login/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeConta({ cadastro = false }: { cadastro?: boolean }) {
  const [estado, acao] = useActionState(cadastro ? cadastrar : entrar, ESTADO_INICIAL);
  return (
    <form action={acao} className="grid min-w-0 gap-5">
      {estado.mensagem && <p role="alert">{estado.mensagem}</p>}
      {cadastro && <Campo name="nome" rotulo="Nome" autoComplete="name" erro={estado.erros.nome} defaultValue={estado.valores.nome} required />}
      <Campo type="email" name="email" rotulo="E-mail" autoComplete={cadastro ? "email" : "username"} erro={estado.erros.email} defaultValue={estado.valores.email} required />
      <Campo type="password" name="senha" rotulo="Senha" autoComplete={cadastro ? "new-password" : "current-password"} erro={estado.erros.senha} minLength={cadastro ? 8 : undefined} required />
      <BotaoDeEnviar texto={cadastro ? "Criar conta" : "Entrar"} pendente={cadastro ? "Criando conta…" : "Entrando…"} />
    </form>
  );
}
