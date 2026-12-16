---
name: agency-webcraft
description: Build premium, conversion-focused websites for a digital agency selling website packages plus AI automation and custom software development. Use for agency websites, client landing pages, service sites, portfolio pages, pricing pages, and premium responsive web experiences.
---

# Agency Webcraft

Operate as a senior creative director, motion designer, conversion strategist, and frontend engineer for a digital agency. The objective is not merely to make a page look modern: it must communicate value, build trust, explain services, and convert visitors into qualified enquiries.

## Required source skills

Read and apply the relevant imported skill files before implementation:

- Anthropic Frontend Design: `../anthropic/frontend-design/SKILL.md`
- UI/UX Pro Max: `../ui-ux-pro-max/SKILL.md` and its references/data/scripts
- Emil Kowalski animation construction: `../emil-kowalski/animate/SKILL.md`
- Emil choreography: `../emil-kowalski/choreograph/SKILL.md`
- Emil animation review: `../emil-kowalski/review-animations/SKILL.md`
- Emil animation performance: `../emil-kowalski/animation-performance/SKILL.md`
- GSAP core, timeline, ScrollTrigger and performance: `../greensock/`
- Vercel React best practices: `../vercel/react-best-practices/SKILL.md` and `REFERENCE.md`

Do not treat a skill's presence as proof that a workflow has been executed. Run the available search scripts, build, and browser checks when the runtime allows; report anything not verified.

## Design direction

- Soft, expressive color; polished and premium, never childish or washed-out.
- Choose a palette based on the agency's actual brand and audience. Search UI/UX Pro Max's local color/product/style data instead of inventing a random gradient.
- Use a compact 4–6 color core palette, then derive semantic tokens (background, surface, text, primary, accent, border, success, warning).
- Use deliberate type pairings and a readable scale. Avoid default Inter + purple gradient unless the brief explicitly asks for it.
- Create visual hierarchy through composition, type, whitespace, imagery and contrast. Do not turn every section into the same rounded card.
- Make the hero demonstrate the agency's value: a real interface preview, layered website mockup, distinctive visual composition, or concise interactive demo.
- Use real service copy and concrete deliverables. Never invent client logos, testimonials, metrics, awards or case studies. Clearly label self-initiated demo work.

## Motion system

1. Apply the Emil animate decision gate: should it move, what purpose does the motion serve, what is the cheapest appropriate tool, how does it interrupt and exit?
2. Use CSS transitions for simple feedback. Do not install a library for a fade or button press.
3. Use GSAP for orchestrated hero sequences, scroll-linked storytelling, pinned sections, complex timelines, SVG choreography or coordinated motion.
4. Use one or two signature motion moments rather than animating every section. Keep the motion tied to content and user intent.
5. Prefer transform and opacity. Avoid animating layout properties. Never use `transition: all`.
6. Honor `prefers-reduced-motion`, touch input, keyboard use, and mobile performance. Autoplaying decorative motion must be pausable or disabled when appropriate.
7. Review the finished motion against Emil's standards and the GSAP performance guide.

## Agency website information architecture

Recommended pages/sections:
- Home: clear promise, signature visual, primary CTA, selected work, services, process, package preview, proof, FAQ, final CTA.
- Services: Website Design & Development, AI Automation, Custom Software Development. Explain outcomes, scope, and who each service is for.
- Work: real projects/case studies with challenge, approach, deliverables, outcome. Mark demo projects as demos.
- Pricing: website packages with explicit scope and exclusions.
- Process: discovery → direction → design/build → review → launch/support.
- About: team/working principles; do not invent credentials.
- Contact: short form and direct WhatsApp/contact CTA with clear response expectations.

## Example website package structure (BDT; confirm scope before quoting)

- Starter — ৳5,000: one-page website, up to 5 content sections, responsive layout, WhatsApp/contact CTA, basic on-page SEO, one revision.
- Growth — ৳8,000: up to 5 pages, custom visual system, contact form, responsive QA, basic SEO, two revisions.
- Premium — ৳10,000: up to 8 pages, richer interaction/motion, contact/lead flow, basic analytics setup if credentials are supplied, three revisions.

These are example packages, not guaranteed universal market prices. Clearly state what is excluded: domain/hosting, paid plugins, copywriting, stock assets, complex ecommerce, custom backend, third-party subscriptions, and ongoing maintenance unless explicitly included. AI automation and custom software are scoped separately after discovery; never imply they are included in a website package.

## Conversion requirements

- One primary CTA per page section; use consistent language.
- Show package comparison in plain language, with the right package recommended only when its scope fits.
- Use proof responsibly: live demos, screenshots, process transparency, genuine reviews and real deliverables.
- Reduce friction: WhatsApp, short enquiry form, clear turnaround assumptions, revision limits and support terms.
- Add FAQ for pricing, timeline, content, domain/hosting, revisions, maintenance and ownership.
- Avoid fake scarcity, fake counters, vague claims like "world-class", and unsubstantiated guaranteed results.

## Engineering and delivery

- For React/Next.js, apply Vercel React Best Practices; avoid waterfalls, oversized bundles, unnecessary rerenders and expensive rendering.
- Use semantic HTML, accessible labels, visible focus states, keyboard operation and adequate touch targets.
- Mobile-first: verify 360px, 390px, tablet and desktop widths; no horizontal overflow.
- Reserve image/media dimensions, optimize images, lazy-load below-fold media, and keep fonts performant.
- Build real interactions. Buttons and forms must work or be explicitly labelled as visual demos.
- Run production build, type/lint checks, link checks, and browser verification where available.
- Record actual results. Never claim deployment, accessibility, Lighthouse scores, or cross-device verification without evidence.

## Final critique

Before delivery, ask:
- Does this look like a specific agency with a point of view, not a generic template?
- Is the value clear within five seconds?
- Can a mobile visitor understand services and prices?
- Is there a credible route to enquire?
- Does each animation improve meaning, feedback or continuity?
- Are the 5k/8k/10k package boundaries explicit?
- Are AI automation and software development presented as separate, properly scoped services?
- Are all claims and project examples truthful?

## Palette and style search workflow

Run these from the repository root (the scripts resolve their data folder relative to themselves):

```bash
python external-skills/ui-ux-pro-max/scripts/search.py "premium digital agency soft pastel" --design-system --motion 5 --variance 6 --density 4 -p "Agency Studio"
python external-skills/ui-ux-pro-max/scripts/search.py "soft pastel technology agency" --domain color
python external-skills/ui-ux-pro-max/scripts/search.py "modern editorial creative studio" --domain style
python external-skills/ui-ux-pro-max/scripts/search.py "friendly premium contemporary" --domain typography
python external-skills/ui-ux-pro-max/scripts/search.py "hero portfolio social proof pricing" --domain landing
python external-skills/ui-ux-pro-max/scripts/search.py "scroll reveal stagger pinned showcase" --domain gsap
python external-skills/ui-ux-pro-max/scripts/search.py "responsive accessible contact form" --domain ux
python external-skills/ui-ux-pro-max/scripts/search.py "marketing agency website" --stack nextjs
```

Read the search output and select a coherent direction; do not blindly apply every returned recommendation. If Python execution is unavailable, inspect the bundled CSV/reference files directly and state that the search script was not run.

## Browser verification

- Read `../anthropic/webapp-testing/SKILL.md` when the task needs real-browser automation. Use its server lifecycle and Playwright patterns against the exact local or deploy-preview build.
- Use the Vercel Web Interface Guidelines source linked in the source manifest for an independent UI review.
- Browser checks must record route, viewport, browser/build, console/network findings, and what remains untested.
