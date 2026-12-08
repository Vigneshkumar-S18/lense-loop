# Backend Agent Instructions (`backend/AGENTS.md`)

## Stack
- **Python 3.10+ + FastAPI**
- **SQLAlchemy 2.x + Alembic** (PostgreSQL / Supabase PostgreSQL target)
- **Pydantic v2** for strict request/response schemas
- **Pytest + HTTPX** for API, RBAC, entitlement, and concurrency tests

## Layer Responsibilities
- `app/api/` — Thin FastAPI route handlers; validate input via schemas, inject auth/RBAC dependencies, delegate to services.
- `app/core/` — Configuration, JWT verification (Supabase Auth compatible), RBAC dependencies (`require_customer`, `require_shop_owner`, `require_admin`).
- `app/models/` — SQLAlchemy ORM models matching ER diagram (`users`, `shops`, `plans`, `subscriptions`, `shop_addons`, `products`, `product_images`, `product_variants`, `carts`, `cart_items`, `addresses`, `reviews`, `orders`, `order_items`, `payments`, `wishlists`, `audit_logs`).
- `app/schemas/` — Request/response DTOs.
- `app/services/` — Business rules: 100-active-listing entitlement enforcement, atomic stock decrement, seller-grouped order creation, webhook signature verification.
- `app/repositories/` — Pure database query/persistence helpers.

## Security Rules
- Derive `shop_id` from the authenticated shop owner's verified shop record, never from request body.
- Use DB transactions for order creation + inventory deduction.
- Only server-verified webhook signatures may mark a `payments` row as `paid`.
