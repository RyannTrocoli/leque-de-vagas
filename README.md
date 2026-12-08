# leque-de-vagas

- **Os dados:** a [API do Leque de Vagas](https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/docs), na gaveta da equipe **`leque-de-vagas`**: `https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas`. Desde a aula 09, as vagas, as empresas, as contas e as candidaturas moram lá. O localhost de cada pessoa e o site publicado leem e gravam o mesmo dado.

## Como rodar

Requisito: Node.js 20.9 ou mais recente.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Preencha o `AUTH_SECRET` do `.env.local` com `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`. O banco local não é mais necessário: os dados vêm da API.

Para entrar, use as contas de exemplo da API (senha `leque1234`): Ana (`ana@exemplo.com`, Aurora Tech) e Bruno (`bruno@exemplo.com`, Nuvem Rosa) publicam vagas; Carla (`carla@exemplo.com`) é candidata. Ou crie uma conta em `/cadastro`. Consulte [as regras de acesso](PERMISSOES.md).

## Equipe e frentes

A equipe tem três pessoas. Combinado com a professora, a frente 4 é rotativa e, neste ciclo, está com o Ryann.

| Frente | Responsável | Branch |
| --- | --- | --- |
| Base do projeto + 2 · Empresa | Adryano | `adryano-frente-2` |
| 1 · Vaga | Ryann | `ryann-frente-1` |
| 3 · Pessoa e candidatura | Gabriel | `gabriel-frente-3` |
| 4 · Busca e números (rotativa) | Ryann | `rotativa-frente4` |

## Frentes de Ryann

| Frente | Responsabilidade |
| --- | --- |
| 1 | Vagas, publicação e contrato de dados |
| 4 | Busca, filtros, números e arquivamento |

| Rota | O que mostra |
| --- | --- |
| `/vagas` | Mural de vagas com filtros e números |
| `/vagas/[id]` | Detalhes de uma vaga |
| `/vagas/nova` | Formulário para publicar uma vaga |
| `/vagas/[id]/editar` | Editar e apagar a vaga, só para quem publicou (aula 10) |
| `/painel` | Empresa: suas vagas com Editar, Arquivar e Apagar, e as arquivadas com Desarquivar. Candidata: suas candidaturas com Desistir. Todos: apagar a própria conta |
| `/api/vagas` | Vagas ativas em JSON |
| `/` | Apresentação do produto |
| `/empresas` | Lista de empresas e quantas vagas cada uma tem |
| `/empresas/[slug]` | Perfil da empresa com as abas Sobre e Vagas |
| `/empresas/[slug]/editar` | Edição do perfil da empresa |
| `/api/empresas/[slug]` | Uma empresa em JSON (404 se não existir) |
| `/termos` | Termos de uso no route group `(institucional)` |
| `/privacidade` | Informações de privacidade no route group `(institucional)` |

## O estado do projeto

Desde a aula 09 as vagas vêm da API da equipe, lidas pelo `lib/api.ts` com `revalidate: 60` e a etiqueta `vagas`. Quem publica ou arquiva pelo site vê a mudança na hora, pelo `updateTag("vagas")` da Server Action; o que é gravado por fora do site (pela documentação da API ou pelo localhost de outra pessoa) leva até **60 segundos** para aparecer.

O arquivamento é um `PATCH` que marca `arquivada: true`: a vaga sai do mural e dos números, que a API conta no `GET /numeros`, e continua abrindo pelo endereço dela. Nada é apagado, e as candidaturas ficam.

Se a API sair do ar, o `ler()` lança o erro e o mural mostra o `app/vagas/error.tsx`, com o botão de tentar de novo, e não uma página em branco.

## Base do projeto

- Next.js 16 com App Router, TypeScript, ESLint e alias `@/*`. A aula 08 usa Tailwind CSS 4 com tokens em `app/globals.css`.
- `cacheComponents` fica desligado no `next.config.ts`. O projeto segue o modelo das aulas 04 a 06: `fetch` com `revalidate`, `generateStaticParams` e rotas estáticas (○/●) e dinâmicas (ƒ).
- Prisma fixado na versão 6, porque o `schema.prisma` usa `url = env("DATABASE_URL")`, formato que a versão 7 não aceita mais. Desde a aula 09 nenhuma página usa o Prisma; o pacote e a pasta `prisma/` saem na aula 11.
- Next.js fixado na **16.4.6**: o build da 16.4.1 parava com um aviso de segurança (as falhas publicadas atingem as versões 16.0.0 a 16.4.4). A 16.4.6 é um patch da mesma linha.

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

