# Root Agent Instructions (`AGENTS.md`)

This repository follows the **LensLoop Master Product & Technical Blueprint** and the phased engineering discipline defined in `methodtobuild.txt`.

## Core Architectural Principles

1. **Modular Monolith**: Single backend (`FastAPI + Python`) and single frontend (`React + TypeScript + Vite`) with clean domain separation (`auth`, `store`, `product`, `order`, `subscription`, `admin`). Do not introduce microservices.
2. **Authoritative Source of Truth**: Users, shops, products, variants, orders, payments, and entitlements are persisted once in PostgreSQL (Supabase-ready). Never duplicate auth systems or hardcode plan limits (`₹299`, `100` active products) across the UI — always resolve entitlements from backend/domain config.
3. **Zero Trust on Client State**: Never trust browser-supplied `shop_id`, `role`, `price`, `stock`, or payment status. All pricing, stock decrements, role checks, and webhook verifications happen server-side in Phase 2+.
4. **MVP Discipline**: Focus on the core e-commerce marketplace first. **Deferred from MVP**: pre-owned/resale marketplace, AI product recommendations, face-shape guidance, virtual try-on, and native mobile apps.
5. **Vertical Slice & Checkpoints**: Work one phase/feature at a time, maintain `docs/TODO.md` and `CHANGELOG.md`, and pause at phase checkpoints for user verification.

## Documentation Files

- `README.md` — Project overview and setup
- `docs/ARCHITECTURE.md` — System communication, data flow, and ER model
- `docs/TODO.md` — Phased roadmap and active checklist
- `docs/DECISIONS.md` — Architectural & product decision log
- `docs/TESTING.md` — Verification strategy and test plan
- `CHANGELOG.md` — Milestone tracking
