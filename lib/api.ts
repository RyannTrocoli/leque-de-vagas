import type { Candidatura, CandidaturaComVaga, Empresa, Numeros, Pessoa, Vaga, VagaNova } from "@/lib/tipos";

/* ─── O ENDEREÇO ──────────────────────────────────────────────────────────
   A aula 04 avisou: "a URL mora aqui, e só aqui. Quando a fonte trocar, é
   ESTA linha que muda". Trocou. O backend agora é a API do Leque de Vagas, na
   gaveta da equipe: a mesma para o localhost de cada pessoa e para o site no
   ar. Não é segredo, por isso não vai para um .env. */
const API = "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas";

/* ─── LER ─────────────────────────────────────────────────────────────────
   O GET com a etiqueta da aula 04: depois de gravar, a ação avisa a etiqueta
   com updateTag, e toda página que leu aquele dado busca de novo. 404 não é
   falha: é "não existe", e quem decide o que fazer é a página. */
async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json();
}

/* ─── GRAVAR ──────────────────────────────────────────────────────────────
   POST, PUT, PATCH e DELETE. Recusa da API (422, 409, 401) não é exceção: é
   conversa, e volta para o formulário, com os campos no mesmo formato do
   `erros` do Estado. Exceção é a API fora do ar (5xx): vai para o error.tsx. */
export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

async function gravar<T>(metodo: string, caminho: string, corpo?: unknown): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const lido = await resposta.json();
  if (resposta.ok) return { ok: true, dado: lido };
  return { ok: false, status: resposta.status, erros: lido.campos ?? {}, mensagem: lido.erro };
}

/* ─── FRENTE 1 · VAGAS ──────────────────────────────────────────────────── */

/** Só as abertas: quem filtra as arquivadas agora é a API. */
export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas", "vagas")) ?? [];
}

/** Uma vaga, arquivada ou não. undefined quando a API responde 404. */
export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

/** Quem dá o id, a data e o nome da empresa é a API: por isso ela devolve a vaga criada. */
export async function guardarVaga(vaga: VagaNova, autorId: string) {
  return gravar<Vaga>("POST", "/vagas", { ...vaga, autorId });
}

/** (aula 10) O PUT manda a vaga inteira: o que a API guarda é o que o formulário mostrou. */
export async function trocarVaga(id: string, vaga: VagaNova) {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

/** (aula 10) Responde 204, sem corpo. As candidaturas da vaga, quem apaga junto é a API. */
export async function apagarVaga(id: string) {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

/* ─── FRENTE 2 · EMPRESAS ───────────────────────────────────────────────── */

export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

/** O slug vai no endereço, e não no corpo: ele não muda. */
export async function guardarEmpresa(slug: string, empresa: Omit<Empresa, "slug">) {
  return gravar<Empresa>("PUT", `/empresas/${encodeURIComponent(slug)}`, empresa);
}

/** As vagas de UMA pessoa, para o painel. A API filtra: nenhuma outra vaga atravessa a rede. */
export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}`, "vagas")) ?? [];
}

/* ─── FRENTE 3 · PESSOAS E CANDIDATURAS ─────────────────────────────────── */

/** A senha vai em texto, por HTTPS, e quem faz o hash é a API. O papel não vai: sem ele, a conta nasce candidata. */
export async function guardarPessoa(pessoa: { nome: string; email: string; senha: string }) {
  return gravar<Pessoa>("POST", "/pessoas", pessoa);
}

export async function guardarCandidatura(
  vagaId: string,
  candidatura: { nome: string; email: string; habilidades: string[]; pessoaId: string },
) {
  return gravar<Candidatura>("POST", `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, candidatura);
}

/** As candidaturas de UMA pessoa, cada uma com o título e a empresa da vaga. */
export async function listarCandidaturasDe(pessoaId: string): Promise<CandidaturaComVaga[]> {
  return (await ler<CandidaturaComVaga[]>(`/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`, "candidaturas")) ?? [];
}

/** (aula 10 · frente 3) Apagar a conta. As candidaturas vão junto; quem publicou vaga recebe 409. */
export async function apagarPessoa(id: string) {
  return gravar<null>("DELETE", `/pessoas/${encodeURIComponent(id)}`);
}

/** (aula 10 · frente 4) Uma candidatura: a ação de desistir pergunta de quem ela é. */
export async function buscarCandidatura(id: string): Promise<Candidatura | undefined> {
  return ler<Candidatura>(`/candidaturas/${encodeURIComponent(id)}`, "candidaturas");
}

/** (aula 10 · frente 4) Desistir. */
export async function apagarCandidatura(id: string) {
  return gravar<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
}

/** Quantas candidaturas uma vaga tem. */
export async function contarCandidaturas(vagaId: string): Promise<number> {
  const lista = await ler<Candidatura[]>(`/vagas/${encodeURIComponent(vagaId)}/candidaturas`, "candidaturas");
  return lista?.length ?? 0;
}

/* ─── FRENTE 4 · NÚMEROS E ARQUIVAR ─────────────────────────────────────── */

/** A API conta e devolve números: nenhuma vaga atravessa a rede para virar um total.
 *  A etiqueta é "vagas": os números mudam quando uma vaga muda. */
export async function buscarNumeros(): Promise<Numeros> {
  const numeros = await ler<Numeros>("/numeros", "vagas");
  if (!numeros) throw new Error("GET /numeros respondeu 404");
  return numeros;
}

/** PATCH, e não PUT: só um campo muda, e a vaga continua inteira na API. */
export async function arquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

/** (aula 10 · frente 1) O caminho de volta: o mesmo PATCH, com false. */
export async function desarquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: false });
}

/** (aula 10 · frente 1) As arquivadas de UMA pessoa. Sem o filtro, a API só manda as abertas. */
export async function listarArquivadasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}&arquivada=true`, "vagas")) ?? [];
}

/* ─── O LOGIN ─────────────────────────────────────────────────────────────
   Quem confere a senha é a API: o site pergunta "confere?", e nunca vê o hash. */

export async function conferirLogin(email: string, senha: string): Promise<Pessoa | null> {
  const gravou = await gravar<Pessoa>("POST", "/sessoes", { email, senha });
  return gravou.ok ? gravou.dado : null;
}

/** Sem cache: o papel de alguém pode mudar, e o painel precisa saber no próximo clique. */
export async function buscarPessoa(id: string): Promise<Pessoa | null> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, { cache: "no-store" });
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  return resposta.json();
}
