# STARCONNECT SALES AI (MVP)

Monorepo SaaS para vendas Starlink, CRM, WhatsApp e módulos de IA com compliance e aprovação humana.

## Estrutura
- `apps/web`: Next.js (site público + admin)
- `apps/api`: Fastify API (auth, leads, produtos, webhooks, IA)
- `packages/database`: Prisma seed
- `packages/ui`: tokens básicos de UI
- `packages/config`: config central
- `prisma/schema.prisma`: schema PostgreSQL principal

## Requisitos
- Node 20+
- Docker + Docker Compose

## Setup
1. Copie `.env.example` para `.env` e ajuste secrets.
2. Suba dependências:
   ```bash
   docker compose up -d postgres redis
   ```
3. Instale dependências:
   ```bash
   npm install
   ```
4. Rode migração e seed (após gerar client):
   ```bash
   npx prisma generate
   npm run seed
   ```
5. Rode API e Web:
   ```bash
   npm run dev:api
   npm run dev:web
   ```

## Rotas iniciais da API
- `GET /api/health`
- `POST /api/auth/login`
- `GET/POST /api/products`
- `GET/POST /api/leads`
- `POST /api/webhooks/whatsapp`
- `POST /api/ai/proposal-draft`
- `POST /api/ai/content-draft`

## Compliance implementado no MVP
- Estrutura de entidades para autorização/revenda, auditoria e configurações.
- Fluxo de IA com `requiresHumanApproval=true` para proposta.
- Não declarar revenda oficial sem flag de autorização no admin (regra em `packages/config`).

## Roadmap
Vide especificação completa (Fases 1-5) com evolução para CRM completo, financeiro, instalações, Meta Ads, RAG e multiempresa.
