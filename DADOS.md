# Contrato de dados

O contrato que as telas usam continua escrito a mao em `lib/tipos.ts`. Desde a aula 09 os dados moram na API do Leque de Vagas, na gaveta da equipe `leque-de-vagas`, e o `lib/api.ts` e o unico arquivo que sabe disso: as paginas chamam as mesmas funcoes de antes (`listarVagas`, `buscarEmpresa`...), e so o corpo delas mudou de Prisma para `fetch`.

- **Ler:** `ler()` faz o GET com `revalidate: 60` e uma etiqueta (`vagas`, `empresas`, `candidaturas`). 404 vira `undefined`, e a pagina decide (quase sempre `notFound()`).
- **Gravar:** `gravar()` faz POST, PUT, PATCH e DELETE. Recusa da API (422, 409, 401) volta para o formulario, com os campos no mesmo formato do `erros` do `Estado`. API fora do ar (5xx) lanca erro e cai no `error.tsx`.
- **Depois de gravar**, a Server Action chama `updateTag` com a etiqueta do dado que mudou: quem gravou ve a mudanca na hora. O que foi gravado por fora do site (pela documentacao da API ou pela maquina de outra pessoa) aparece em ate um minuto.
- **Campos que so a API preenche:** `publicadaEm`, `arquivada` e `autorId` na Vaga, e `enviadaEm` na Candidatura. As datas chegam como texto ISO, e nao como `Date`.

## Vaga (frente 1 · Ryann)

- **Quem dá o quê:** o formulário manda só a `VagaNova` (título, área, senioridade, local, `aceitaIniciante` e descrição). A empresa (`empresaSlug`) e o autor (`autorId`) vêm da sessão; o `id`, a `publicadaEm`, o nome da empresa e a `arquivada` vêm da API.
- **Publicar** é um `POST /vagas`, e a ação redireciona para o `id` que a API devolveu. **Editar** é um `PUT /vagas/{id}` com a vaga inteira. **Apagar** é um `DELETE /vagas/{id}`; as candidaturas da vaga são apagadas pela API.
- **Arquivar e desarquivar** são o mesmo `PATCH /vagas/{id}`, com `arquivada: true` ou `false`. O `GET /vagas` só devolve as abertas; o painel pede as arquivadas de quem publicou com `?autor={id}&arquivada=true`.
- **Os números do mural** vêm do `GET /numeros` (total de vagas abertas e quantas aceitam iniciantes). Nenhuma lista é baixada só para ser contada.
- Toda escrita chama `updateTag("vagas")`: o mural, os números, a página da empresa e o painel buscam de novo.
- O `dados/vagas.json` continua no repositório para o `POST /importar` da API.

## Empresa (frente 2 · Adryano)

- **Uma fonte so: a API.** Ate a aula 08 havia duas, o `dados/empresas.json` e a tabela `Empresa` do SQLite, e a regra era "o banco vence". Na aula 09 essa regra saiu junto com o `upsert`: a empresa ja existe na API, e editar o perfil e um `PUT /empresas/{slug}`. Sem duas fontes, nao ha o que desempatar.
- **O `slug` nao muda** e nao vai no corpo do PUT: ele vai no endereco. Na tela de editar, ele chega a acao pelo `.bind` da pagina, e nao por um campo escondido, entao o navegador nao tem o que trocar.
- **Duas etiquetas depois de salvar:** `empresas` (a pagina da empresa) e `vagas`, porque a API troca o nome da empresa dentro das vagas dela tambem.
- **Duas trancas:** o Zod da acao confere o formulario, e a API confere de novo com as regras dela (nome de 2 a 80, sobre de 20 a 600, site com `https://`). O que passa no Zod e a API recusa aparece embaixo do campo.
- O `dados/empresas.json` continua no repositorio para o `POST /importar` da API.

## Candidatura (frente 3 · Gabriel)

- Cada candidatura pertence a uma vaga e, desde a aula 07, a uma conta (`pessoaId`). Nome e e-mail vem da conta, e nao do formulario.
- Na aula 09 a gravacao passou a ser um `POST /vagas/{id}/candidaturas`. Quem confere se a vaga existe (404), se esta arquivada ou se o e-mail ja se candidatou (409) e a API: a copia da vaga para o banco local, que a aula 06 precisava, saiu.
- As `habilidades` voltam a ser uma lista de verdade: a API guarda `string[]`, sem o `JSON.stringify` que o SQLite exigia.
- Nome e e-mail ficam gravados na candidatura. Se alguem pedir para apagar a propria candidatura, o `DELETE /candidaturas/{id}` da API apaga o registro.
