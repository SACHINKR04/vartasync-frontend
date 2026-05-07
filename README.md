# AI for Bharat — VartaSync

**AI-powered multilingual voice intelligence platform for the Indian market.**

VartaSync is a frontend-only, single-page application that demonstrates a real-time AI voice agent dashboard. It is designed for sales teams operating in India who need to monitor, analyze, and optimize live customer conversations across multiple Indian languages.

> This is a **frontend prototype** — there is no backend, database, or live API integration. All data displayed (leads, transcripts, analytics) is static/demo data rendered entirely on the client side.

---

## Table of Contents

- [Live Demo Flow](#live-demo-flow)
- [Pages & Views](#pages--views)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Component Architecture](#component-architecture)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Scripts](#scripts)

---

## Live Demo Flow

The entire application runs on a single route (`/`) and uses client-side state to switch between four views:

```
Landing Page  →  Auth Modal  →  Login / Sign Up  →  Dashboard
     ↑                                                   |
     └────────────────── Logout ──────────────────────────┘
```

1. **Landing Page** — Marketing page with product overview, feature cards, performance metrics, and CTA buttons.
2. **Auth Modal** — Popup overlay that lets the user choose between Log In or Sign Up.
3. **Login Page** — Split-screen login form (dark illustration panel + white form panel) with Google & Microsoft social auth buttons.
4. **Sign Up Page** — Split-screen registration form with waveform visualization and social auth buttons.
5. **Dashboard** — The core product interface with two sub-views:
   - **Dashboard View** — Analytics overview with KPI cards, conversion chart, live call pipeline, objection tracking, pipeline stages, India state map, and language distribution.
   - **Live Monitoring View** — Real-time call monitoring with a lead queue, live voice stream transcript, confidence gauge, objection checklist, sentiment trend, and quick actions panel.

There is no real authentication — submitting login/signup forms simply transitions the view to the dashboard.

---

## Pages & Views

### Landing Page (`landing-page.tsx`)

| Section | Description |
|---|---|
| **Navigation** | Logo, nav links (Features, Pricing, Resources, Contact), dark/light theme toggle, Get Started CTA |
| **Hero** | Headline, subtext, two CTA buttons (Enter Terminal, Watch Demo), trust badges (99.5% Accuracy, Sub-100ms Latency, etc.) |
| **Terminal Preview** | Fake dashboard mockup showing live conversations list, live transcript with AI agent dialog, and conversation insights gauge |
| **Trust Bar** | Enterprise Security, SOC 2 Compliant, GDPR Ready badges |
| **Metrics Section** | Four stat cards (Cost Reduction 40%, Conversion Rate 87%, 24/7 Availability, <100ms Response Time) with mini bar charts |
| **Features Grid** | Six feature cards with icons — Real-Time Transcription, Conversion Analytics, Low-Latency Processing, Objection Tracking, Seamless Handoff, Multi-Language Support |
| **How It Works** | Four-step process cards with waveform visualizations — Lead Identification → Real-Time Engagement → Objection Handling → Smart Handoff |
| **CTA Section** | Final call-to-action with Request Demo and Access Terminal buttons |
| **Client Logos** | Trusted by bar showing Rupeezy, ShareIndia, FYERS, aliceblue, upstox |
| **Footer** | Four-column link grid (Product, Company, Support, Legal) |

The landing page supports **light/dark theme toggling** via a local state toggle — it does not use `next-themes`.

### Login Page (`login-page.tsx`)

Split-screen layout:
- **Left panel** (hidden on mobile): Dark background with gradient orbs, welcome text, and a mini dashboard illustration showing conversion rate (87%), calls today (2.4k), accuracy (98%), and animated bar chart.
- **Right panel**: White background with VartaSync logo, email/password form, forgot password link, social auth buttons (Google, Microsoft), and sign up link.

### Sign Up Page (`signup-page.tsx`)

Split-screen layout:
- **Left panel** (hidden on mobile): Dark background with gradient orbs, headline text, and a dashboard illustration with animated waveform bars, real-time analysis stats, and response time display.
- **Right panel**: White background with VartaSync logo, full name/email/password form, social auth buttons (Google, Microsoft), and login link.

### Auth Modal (`auth-modal.tsx`)

Centered overlay modal with backdrop blur. Contains VartaSync logo, "Welcome to VartaSync" heading, and two option cards (Log In / Sign Up) with hover glow effects. Includes Terms of Service and Privacy Policy links.

### Dashboard (`vartasync-dashboard.tsx`)

The largest component at ~1,095 lines. Contains a fixed left sidebar and two switchable views:

#### Sidebar
- VartaSync logo and brand name
- Navigation: Dashboard, Live Monitoring (with live pulse indicator)
- System status indicator
- Logout button

#### Dashboard View (`DashView`)

| Widget | Description |
|---|---|
| **KPI Cards** (4) | Conversion Rate (87%), Total Calls (1,248), Avg Call Duration (02:46), Converted Calls (1,085) — each with week-over-week change |
| **Conversion Rate Chart** | SVG line chart with gradient fill showing 7-day conversion trend (35% → 75%) with data point tooltips |
| **Live Call Pipeline** | Top 3 active leads with name, company, duration, language badge, and animated waveform bars. "Open Live Monitoring" button |
| **Top Objections** | Horizontal bar chart — Pricing (35%), Timing (28%), Features (18%) |
| **Pipeline Stages** | Three progress bars — Pitch (85%), Objection Handling (62%), Qualified (41%) |
| **India Map** | Custom SVG map of India with state boundaries, accompanied by a table of top 8 states by broker count (Maharashtra: 1,248 → Others: 1,256) |
| **Language Distribution** | Seven-language breakdown (Hinglish 42%, Hindi 28%, English 16%, Tamil 6%, Telugu 4%, Kannada 2%, Marathi 2%) with bars, a "Most Used Language" highlight card, and a sparkline trend chart |

#### Live Monitoring View (`LiveView`)

Three-column layout:

| Column | Content |
|---|---|
| **Left (300px)** | Lead queue with filter tabs (All/Hot/Warm/Cold), lead cards showing name, company, language, score, duration, call status with animated waveforms, and lead temperature badges |
| **Center (flex)** | Live voice stream — REC indicator, HD audio badge, call timer (counting up via `useEffect`), active agent info with flags, scrollable chat transcript (AI Agent vs Lead messages), listening indicator with 40-bar animated waveform, mic button, and notes input |
| **Right (340px)** | Mission telemetry — Confidence score gauge (SVG ring), 7-day trend mini-chart, sentiment/objection/duration/talk-ratio stats, objection matrix checklist (5/6 completed), sentiment trend multi-line chart (positive/neutral/negative), and quick action buttons (Take Over Call, Mute, WhatsApp Fallback, Schedule Callback, Add to CRM) |

#### Custom Chart Components (inside dashboard)

All charts are built with **raw SVG** — no Recharts dependency is used in the dashboard:

- `Spark` — Sparkline gradient line
- `Gauge` — Circular progress ring with percentage
- `Wave` / `DashWave` / `MiniWave` — Animated waveform bar visualizations
- `ConversionChart` — Line + area chart with tooltip
- `IndiaMap` — Full SVG map of India with 20+ state paths
- `ConfidenceGauge` — Smaller circular progress ring
- `TrendChart` — Mini line chart with axis labels
- `SentimentChart` — Multi-series line chart (positive/neutral/negative)

---

## Features

- **Dark-first design** with neon green (#00ff88) accent and glassmorphism cards
- **Light/dark theme toggle** on the landing page
- **Responsive layout** — login/signup panels collapse to single column on mobile
- **Animated waveforms** using CSS pulse animations
- **Live call timer** counting up in real-time via `useEffect` + `setInterval`
- **Lead filtering** by temperature (Hot/Warm/Cold) with animated state transitions
- **Custom SVG charts** — no heavy charting library in the main dashboard
- **India state map** — hand-drawn SVG with gradient fills
- **Multi-language tracking** — Hinglish, Hindi, English, Tamil, Telugu, Kannada, Marathi
- **Social auth buttons** — Google and Microsoft OAuth UI (frontend only)

---

## Tech Stack

| Category | Technology | Purpose |
|---|---|---|
| **Framework** | Next.js 16.2 (App Router) | Server-side rendering, routing, build tooling |
| **Language** | TypeScript | Type safety |
| **Styling** | Tailwind CSS 4 | Utility-first CSS with CSS variable theming |
| **UI Primitives** | shadcn/ui (Radix) | 57 accessible, composable UI components |
| **Icons** | Lucide React | Icon library used across all pages |
| **Fonts** | Geist, Geist Mono (Google Fonts) | Typography via `next/font` |
| **Charts** | Custom SVG | All dashboard charts are hand-built SVG |
| **Animations** | tw-animate-css + CSS `@keyframes` | Entry animations and waveform pulses |
| **Analytics** | @vercel/analytics | Production-only analytics (conditional render) |

---

## Project Structure

```
ai-for-bharat/
│
├── app/
│   ├── globals.css              # CSS variables, Tailwind config, base styles
│   ├── layout.tsx               # Root layout — metadata, fonts, analytics
│   └── page.tsx                 # Single-page app with view state machine
│
├── components/
│   ├── landing-page.tsx         # Marketing landing page (421 lines)
│   ├── login-page.tsx           # Login form with split-screen layout
│   ├── signup-page.tsx          # Registration form with waveform illustration
│   ├── auth-modal.tsx           # Login/signup selection modal
│   ├── vartasync-dashboard.tsx  # Main dashboard + live monitoring (1,095 lines)
│   ├── theme-provider.tsx       # next-themes wrapper (unused in current flow)
│   │
│   └── ui/                      # 57 shadcn/ui primitive components
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── chart.tsx            # Recharts wrapper (available but not used by dashboard)
│       ├── sidebar.tsx          # Full sidebar component system
│       ├── toast.tsx / toaster.tsx / use-toast.ts
│       └── ... (50+ more primitives)
│
├── hooks/
│   ├── use-mobile.ts            # Mobile breakpoint detection (768px)
│   └── use-toast.ts             # Toast notification state management
│
├── lib/
│   └── utils.ts                 # cn() — Tailwind class merge utility
│
├── styles/
│   └── globals.css              # Alternative theme file (not imported)
│
├── public/
│   ├── icon.svg                 # Favicon (SVG)
│   ├── icon-light-32x32.png     # Light theme favicon
│   ├── icon-dark-32x32.png      # Dark theme favicon
│   ├── apple-icon.png           # Apple touch icon
│   └── placeholder-*.{png,svg,jpg}  # Placeholder assets
│
├── package.json                 # Dependencies and scripts
├── components.json              # shadcn/ui configuration
├── tsconfig.json                # TypeScript config with path aliases
├── next.config.mjs              # Next.js config (unoptimized images, skip type checks)
└── postcss.config.mjs           # PostCSS with Tailwind plugin
```

---

## Component Architecture

```
page.tsx (View State Machine)
│
├── view === "landing"
│   ├── <LandingPage />           ← Full marketing page
│   └── <AuthModal />             ← Overlay modal (shown on CTA click)
│
├── view === "login"
│   └── <LoginPage />             ← Split-screen login
│
├── view === "signup"
│   └── <SignUpPage />            ← Split-screen registration
│
└── view === "dashboard"
    └── <VartaSyncDashboard />    ← Sidebar + main content
        ├── <DashView />          ← Analytics overview
        │   ├── KPI Cards (4x)
        │   ├── <ConversionChart />
        │   ├── <DashWave />
        │   ├── <IndiaMap />
        │   └── <Spark />
        │
        └── <LiveView />         ← Real-time monitoring
            ├── Lead Queue (filterable)
            ├── Live Voice Stream
            │   ├── <MiniWave />
            │   └── Chat Messages
            ├── <ConfidenceGauge />
            ├── <TrendChart />
            ├── <SentimentChart />
            └── Quick Actions
```

All view switching is managed by a single `useState<View>` in `page.tsx`. There is no client-side router — the entire app lives on the `/` route.

---

## Design System

### Color Palette

| Token | Value | Usage |
|---|---|---|
| `--background` | `#0a0a0f` | Page background (dark) |
| `--foreground` | `#e5e5e5` | Primary text |
| `--primary` / `--accent` | `#00ff88` | Neon green — CTAs, highlights, charts |
| `--secondary` | `#1a1a24` | Card backgrounds, input fields |
| `--muted-foreground` | `#6b6b7b` | Subdued text, labels |
| `--border` | `#2a2a3a` | Borders, dividers |
| `--destructive` | `#ff4444` | Error states, REC indicator |

### Typography

- **Font Family**: Geist (sans) and Geist Mono (monospace) via `next/font/google`
- **Heading sizes**: `text-6xl` (hero) → `text-2xl` (section) → `text-lg` (card titles)

### Visual Effects

- **Glassmorphism**: `backdrop-blur-xl` with semi-transparent backgrounds (`rgba(18,18,26,0.8)`)
- **Neon glow**: `box-shadow: 0 0 20px rgba(0,255,136,0.4)` on accent elements
- **Gradient orbs**: Large blurred circles as ambient background decoration
- **Dot grid pattern**: SVG-based repeating dots on dark backgrounds
- **Animated waveforms**: Pulsing bars with randomized heights and delays

---

## Getting Started

### Prerequisites

- **Node.js** 18 or higher
- **npm** (ships with Node.js)

### Install

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Create optimized production build |
| `npm start` | Serve production build |
| `npm run lint` | Run ESLint |

---

## License

All rights reserved.
