"use client";

import { useActionState } from "react";
import { Campo, CampoLongo, Selecao } from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { criarVaga } from "@/app/vagas/nova/acoes";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioNovaVaga() {
  const [estado, acao] = useActionState(criarVaga, ESTADO_INICIAL);

  return (
    <form action={acao} className="grid min-w-0 gap-5 border border-linha bg-superficie p-4 sm:p-6" noValidate>
      {estado.mensagem && <p role="alert">{estado.mensagem}</p>}
      <Campo name="titulo" rotulo="Título da vaga" erro={estado.erros.titulo} defaultValue={estado.valores.titulo} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Selecao name="area" rotulo="Área" erro={estado.erros.area} defaultValue={estado.valores.area ?? ""}>
          <option value="">Selecione</option>
          {["Front-end", "Back-end", "Dados", "Mobile", "QA", "Design"].map((area) => <option key={area}>{area}</option>)}
        </Selecao>
        <Selecao name="senioridade" rotulo="Senioridade" erro={estado.erros.senioridade} defaultValue={estado.valores.senioridade ?? ""}>
          <option value="">Selecione</option>
          <option value="Estagio">Estágio</option>
          <option value="Junior">Júnior</option>
          <option>Pleno</option>
        </Selecao>
      </div>
      <Campo name="local" rotulo="Modelo de trabalho ou cidade" erro={estado.erros.local} defaultValue={estado.valores.local} placeholder="Ex.: Remoto" />
      <label className="flex items-start gap-2 text-sm font-semibold">
        <input className="mt-0.5 size-4 shrink-0 accent-marca" type="checkbox" name="aceitaIniciante" defaultChecked={estado.valores.aceitaIniciante === "true"} />
        Aceita pessoas sem experiência profissional na área
      </label>
      <CampoLongo name="descricao" rotulo="Descrição" rows={8} erro={estado.erros.descricao} defaultValue={estado.valores.descricao} />
      <BotaoDeEnviar texto="Publicar vaga" pendente="Publicando…" />
    </form>
  );
}
