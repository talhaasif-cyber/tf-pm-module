# Task Force — Property Management Module

## Project Overview

Full-stack Next.js 14 prototype for the Task Force Property Management SaaS platform.
Covers all four portals: PM Console, Owner Portal, Tenant Portal, and Maintenance Flow.
Includes a landing/login screen to switch between portal roles.

All data is static mock data (no backend). State persists via localStorage.

---

## Setup

```bash
npm install
npm run dev
# Opens at http://localhost:3000
```

---

## Architecture

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (fonts, globals)
│   ├── page.tsx                # Landing / portal selector
│   ├── pm/page.tsx             # PM Console
│   ├── owner/page.tsx          # Owner Portal
│   ├── tenant/page.tsx         # Tenant Portal
│   └── maintenance/page.tsx    # Maintenance Flow
├── components/
│   ├── ui/                     # Shared primitives (Tag, Card, Button, etc.)
│   ├── layout/                 # Sidebar, Topbar (used by all portals)
│   ├── pm/                     # All PM Console screens
│   ├── owner/                  # Owner Portal screens
│   ├── tenant/                 # Tenant Portal screens
│   └── maintenance/            # Maintenance Flow tabs
├── lib/
│   ├── constants.ts            # Brand colours, nav groups
│   ├── data.ts                 # All mock data
│   ├── storage.ts              # localStorage hooks
│   └── utils.ts                # cn(), formatting helpers
└── types/
    └── index.ts                # All shared TypeScript types
```

---

## Brand

| Token        | Hex       | Use                        |
|-------------|-----------|----------------------------|
| `accent`    | `#5580E9` | Primary CTA, active nav    |
| `violet`    | `#885FD5` | Secondary accent, gradients|
| `sidebar`   | `#1C1A3A` | All portal sidebars        |
| `gold`      | `#D97706` | Warnings, STR pricing      |
| `success`   | `#059669` | Paid, active, verified     |
| `danger`    | `#DC2626` | Emergency, overdue         |

Font: **Instrument Sans** (Google Fonts) — headings and body.

---

## Adding a new screen

1. Create `src/components/{portal}/MyScreen.tsx`
2. Export a React component
3. Add an entry to `NAV_GROUPS` in `src/lib/constants.ts`
4. Add the screen to the portal's `SCREENS` map in `src/app/{portal}/page.tsx`

---

## localStorage keys

| Key                     | Type     | Description                     |
|------------------------|----------|---------------------------------|
| `tf_portal`            | string   | Last active portal role         |
| `tf_pm_nav`            | string   | PM Console active nav item      |
| `tf_pm_wo_view`        | string   | kanban \| list                  |
| `tf_pm_str_day`        | number   | Selected STR calendar day       |
| `tf_tenant_maint_tab`  | string   | active \| history \| submit     |
| `tf_maintenance_view`  | string   | flow \| swimlane \| tracker     |
| `tf_maintenance_stage` | string   | Selected stage ID               |
| `tf_owner_nav`         | string   | Owner Portal active nav item    |

---

## Contacts

- **Owner / CBDO:** Talha Asif, P.Eng, PMP — taskforceai@protonmail.com — +966 56 317 6193
- **Engineering Lead:** Ritesh Kumar — Hyderabad team
- **Platform:** Task Force Inc. — www.conceptdash.ca