### Link ativo no menu

O `MenuLink` acende a **seção inteira**: "Vagas" continua marcado em `/vagas/1` e `/vagas/nova`, porque a pessoa ainda está navegando pelas vagas. A home é tratada à parte, com comparação exata: como todo caminho começa com `/`, ela ficaria acesa em todas as páginas.

## Frente 2 · Empresa

| Componente de cliente | Por que precisa do navegador |
| --- | --- |
| `MenuLink` | lê a rota atual com `usePathname` para marcar o link ativo |
| `AbasDaEmpresa` | tem `onClick` e guarda qual aba a pessoa escolheu |
| `FormularioEmpresa` | usa `useActionState` para mostrar os erros e o sucesso devolvidos pela Server Action |

As páginas `/empresas`, `/empresas/[slug]` e `/editar` continuam no servidor: elas buscam os dados e entregam por prop.

**O que decidimos não guardar em estado:** a aba guarda um texto só (`"sobre"` ou `"vagas"`), e não dois booleanos que poderiam ficar os dois verdadeiros. A contagem "Vagas (n)" sai de `vagas.length`, que a página manda por prop; número que dá para contar não vira estado.

**Dados das empresas:** desde a aula 09 vêm da API (`GET /empresas`), com a etiqueta `empresas`. Até a aula 08 eram duas fontes, o `dados/empresas.json` e o SQLite, com a regra "o banco vence"; a regra saiu junto com o `upsert`, porque agora só existe uma fonte. Detalhes no [`DADOS.md`](DADOS.md).

**Edição do perfil:**

- Sucesso aparece na própria tela, sem `redirect`, porque a pessoa pode continuar editando. Criar vaga redireciona porque ali a tarefa terminou.
- Salvar é um `PUT /empresas/{slug}` na API. Depois, a ação avisa duas etiquetas: `empresas` (a página da empresa) e `vagas`, porque a API troca o nome da empresa dentro das vagas dela, e o mural precisa mostrar o nome novo.
- O `slug` não é editável, porque é ele que liga a empresa às vagas (`empresaSlug`). Ele chega à ação pelo `.bind` da página, e não por um campo escondido: o navegador não tem o que trocar. Mesmo assim a ação confere, com o `podeEditarEmpresa`, se quem está na sessão fala por aquela empresa.
- O Zod confere o formulário antes, e a API confere de novo (nome de 2 a 80 caracteres, por exemplo). O que passa no Zod e a API recusa aparece embaixo do campo.

## Frente 3 · Pessoa e candidatura

| Componente de cliente | Por que precisa do navegador |
| --- | --- |
| `FormularioDeCandidatura` | usa `useActionState` para receber erros e sucesso da Server Action e o botão de correção precisa de interação no navegador |
| `BotaoDeEnviar` | usa `useFormStatus` para desabilitar o envio e trocar o texto enquanto o formulário está pendente |
| `app/vagas/[id]/error.tsx` | o botão de nova tentativa chama `reset()` para renderizar novamente o trecho que falhou |

`notFound()` é usado quando a vaga procurada não existe. Repetir a mesma busca não resolveria. Já `error.tsx` trata uma falha inesperada, como um problema temporário de rede, então faz sentido oferecer uma nova tentativa.

As habilidades usam checkboxes com o mesmo `name="habilidades"`. A Server Action recebe a lista com `FormData.getAll("habilidades")`. Escolhemos isso em vez de manter chips em `useState` porque o formulário continua enviando sem JavaScript e não precisa de um campo escondido sincronizado pelo navegador.

Com o JavaScript desligado, o envio do formulário, a validação no servidor e o registro da candidatura continuam funcionando. O texto `Enviando…` não aparece durante a espera, e o botão `Corrigir alguma coisa` da tela de sucesso precisa do JavaScript para voltar ao formulário sem outra navegação.

