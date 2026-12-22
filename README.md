# NAVBATGO

**Navbat kutmang — vaqtingizni qadrlang!**

Next-generation Smart Queue Management & Appointment Booking Platform for Uzbekistan (and international expansion).

## Features (Phase 1–2 foundation)

- ✅ Premium SaaS UI with Light / Dark mode
- ✅ Uzbek / Russian / English i18n
- ✅ Responsive design (mobile-first)
- ✅ Public homepage with real mock stats & featured organizations
- ✅ Organization directory with search & filters
- ✅ Organization detail pages (branches, services)
- ✅ Multi-step booking wizard (no registration required)
- ✅ Digital ticket + tracking token generation
- ✅ My Queue tracking page
- ✅ How it works & Help pages
- ✅ Supabase-ready schema with atomic queue numbers
- ✅ Multi-tenant architecture foundation

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + custom design system
- Framer Motion (animations)
- i18next (uz / ru / en)
- React Router
- Lucide icons
- Supabase (PostgreSQL + Realtime) — ready to connect
- Zod + React Hook Form (forms ready)

## Quick Start

```bash
# Install
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open http://localhost:5173

## Supabase Setup

1. Create a project at https://supabase.com
2. Run `supabase/schema.sql` in the SQL Editor
3. Copy `.env.example` → `.env` and fill in keys:
   ```
   VITE_SUPABASE_URL=...
   VITE_SUPABASE_ANON_KEY=...
   ```
4. Replace mock data in `src/data/mock.ts` with real Supabase queries

## Project Structure

```
src/
  components/
    layout/     # Header, Footer, Layout
    ui/         # Button, Card, Input, Badge
    home/       # (expandable)
  pages/        # Route pages
  hooks/        # useTheme
  i18n/         # uz.json, ru.json, en.json
  lib/          # utils, supabase client
  types/        # TypeScript types
  data/         # Mock data (replace with API)
supabase/
  schema.sql    # Full database schema
```

## Roadmap (remaining phases)

- Phase 3: Real-time queue via Supabase Realtime, QR check-in, PDF tickets
- Phase 4: Staff dashboard, Organization admin, Super admin
- Phase 5: Notifications (Telegram/SMS), Analytics, Maps (Leaflet), Reviews
- Phase 6: Security hardening, performance, E2E tests

## Brand

- Primary: Professional blue
- Secondary: Turquoise / cyan
- Slogan: *Navbat kutmang — vaqtingizni qadrlang!*

## License

Private / proprietary for pilot deployment in Uzbekistan.
