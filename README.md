# GreenBasket (`greenShop-Client`)

GreenBasket is a full-stack online organic grocery storefront built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **Better Auth** (MongoDB), and a **Google Gemini** AI grocery assistant. It connects to the GreenBasket REST API backend at `https://greenshop24-backend.vercel.app`.

---

## Features

- **Storefront & Discovery**
  - Animated 3-slide hero carousel, featured products, special offers, and highlights (`HeroSlider`, `HomeSections`).
  - Shop catalog with category filtering, search, and product detail views (`/shop`, `/products/[id]`) with sample-product fallback when the API is unreachable.
  - Persistent light/dark mode toggle (`greenbasket_theme` in `localStorage`) and Roboto typography via `next/font/google`.
- **Cart & Checkout**
  - Client-side cart synced to `localStorage` (`greenbasket_cart`) and backend `/cart` endpoints, with live navbar badge count.
  - Delivery checkout flow (`/checkout`) supporting external payment gateway redirect (SSLCommerz / Stripe via backend `/checkout`).
  - Dedicated payment status pages: `/success`, `/fail`, and `/cancel`.
- **Authentication & Route Protection**
  - Email/password sign-in and registration powered by **Better Auth** with **MongoDB** adapter (`/api/auth/[...all]`).
  - Client-side session hydration via `/api/auth/get-session` in `AppContext` (with `authLoading` guard on protected client pages).
  - Optimistic route protection in root `proxy.ts` for `/dashboard/*`, `/checkout/*`, `/profile/*`, `/orders/*`, and `/products/*`, plus legacy redirects from `/login` → `/signin` and `/register` → `/sign-up`.
  - Google social sign-in button wired to `/api/auth/sign-in/social` (requires provider configuration in `app/lib/auth.ts`).
- **Role-Based Dashboards**
  - **Customer (`/dashboard/customer`)**: Overview stats & charts, order history, order cancellation, and profile updates.
  - **Vendor / Store Manager (`/dashboard/vendor`)**: Store overview & charts, product CRUD (add, edit, delete), order status updates, and profile management.
  - **Admin (`/dashboard/admin`)**: Platform overview, store manager approval/status controls, transaction filtering, and profile settings.
- **AI Grocery Assistant**
  - Floating chat widget (`AiAssistant`) backed by `POST /api/ai-assistant` using **Gemini `gemini-3.8-flash`**.
  - Fetches live catalogue items from `/products` to suggest meals, weekly shopping lists, alternatives for out-of-stock items, and unit/storage tips.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `16.5.3` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`) |
| UI & Styling | React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3`, DaisyUI `5.8.3` |
| Animation | Framer Motion / Motion `15.0.3` |
| Auth & Database | Better Auth `1.7.32`, `@better-auth/mongo-adapter`, MongoDB `7.10.1` |
| AI | Google Gemini API (`gemini-3.8-flash`) |
| Backend API | `https://greenshop24-backend.vercel.app` |
| Linting | ESLint `10`, `eslint-config-next` `16.5.3` |

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root with your own values (never commit real secrets):

```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_DB_URI="mongodb+srv://<user>:<password>@<cluster>/<db>"
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_API_URL=https://greenshop24-backend.vercel.app
```

| Variable | Required | Description |
| --- | --- | --- |
| `BETTER_AUTH_SECRET` | Yes | Signing secret used by Better Auth for session tokens/cookies. |
| `BETTER_AUTH_URL` | Yes | Base URL of this Next.js app (e.g., `http://localhost:3000` locally or your production domain). |
| `BETTER_AUTH_DB_URI` | Yes | MongoDB connection string for Better Auth (`greenstore` database). `app/lib/auth.ts` also falls back to `MONGO_DB_URL`. |
| `GEMINI_API_KEY` | Optional | Enables the `/api/ai-assistant` route handler. |
| `JWT_SECRET` | Optional | Present in `.env` for JWT-based integration if used by your backend/auth flow. |
| `NEXT_PUBLIC_API_URL` | Optional | Backend REST API base URL (no spaces around `=`). Defaults to `https://greenshop24-backend.vercel.app` with trailing slashes stripped in `app/lib/api.ts`. |

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Run the production server after building. |
| `npm run lint` | Run ESLint across the project. |

---

## Project Structure

