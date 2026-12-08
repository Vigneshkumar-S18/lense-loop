# Testing & Verification Plan (`TESTING.md`)

## Phase 1 (UI Prototype)
- TypeScript compilation (`npx tsc --noEmit`)
- Production bundle build (`npm run build`)
- Visual & interactive verification in browser across desktop and mobile viewports:
  - Customer journey: Home → Filter/Search → Product Detail → Variant selection → Cart → Multi-shop Checkout → Orders
  - Shop Owner journey: Dashboard KPIs → Product & Variant CRUD → Listing cap indicator (`active / 100`) → Order status update → Subscription & Featured toggle
  - Admin journey: Shop Verification Approve/Reject → Product Moderation → Plans & Payment Records → Audit Logs

## Phase 2–7 (Backend & End-to-End)
- **Unit & Service Tests (`pytest`)**: Entitlement cap (`100` active products), atomic stock decrement, price snapshot immutability.
- **RBAC Tests**: Shop A cannot edit Shop B's products/orders; customer cannot access admin/seller routes.
- **Webhook Security Tests**: Invalid payment signatures rejected; idempotent payment confirmation.
- **Concurrency Tests**: Parallel checkout on last-in-stock variant prevents overselling.
