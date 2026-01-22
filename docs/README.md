# ScottBertrand v2

Brand & Web Systems platform built to convert.

## Overview

This is a greenfield rebuild of scottbertrand.com, designed as a conversion-first platform with foundations that scale to storefronts, blogs, tools, and custom apps without rewrites.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with design tokens
- **Content:** MDX for systems/case studies
- **Validation:** Zod schemas
- **Deployment:** Vercel or Cloudflare

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run production server
npm start

# Type check
npm run type-check

# Lint
npm run lint
```

## Project Structure

```
scottbertrandv2/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── systems/            # Portfolio pages
│   ├── services/           # Services & pricing
│   ├── process/            # Process overview
│   ├── request/            # Contact form
│   ├── about/              # About page
│   └── legal/              # Privacy & terms
├── components/
│   ├── ui/                 # Primitive components
│   ├── layout/             # Layout components
│   ├── forms/              # Form components
│   └── navigation/         # Nav components
├── content/
│   └── systems/            # MDX case studies
├── lib/
│   ├── content.ts          # Content utilities
│   ├── seo.ts              # SEO utilities
│   ├── analytics.ts        # Analytics utilities
│   └── utils.ts            # General utilities
├── styles/
│   ├── tokens.css          # Design tokens
│   └── globals.css         # Global styles
├── types/
│   ├── system.ts           # System types
│   └── services.ts         # Service types
├── public/                 # Static assets
└── docs/                   # Documentation
```

## Design System

The design system is token-based with CSS custom properties that flow through Tailwind. See `styles/tokens.css` for the complete token reference.

### Themes

Light and dark themes are supported from day one. Theme switching is handled via the `.dark` class on the root element.

### Components

Core UI components are in `components/ui/`:
- Button, Card, Badge, Pill
- Input, Textarea, Select, Label, FormField
- Modal, Drawer

### Typography

Font sizes use a fluid scale with `clamp()` for responsive typography without breakpoints.

## Content Model

Systems (case studies) are stored as MDX files in `content/systems/`. Each file requires frontmatter:

```yaml
---
title: "Project Title"
slug: "project-slug"
date: "2024-01-15"
category: "Web Systems"
industries:
  - Retail
  - E-Commerce
capabilities:
  - Next.js Development
  - Performance Optimization
outcomes:
  - 40% faster page loads
hero:
  src: "/systems/project-hero.jpg"
  alt: "Description"
featured: true
status: "Shipped"
localFocus: false
excerpt: "Brief description"
---

Content here...
```

## Routes

### v1 (Active)
- `/` - Homepage
- `/systems` - Portfolio listing
- `/systems/[slug]` - Case study detail
- `/services` - Packages & pricing
- `/process` - How we work
- `/request` - Contact form
- `/about` - About page
- `/legal/privacy` - Privacy policy
- `/legal/terms` - Terms of service

### Future (Architectural placeholders)
- `/insights` - Blog/articles
- `/store` - Digital products
- `/tools` - Utilities
- `/apps` - Web apps
- `/industries/[slug]` - Industry-specific pages

## Environment Variables

```env
# Optional: Analytics
NEXT_PUBLIC_CF_ANALYTICS_TOKEN=your_token

# Optional: Form submission endpoint
NEXT_PUBLIC_FORM_ENDPOINT=your_endpoint
```

## Contributing

This is a personal project. For suggestions or issues, please contact directly.

## License

All rights reserved. This codebase is private and proprietary.
