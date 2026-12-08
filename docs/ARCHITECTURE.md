# LensLoop System Architecture

## 1. High-Level Modular Monolith

LensLoop uses a modular monolith architecture separating three client interfaces over a unified FastAPI backend, relational PostgreSQL database, object storage, and payment gateway.

```mermaid
flowchart TD
    subgraph Clients["Frontend Interfaces (React + TypeScript + Vite)"]
        CW["Customer Website"]
        SD["Shop Owner Dashboard"]
        AD["Admin Dashboard"]
    end

    subgraph API["FastAPI Modular Monolith"]
        AUTH["Auth & RBAC Module"]
        STORE["Store & Verification Module"]
        PROD["Product, Variants & Stock Module"]
        ORDER["Cart, Checkout & Order Module"]
        SUB["Subscription & Entitlements Module"]
        ADMIN["Moderation & Audit Module"]
    end

    subgraph Infra["Data & External Services"]
        DB[("PostgreSQL / Supabase DB")]
        STOR["Object Storage (Product Images)"]
        PAY["Payment Gateway (Razorpay / Cashfree)"]
    end

    CW --> API
    SD --> API
    AD --> API

    AUTH --> DB
    STORE --> DB
    PROD --> DB
    PROD --> STOR
    ORDER --> DB
    ORDER --> PAY
    SUB --> DB
    SUB --> PAY
    ADMIN --> DB
```

## 2. Core Data Entities & Relationships

- **Users & Roles**: `users` (`customer`, `shop_owner`, `admin`), `addresses`, `wishlists`, `reviews`
- **Sellers & Monetization**: `shops` (verification status), `plans` (DB-driven `monthly_price`, `active_product_limit`), `subscriptions`, `shop_addons` (`featured_visibility`), `payments`
- **Catalogue**: `products` (shape, material, lens compatibility, status `draft|published|archived`), `product_images`, `product_variants` (SKU, colour, dimensions `48/50/52/54`, price, stock)
- **Commerce**: `carts`, `cart_items`, `orders` (grouped per seller fulfilment), `order_items` (immutable price snapshot at checkout), `payments`
- **Governance**: `complaints`, `audit_logs`

## 3. Critical Flows

1. **Shop Entitlement Enforcement**: Shop cannot publish > `plan.active_product_limit` (`100`) active products; archived/draft products do not consume slots; shop must be `verified` AND have an `active` subscription to appear publicly.
2. **Multi-Shop Checkout**: Cart items from multiple shops split into seller-level fulfilment groups with immutable `order_items` price snapshots and transactional stock updates.
3. **Payment Verification**: Frontend success callback only polls/redirects; server-side webhook verification transitions `payments.status` and activates `subscriptions` or `orders`.
