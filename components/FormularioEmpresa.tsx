"use client";

import { useActionState } from "react";
import { Campo, CampoLongo } from "@/components/ui/Campo";
import { salvarEmpresa } from "@/app/empresas/[slug]/editar/acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Empresa } from "@/lib/tipos";

export default function FormularioEmpresa({ empresa }: { empresa: Empresa }) {
  const [estado, acao] = useActionState(salvarEmpresa, ESTADO_INICIAL);

  return (
    <form action={acao} className="grid min-w-0 gap-5 border border-linha bg-superficie p-4 sm:p-6" noValidate>
      {/* O slug nao e editavel: ele liga a empresa as vagas por empresaSlug. */}
      <input type="hidden" name="slug" value={empresa.slug} />
      {estado.mensagem && (
        <p role="status" data-estado={estado.ok ? "sucesso" : "erro"} className="rounded-md p-3 font-semibold data-[estado=sucesso]:bg-fundo-sucesso data-[estado=sucesso]:text-sucesso data-[estado=erro]:bg-fundo-perigo data-[estado=erro]:text-perigo">{estado.mensagem}</p>
      )}
      <Campo name="nome" rotulo="Nome" erro={estado.erros.nome} defaultValue={estado.valores.nome ?? empresa.nome} />
      <CampoLongo name="sobre" rotulo="Sobre" rows={8} erro={estado.erros.sobre} defaultValue={estado.valores.sobre ?? empresa.sobre} />
      <Campo name="site" rotulo="Site" type="url" erro={estado.erros.site} defaultValue={estado.valores.site ?? empresa.site} />
      <BotaoDeEnviar texto="Salvar perfil" pendente="Salvando…" />
    </form>
  );
}
