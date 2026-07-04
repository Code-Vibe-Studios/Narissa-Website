# Narissa Website

A premium art portfolio, shop, mural consultation, and artist-admin platform for **Narissa by P. Ravali**.

## Monorepo layout

```text
Narissa-Website/
├── frontend/                 # Next.js + TypeScript
├── backend/                  # Spring Boot 3 + Java 17 + Maven
├── docs/                     # Product, architecture, and local setup notes
└── uploads/                  # Local development media storage (gitignored)
```

## Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS, Framer Motion
- **Backend:** Spring Boot, Java 17, Maven, Spring Security, JPA
- **Database:** MySQL (local development)
- **Media storage:** local server disk; configurable by environment variables
- **Authentication:** email/password, email verification, phone OTP provider adapter, admin phone OTP 2FA
- **Payments at launch:** manual WhatsApp-confirmed payment flow; no direct Razorpay checkout until configured

## Local-first development

No Docker is used. The project will run as two local applications:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:8080`
- MySQL: your local MySQL instance

The backend will use environment variables for MySQL, email, OTP, WhatsApp, analytics, and future payment credentials. No secret is committed to Git.

## Product scope

- Art gallery with filtering, artwork details, sold labels, wishlist, cart, order requests, and share links
- WhatsApp-first checkout, print requests, custom-art consultations, and international order pricing
- Hyderabad-only mural portfolio with a square-foot price estimator
- Customer account, verification, addresses, wishlist, order history, and tracking
- Artist-only admin console with phone OTP 2FA, artwork/media management, orders, enquiries, content, policies, SEO, and integration settings
- Editable homepage, reel, mural pricing, FAQs, policies, Instagram content, notifications, and analytics IDs

## Status

Foundation and implementation are in progress. See `docs/product-blueprint.md` once it is added for the complete agreed functional scope.
