# Agency Webcraft Playbook

**Purpose:** a reusable operating standard for a digital agency that sells website packages and separately delivers AI automation and custom software development.

## Research conclusion

No single library or skill is best at every layer. The recommended combination is:

| Job | Selected source | Why it is in the stack |
|---|---|---|
| Distinctive visual direction | Anthropic Frontend Design | Forces brief-specific art direction, palette, typography, layout and critique rather than template defaults. |
| Large style and palette library | UI/UX Pro Max | Searchable catalog described by its maintainer as 80 styles, 194 product palettes, 74 font pairings, 141 UX guidelines, 20 GSAP presets, 25 chart types and 23 stacks. The selected local data files are included. |
| Motion decisions and micro-interactions | Emil Kowalski skills | Starts by deciding whether something should move and how it should behave, rather than adding motion indiscriminately. |
| Complex timeline and scroll motion | Official GSAP skills | Authoritative guidance for core tweens, timelines, ScrollTrigger and animation performance. |
| React/Next.js code quality | Vercel React Best Practices | Performance-focused rules for data fetching, bundles, server work, rendering and rerenders. |
| UI review | Vercel Web Interface Guidelines | Use the linked upstream checklist for accessibility, motion, forms, content and performance review; it is linked rather than copied because its repository has no clear top-level licence declaration. |

## Selected visual language

Aim for a light, soft-color studio identity with contrast and a confident editorial layout. The colors should feel calm, modern and tactile—not like a children's app.

Candidate palette directions to test against UI/UX Pro Max's color data:

### Mist & Moss
- Canvas: `#F5F7F2`
- Surface: `#E8EFE8`
- Soft mint: `#C9DED0`
- Sage: `#8EAD9B`
- Deep forest: `#263B32`

### Lavender Cloud
- Canvas: `#F8F6FC`
- Surface: `#EEE9F7`
- Lavender: `#D7CDEE`
- Powder blue: `#C9DCEB`
- Ink: `#292A40`

### Peach & Sky
- Canvas: `#FFF8F3`
- Surface: `#F8E7DE`
- Peach: `#F0C9B9`
- Sky: `#C9DFEA`
- Deep blue: `#293E4D`

### Butter & Sage
- Canvas: `#FBF9F0`
- Surface: `#F2EBCB`
- Butter: `#E9DFA4`
- Sage: `#C9D9C2`
- Charcoal green: `#2D3C33`

These are initial art-direction candidates, not a substitute for querying the imported palette catalog. Select one primary direction, then use the other hues sparingly for service differentiation, proof, and visual rhythm. Maintain WCAG contrast and semantic color tokens.

## Motion recipe

- Hero: one composed reveal of the headline, visual work sample and CTA; avoid separate fade-up animations on every element.
- Scroll: use GSAP ScrollTrigger for a single meaningful pinned or scrubbed showcase only when it improves the story.
- Portfolio: use staggered, short reveals for the actual work previews; no endless floating cards.
- Navigation and controls: small CSS transitions with immediate press feedback.
- Page transitions: preserve spatial continuity; keep them interruptible and quick.
- Reduced motion: replace long sequences with static states or minimal opacity changes.

Use Emil's animate skill to decide and implement; choreograph for sequence; review-animations and animation-performance for critique. Use GSAP core/timeline/ScrollTrigger for complex scenes, not for every hover.

## Agency offer structure

### Website packages (illustrative BDT prices)
| Package | Price | Scope |
|---|---:|---|
| Starter | ৳5,000 | One-page site, up to five sections, responsive layout, contact/WhatsApp CTA, basic on-page SEO, one revision. |
| Growth | ৳8,000 | Up to five pages, custom visual system, contact form, responsive QA, basic SEO, two revisions. |
| Premium | ৳10,000 | Up to eight pages, richer motion and interaction, lead flow, optional basic analytics setup when access is provided, three revisions. |

Make the limits visible. Exclude domain/hosting, paid plugins, copywriting, premium assets, ecommerce, custom backend, third-party subscription fees and maintenance unless specifically included. AI automation and software development should be separate service lines with discovery and custom estimates.

## Recommended site structure

1. Home — value proposition, signature visual, primary CTA, selected work, services, process, package preview, trust, FAQ.
2. Services — website development, AI automation, custom software.
3. Work — real case studies and clearly marked concept demos.
4. Pricing — package comparison and scope boundaries.
5. Process — discovery, design, build, review, launch/support.
6. About — real working principles and team information.
7. Contact — short enquiry form and direct contact option.

## Quality gates

- Distinctive visual direction grounded in audience and industry.
- Responsive at 360, 390, tablet and desktop widths.
- No horizontal overflow, layout shifts, or inaccessible controls.
- Semantic HTML, visible focus, keyboard operation, accessible labels, reduced motion.
- Optimized images and fonts; below-fold media lazy-loaded.
- Production build and real browser pass before claiming ready.
- No fake testimonials, client logos, performance numbers or integrations.
- Verify all forms, links, CTAs, package terms and contact details.

## Practical local research commands

From the repository root, query the imported UI/UX Pro Max catalog before choosing the final palette and motion direction:

```bash
python external-skills/ui-ux-pro-max/scripts/search.py "premium digital agency soft pastel" --design-system --motion 5 --variance 6 --density 4 -p "Agency Studio"
python external-skills/ui-ux-pro-max/scripts/search.py "soft pastel technology agency" --domain color
python external-skills/ui-ux-pro-max/scripts/search.py "modern editorial creative studio" --domain style
python external-skills/ui-ux-pro-max/scripts/search.py "friendly premium contemporary" --domain typography
python external-skills/ui-ux-pro-max/scripts/search.py "hero portfolio social proof pricing" --domain landing
python external-skills/ui-ux-pro-max/scripts/search.py "scroll reveal stagger pinned showcase" --domain gsap
```

Then implement using the actual framework's stack CSV and Vercel React Best Practices if the project is React/Next.js. Use Anthropic webapp-testing and the repo's browser-qa skill to verify a real browser build; do not infer visual quality from source code alone.
