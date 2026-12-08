# Leque de Vagas · equipe leque-de-vagas

Um mural de vagas de entrada em tecnologia. Empresas publicam vagas; quem está
migrando de carreira filtra as que aceitam iniciante e se candidata ali mesmo.
Projeto do curso Introdução ao Next.js (NickDev, 2026.2).

- **No ar:** https://leque-de-vagas-kappa.vercel.app
- **Os dados:** a API do Leque de Vagas, no endereço da equipe `leque-de-vagas`:
  `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas`.
  A documentação está em https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs

## A equipe

A equipe tem três pessoas. Combinado com a professora, a frente 4 é rotativa e, neste ciclo, ficou com o Ryann.

| Pessoa | Frente | O que carrega |
| --- | --- | --- |
| Ryann Trocoli Carvalho | 1 · Vaga | a vaga: publicar, editar, apagar, desarquivar |
| Adryano de Oliveira Cavalcanti Filho | Base do projeto + 2 · Empresa | a base em Next.js, a página e o perfil da empresa, o painel da empresa, e a integração com a API (aulas 09 a 11) |
| Gabriel Barbosa | 3 · Pessoa e candidatura | entrar, cadastro, candidatura, apagar a conta, as páginas especiais |
| Ryann Trocoli Carvalho | 4 · Busca e números (rotativa) | o mural, os filtros na URL, os números, arquivar, desistir |

## Rodar na sua máquina

Precisa do Node 20 ou mais novo.

```bash
npm ci
cp .env.example .env.local # e preencha o AUTH_SECRET
npm run dev
```

Gere o `AUTH_SECRET` com
`node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`.
Ele não vai para o Git; na Vercel, fica em Settings → Environment Variables.
Não existe banco local: os dados vêm da API.

Para entrar, use as contas de exemplo da API (senha `leque1234`):
`ana@exemplo.com` e `bruno@exemplo.com` publicam pela Aurora Tech e pela
Nuvem Rosa; `carla@exemplo.com` é candidata. Ou crie uma conta em `/cadastro`.

## As regras de negócio

As regras de quem pode o quê estão em um arquivo só, o `lib/permissoes.ts`. A
tela usa para decidir o que mostrar; a Server Action usa a mesma função para
decidir se faz. A API não tem login: se a ação não conferir, a regra não existe.
A tabela completa, com a função de cada regra, está em [`PERMISSOES.md`](PERMISSOES.md).

- Só a conta de empresa publica, e sempre pela empresa dela.
- Só quem publicou edita, arquiva, desarquiva e apaga a vaga.
- Só quem fala pela empresa edita o perfil dela.
- Só candidata se candidata, e o nome e o e-mail vêm da conta.
- Só a candidata desiste da candidatura dela.
- Quem publicou vaga só apaga a conta depois de apagar as vagas.

## Decisões

1. **Adryano · o slug da empresa preso na ação com `.bind`, e não vindo do formulário.**
   Até a aula 08 o slug ia num campo escondido do formulário de perfil, e a ação
   conferia a permissão com o slug que chegava. Na aula 09 a página passou a
   entregar `salvarEmpresa.bind(null, empresa.slug)`: o slug fica grudado na ação
   no servidor, e o navegador não tem campo para trocar. Descartamos manter o
   campo escondido porque ele obrigava a ação a confiar num valor que veio da tela;
   mesmo com o `.bind`, a ação ainda pergunta ao `podeEditarEmpresa` se quem está
   na sessão fala por aquela empresa.
2. **Adryano · validar no Zod antes de mandar, mesmo com a API validando de novo.**
   O Zod da ação é a primeira tranca: recusa sem gastar um pedido à rede e com as
   nossas mensagens. A API é a última, e vale para quem não passa pelo site. As
   regras não são iguais (nome da empresa até 80 caracteres na API, sobre até 600),
   e por isso o `gravar()` devolve os campos da API no mesmo formato do `erros` do
   formulário: o que passa no Zod e a API recusa aparece embaixo do campo certo.
   Descartamos copiar todas as regras da API para o Zod, porque elas podem mudar lá.
