# Frontend Agent Instructions (`frontend/AGENTS.md`)

## Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS** for styling (deep indigo/violet `#1E123B`–`#5B32B4`, warm amber CTA `#FF981A`, clean card surfaces `#FFFFFF` / `#F8F9FC`)
- **Lucide React** for crisp iconography
- **React Router** for multi-surface routing (`/`, `/shop`, `/product/:id`, `/shops`, `/cart`, `/checkout`, `/orders`, `/account`, `/auth`, `/seller/*`, `/admin/*`)

## Folder Responsibilities
- `src/app/` — Router, layout shell, global state/context providers
- `src/pages/` — Route-level screens for Customer, Shop Owner, and Admin interfaces
- `src/components/` — Reusable UI primitives (`Button`, `Badge`, `Modal`, `EyewearIllustration`, `ProductCard`, `Navbar`, `Footer`)
- `src/features/` — Domain-specific state and modular widgets (`cart`, `catalog`, `seller`, `admin`, `auth`)
- `src/services/` — Typed API service adapters (seeded mock data in Phase 1 UI; FastAPI HTTP clients in Phase 2+)
- `src/types/` — Shared TypeScript interfaces aligned with backend Pydantic schemas

## Rules
- Never hardcode business entitlements (`100` listings, `₹299`) as magic constants scattered in JSX; read them from typed `Plan` objects.
- Always group checkout items by `shopId` so multi-shop fulfilment boundaries are explicit.
- Keep `Sponsored` / `Featured` labels clearly visible on promoted listings.
- Treat prescription fields as sensitive (UI privacy badge + minimal collection).
- Preserve responsive layouts across desktop (`webmodel.png`) and mobile (`phonemodel.png`).
