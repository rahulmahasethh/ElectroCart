# ElectroCart — E-Commerce Platform (ST5007CEM)

Full-stack electronics e-commerce web application built with **React, Vite, Tailwind CSS, Express 5, and PostgreSQL**.

## Key Features (Up to Sprint 5)
- **Authentication & RBAC**: JWT stored in `httpOnly` cookies, role-based access (`admin` / `customer`), and automatic admin seeding via `.env`.
- **Mandatory Profile Picture**: Required for customer registration (with live preview), optional for admins, with upload/replace/delete APIs and Navbar avatar display.
- **Secure File Uploads**: Multer uploaders for avatars (2 MB), product images (5 MB), and PDF spec sheets (5 MB) with magic-byte signature validation (`JPG`, `PNG`, `WebP`, `PDF`) and orphan-file cleanup.
- **Password Reset Flow**: Rate-limited forgot/reset password endpoints backed by SHA-256 hashed, single-use expiring tokens in PostgreSQL and Nodemailer (`console`, `ethereal`, or `smtp`).
- **Product Catalog & Admin Console**: Full CRUD, search/category filtering, admin product image upload, PDF spec sheet upload/inline viewing, and registered users table.
- **DB-Backed Wishlist (Many-to-Many)**: PostgreSQL `wishlists` junction table connecting users and products, plus an admin **Saved Users** list per product.
- **Storefront Polish**: Curated electronics Showcase Gallery, global Toast notification system, lazy-loaded routing, and responsive `max-w-7xl` layout.

## Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally on port `5432`)

## Setup & Run

1. Copy `backend/.env.example` to `backend/.env` and `frontend/.env.example` to `frontend/.env`, then update your PostgreSQL and admin credentials.
2. Install dependencies:
   ```bash
   npm --prefix backend install
   npm --prefix frontend install
   ```
3. Start the backend server:
   ```bash
   npm --prefix backend run dev
   ```
4. Start the frontend development server:
   ```bash
   npm --prefix frontend run dev
   ```

## Environment Variables (`backend/.env`)
- `PORT`, `NODE_ENV`, `CLIENT_URL`
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
- `JWT_SECRET`, `JWT_EXPIRES_IN`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`
- `MAIL_MODE` (`console` | `ethereal` | `smtp`), `MAIL_FROM`, `RESET_TOKEN_MINUTES`, `RESET_RATE_LIMIT`

## API Testing (Postman)
Import [postman/ElectroCart.postman_collection.json](postman/ElectroCart.postman_collection.json) into Postman to test all Health, Auth, Profile/Avatar, Product CRUD, Image/PDF Upload, and Wishlist endpoints.

## Utility Scripts
```bash
node backend/src/scripts/showUsers.js
node backend/src/scripts/resetUsers.js
```