3. **Adryano · um formulário só para publicar e editar a vaga (aula 10).** O
   `FormularioDeVaga` recebe a ação, a vaga e o texto do botão. Descartamos ter dois
   formulários porque os campos são os mesmos, e qualquer correção (como a `key` que
   segura as listas depois de uma recusa) valeria só para um deles.
4. **Ryann · a URL abre o mural já filtrado, e o filtro corre no navegador (frente 4).**
   A busca da página inicial leva para `/vagas?busca=…&area=…`. O `MuralDeVagas` lê
   esses dois valores com `useSearchParams` só como ponto de partida, e o `Catalogo`
   filtra a lista que a página já entregou, em estado local. Assim o endereço pode ser
   compartilhado e cada tecla não vira um pedido à API. Descartamos reescrever a URL a
   cada tecla com `router.replace`: todas as vagas abertas já estão na tela, e a URL só
   precisa dizer de onde a busca parte. Os números do topo saem do `GET /numeros` da API, e não da lista
   filtrada.
5. **Gabriel · as habilidades da candidatura são checkboxes com o mesmo `name`
   (frente 3).** A Server Action recebe a lista com `FormData.getAll("habilidades")`.
   Descartamos chips guardados em `useState`, porque eles exigiriam um campo escondido
   sincronizado pelo navegador; com checkboxes, o formulário envia e valida no servidor
   mesmo com o JavaScript desligado.

## O que quebrou no caminho

- **Adryano · o deploy da Vercel falhava com `DATABASE_URL`.** As páginas ● pediam
  as empresas ao Prisma durante o build, e na Vercel não existe `dev.db`. Descobrimos
  nos logs do deploy da aula 07. Resolvemos na aula 09, trocando o Prisma pela API
  no `lib/api.ts`: o build passou a pedir os dados à API, e os deploys de prévia das
  branches `aula/09` e `aula/10` foram os primeiros a ficar Ready.
- **Adryano · o build parava com um aviso de segurança do Next.js 16.4.1.** As falhas
  publicadas atingem as versões 16.0.0 a 16.4.4. Atualizamos para a 16.4.6, um patch
  da mesma linha, e o `npm audit` ficou sem nenhuma vulnerabilidade depois que o
  Prisma saiu.
- **Adryano · depois de uma recusa, as listas do formulário de vaga voltavam para
  "Selecione".** O React 19 devolve os campos ao valor inicial depois do envio.
  Resolvemos com a `key` no `<form>` do `FormularioDeVaga` (aula 10).
- **Ryann · a busca da página inicial não trocava o mural já aberto.** O `useState`
  só lê o valor inicial: com o mural na tela, uma nova busca mudava a URL, mas a lista
  continuava com o filtro antigo. Resolvemos na aula 08 com a `key` do `Catalogo`,
  montada com `busca` e `area`: quando a URL muda, o React recria o catálogo com os
  valores novos.
- **Gabriel · na aula 06, a candidatura precisava de uma vaga que não estava no banco.**
  As vagas da equipe vinham do JSON, e a tabela `Candidatura` do SQLite exigia a vaga
  na tabela `Vaga`. O `guardarCandidatura` passou a copiar a vaga com `upsert` antes
  de gravar, e as habilidades iam como texto com `JSON.stringify`. Na aula 09 a API
  passou a conferir a vaga e a guardar a lista de verdade, e a cópia saiu.

## O que ficou de fora

- **O `AUTH_SECRET` na Vercel** fica em Settings → Environment Variables, no
  ambiente Production. Sem ele, o login no site publicado dá `MissingSecret`. A
  `DATABASE_URL` não é mais necessária.
- **As vagas importadas da Nexo Dados, Ponte Digital, Orbit Mobile e Farol QA não
  têm dono**: nenhuma conta de exemplo fala por essas empresas, então ninguém as
  edita pelo painel. Só as da Aurora Tech são da Ana.
- **Os prints de cada frente**, tirados no endereço público, estão em
  [`docs/prints`](docs/prints). O nome de cada arquivo começa pelo número da frente.

---

## Rotas

