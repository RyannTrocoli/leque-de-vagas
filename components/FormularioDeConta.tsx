"use client";

import { useActionState } from "react";
import { cadastrar } from "@/app/cadastro/acoes";
import { entrar } from "@/app/login/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeConta({ cadastro = false }: { cadastro?: boolean }) {
  const [estado, acao] = useActionState(cadastro ? cadastrar : entrar, ESTADO_INICIAL);
  return (
    <form action={acao} className="formulario">
      {estado.mensagem && <p role="alert">{estado.mensagem}</p>}
      {cadastro && (
        <label>
          Nome
          <input name="nome" autoComplete="name" defaultValue={estado.valores.nome} required />
          {estado.erros.nome && <small role="alert">{estado.erros.nome}</small>}
        </label>
      )}
      <label>
        E-mail
        <input type="email" name="email" autoComplete={cadastro ? "email" : "username"} defaultValue={estado.valores.email} required />
        {estado.erros.email && <small role="alert">{estado.erros.email}</small>}
      </label>
      <label>
        Senha
        <input type="password" name="senha" autoComplete={cadastro ? "new-password" : "current-password"} minLength={cadastro ? 8 : undefined} required />
        {estado.erros.senha && <small role="alert">{estado.erros.senha}</small>}
      </label>
      <BotaoDeEnviar texto={cadastro ? "Criar conta" : "Entrar"} pendente={cadastro ? "Criando conta…" : "Entrando…"} className="botao" />
    </form>
  );
}
