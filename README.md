# PayVault - Stripe Payment Method Setup MVP

A standalone page where parents can securely save a credit card or US bank account for future billing. No payment is collected at signup.

## Demo

- **Landing Page**: `/` - Marketing page with features, how it works, testimonials, FAQ
- **Payment Setup**: `/setup` - Two-step form to save a card or bank account
- **Admin Dashboard**: `/admin` - View all customers and their saved payment methods

### Demo Credentials

No login required. The admin dashboard is accessible at `/admin`.

## Features

- Credit/debit card collection (Visa, MC, Amex, Discover)
- US bank account via simulated Stripe Financial Connections (instant verification)
- No charge at signup - only saves the payment method
- Admin dashboard with customer list, search, and payment method management
- Responsive design, animations, testimonial carousel

## Tech Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4
- React Router v6
- React Hook Form + Zod validation
- Framer Motion animations
- Embla Carousel
- Sonner toasts
- shadcn/ui components

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Configured for Vercel with `vercel.json` SPA rewrites.
