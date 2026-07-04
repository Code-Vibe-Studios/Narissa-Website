# Narissa — Product Blueprint

## Brand

- Public name: **Narissa by P. Ravali**
- Tagline: **Art that brings emotion to life**
- Style: artistic, elegant, modern; a warm gallery aesthetic with subtle colourful accents
- Instagram: `@narissa_arts_n_crafts`
- Customer WhatsApp: `+91 83281 19536`
- Notification email: `narissaartscrafts@gmail.com`
- Public domain planned: `narissa.codevibestudios.com`

## Customer-facing pages

1. Home: cinematic reel hero, featured works, categories, mural feature, process, artist story, Instagram selections, testimonials, WhatsApp message calls-to-action.
2. Gallery / Shop: filter by category, medium, surface, price, availability, and size. Sold work remains visible with a Sold label.
3. Artwork detail: image gallery, reel/video, price, dimensions, medium, availability, certificate/signature information, wishlist, cart, and related works.
4. Custom Art: starting prices and WhatsApp-first consultation.
5. Wall Murals: Hyderabad-only portfolio, before/after, visible wall size/location/client review, estimator, and WhatsApp consultation.
6. About P. Ravali: self-taught artist who turned a post-M.Tech hobby into a profession; three years experience; detailed emotional work.
7. Contact, FAQ, policy pages, cart, login, customer account, order tracking, saved addresses, and wishlist.

## Art and pricing

- Categories: wall murals, portraits, charcoal art, paintings, pastel art, watercolours, crafts.
- Charcoal starting price: A4 ₹4,000, A3 ₹6,000, A2 ₹8,000, A1 ₹12,000.
- Coloured-work starting price: A4 ₹5,000, A3 ₹8,000, A2 ₹10,000, A1 ₹15,000.
- Originals are signed and include certificates of authenticity.
- Framing is optional and quoted case-by-case.
- Works above ₹10,000 can have limited-edition print requests; details are confirmed through WhatsApp.
- International artwork pricing is the displayed INR price plus 60%, calculated when a non-India delivery country is selected.

## Wall murals

- Service area: Hyderabad only.
- ₹350 / sq ft without materials.
- ₹450 / sq ft with materials.
- ₹550 / sq ft for textured art.
- Estimator: width × height × selected rate.
- Site-specific preparation, repairs, travel, special equipment, and similar costs may be extra.
- GST is not currently applicable.

## Ordering and payment

1. Customer adds available original artwork to cart.
2. Customer logs in or creates an account, enters delivery address, and sends an order request.
3. Website opens WhatsApp with the order summary.
4. P. Ravali confirms availability, shipping, and manual payment instructions over WhatsApp.
5. Customer pays in full before fulfilment.
6. P. Ravali manually verifies and updates the order.

Initial payment methods: UPI / bank transfer coordinated over WhatsApp. Direct Razorpay checkout is intentionally deferred until Narissa has its own account. Cash on delivery is not offered.

Initial order status journey:

`Awaiting Artist Confirmation → Payment Pending → Payment Verified → Artist Confirmed → In Progress / Preparing → Shipped → Delivered → Completed`

Shipping is case-by-case and communicated through WhatsApp. All countries can request an order. Orders are packed securely.

## Policies

- Originals: no return except damage or wrong item.
- Prints: replacement only when damaged.
- Custom art and murals: non-refundable after approval.
- Policy copy is editable from admin.

## Account and notifications

- Email/password login, email verification, international phone support, OTP verification, forgot password, profile edit, saved addresses, wishlist, order tracking/history.
- Artist admin uses phone OTP two-factor authentication.
- Admin receives dashboard, email, and WhatsApp-notification-ready alerts for orders/enquiries.
- Launch sends email notifications and enables a prefilled WhatsApp action for manual customer updates. Official WhatsApp API support remains pluggable for later.

## Admin console

Artist-only admin. Add one artwork at a time. Saving publishes immediately.

Editable: artwork details; images/reels; available/sold/made-to-order state; limited print quantity; featured flag; SEO; homepage hero/reel/text; pages; artist story; murals; prices; FAQs; policies; social links; contact details; email templates; analytics IDs; Meta Pixel ID; and integration settings metadata.

Every artwork includes title, story, category, medium, surface, dimensions, year, original price, automatic international price presentation, print availability/quantity, multiple photos/video, availability, featured state, and SEO title/description.

## Local development contract

- Single repository; no Docker.
- `frontend/`: Next.js + TypeScript, local port 3000.
- `backend/`: Maven + Java 17 + Spring Boot, local port 8080.
- `backend/` connects to local MySQL by environment variables.
- Development media goes under a local `uploads/` directory outside source control; production storage can later switch to R2 with a storage adapter.
- External systems are adapters and remain disabled without credentials: Gmail SMTP, international OTP, WhatsApp API, Razorpay, Google Analytics, Search Console, Meta Pixel.
