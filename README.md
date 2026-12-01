# StudioSpace

Peer-to-peer marketplace for creative studios. **Live site:** https://YOUR-APP.vercel.app

## Features

- Hero slider, live featured studios (`limit(6)` from MongoDB) and category browser
- Explore with search, location, price, capacity and amenity filters, sorting, pagination
- Studio details with image gallery, host info, reviews and a booking dialog with live price summary
- Studio CRUD (add, update, delete with confirmation) with ImgBB image upload
- Booking flow: Pending → Confirmed → Completed / Cancelled, double-booking prevention, PDF invoice
- Better Auth (email/password, Google, GitHub) + JWT in HttpOnly cookies, dark/light theme, wishlist

## Tech stack

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Swiper, Sonner, Better Auth client.
Server repo: studiospace-server (Express, MongoDB Atlas).

## Local setup

```bash
git clone https://github.com/YOUR_USERNAME/studiospace-client.git
cd studiospace-client
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000 (server must run on :8000)
```

`API_URL` (server-only) points to the Express API.

## Examiner test credentials

Email: YOUR_TEST_EMAIL Password: YOUR_TEST_PASSWORD
(Create this account on the live site first, then paste the real values here.)
