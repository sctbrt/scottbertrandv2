# Roadmap

Strategic plan for evolving scottbertrand.com beyond v1.

## Current: v1.0.0 - Foundation

**Status:** Complete

Core conversion-focused platform with:
- Brand identity and design system
- Portfolio/systems showcase
- Service packages and pricing
- Process documentation
- Contact/request flow
- Full SEO implementation

---

## Next: v1.1.0 - Polish & Performance

**Status:** Planning

Focus on refinement and optimization.

### Goals
- Lighthouse scores: Performance 95+, Accessibility 100
- Image optimization pipeline
- Actual form submission handler
- Production analytics setup

### Tasks
- [ ] Integrate form handler (Vercel Edge Functions or similar)
- [ ] Set up Cloudflare analytics with real token
- [ ] Add image optimization for system heroes
- [ ] Implement automatic sitemap generation
- [ ] Add robots.txt generation
- [ ] Performance audit and optimization
- [ ] Accessibility audit and fixes
- [ ] Cross-browser testing

---

## Future: v1.2.0 - Content Expansion

**Status:** Concept

Add blog/insights functionality.

### Goals
- Content marketing foundation
- SEO content strategy support
- Email capture for newsletter

### Tasks
- [ ] `/insights` route implementation
- [ ] Blog post MDX content model
- [ ] Category and tag taxonomy
- [ ] RSS feed generation
- [ ] Newsletter signup component
- [ ] Related posts functionality
- [ ] Reading progress indicator

---

## Future: v2.0.0 - Store

**Status:** Concept

Digital products and templates.

### Goals
- Revenue diversification
- Scalable digital product delivery
- Gumroad or similar integration

### Tasks
- [ ] `/store` route implementation
- [ ] Product content model
- [ ] Payment integration
- [ ] Digital delivery system
- [ ] License management
- [ ] Customer dashboard

---

## Future: v2.x - Tools & Apps

**Status:** Concept

Interactive tools and micro-apps.

### Potential Tools
- Brand color generator
- Typography pairing tool
- Project scope calculator
- Website audit checklist
- Contract template generator

### Potential Apps
- Client portal
- Project tracker
- Invoice generator
- Time tracker

---

## Architecture Principles

### Content Evolution
1. Start with static MDX
2. Add client-side interactivity as needed
3. Consider headless CMS only if editing frequency demands it
4. Never compromise on performance for convenience

### Feature Addition Criteria
- Does it serve the core mission (conversion)?
- Does it add measurable value?
- Can it be implemented without compromising existing quality?
- Is it maintainable long-term?

### Technical Debt Management
- Address issues immediately, not "later"
- Refactor before adding complexity
- Document decisions in DECISIONS.md
- Maintain test coverage as features grow

---

## Not Planned

Explicitly not pursuing:
- Traditional CMS integration (WordPress, etc.)
- Heavy client-side frameworks beyond React
- Server-side user authentication (until needed)
- Complex state management libraries
- Feature bloat for feature's sake
