# NextUp

Sistema de fila virtual para o atendimento de cargas de caminhões. O fornecedor escaneia um QR code, informa o nome e entra na fila. Os conferentes autorizados acompanham a fila pelo celular, chamam os fornecedores e finalizam os atendimentos, ganhando XP a cada conferência.

## Funcionalidades

- Entrada na fila pública via QR code, sem cadastro
- Fila única, em ordem de chegada, atualizada automaticamente
- Painel dos conferentes com login individual
- Chamar qualquer fornecedor da fila e finalizar o atendimento
- XP, nível e ranking entre os conferentes
- Página para gerar e imprimir o QR code

## Arquitetura

O projeto é dividido em duas aplicações no mesmo repositório: `backend` (API REST) e `frontend` (interface web).

**Backend:** Node.js, Fastify, TypeScript, Prisma e PostgreSQL, com autenticação JWT. Segue uma arquitetura em camadas, com dependência em um único sentido:

```
routes → controllers → services → repositories
```

| Camada | Responsabilidade |
|---|---|
| `routes` | Registra os endpoints e aplica a autenticação |
| `controllers` | Lê a requisição, chama o service e monta a resposta |
| `services` | Regras de negócio, sem conhecer HTTP nem banco |
| `repositories` | Queries do Prisma, sem regra de negócio |

**Frontend:** React, TypeScript, Vite, React Router, TanStack Query e Tailwind CSS. A fila é atualizada por polling a cada 4 segundos.

## Rotas da API

| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | `/login` | público | Autentica o conferente e retorna o token |
| POST | `/entries` | público | Entra na fila (`{ "fornecedor": "..." }`) |
| GET | `/entries` | autenticado | Lista a fila ativa em ordem de chegada |
| PATCH | `/entries/:id/call` | autenticado | Chama o fornecedor |
| PATCH | `/entries/:id/finish` | autenticado | Finaliza o atendimento e soma XP |
| GET | `/users/me` | autenticado | Nome, XP e nível do conferente logado |
| GET | `/users/ranking` | autenticado | Ranking dos conferentes por XP |
| GET | `/health` | público | Verificação de funcionamento |

## Autor

Murilo Pava

- LinkedIn: [linkedin.com/in/murilopava](https://linkedin.com/in/murilopava)
- GitHub: [github.com/murilopava](https://github.com/murilopava)
