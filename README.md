# ElectroCart — E-Commerce Platform (ST5007CEM Sprint 2)

Full-stack web application for **ElectroCart**, built with React, Vite, Tailwind CSS, Express, and PostgreSQL.

## Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally on port `5432`)

## Setup & Run

1. Configure `backend/.env` with your PostgreSQL credentials (copy from `backend/.env.example` if needed).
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
