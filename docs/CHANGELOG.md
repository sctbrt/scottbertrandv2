# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-22

### Added

#### Foundation
- Next.js 15 with App Router
- TypeScript in strict mode with additional safety flags
- Tailwind CSS with custom design token configuration
- ESLint with recommended rules

#### Design System
- Token-based CSS custom properties (`styles/tokens.css`)
- Light and dark theme support
- Fluid typography scale with `clamp()`
- Consistent spacing, shadows, and animations
- Reduced motion support

#### UI Components
- Button (primary, secondary, outline, ghost, destructive variants)
- Card (with header, title, description, content, footer)
- Badge (status and category indicators)
- Pill (filter chips)
- Input, Textarea, Select (form fields)
- Label, FormField (form layout)
- Modal (dialog)
- Drawer (slide-out panel)
- Icons (minimal inline SVG set)

#### Navigation
- Responsive sidebar navigation (desktop)
- Expandable on hover behavior
- Position toggle (left/right)
- Mobile drawer navigation
- Theme toggle
- Sticky header with scroll shrink

#### Layout
- PageLayout (unified page structure)
- Section (content sections with container)
- SectionHeader (consistent section headings)
- Footer (site footer with navigation)

#### Content Pipeline
- MDX support for systems/case studies
- Zod schema validation for frontmatter
- Content utilities for reading/filtering
- Reading time calculation

#### Pages
- Homepage with value proposition, pillars, featured work, process
- Systems listing with client-side filtering
- System detail page with MDX rendering
- Services page with package pricing
- Process page with timeline
- About page
- Request page with validated form
- Legal pages (privacy, terms)

#### SEO & Analytics
- Per-page metadata generation
- OpenGraph and Twitter cards
- JSON-LD schemas (Organization, Person, Service, CreativeWork)
- Canonical URLs
- Privacy-focused analytics integration (Cloudflare)

#### Forms
- Project request form
- Zod validation schema
- Analytics tracking (form start, submit, error)
- Success state with confirmation message
- Replaceable submission handler

#### Accessibility
- Skip to content link
- Proper heading hierarchy
- ARIA attributes on interactive elements
- Focus visible states
- Color contrast compliance
- Keyboard navigation support

### Technical Notes

- All components are RSC-compatible (server/client separation)
- No external component libraries for maximum control
- All form validation client-side with Zod
- Analytics abstracted for easy provider switching
- Content stored as files, no CMS dependency

---

## [Unreleased]

### Planned
- Actual form submission handler integration
- Image optimization for system heroes
- Search functionality for systems
- Sitemap generation
- RSS feed for future blog
