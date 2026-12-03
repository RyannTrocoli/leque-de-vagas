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

export function podeArquivar(quem: PessoaDaSessao | null, vaga: { autorId: string | null }): boolean {
  return podePublicar(quem) && quem.id === vaga.autorId;
}
