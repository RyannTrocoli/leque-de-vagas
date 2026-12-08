export type PessoaDaSessao = {
  id: string;
  nome: string;
  email: string;
  papel: string;
  empresaSlug: string | null;
};

export function podePublicar(quem: PessoaDaSessao | null): quem is PessoaDaSessao & { empresaSlug: string } {
  return quem?.papel === "empresa" && Boolean(quem.empresaSlug);
}

export function podeEditarEmpresa(quem: PessoaDaSessao | null, slug: string): boolean {
  return podePublicar(quem) && quem.empresaSlug === slug;
}

export function podeCandidatar(quem: PessoaDaSessao | null): quem is PessoaDaSessao {
  return quem?.papel === "candidata";
}

/** Desistir de uma candidatura: só a pessoa que se candidatou. (aula 10 · frente 4) */
export function podeDesistir(quem: PessoaDaSessao | null, candidatura: { pessoaId: string | null }): boolean {
  return quem !== null && candidatura.pessoaId === quem.id;
}

/** Editar e apagar uma vaga: a MESMA regra do arquivar, só quem publicou. (aula 10)
 *  Um nome novo para a mesma função, e não uma cópia dela: se a regra mudar,
 *  muda nos três botões de uma vez. */
export function podeEditarVaga(quem: PessoaDaSessao | null, vaga: { autorId: string | null }): boolean {
  return podeArquivar(quem, vaga);
}

export function podeArquivar(quem: PessoaDaSessao | null, vaga: { autorId: string | null }): boolean {
  return podePublicar(quem) && quem.id === vaga.autorId;
}
