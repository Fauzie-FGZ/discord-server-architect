# Discord Server Architect

## Persiapan (Node 22)
1. Di Discord Developer Portal, buat aplikasi, salin token bot, lalu undang bot (scope `bot`, izin Manage Roles dan Manage Channels).
2. `corepack enable && pnpm install`
3. Salin `.env.example` menjadi `.env` dan isi token. Jangan commit `.env`.
4. `pnpm servers` membuat `servers.json`.
5. `pnpm dev`, buka http://localhost:3000, muat `servers.json`.

## Publikasi
Push ke branch `main`, lalu di Settings > Pages pilih Source: GitHub Actions.

## Fase 1: selesai
Monorepo, daftar server lewat bot, dashboard statis, workflow Pages.

## Keterbatasan
Belum ada Visual Builder, template, atau deployment. Tanpa login OAuth2 dan database (opsi statis).
