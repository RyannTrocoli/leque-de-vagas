"use client";

import { useActionState } from "react";
import { Campo, CampoLongo } from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Empresa, type Estado } from "@/lib/tipos";

type Props = {
  empresa: Empresa;
  // A ação já chega com o slug preso pelo .bind da página: o slug não é editável,
  // porque ele liga a empresa às vagas por empresaSlug.
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
};

export default function FormularioEmpresa({ empresa, acao: salvar }: Props) {
  const [estado, acao] = useActionState(salvar, ESTADO_INICIAL);

  return (
    <form action={acao} className="grid min-w-0 gap-5 border border-linha bg-superficie p-4 sm:p-6" noValidate>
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