| Rota | O que mostra |
| --- | --- |
| `/` | Apresentação do produto, com a busca que leva ao mural filtrado |
| `/vagas` | Mural de vagas com filtros e números (○) |
| `/vagas/[id]` | Detalhes de uma vaga, com a candidatura (●) |
| `/vagas/nova` | Formulário para publicar uma vaga (ƒ) |
| `/vagas/[id]/editar` | Editar e apagar a vaga, só para quem publicou (ƒ) |
| `/empresas` | Lista de empresas e quantas vagas cada uma tem |
| `/empresas/[slug]` | Perfil da empresa com as abas Sobre e Vagas (●) |
| `/empresas/[slug]/editar` | Edição do perfil da empresa (ƒ) |
| `/painel` | Empresa: suas vagas com Editar, Arquivar e Apagar, e as arquivadas com Desarquivar. Candidata: suas candidaturas com Desistir. Todos: apagar a própria conta (ƒ) |
| `/login`, `/cadastro` | Entrar e criar conta (a conta nasce candidata) |
| `/termos`, `/privacidade` | Textos institucionais no route group `(institucional)` |
| `/api/vagas`, `/api/empresas/[slug]` | Route Handlers que devolvem JSON |

## Como os dados funcionam

Desde a aula 09, o `lib/api.ts` é o único arquivo que sabe que a API existe. O
`ler()` faz o GET com `revalidate: 60` e uma etiqueta (`vagas`, `empresas`,
`candidaturas`); o `gravar()` faz POST, PUT, PATCH e DELETE. Recusa da API (422,
409, 401) volta para o formulário; API fora do ar (5xx) cai no `error.tsx`. Depois
de gravar, a Server Action chama `updateTag` com a etiqueta do dado que mudou, e
quem gravou vê a mudança na hora. O que é gravado por fora do site (pela
documentação da API ou pelo localhost de outra pessoa) aparece em até 60 segundos.
O contrato de cada recurso está em [`DADOS.md`](DADOS.md).

As vagas que a equipe escreveu no `dados/vagas.json` foram importadas para a API
pelo `POST /importar`, com as empresas do `dados/empresas.json`.

## Base do projeto

- Next.js 16.4.6 com App Router, TypeScript, ESLint e alias `@/*`. A aula 08 usa
  Tailwind CSS 4 com tokens em `app/globals.css`.
- `cacheComponents` fica desligado no `next.config.ts`. O projeto segue o modelo das
  aulas 04 a 10: `fetch` com `revalidate`, `generateStaticParams` e rotas estáticas
  (○/●) e dinâmicas (ƒ).
- Desde a aula 11 não há Prisma, nem `bcryptjs`, nem banco local: quem guarda os
  dados e confere a senha é a API.

## O design do projeto

A página inicial começa pela busca. O mural mostra a lista e a prévia lado a lado no desktop e abre cada ficha em uma página própria no celular. Space Grotesk e Manrope são servidas localmente com Fontsource. O tema segue a preferência do sistema.

| Token | Uso | Claro | Escuro |
| --- | --- | --- | --- |
| `papel` | Fundo da página | `#f5f6fb` | `#14172a` |
| `superficie` | Formulários e painéis | `#ffffff` | `#1c213a` |
| `tinta` | Texto principal | `#161a32` | `#f4f5ff` |
| `suave` | Texto de apoio | `#4d5571` | `#c1c7df` |
| `linha` | Divisores | `#d2d6e5` | `#454d6d` |
| `campo` | Borda de controles | `#757d99` | `#8994b8` |
| `marca` | Ações principais e foco | `#3438ad` | `#bec5ff` |
| `sobre-marca` | Texto sobre a cor da marca | `#ffffff` | `#18204d` |
| `destaque` | Ação em superfície de destaque | `#d5f879` | `#d5f879` |
| `sobre-destaque` | Texto sobre o destaque | `#20253a` | `#20253a` |
| `sucesso` | Texto de confirmação | `#24543a` | `#d0e8c4` |
| `fundo-sucesso` | Superfície de confirmação | `#dce9d7` | `#304b39` |
| `perigo` | Erros e arquivamento | `#992f24` | `#ffb5aa` |
| `fundo-perigo` | Superfície de erro | `#f8e1db` | `#522f2a` |
| `hero` | Fundo dos cabeçalhos de destaque | `#20248c` | `#20248c` |
| `sobre-hero` | Texto principal sobre o destaque | `#ffffff` | `#ffffff` |
| `suave-hero` | Texto de apoio sobre o destaque | `#e3e5ff` | `#e3e5ff` |
| `hero-foto` | Fundo da fotografia enquanto carrega | `#b2c9ca` | `#b2c9ca` |

