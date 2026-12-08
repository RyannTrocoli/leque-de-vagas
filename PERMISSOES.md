# Permissões (aulas 07 a 10)

As regras moram num arquivo só, o `lib/permissoes.ts`. A página usa a regra para decidir o que mostrar; a Server Action usa a mesma função para decidir se faz. A API do Leque de Vagas não tem login e aceita o pedido de quem souber o endereço da equipe: se a ação não conferir, a regra não existe.

| Ação | Quem pode | Função |
| --- | --- | --- |
| Ler mural, detalhes e empresas | Qualquer pessoa | — |
| Criar conta | Visitante sem sessão. O cadastro cria somente contas de candidata: o papel não vai para a API. | — |
| Publicar vaga | Conta de empresa. A empresa e o autor vêm da sessão. | `podePublicar` |
| Editar perfil de empresa | Conta vinculada à empresa do perfil. O slug chega pelo `.bind`. | `podeEditarEmpresa` |
| Candidatar-se | Conta de candidata. Nome e e-mail vêm da conta. | `podeCandidatar` |
| Arquivar e desarquivar vaga | Conta de empresa que publicou a vaga. | `podeArquivar` |
| Editar e apagar vaga (aula 10) | A mesma regra do arquivar: quem publicou. | `podeEditarVaga` |
| Desistir de uma candidatura (aula 10) | Só a pessoa que se candidatou. | `podeDesistir` |
| Apagar a conta (aula 10) | Só a própria conta, a de quem está na sessão. Quem publicou vaga recebe 409 da API. | — |

**Os ids que vêm da tela não decidem nada.** O arquivar e o desarquivar recebem o id num campo escondido, que dá para trocar no DevTools; o editar, o apagar e o desistir recebem o id pelo `.bind`. Em todos os casos a ação busca o registro na API e pergunta a regra com o autor (`autorId`) ou a pessoa (`pessoaId`) que a API devolveu. Apagar a conta nem recebe id: usa o `quem.id` da sessão.

**Apagar pergunta antes.** O `BotaoDeApagar` chama o `confirm` do navegador, mas isso é só conveniência: quem pula o `confirm` pelo DevTools ainda passa pela tranca da ação.

As vagas da equipe importadas sem conta de empresa (Nexo Dados, Ponte Digital, Orbit Mobile e Farol QA) não têm autor: continuam públicas, e ninguém pode editá-las, arquivá-las ou apagá-las pelo painel.

O proxy redireciona visitantes de páginas privadas (`/painel`, `/vagas/nova`, `/vagas/[id]/editar`, `/empresas/[slug]/editar`) para o login. As páginas públicas preservam a geração estática.
