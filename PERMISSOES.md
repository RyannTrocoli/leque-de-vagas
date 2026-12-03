# Permissões da aula 07

| Ação | Quem pode |
| --- | --- |
| Ler mural, detalhes e empresas | Qualquer pessoa |
| Publicar vaga | Conta de empresa. O vínculo com a empresa e o autor vêm da sessão. |
| Editar perfil de empresa | Conta vinculada à empresa do perfil. |
| Candidatar-se | Conta de candidata. Nome e e-mail vêm da conta. |
| Arquivar vaga | Conta de empresa que publicou a vaga. |
| Criar conta | Visitante sem sessão. O cadastro cria somente contas de candidata. |

As vagas anteriores à aula 07 e as vagas do JSON não têm autor. Continuam públicas quando ativas e ninguém pode arquivá-las pelo painel. As candidaturas anteriores à aula 07 contam nas vagas, mas não são atribuídas a uma conta pelo e-mail.

O proxy redireciona visitantes de páginas privadas para o login. Cada Server Action consulta a conta atual e aplica a regra de acesso no servidor. As páginas públicas preservam a geração estática.
