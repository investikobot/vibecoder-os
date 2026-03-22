# VibeCoder OS v1

Webový systém, který uživatele naučí moderně tvořit aplikace s pomocí AI.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS + shadcn/ui
- Supabase (Auth + Postgres + RLS)
- Vercel

## Instalace

```bash
npm install
cp .env.local.example .env.local
# Vyplň Supabase credentials v .env.local
npm run dev
```

## Env proměnné

| Proměnná | Popis |
|----------|-------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL tvého Supabase projektu |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Publishable key (sb_publishable_...) |

## Databáze

Spusť `supabase/migration.sql` v Supabase SQL Editoru.

## Deploy

Propoj GitHub repo s Vercel, nastav env proměnné, deploy.
