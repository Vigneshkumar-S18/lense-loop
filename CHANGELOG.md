# Changelog

## [0.2.0] — Phase 1: Interactive Multi-Interface UI Prototype
- Built React + TypeScript + Vite + Tailwind CSS UI matching `webmodel.png`, `phonemodel.png`, and the Blueprint.
- Implemented Customer Storefront (`/`, `/shop`, `/product/:id`, `/shops`, `/cart`, `/checkout`, `/orders`, `/account`, `/auth`).
- Implemented Shop Owner Dashboard (`/seller`) with KPIs, active listing cap meter, product/variant CRUD, order fulfilment, and subscription/featured add-on controls.
- Implemented Admin Dashboard (`/admin`) with shop verification, product moderation, DB plan/payment ledger, complaints, and audit logs.

## [0.1.0] — Phase 0: Repository & Documentation Setup
- Created monorepo structure (`frontend/`, `backend/`, `database/`, `docs/`).
- Added global and module-level `AGENTS.md` instructions.
- Documented system architecture, phased TODO roadmap, ADRs, and testing strategy.
