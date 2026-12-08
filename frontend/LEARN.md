# 🧭 Learn aaramba

You scaffolded **Business site** with 6 feature add-ons:
`content` · `search` · `email` · `notify` · `realtime` · `ui`.

Work through the checklist below — each item is a real next step.

## Content / blog `(content)`

A markdown content section (/updates) for any template — plus an RSS feed and an llms.txt. Drop in .md files, get pages.

- [ ] Add markdown files to content/updates/ — each becomes a page at /updates/<name>.
- [ ] Run `npm run dev` and open http://localhost:3000/updates, /feed.xml and /llms.txt.
- [ ] Set NEXT_PUBLIC_SITE_URL in .env so the feed and llms.txt links are absolute.

Learn more → https://developer.lacspace.com/packages/markdown

## Search `(search)`

Instant, keyless full-text search (BM25) over your markdown content — a search box + /search page + API route. No key, no service.

- [ ] Add markdown to content/ (e.g. the `content` add-on's content/updates/) — search indexes it automatically.
- [ ] Run `npm run dev` and open http://localhost:3000/search, or drop <Search /> into your header.
- [ ] Want semantic search? Upgrade to @lacspace/embeddings + @lacspace/vector (keyless-local via Ollama).

Learn more → https://developer.lacspace.com/packages/rerank

## Email `(email)`

Transactional email — a ready mail service (@lacspace/mailer) with beautiful templates + address validation. Logs to the console until you add SMTP. Full-stack.

- [ ] Sign in, then open http://localhost:3000/email-test and send yourself a sample email.
- [ ] With no SMTP_* set, the email is printed to the API console (dev). Set SMTP_* in .env to send for real.
- [ ] Reuse the helpers in backend/src/mail/mailer.ts: sendWelcome / sendVerify / sendReset.

Learn more → https://developer.lacspace.com/packages/mailer

## Toast notifications `(notify)`

Beautiful in-app toast notifications (@lacspace/notify) — a <Toaster/> plus success/error/promise toasts, accessible and zero-config. Frontend, any template.

- [ ] Render <Toaster/> once in app/layout.tsx: import { Toaster } from '@/components/toaster'.
- [ ] Then call toast.success('Saved!') (or .error/.info/.promise) from any client component.
- [ ] See it live at http://localhost:3000/notify-demo.

Learn more → https://developer.lacspace.com/packages/notify

## Real-time (SSE) `(realtime)`

Live server-to-browser updates over Server-Sent Events (@lacspace/sse) — a channel hub + a /live stream + a React useSSE feed. No WebSocket server. Full-stack.

- [ ] Open http://localhost:3000/live in two tabs; click 'Broadcast' in one — the other updates instantly.
- [ ] Push from anywhere on the server: hub.broadcast({ event: 'message', data }) in src/routes/live.ts.
- [ ] SSE auto-reconnects and needs no WebSocket server — great for notifications and live feeds.

Learn more → https://developer.lacspace.com/packages/sse

## UI components `(ui)`

The @lacspace/components library wired into this template — 96 accessible components, a theme bridge so they inherit your accent and dark mode, and a working settings page. Frontend, any template.

- [ ] Run `npm run dev` and open http://localhost:3000/ui — a real form, a confirm dialog and toasts, already themed.
- [ ] Use the kit anywhere: import "@lacspace/components/styles.css" and "./lacspace-ui.css" in app/layout.tsx, then wrap <body> with <UIProvider> from @/components/ui-provider.
- [ ] Rebrand everything from app/lacspace-ui.css — it maps this template's accent, radius and font onto the kit's --lac-* variables, so dark mode follows your theme toggle.

Learn more → https://developer.lacspace.com/components

---

Every add-on is built from zero-dependency `@lacspace/*` packages. Browse them all → https://lacspace.com/packages
