# Architecture Overview

## Stage 1 status

Foundation UI with mocked data. No real Supabase, Prisma, Mercado Pago, or Resend yet.

## Layering

```
Presentation (app/, components/)
  → Application (modules/*/queries, commands, use cases)
    → Domain (entities, rules — expanded from Stage 2)
      → Infrastructure (repositories, external APIs)
```

### Rules

- React pages and components do not contain business rules.
- Route handlers will orchestrate use cases only (from Stage 2+).
- Prisma models are never returned to the UI; DTOs and mappers are mandatory.
- Money uses integer cents in Stage 1 helpers; Prisma `Decimal` from Stage 2.
- Dates stored in UTC; displayed in `America/Sao_Paulo`.

## Modules

| Module | Responsibility |
|--------|----------------|
| catalog | Services and categories |
| availability | Slots and schedules |
| bookings | Holds and bookings |
| payments | Pix and webhooks |
| customers | Customer profiles and history |
| notifications | Email and in-app alerts |
| reports | Dashboard and analytics |
| professionals | Multi-professional support |
| business | Units and settings |
| audit | Append-only audit logs |
| auth | Supabase Auth (admin) |

## Client booking flow (target)

1. Browse catalog → select service
2. Choose professional/date/slot
3. Submit customer data + consents
4. Create booking hold (15 min)
5. Create Pix charge (50% deposit)
6. Webhook confirms payment
7. Booking confirmed + notifications

## Next stage

Stage 2: Supabase + Prisma schema, migrations, seed, and initial RLS.
