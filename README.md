<div align="center">

# 🛒 NexaCart

### Enterprise Multi-Vendor eCommerce Backend — * Marketplace*

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)
![Kafka](https://img.shields.io/badge/Kafka-231F20?style=for-the-badge&logo=apachekafka&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

![JWT](https://img.shields.io/badge/JWT_Auth-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=flat-square&logo=swagger&logoColor=black)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat-square&logo=kubernetes&logoColor=white)
![Razorpay](https://img.shields.io/badge/Razorpay-0C2451?style=flat-square&logo=razorpay&logoColor=white)
![Jest](https://img.shields.io/badge/Tested-Jest-C21325?style=flat-square&logo=jest&logoColor=white)
![Status](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)
![Endpoints](https://img.shields.io/badge/REST_APIs-80-blue?style=flat-square)

**One backend → Web (Next.js) · Android · iOS · Flutter · React Native · Admin Panel · Vendor Panel · Delivery App**

</div>

---

## 📑 Table of Contents

| # | Section | # | Section |
|---|---|---|---|
| 1 | [Quick Start](#-1-quick-start) | 8 | [Role Workflows](#-8-role-workflows) |
| 2 | [System Architecture](#-2-system-architecture) | 9 | [Razorpay Payment Flow](#-9-razorpay-payment-flow) |
| 3 | [How Apps Connect (Web + Mobile)](#-3-how-the-apps-connect-web--mobile) | 10 | [How Profit Works 💰](#-10-how-profit-works) |
| 4 | [Database / ER Diagram](#-4-database--er-diagram) | 11 | [The Request Lifecycle (DB save)](#-11-the-request-lifecycle--how-data-is-saved) |
| 5 | [Project Structure](#-5-project-structure) | 12 | [How Kafka Works](#-12-how-kafka-works) |
| 6 | [Complete API Reference (80)](#-6-complete-api-reference-80-endpoints) | 13 | [Git & CI/CD Pipeline 🚀](#-13-git--cicd-pipeline) |
| 7 | [Tech Stack & Security](#-7-tech-stack--security) | 14 | [One Complete Sale (end-to-end)](#-14-one-complete-sale-end-to-end) |

---

## 🚀 1. Quick Start

```bash
cp .env.example .env                       # fill secrets (use TEST keys in dev)
npm install
docker compose up -d mongo redis           # start MongoDB + Redis
npm run start:dev                          # 🚀 http://localhost:3000/api
```

| What | URL |
|---|---|
| 📖 **Swagger UI** (try all 80 APIs live) | http://localhost:3000/api/docs |
| ❤️‍🩹 **Health probe** | http://localhost:3000/api/v1/health |
| 🧪 **Run tests** | `npm test` · coverage: `npm run test:cov` |

---

## 🏗️ 2. System Architecture

```mermaid
flowchart TD
    subgraph CLIENTS["📱 Client Apps"]
        WEB["🌐 Next.js Website"]
        AND["🤖 Android App"]
        IOS["🍎 iOS App"]
        FLU["💙 Flutter App"]
        ADM["🛠️ Admin Panel"]
        VEN["🏪 Vendor Panel"]
        DEL["🛵 Delivery App"]
    end

    GW["🚪 NestJS API Gateway<br/>/api/v1 · JWT · RBAC · Rate-limit"]

    subgraph CORE["⚙️ Domain Modules"]
        AUTH["🔐 Auth"]
        VND["🏪 Vendors"]
        PRD["📦 Products"]
        ORD["🧾 Orders"]
        PAY["💳 Payments"]
        WAL["👛 Wallet"]
        TRK["📍 Tracking"]
        NOT["🔔 Notifications"]
        BOK["✈️ Bookings"]
    end

    subgraph INFRA["🗄️ Infrastructure"]
        MDB[("🍃 MongoDB")]
        RDS[("⚡ Redis Cache")]
        KAF{{"📨 Kafka Events"}}
        WS["🔌 Socket.IO"]
    end

    WEB & AND & IOS & FLU & ADM & VEN & DEL --> GW
    GW --> CORE
    CORE --> MDB
    CORE --> RDS
    CORE --> KAF
    TRK --> WS
    DEL -. "live GPS" .-> WS
    WS -. "live location" .-> WEB

    classDef client fill:#4F46E5,stroke:#312E81,color:#fff,stroke-width:2px;
    classDef gate fill:#0EA5E9,stroke:#075985,color:#fff,stroke-width:3px;
    classDef core fill:#10B981,stroke:#065F46,color:#fff,stroke-width:2px;
    classDef infra fill:#F59E0B,stroke:#92400E,color:#111,stroke-width:2px;
    class WEB,AND,IOS,FLU,ADM,VEN,DEL client;
    class GW gate;
    class AUTH,VND,PRD,ORD,PAY,WAL,TRK,NOT,BOK core;
    class MDB,RDS,KAF,WS infra;
```

---

## 📲 3. How the Apps Connect (Web + Mobile)

Every client — web **and** mobile — talks to the **same REST API** at `/api/v1/...`. Auth is identical everywhere: a **JWT access token** in `Authorization: Bearer <token>`, refreshed via a rotating **refresh token**.

```mermaid
flowchart LR
    M1["📱 Mobile login<br/>(Android/iOS/Flutter)"] -->|"POST /auth/otp/verify"| API
    W1["🌐 Web login<br/>(Next.js)"] -->|"POST /auth/login or /auth/google"| API
    API["🚪 /api/v1"] -->|"accessToken + refreshToken"| TOK["🔑 Store token"]
    TOK -->|"Bearer on every call"| API
    API -->|"401 expired"| RF["POST /auth/refresh"]
    RF -->|"new tokens"| TOK
    classDef m fill:#6366F1,stroke:#3730A3,color:#fff;
    classDef w fill:#22C55E,stroke:#15803D,color:#fff;
    classDef a fill:#0EA5E9,stroke:#075985,color:#fff;
    class M1 m;
    class W1 w;
    class API,RF a;
```

> **Mobile** gets OTP + Google login · **Web** gets email/password + Google · **all** share the same product/cart/order/payment APIs. Build the UI once per platform — the backend is shared.

---

## 🗄️ 4. Database / ER Diagram

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o| VENDOR : "is (if vendor)"
    USER ||--o| WALLET : owns
    USER ||--o{ ADDRESS : has
    USER ||--o{ REVIEW : writes
    USER ||--o| CART : has
    VENDOR ||--o{ PRODUCT : sells
    CATEGORY ||--o{ PRODUCT : groups
    BRAND ||--o{ PRODUCT : labels
    PRODUCT ||--o| INVENTORY : stock
    PRODUCT ||--o{ REVIEW : receives
    ORDER ||--|{ ORDERITEM : contains
    ORDER ||--o| PAYMENT : "paid by"
    ORDER ||--o{ LOCATIONPING : "tracked by"
    WALLET ||--o{ WALLETTXN : ledger
    COUPON ||--o{ ORDER : discounts

    USER { ObjectId _id string email_UK string phone_UK string passwordHash string_array roles }
    VENDOR { ObjectId user_FK string shopName string gstNumber string panNumber string kycStatus number commissionRate bool isApproved }
    PRODUCT { ObjectId vendor_FK string title number price ObjectId category_FK string status }
    ORDER { string orderNumber_UK ObjectId user_FK number total string status string paymentMethod }
    PAYMENT { ObjectId order_FK string provider number amount string status }
    WALLET { ObjectId user_FK number balance }
```

**Indexing:** unique sparse indexes on `email`/`phone`/`googleId`; query indexes on `product.vendor`, `product.category`, `product.status`, `order.user`, `order.status`, `payment.order`. Pagination (`page`/`limit`) on all list endpoints.

---

## 📂 5. Project Structure

```
NexaCart/
├── src/
│   ├── main.ts                 # bootstrap · Swagger · versioning · global filter
│   ├── app.module.ts           # wires all modules + Mongo + Throttler
│   ├── common/                 # enums(roles) · @Roles/@CurrentUser · guards(JWT,RBAC) · filters
│   ├── auth/        🔐  register · login · OTP · google · refresh · logout · me
│   ├── users/       👤  profile & identity
│   ├── vendors/     🏪  onboarding · KYC · GST/PAN verify · approve
│   ├── categories/  🗂️  · brands/ 🏷️  · products/ 📦 (CRUD + APPROVAL) · inventory/ 📊
│   ├── cart/ 🛒 · wishlist/ ❤️ · coupons/ 🎟️ · addresses/ 🏠 · reviews/ ⭐
│   ├── orders/      🧾  order lifecycle state-machine
│   ├── payments/    💳  Razorpay · UPI · COD · webhook · refund
│   ├── wallet/      👛  balance · ledger · commission split
│   ├── delivery/ 🛵 · tracking/ 📍 (Socket.IO live GPS)
│   ├── notifications/🔔 · bookings/ ✈️🚌 · feature-flags/🚩 · health/❤️‍🩹
│   ├── kafka/       📨  event producer + topic registry
│   └── redis/       ⚡  cache service
├── k8s/             ☸️  deployment · service · HPA · config/secret
├── Dockerfile · docker-compose.yml
├── .github/workflows/   ci.yml · gemini-code-review.yml
└── test/ + *.spec.ts    Jest unit tests
```

---

## 📋 6. Complete API Reference (80 endpoints)

> Base `/api/v1` · 🔓 public · 🔒 JWT · 👑 admin · 🏪 vendor · 🛵 delivery · 🛒 customer

<details open><summary><b>🔐 Auth</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | 🔓 | Email + password signup |
| POST | `/auth/login` | 🔓 | Email + password login |
| POST | `/auth/otp/request` | 🔓 | Send phone OTP |
| POST | `/auth/otp/verify` | 🔓 | Verify OTP → login |
| POST | `/auth/google` | 🔓 | Google ID-token login |
| POST | `/auth/refresh` | 🔓 | Rotate tokens |
| POST | `/auth/logout` | 🔒 | Revoke session |
| GET | `/auth/me` | 🔒 | Current identity |
</details>

<details><summary><b>🏪 Vendors</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/vendors/register` | 🏪 | Submit shop details |
| POST | `/vendors/upload-documents` | 🏪 | Upload KYC docs |
| POST | `/vendors/submit-kyc` | 🏪 | Submit for review |
| GET / PUT | `/vendors/profile` | 🏪 | View / update profile |
| GET | `/vendors/dashboard` | 🏪 | Sales dashboard |
| GET | `/vendors/earnings` | 🏪 | Earnings summary |
| PATCH | `/vendors/:id/approve` · `/reject` | 👑 | Approve / reject vendor |
| POST | `/vendors/:id/verify-kyc` | 👑 | GST/PAN verification |
</details>

<details><summary><b>📦 Catalog — Products / Categories / Brands / Inventory</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET | `/products` | 🔓 | Browse (approved only, filters + pagination) |
| GET | `/products/:id` | 🔓 | Product detail |
| POST | `/products` | 🏪 | Add product → **pending** |
| PUT / DELETE | `/products/:id` | 🏪👑 | Update / delete |
| POST | `/products/bulk-upload` | 🏪 | Bulk add |
| PATCH | `/products/:id/approve` · `/reject` | 👑 | **Approve / reject** |
| * | `/categories` · `/categories/:id` | 🔓/👑 | Category tree |
| * | `/brands` · `/brands/:id` | 🔓/👑 | Brands |
| GET | `/inventory/:productId` | 🏪👑 | Stock level |
| PATCH | `/inventory/:productId/adjust` | 🏪👑 | Adjust stock |
</details>

<details><summary><b>🛒 Shopping — Cart / Wishlist / Coupons / Addresses / Reviews</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| GET / POST | `/cart` | 🛒 | View / add item |
| PUT / DELETE | `/cart/:itemId` | 🛒 | Update / remove item |
| DELETE | `/cart` | 🛒 | Clear cart |
| GET / POST / DELETE | `/wishlist` · `/wishlist/:productId` | 🛒 | Manage wishlist |
| * | `/coupons` | 👑 | Manage coupons |
| POST | `/coupons/validate` | 🔒 | Apply coupon |
| * | `/addresses` · `/addresses/:id/default` | 🛒 | Manage addresses |
| POST / GET / DELETE | `/reviews` · `/reviews/:id` | 🛒👑/🔓 | Reviews |
</details>

<details><summary><b>🧾 Orders</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/orders` | 🛒 | Place order |
| GET | `/orders` | 🛒 | My orders |
| GET | `/orders/:id` | 🔒 | Order detail |
| GET | `/orders/vendor/list` | 🏪 | Vendor's orders |
| GET | `/orders/admin/list` | 👑 | All orders |
| PATCH | `/orders/:id/status` | 👑🏪🛵 | Advance status |
| POST | `/orders/:id/cancel` · `/return` | 🛒 | Cancel / return |
| PATCH | `/orders/:id/assign-delivery` | 👑 | Assign delivery boy |
</details>

<details><summary><b>💳 Payments & 👛 Wallet</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/payments/create-order` | 🛒 | Create Razorpay order |
| POST | `/payments/verify` | 🛒 | Verify signature |
| POST | `/payments/webhook` | 🔓 | Razorpay webhook |
| POST | `/payments/refund` | 👑 | Refund |
| POST | `/payments/cod-confirm` | 🛒 | COD confirm |
| GET | `/wallet/balance` · `/history` | 🔒 | Balance / ledger |
| POST | `/wallet/add-money` · `/withdraw` | 🔒 | Top up / withdraw |
</details>

<details><summary><b>🛵 Delivery · 📍 Tracking · ✈️ Bookings · 🔔 Notifications · 🚩 Flags · 🧾 Audit</b></summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/delivery/online` · `/offline` · `/accept` · `/location` · `/delivered` | 🛵 | Delivery actions |
| GET | `/delivery/orders` | 🛵 | Assigned jobs |
| POST | `/tracking/location` | 🛵 | Push live GPS |
| GET | `/tracking/order/:id` · `/live/:id` | 🔒 | History / latest |
| GET / POST | `/flights/search` · `/book` · `/tickets` | 🔓/🛒 | Flight booking |
| GET / POST | `/bus/search` · `/book` · `/tickets` | 🔓/🛒 | Bus booking |
| GET / PATCH | `/notifications` · `/:id/read` · `/read-all` | 🔒 | Notifications |
| GET / PUT | `/feature-flags` | 🔓/👑 | Toggles |
| GET | `/health` | 🔓 | Liveness probe |
| GET | `/audit-logs` | 👑 | Audit trail |
</details>

---

## 🔐 7. Tech Stack & Security

**Stack:** NestJS 10 · TypeScript · MongoDB (Mongoose) · Redis · Kafka · Socket.IO · JWT + Passport · Swagger · class-validator · Jest · Docker · Kubernetes · GitHub Actions + Gemini AI review.

**Security best practices baked in:**
- 🔑 Passwords **bcrypt**-hashed, never returned (`select:false`)
- 🔄 Short-lived **access JWT** + long-lived **rotating refresh JWT**; refresh hash stored server-side, **reuse detected**
- 🛡️ **RBAC** via `@Roles()` + `RolesGuard` — 5 roles: `customer · vendor · delivery · admin · super_admin`
- ✅ Global `ValidationPipe` (whitelist + forbidNonWhitelisted) + **rate limiting**
- 🧾 **Audit logs** + global exception filter with structured logging
- 🔒 Secrets only via env / secret-manager — **never in code or git** (Razorpay verify uses constant-time HMAC compare)

---

## 🧭 8. Role Workflows

### 👤 Customer journey
```mermaid
flowchart LR
    A["📝 Sign up / OTP"] --> B["🔍 Browse"] --> C["🛒 Cart"] --> D["🎟️ Coupon"] --> E["🏠 Address"] --> F["💳 Pay"] --> G["📦 Placed"] --> H["📍 Track"] --> I["✅ Delivered"] --> J["⭐ Review"]
    classDef c fill:#6366F1,stroke:#312E81,color:#fff;
    class A,B,C,D,E,F,G,H,I,J c;
```

### 🏪 Vendor onboarding + product approval → publish
```mermaid
flowchart TD
    V1["🏪 Vendor registers"] --> V2["📄 Upload GST + PAN + Bank"] --> V3["🚀 Submit KYC"]
    V3 --> V4{"👑 Admin verifies<br/>GST/PAN"}
    V4 -->|"✅ valid"| V5["✔️ Vendor APPROVED"]
    V4 -->|"❌ invalid"| V6["⛔ Rejected + reason"]
    V5 --> P1["📦 Add product"] --> P2["⏳ status: PENDING"]
    P2 --> P3{"👑 Admin review"}
    P3 -->|approve| P4["🟢 APPROVED → live on Web + App"]
    P3 -->|reject| P5["🔴 REJECTED + reason → vendor edits"]
    P5 --> P1
    classDef v fill:#10B981,stroke:#065F46,color:#fff;
    classDef adm fill:#F59E0B,stroke:#92400E,color:#111;
    classDef pub fill:#22C55E,stroke:#15803D,color:#fff;
    class V1,V2,V3,V5,V6,P1,P2,P5 v;
    class V4,P3 adm;
    class P4 pub;
```

> **How "publishing" works:** there's no publish button — it's the `status` field. The public listing queries `find({ status:'approved', isActive:true })`, so the instant an admin sets `status = approved`, the product appears for every customer. ✅

### 🧾 Order status state-machine (forward-only)
```mermaid
stateDiagram-v2
    [*] --> placed
    placed --> confirmed --> packed --> shipped --> out_for_delivery --> delivered
    placed --> cancelled
    confirmed --> cancelled
    delivered --> returned
    delivered --> [*]
    cancelled --> [*]
    returned --> [*]
```

### 🛵 Delivery boy + live tracking
```mermaid
sequenceDiagram
    autonumber
    participant D as 🛵 Delivery App
    participant API as 🚪 API
    participant WS as 🔌 Socket.IO
    participant C as 📱 Customer
    D->>API: POST /delivery/online → assigned order
    D->>API: POST /delivery/accept
    loop every few seconds
        D->>API: POST /tracking/location {lat,lng}
        API->>WS: emit to room order:<id>
        WS-->>C: 📍 live location
    end
    D->>API: POST /delivery/delivered
    API->>C: 🔔 "Order delivered"
```

---

## 💳 9. Razorpay Payment Flow

```mermaid
sequenceDiagram
    autonumber
    participant U as 🛒 Customer
    participant API as 🚪 NexaCart API
    participant RZP as 💳 Razorpay
    participant WAL as 👛 Wallet/Settlement
    U->>API: POST /payments/create-order {orderId, amount}
    API->>RZP: create order (server-side, secret key)
    RZP-->>API: providerOrderId
    API-->>U: {providerOrderId, key_id, amount}
    U->>RZP: Checkout (UPI / Card / NetBanking)
    RZP-->>U: payment_id + signature
    U->>API: POST /payments/verify {orderId, paymentId, signature}
    API->>API: HMAC-SHA256 verify (timingSafeEqual)
    alt ✅ valid
        API->>WAL: split commission → vendor earning
        API-->>U: 🟢 success, order CONFIRMED
    else ❌ invalid
        API-->>U: 🔴 400 Bad signature
    end
    Note over RZP,API: Razorpay also calls /payments/webhook<br/>as the idempotent source of truth
```

> 🔒 `RAZORPAY_KEY_SECRET` lives only in env / secret-manager. **Use `rzp_test_*` keys in dev; live keys only in production secrets.**

---

## 💰 10. How Profit Works

NexaCart earns a **platform commission** on every sale — default **10%**, configurable per vendor (`vendor.commissionRate`).

```mermaid
flowchart LR
    O["🧾 Order ₹1000"] --> SPLIT{"💰 Commission split<br/>rate = 10%"}
    SPLIT -->|"10%"| PLAT["🏦 Platform earns ₹100 (profit)"]
    SPLIT -->|"90%"| VEND["🏪 Vendor earns ₹900"]
    VEND --> SET["📅 Settlement job<br/>daily / weekly / monthly"]
    SET --> PAYOUT["💸 Payout to vendor bank/UPI"]
    classDef money fill:#22C55E,stroke:#15803D,color:#fff;
    classDef plat fill:#0EA5E9,stroke:#075985,color:#fff;
    class O,VEND,SET,PAYOUT money;
    class PLAT,SPLIT plat;
```

| Item | Amount |
|---|---|
| Order total | **₹1000** |
| Platform commission (10%) | **₹100** ← *NexaCart's profit* |
| Vendor earning (90%) | **₹900** |

`SettlementService.computeCommission(total, rate)` credits the vendor's wallet + ledger entry; a scheduled job pays out balances on a cycle. Refunds reverse the split. **Other revenue:** delivery fees, promotions, booking convenience fees, wallet float.

---

## 🔄 11. The Request Lifecycle — How Data Is Saved

Every one of the 80 endpoints follows the **same pipeline**:

```mermaid
flowchart LR
    A["📱 Client<br/>JSON + Bearer"] --> B["🚪 Controller"]
    B --> C["🛡️ Guards<br/>JWT + RBAC"]
    C -->|allowed| D["✅ ValidationPipe<br/>(DTO rules)"]
    C -->|denied| X["⛔ 401/403"]
    D -->|valid| E["⚙️ Service<br/>business logic"]
    D -->|invalid| Y["⛔ 400"]
    E --> F["🍃 Mongoose Model"] --> G[("💾 MongoDB")]
    E --> H["📨 Kafka emit (optional)"]
    E -->|response| A
    classDef cl fill:#6366F1,stroke:#312E81,color:#fff;
    classDef sec fill:#EF4444,stroke:#991B1B,color:#fff;
    classDef ok fill:#10B981,stroke:#065F46,color:#fff;
    classDef db fill:#F59E0B,stroke:#92400E,color:#111;
    class A,B cl;
    class C,X,Y sec;
    class D,E,H ok;
    class F,G db;
```

1. **Controller** maps the HTTP request to a method.
2. **Guards** verify the JWT (`req.user = {userId, roles}`) then check `@Roles()` → 403 if not allowed.
3. **ValidationPipe** checks the body against the **DTO** → 400 if invalid, strips unknown fields.
4. **Service** runs pure business logic (totals, stock, hashing) — easy to unit-test.
5. **Mongoose Model** applies the **schema** (types, defaults, indexes) and writes to **MongoDB**.
6. Clean response returns to the client. *Schema = shape · Service = logic · Controller = HTTP door.*

---

## 📨 12. How Kafka Works

Kafka decouples modules: a module **emits an event** instead of calling ten others directly. Consumers **subscribe** and react independently — this is what scales to **1M users**.

```mermaid
flowchart LR
    subgraph PROD["📤 Producers"]
        ORD["🧾 order.created"]
        PAY["💳 payment.success"]
        VND["🏪 vendor.approved"]
    end
    K{{"📨 KAFKA topic log"}}
    subgraph CONS["📥 Consumers (react independently)"]
        NOT["🔔 Notifications → SMS/email/push"]
        WAL["👛 Wallet → credit vendor"]
        ANL["📊 Analytics → dashboards"]
        INV["📦 Inventory → reduce stock"]
    end
    ORD --> K
    PAY --> K
    VND --> K
    K --> NOT
    K --> WAL
    K --> ANL
    K --> INV
    classDef p fill:#6366F1,stroke:#312E81,color:#fff;
    classDef k fill:#F59E0B,stroke:#92400E,color:#111,stroke-width:3px;
    classDef c fill:#10B981,stroke:#065F46,color:#fff;
    class ORD,PAY,VND p;
    class K k;
    class NOT,WAL,ANL,INV c;
```

> If Notifications is slow/down, Orders still works — events wait in Kafka and process when consumers are ready. *Topics are in `src/kafka/kafka.topics.ts`; the producer ships as a logging stub so it runs without a broker — swap in `kafkajs` for production.*

---

## 🚀 13. Git & CI/CD Pipeline

```mermaid
flowchart LR
    DEV["👨‍💻 git push"] --> GH["🐙 GitHub"] --> ACT["⚙️ GitHub Actions"]
    ACT --> LINT["🧹 Lint"] --> TEST["🧪 Jest + coverage"] --> GEM["🤖 Gemini AI Review<br/>(PR comment)"] --> BUILD["🏗️ nest build"] --> DOCK["🐳 docker build"] --> DEPLOY["☸️ Deploy (k8s / EC2)"]
    classDef git fill:#8B5CF6,stroke:#5B21B6,color:#fff;
    classDef ci fill:#0EA5E9,stroke:#075985,color:#fff;
    classDef ai fill:#F59E0B,stroke:#92400E,color:#111;
    classDef dep fill:#22C55E,stroke:#15803D,color:#fff;
    class DEV,GH git;
    class ACT,LINT,TEST,BUILD,DOCK ci;
    class GEM ai;
    class DEPLOY dep;
```

- **`ci.yml`** → lint → test → build → docker build on every push/PR.
- **`gemini-code-review.yml`** → posts an **AI review** of each PR diff (needs `GEMINI_API_KEY` secret).
- **Branch flow:** `feature/*` → PR → `develop` → `main` → deploy.

---

## 🗺️ 14. One Complete Sale (end-to-end)

```mermaid
sequenceDiagram
    autonumber
    participant Ve as 🏪 Vendor
    participant Ad as 👑 Admin
    participant Cu as 👤 Customer
    participant API as 🚪 API
    participant DB as 💾 MongoDB
    participant K as 📨 Kafka
    participant De as 🛵 Delivery
    Ve->>API: upload product (PENDING)
    API->>DB: save product
    Ad->>API: approve product 🟢
    API->>DB: status = approved → now public
    Cu->>API: browse → cart → place order
    API->>DB: save Order (PLACED)
    API->>K: emit order.created
    K->>De: assign delivery partner
    Cu->>API: pay (Razorpay verify ✅)
    API->>DB: paid + split commission 💰
    De->>API: live GPS → customer tracks 📍
    De->>API: delivered ✅
    Note over API,DB: Vendor wallet +90%, platform keeps 10% profit
```

---

<div align="center">

### 🛒 NexaCart
**NestJS multi-vendor marketplace** · Web + Android + iOS + Vendor + Admin + Delivery
🔐 JWT/RBAC · 💳 Razorpay · 📍 Live tracking · 💰 Commission engine · 📨 Kafka · ☸️ Kubernetes-ready

*Built with NestJS · TypeScript · MongoDB · Redis · Kafka · Socket.IO*

</div>
