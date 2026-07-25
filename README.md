# Sarah Lash — Agendamento de Extensão de Cílios

Aplicação web full-stack (Next.js App Router) para o estúdio **Sarah Lash**, com painel administrativo e fluxo de pagamento Pix.

> **Etapa 1 concluída:** fundação, identidade visual, layouts e páginas com dados mockados. Integrações reais (Supabase, Prisma, Mercado Pago, Resend) virão nas próximas etapas.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn/ui + Lucide
- TanStack Query + React Hook Form + Zod
- date-fns / date-fns-tz
- (Próximas etapas) Supabase, Prisma, Mercado Pago, Resend, Vitest, Playwright, Vercel

## Como executar

```bash
cd cilios_agendamento-front
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts principais

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Ambiente de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint com correção automática |
| `npm run format` | Prettier |

Scripts `db:*` e `test*` estão reservados para as etapas seguintes.

## Rotas úteis

### Público

- `/` — Home
- `/servicos` — Catálogo
- `/agendar` — Fluxo de agendamento
- `/pagamento/[bookingCode]` — Pix (mock)
- `/confirmacao/[bookingCode]` — Confirmação
- `/consultar-agendamento` — Consulta por código
- `/admin/login` — Login administrativo (mock)

### Admin (mock)

- Qualquer e-mail válido + senha com 4+ caracteres → `/admin/dashboard`
- Agenda, clientes, serviços, pagamentos, relatórios etc.

## Identidade visual

- Preto `#141414` · Marfim `#F8F4EE` · Dourado `#B89A68` · Nude `#D7B8AC`
- Tipografia: Cormorant Garamond (títulos) + DM Sans (corpo)

## Arquitetura

Veja [docs/architecture/overview.md](docs/architecture/overview.md).

## Variáveis de ambiente

Copie `.env.example` para `.env.local`. Na Etapa 1 nenhuma chave é obrigatória.

## Próxima etapa (Etapa 2)

- Configurar Supabase + Prisma
- Schema completo, enums, índices e constraints
- Seed com dados fictícios
- RLS inicial
- Documentação de banco e segurança
