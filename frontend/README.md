# Narissa Frontend

## Run locally

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Frontend review routes

### Public storefront

- `/` — home, category exploration, animation, gallery preview, mural calculator
- `/gallery` — full category-filtered gallery
- `/artworks/golden-pause` — artwork-detail template
- `/custom-art` — custom-art pricing and process
- `/wall-murals` — mural portfolio and calculator
- `/about` — P. Ravali artist story
- `/contact` — enquiry screen
- `/cart` and `/checkout` — order-request experience
- `/faq` and `/policies/*` — customer information pages

### Customer area

- `/auth/login`, `/auth/sign-up`, `/auth/forgot-password`
- `/account`, `/account/orders`, `/account/wishlist`, `/account/addresses`, `/account/profile`

### Artist console

- `/admin/login`
- `/admin`
- `/admin/artworks`
- `/admin/artworks/golden-pause`
- `/admin/orders`
- `/admin/enquiries`
- `/admin/content`
- `/admin/settings`

## Current state

This is a complete **frontend review build** using polished demo data and placeholders. The next backend stage will connect Spring Boot, MySQL, phone/email verification, image/video uploads, the customer account, orders, admin actions, and secure integrations.

Actual artwork photography, hero reel, artist portrait, Instagram posts, testimonials, and live content will replace placeholders through the final admin console.