`Botao`, `Campo`, `CampoLongo` e `Selecao` ficam em `components/ui`. Os estados usam os próprios atributos de acessibilidade. Para revisar, navegue por Tab, troque as abas de uma empresa com as setas e envie formulários incompletos para conferir a descrição dos erros.

O painel de filtros adapta o [Sheet do shadcn/ui](https://ui.shadcn.com/docs/components/radix/sheet) aos tokens do projeto, com foco contido, fechamento por Escape e retorno ao gatilho. A fotografia da capa foi gerada para o projeto e é usada como ilustração.

O `MenuLink` acende a **seção inteira**: "Vagas" continua marcado em `/vagas/1` e `/vagas/nova`, porque a pessoa ainda está navegando pelas vagas. A home é tratada à parte, com comparação exata: como todo caminho começa com `/`, ela ficaria acesa em todas as páginas.

## Notas da frente 2 · Empresa

| Componente de cliente | Por que precisa do navegador |
| --- | --- |
| `MenuLink` | lê a rota atual com `usePathname` para marcar o link ativo |
| `AbasDaEmpresa` | tem `onClick` e guarda qual aba a pessoa escolheu |
| `FormularioEmpresa` | usa `useActionState` para mostrar os erros e o sucesso devolvidos pela Server Action |

As páginas `/empresas`, `/empresas/[slug]` e `/editar` continuam no servidor: elas buscam os dados e entregam por prop.

**O que decidimos não guardar em estado:** a aba guarda um texto só (`"sobre"` ou `"vagas"`), e não dois booleanos que poderiam ficar os dois verdadeiros. A contagem "Vagas (n)" sai de `vagas.length`, que a página manda por prop; número que dá para contar não vira estado.

**Edição do perfil:** o sucesso aparece na própria tela, sem `redirect`, porque a pessoa pode continuar editando. Salvar é um `PUT /empresas/{slug}`; depois, a ação avisa as etiquetas `empresas` e `vagas`, porque a API troca o nome da empresa dentro das vagas dela, e o mural precisa mostrar o nome novo. Até a aula 08 havia duas fontes de empresa e a regra "o banco vence"; ela saiu na aula 09 junto com o `upsert`, porque agora só existe a API.

## Notas da frente 3 · Pessoa e candidatura

| Componente de cliente | Por que precisa do navegador |
| --- | --- |
| `FormularioDeCandidatura` | usa `useActionState` para receber erros e sucesso da Server Action e o botão de correção precisa de interação no navegador |
| `BotaoDeEnviar` | usa `useFormStatus` para desabilitar o envio e trocar o texto enquanto o formulário está pendente |
| `BotaoDeApagar` | pergunta com `confirm` antes de apagar a vaga, a conta ou a candidatura |
| `app/vagas/[id]/error.tsx` | o botão de nova tentativa chama `reset()` para renderizar novamente o trecho que falhou |

`notFound()` é usado quando a vaga procurada não existe. Repetir a mesma busca não resolveria. Já `error.tsx` trata uma falha inesperada, como a API fora do ar, então faz sentido oferecer uma nova tentativa.

As habilidades usam checkboxes com o mesmo `name="habilidades"`. A Server Action recebe a lista com `FormData.getAll("habilidades")`. Escolhemos isso em vez de manter chips em `useState` porque o formulário continua enviando sem JavaScript e não precisa de um campo escondido sincronizado pelo navegador.

Com o JavaScript desligado, o envio do formulário, a validação no servidor e o registro da candidatura continuam funcionando. O texto `Enviando…` não aparece durante a espera, e o botão `Corrigir alguma coisa` da tela de sucesso precisa do JavaScript para voltar ao formulário sem outra navegação. Desde a aula 09, uma candidatura repetida na mesma vaga é recusada pela API ("Esse e-mail já se candidatou a esta vaga.").
