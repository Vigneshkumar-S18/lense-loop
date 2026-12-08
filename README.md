# LensLoop — Multi-Vendor Eyewear Marketplace

> **See Better. Spend Smarter.**  
> An affordable multi-vendor eyewear marketplace connecting Indian customers with independent optical retailers.

## Overview

LensLoop provides three core interfaces inside a modular monolith architecture:
1. **Customer Website** — Discover, compare, filter, and purchase eyewear from verified independent optical shops.
2. **Shop Owner Dashboard** — Affordable SaaS storefront (`₹299/month` starter plan up to 100 active listings, optional `+₹100/month` featured visibility) with product/variant CRUD, stock control, order fulfilment, and analytics.
3. **Admin Dashboard** — Shop verification, product moderation, subscription & payment oversight, complaints, and audit logs.

## Repository Structure

```text
lens_startup/
├── frontend/                  # React + TypeScript + Vite + Tailwind CSS
│   ├── AGENTS.md
│   └── src/
│       ├── app/               # Routing, providers, layout shell
│       ├── pages/             # Customer, Shop Owner, and Admin route screens
│       ├── components/        # Reusable UI and layout primitives
│       ├── features/          # Domain UI & state (auth, products, cart, checkout, orders, seller, admin)
│       ├── services/          # API clients & typed mock/live adapters
│       ├── hooks/
│       ├── types/
│       └── utils/
├── backend/                   # FastAPI + Python modular monolith (Phase 2+)
│   ├── AGENTS.md
│   └── app/
│       ├── api/               # Thin route handlers
│       ├── core/              # Config, security, RBAC dependencies
│       ├── models/            # SQLAlchemy / DB models
│       ├── schemas/           # Pydantic API contracts
│       ├── services/          # Business logic & entitlement enforcement
│       ├── repositories/      # Data access layer
│       └── db/                # Session & migrations
├── database/                  # SQL schema, migrations, and seed data
├── docs/                      # Architecture, TODO roadmap, decisions, testing
├── AGENTS.md                  # Global agent rules and architecture invariants
├── CHANGELOG.md
├── .env.example
└── .gitignore
```

## Development Phases

See [docs/TODO.md](docs/TODO.md) for the phased roadmap and user review checkpoints:
- **Phase 0**: Repository, Documentation, Architecture & TODO Roadmap
- **Phase 1**: Complete Interactive UI Prototype (Customer, Shop Owner, Admin) — *Current UI Checkpoint*
- **Phase 2**: Backend Foundation, Database Schema & Auth/RBAC
- **Phase 3**: Seller Onboarding, Verification & Subscription Entitlements
- **Phase 4**: Catalogue, Variants, Images & Stock Management
- **Phase 5**: Customer Discovery, Search, Filters & Product Details
- **Phase 6**: Cart, Multi-Shop Checkout, Payments & Order Fulfilment
- **Phase 7**: Admin Operations, Analytics, Testing & Deployment Readiness

## Quick Start (Frontend UI)

```bash
cd frontend
npm install
npm run dev
```
