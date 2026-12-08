"use client";

import { useActionState } from "react";
import { Campo, CampoLongo, Selecao } from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Estado, type Vaga } from "@/lib/tipos";

const AREAS = ["Front-end", "Back-end", "Dados", "Mobile", "QA", "Design"];
const SENIORIDADES = [
  { valor: "Estagio", texto: "Estágio" },
  { valor: "Junior", texto: "Júnior" },
  { valor: "Pleno", texto: "Pleno" },
];

type Props = {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: Vaga; // editar: o que a vaga tem agora. Publicar: nada.
  botao: string;
  enviando: string;
};

/* (aula 10) O mesmo formulário publica e edita. O que muda é a ação que ele
   chama e o que já vem preenchido. */
export default function FormularioDeVaga({ acao, vaga, botao, enviando }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, ESTADO_INICIAL);
  const { erros } = estado;

  // Antes do primeiro envio, o que a vaga já tem. Depois de uma recusa, o que a
  // pessoa digitou: ninguém digita tudo de novo.
  const valores = estado === ESTADO_INICIAL ? valoresDa(vaga) : estado.valores;

  return (
    /* A key: depois de um envio, o React 19 devolve cada campo ao valor que ele
       tinha quando apareceu, e as listas voltavam para "Selecione". Uma key nova
       faz os campos nascerem de novo, já com os valores que voltaram da ação. */
    <form action={acaoDoForm} key={JSON.stringify(valores)} className="grid min-w-0 gap-5 border border-linha bg-superficie p-4 sm:p-6" noValidate>
      {estado.mensagem && <p role="alert" className="rounded-md bg-fundo-perigo p-3 font-semibold text-perigo">{estado.mensagem}</p>}
      <Campo name="titulo" rotulo="Título da vaga" erro={erros.titulo} defaultValue={valores.titulo} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Selecao name="area" rotulo="Área" erro={erros.area} defaultValue={valores.area ?? ""}>
          <option value="">Selecione</option>
          {comAtual(AREAS.map((area) => ({ valor: area, texto: area })), valores.area).map(({ valor, texto }) => <option key={valor} value={valor}>{texto}</option>)}
        </Selecao>
        <Selecao name="senioridade" rotulo="Senioridade" erro={erros.senioridade} defaultValue={valores.senioridade ?? ""}>
          <option value="">Selecione</option>
          {comAtual(SENIORIDADES, valores.senioridade).map(({ valor, texto }) => <option key={valor} value={valor}>{texto}</option>)}
        </Selecao>
      </div>
      <Campo name="local" rotulo="Modelo de trabalho ou cidade" erro={erros.local} defaultValue={valores.local} placeholder="Ex.: Remoto" />
      <label className="flex items-start gap-2 text-sm font-semibold">
        <input className="mt-0.5 size-4 shrink-0 accent-marca" type="checkbox" name="aceitaIniciante" defaultChecked={valores.aceitaIniciante === "on"} />
        Aceita pessoas sem experiência profissional na área
      </label>
      <CampoLongo name="descricao" rotulo="Descrição" rows={8} erro={erros.descricao} defaultValue={valores.descricao} />
      <BotaoDeEnviar texto={botao} pendente={enviando} />
    </form>
  );
}

/** A vaga no formato do formulário: tudo texto, e o checkbox marcado é "on". */
function valoresDa(vaga?: Vaga): Record<string, string> {
  if (!vaga) return {};
  return {
    titulo: vaga.titulo,
    area: vaga.area,
    senioridade: vaga.senioridade,
    local: vaga.local,
    descricao: vaga.descricao,
    ...(vaga.aceitaIniciante ? { aceitaIniciante: "on" } : {}),
  };
}

/** A área e a senioridade são texto livre na API ("Júnior" com acento, por exemplo).
 *  Se a vaga tem um valor fora da lista, ele entra como opção, e o editar não o apaga. */
function comAtual(opcoes: { valor: string; texto: string }[], atual?: string) {
  if (!atual || opcoes.some((opcao) => opcao.valor === atual)) return opcoes;
  return [...opcoes, { valor: atual, texto: atual }];
}
