# Architectural Decision Records

This document captures key architectural decisions made during development. Each decision includes context, options considered, and rationale.

---

## ADR-001: Next.js App Router

**Date:** 2025-01-22
**Status:** Accepted

### Context
Need a React framework that supports server-side rendering, static generation, and modern React patterns. The site requires excellent SEO, fast performance, and developer experience.

### Options Considered
1. **Next.js (App Router)** - Latest Next.js with RSC support
2. **Next.js (Pages Router)** - Stable, well-documented
3. **Remix** - Full-stack React framework
4. **Astro** - Content-focused, partial hydration

### Decision
Next.js 15 with App Router.

### Rationale
- App Router is the future of Next.js; investment in latest patterns
- Server Components align with performance goals
- Excellent Vercel deployment integration
- Strong ecosystem and documentation
- TypeScript support is first-class

### Consequences
- Must separate server and client components explicitly
- Some libraries may not be RSC-compatible
- Learning curve for those unfamiliar with App Router patterns

---

## ADR-002: No Component Library Dependency

**Date:** 2025-01-22
**Status:** Accepted

### Context
Need UI components for buttons, cards, forms, modals, etc. Must be accessible, customizable, and not add significant bundle size.

### Options Considered
1. **Build from scratch** - Full control, no dependencies
2. **Radix UI + custom styles** - Accessible primitives
3. **shadcn/ui** - Copy-paste components
4. **Chakra UI** - Full component library

### Decision
Build components from scratch with accessibility patterns.

### Rationale
- Maximum control over every aspect of the design
- No dependency updates to manage
- Smaller bundle size
- Learning and understanding every line of code
- Can adopt patterns from Radix/shadcn as needed

### Consequences
- More initial development time
- Must ensure accessibility compliance manually
- No community updates for edge cases

---

## ADR-003: Token-Based Design System

**Date:** 2025-01-22
**Status:** Accepted

### Context
Need a systematic approach to colors, typography, spacing, etc. Must support light/dark themes and be maintainable long-term.

### Options Considered
1. **CSS Custom Properties** - Native, no build step
2. **Tailwind theme only** - All config in tailwind.config
3. **CSS-in-JS (Styled Components, etc.)** - Component-scoped
4. **Design token tools (Style Dictionary)** - Generated tokens

### Decision
CSS Custom Properties (tokens.css) flowing into Tailwind config.

### Rationale
- Native browser support, no runtime overhead
- Single source of truth in tokens.css
- Easy theme switching via CSS class
- Tailwind utilities still available via config mapping
- Inspectable in browser devtools

### Consequences
- Must maintain both tokens.css and Tailwind config
- Some duplication between CSS vars and Tailwind values
- IDE support varies for CSS custom properties

---

## ADR-004: MDX for Content

**Date:** 2025-01-22
**Status:** Accepted

### Context
Case studies need rich content with potential for custom components. Content should be version-controlled and not require a CMS.

### Options Considered
1. **Plain Markdown** - Simple but limited
2. **MDX** - Markdown with JSX components
3. **Headless CMS** - Contentful, Sanity, etc.
4. **JSON/YAML** - Structured data only

### Decision
MDX files with Zod-validated frontmatter.

### Rationale
- Version controlled with code
- Can embed React components when needed
- No external service dependency
- Zod ensures type safety for frontmatter
- Easy to migrate to CMS later if needed

### Consequences
- Non-technical users cannot edit without code access
- Must build content preview/editing workflow if needed
- MDX rendering adds some complexity

---

## ADR-005: Vertical Sidebar Navigation

**Date:** 2025-01-22
**Status:** Accepted

### Context
User requested dynamic navigation inspired by Radiance.family and Dropbox Brand. Desktop needs distinctive, modern nav pattern.

### Options Considered
1. **Traditional top navbar** - Familiar, space-efficient
2. **Vertical sidebar** - Modern, app-like feel
3. **Hamburger menu only** - Minimal but hidden
4. **Hybrid** - Top bar + sidebar

### Decision
Vertical sidebar that collapses to icons and expands on hover, with separate mobile drawer.

### Rationale
- Distinctive visual presence
- App-like experience aligns with "systems" branding
- Expand-on-hover provides progressive disclosure
- Position toggle adds personalization
- Clear separation between desktop and mobile experiences

### Consequences
- Takes horizontal space on desktop
- Must handle various screen sizes carefully
- Expand animation must be smooth and not jarring

---

## ADR-006: Privacy-Focused Analytics

**Date:** 2025-01-22
**Status:** Accepted

### Context
Need to track basic usage metrics without compromising user privacy or requiring cookie consent banners.

### Options Considered
1. **Google Analytics** - Industry standard, feature-rich
2. **Cloudflare Web Analytics** - Privacy-first, no cookies
3. **Plausible** - Privacy-focused, paid
4. **No analytics** - Maximum privacy

### Decision
Cloudflare Web Analytics.

### Rationale
- No cookies, no user tracking across sites
- No consent banner required
- Free with Cloudflare (existing provider)
- Provides essential metrics without bloat
- GDPR/CCPA compliant by design

### Consequences
- Less granular data than Google Analytics
- No cross-session user journeys
- Limited event tracking capabilities

---

## ADR-007: Form Validation with Zod

**Date:** 2025-01-22
**Status:** Accepted

### Context
Contact form needs validation. Should be type-safe and provide good error messages.

### Options Considered
1. **Zod** - TypeScript-first schema validation
2. **Yup** - Popular, flexible
3. **Native HTML validation** - No JavaScript needed
4. **React Hook Form + resolver** - Form library approach

### Decision
Zod schemas with manual form handling.

### Rationale
- Already using Zod for content schemas
- TypeScript inference from schema
- Can use same schema server-side
- No additional form library needed for simple form

### Consequences
- Manual form state management
- Must implement error display ourselves
- Could add react-hook-form later if forms get complex

---

## Future Decision Points

Topics to decide when relevant:

- **Form submission handler** - Vercel Edge vs Cloudflare Workers vs third-party
- **Image optimization** - Next/Image vs Cloudflare Images vs manual
- **CMS integration** - If/when to add, which provider
- **Authentication** - If needed, which approach
- **Testing strategy** - Unit, integration, E2E split