```text
my-app/
├── proxy.ts                         # Next.js 16 proxy: legacy auth redirects & optimistic route guard
├── next.config.ts                   # Cache Components, Partial Prefetching, Turbopack CSS loader
├── app/
│   ├── layout.tsx                   # Root layout (AppProvider, Navbar, Footer, AiAssistant)
│   ├── page.tsx                     # Homepage
│   ├── globals.css                  # Tailwind v4 theme variables & dark mode variant
│   ├── error.tsx / loading.tsx / not-found.tsx
│   ├── (auth)/
│   │   ├── signin/page.tsx          # Sign-in page (Suspense-wrapped useSearchParams)
│   │   └── sign-up/page.tsx         # Registration page
│   ├── login/page.tsx               # Redirects to /signin
│   ├── register/page.tsx            # Redirects to /sign-up
│   ├── shop/page.tsx                # Product listing, search & category filters
│   ├── products/[id]/page.tsx       # Product details (protected)
│   ├── cart/page.tsx                # Shopping cart
│   ├── checkout/page.tsx            # Delivery form & payment initiation (protected)
│   ├── success/page.tsx             # Payment success callback
│   ├── fail/page.tsx                # Payment failure callback
│   ├── cancel/page.tsx              # Payment cancellation callback
│   ├── profile/page.tsx             # User profile settings (protected)
│   ├── dashboard/
│   │   ├── customer/page.tsx        # Customer dashboard
│   │   ├── vendor/page.tsx          # Store manager / vendor dashboard
│   │   └── admin/page.tsx           # Admin dashboard
│   ├── api/
│   │   ├── auth/[...all]/route.ts   # Better Auth catch-all handler
│   │   └── ai-assistant/route.ts    # Gemini grocery assistant endpoint
│   ├── components/                  # Navbar, Footer, HeroSlider, HomeSections, ProductCard, AuthForm, DashboardCharts, AiAssistant, Toast
│   ├── context/AppContext.tsx       # Auth hydration, cart, and theme state
│   └── lib/
│       ├── api.ts                   # Backend API_BASE_URL & fetch helpers
│       ├── auth.ts                  # Better Auth + MongoDB configuration
│       └── sampleProducts.ts        # Fallback sample catalogue data
└── public/                          # Static images (Fruits, Milk, Vegitables)
```

---

## Routes & API Endpoints

### Internal Next.js API Routes

- `GET | POST /api/auth/[...all]` — Better Auth endpoints (`/sign-in/email`, `/sign-up/email`, `/sign-out`, `/get-session`, `/sign-in/social`).
- `POST /api/ai-assistant` — Accepts `{ message, history }` and returns `{ reply }` grounded in the backend `/products` catalogue.

### External Backend Endpoints (`NEXT_PUBLIC_API_URL`)

- **Catalogue**: `GET /products`, `GET /products/:id`, `GET /categories`
- **Cart & Checkout**: `GET /cart`, `POST /cart`, `PATCH /cart/:id`, `DELETE /cart/:id`, `POST /checkout`, `POST /payment/success/:tranId`
- **Customer**: `GET /customer/overview`, `GET /customer/orders`, `PATCH /customer/orders/:id/cancel`, `PATCH /customer/profile`
- **Vendor / Store Manager**: `GET /manager/overview`, `GET /manager/products`, `POST /manager/products`, `PATCH /manager/products/:id`, `DELETE /manager/products/:id`, `GET /manager/orders`, `PATCH /manager/orders/:id/status`, `PATCH /manager/profile`
- **Admin**: `GET /admin/overview`, `GET /admin/store-managers`, `PATCH /admin/store-managers/:id/status`, `GET /admin/transactions`, `PATCH /admin/profile`

---

## Notes & Deployment

- **Deploying on Vercel**: Configure all required environment variables from the table above in your Vercel project settings, and set `BETTER_AUTH_URL` to your deployed frontend URL.
- **Better Auth Custom Roles**: `app/lib/auth.ts` currently enables `emailAndPassword` only; configure `user.additionalFields` (e.g., `role`) and OAuth `socialProviders` if you want custom roles or Google sign-in persisted by Better Auth.
- **Security**: Keep `.env` untracked and rotate any credentials that were previously exposed or shared.
- **Next.js 16 Note**: Keep the generated `AGENTS.md` instructions in sync if you use Next.js coding-agent workflows (`experimental.agentFeedback` is enabled in `next.config.ts`).

