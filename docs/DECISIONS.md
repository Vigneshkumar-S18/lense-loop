# Architectural & Product Decisions (`DECISIONS.md`)

| ID | Decision | Rationale | Source |
|---|---|---|---|
| ADR-001 | Build UI first in Phase 1 with typed mock data adapters | Enables early user visual validation against `webmodel.png` and `phonemodel.png` before backend wiring | User request + `methodtobuild.txt` |
| ADR-002 | Modular monolith (`React + TypeScript + Vite` & `FastAPI + Python`) | Minimizes early operational complexity while keeping clean domain boundaries | Blueprint §09 |
| ADR-003 | Exclude resale, AI recommendations, face-shape, and virtual try-on from MVP | Focus on reliable multi-vendor eyewear e-commerce first; defer speculative features to post-MVP | Blueprint §02, §13 |
| ADR-004 | Store subscription plans (`₹299/mo`, `100` active products, `+₹100/mo` featured) in DB | Avoids hardcoded pricing/limits in frontend and enables server-side entitlement checks | Blueprint §12 |
| ADR-005 | Group checkout orders per seller (`order_items` grouped by `shop_id`) | Ensures independent optical shops can confirm and fulfil their own items independently | Blueprint §10 |
| ADR-006 | Clear `Sponsored` badge on promoted listings | Preserves buyer trust when shops use the `+₹100/month` featured visibility add-on | Blueprint §07 |
