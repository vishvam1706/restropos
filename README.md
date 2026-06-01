# RestroPOS — Restaurant Management Platform

A complete Petpooja-inspired restaurant management platform built with **Next.js 16**, **Tailwind CSS v4**, and **TypeScript**.

## 🚀 Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
```

**Demo Login:** any email + any password → goes to dashboard

---

## 📁 19 Pages Built

### Marketing
- `/` Home — Hero, features, testimonials, stats, CTA  
- `/features` — All 90+ features across 9 modules  
- `/pricing` — 3 plans (Starter ₹999, Pro ₹1999, Enterprise)  
- `/integrations` — 200+ integrations with search/filter  
- `/about` — Team, journey timeline, mission  
- `/contact` — Demo booking form  
- `/blog` — Blog listing  

### Auth
- `/login` — Email/password login  
- `/register` — 2-step registration wizard  

### Dashboard (Full App)
- `/dashboard` — Overview: stats, charts, live orders, table map  
- `/dashboard/pos` — Full POS billing with cart, KOT, discounts  
- `/dashboard/orders` — Order management with expand/filter  
- `/dashboard/menu` — Menu grid with availability toggle  
- `/dashboard/inventory` — Stock tracking + low-stock alerts  
- `/dashboard/reports` — 4-tab analytics (overview/items/sources/hourly)  
- `/dashboard/customers` — CRM with loyalty tiers  
- `/dashboard/employees` — Staff cards with attendance bars  
- `/dashboard/settings` — 5-tab settings (restaurant/integrations/notifications/security/printing)  

---

## ❌ Removed Features (as requested)

- All payment gateway integrations (Razorpay, Paytm, MobiKwik, UPI)
- Petpooja GO (Paytm device POS)
- Petpooja PAY (payment solution)
- Gift card management
- Payment mode reporting
- `/dashboard/payments` page

---

## 🎨 Tech Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router + Turbopack) |
| Styling | Tailwind CSS v4 + CSS Custom Properties |
| Language | TypeScript |
| Charts | Recharts |
| Icons | Lucide React |
| Fonts | Syne + DM Sans |

## 🎨 Design System (CSS Variables)

```css
--orange: #FF6B2C   /* Primary brand */
--green:  #22C55E   /* Success */
--red:    #EF4444   /* Danger */
--yellow: #EAB308   /* Warning */
--blue:   #3B82F6   /* Info */
--bg:     #0d0d0d   /* Page background */
```
