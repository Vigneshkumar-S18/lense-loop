# LensLoop Development Roadmap (`TODO.md`)

> Every phase ends with a **User Review Checkpoint** before advancing to the next phase.

## Phase 0 — Repository, Docs & Architecture (Done)
- [x] Inspect product blueprint PDF (`LensLoop_Master_Product_and_Technical_Blueprint (1).pdf`) and UI mockups (`webmodel.png`, `phonemodel.png`)
- [x] Establish monorepo structure (`frontend/`, `backend/`, `database/`, `docs/`)
- [x] Write `README.md`, `AGENTS.md` (root, frontend, backend), `ARCHITECTURE.md`, `DECISIONS.md`, `TESTING.md`, `CHANGELOG.md`

## Phase 1 — Complete Interactive UI Prototype (Current Checkpoint)
- [x] **Design System & App Shell**: LensLoop branding, colour tokens (`#1E123B`–`#5B32B4`, `#FF981A`), responsive Customer Navbar + Mobile Bottom Nav, Role Switcher for testing Customer / Shop Owner / Admin UIs
- [x] **Customer Website UI**:
  - [x] Homepage (Hero, Trust Bar, Categories, Trending Frames, Value Picks, Featured Shops)
  - [x] Catalogue & Discovery (`/shop` with search, price/frame type/colour/material/brand filters, sorting)
  - [x] Product Detail (`/product/:id` with gallery, color swatches, frame dimensions `48/50/52/54`, lens compatibility, seller verification & warranty)
  - [x] Optical Shops Directory (`/shops` with Verified badges, ratings, locations)
  - [x] Cart & Multi-Shop Checkout (`/cart`, `/checkout` grouped by seller, address management, payment summary)
  - [x] Orders & Account (`/orders`, `/account` with wishlist, saved addresses, prescription privacy notice)
  - [x] Auth Screen (`/auth` Sign In + Create Account with Customer / Optical Shop / Admin role tabs)
- [x] **Shop Owner Dashboard UI (`/seller`)**:
  - [x] Metrics KPIs (`Active Listings / 100`, Views, Enquiries, Orders, Sales)
  - [x] Product & Variant CRUD modal/table (images, colour/SKU/dimension variants, stock, Publish/Archive)
  - [x] Order Fulfilment management (`Pending` → `Confirmed` → `Processing` → `Shipped` → `Delivered`)
  - [x] Subscription & Featured Visibility Add-on (`₹299/mo` Starter + `+₹100/mo` Featured)
- [x] **Admin Dashboard UI (`/admin`)**:
  - [x] Platform Overview & Customer Management
  - [x] Shop Verification Queue (Approve / Reject with notes)
  - [x] Product Moderation & Listing Quality Controls
  - [x] Subscription Plans, Payment Records & Featured Promotion Moderation
  - [x] Complaints / Refunds & Audit Logs
- [ ] **Checkpoint 1**: User reviews live UI in browser and approves layout, flows, and design before backend implementation.

## Phase 2 — Backend Foundation, Database Schema & Auth/RBAC
- [ ] FastAPI project setup (`backend/app/main.py`, config, CORS, healthcheck)
- [ ] SQLAlchemy models + migrations (`users`, `shops`, `plans`, `subscriptions`, `products`, `product_variants`, `orders`, `order_items`, `payments`, etc.)
- [ ] Seed script with initial plans (`Starter ₹299`, `Featured +₹100`) and sample verified shops/eyewear
- [ ] JWT Auth + RBAC (`customer`, `shop_owner`, `admin`) + password reset flow
- [ ] **Checkpoint 2**: API health, DB migrations, auth tests pass.

## Phase 3 — Seller Onboarding, Verification & Subscriptions
- [ ] Shop registration & business profile endpoints
- [ ] Admin shop verification workflow + audit logging
- [ ] Subscription selection, payment initiation, webhook verification, and active-listing entitlement service
- [ ] **Checkpoint 3**: Shop registers → Admin approves → Shop activates subscription.

## Phase 4 — Catalogue, Variants, Images & Stock
- [ ] Product CRUD + image upload validation (type/size/ownership)
- [ ] Variant management (SKU, colour, dimensions, stock)
- [ ] Server-side 100 active listing limit enforcement & admin moderation
- [ ] **Checkpoint 4**: Shop publishes products up to plan limit; frontend connected.

## Phase 5 — Customer Discovery, Search & Product Details
- [ ] Public catalogue API (only verified + active-subscription shops + published products)
- [ ] Multi-facet search & filtering + product detail endpoint
- [ ] **Checkpoint 5**: Customer browses live database catalogue.

## Phase 6 — Cart, Multi-Shop Checkout, Payments & Orders
- [ ] Persistent cart & wishlist APIs
- [ ] Transactional checkout creating seller-grouped orders + immutable `order_items` price snapshots + atomic stock deduction
- [ ] Payment gateway integration (Razorpay/Cashfree adapter + webhook verification)
- [ ] **Checkpoint 6**: End-to-end order completes reliably.

## Phase 7 — Operations, Analytics, QA & Deployment
- [ ] Seller fulfilment status updates & analytics endpoints
- [ ] Admin complaints/refunds & audit log viewer
- [ ] Automated test suite (RBAC, entitlement limits, stock concurrency, webhooks)
- [ ] Docker Compose & deployment configuration
- [ ] **Checkpoint 7**: Final production-ready verification.
