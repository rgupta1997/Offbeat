---
name: offbeat-service-design
description: Use this skill to generate well-branded interfaces and assets for Offbeat Service — a Maharashtra-based General Insurance consultancy whose brand promise is "simplifying insurance through customer language". Use for production code or throwaway prototypes / mocks / decks. Contains the brand's design tokens (deep-navy + warm-orange palette, Montserrat + Lato type, Devanagari support), logos, illustrations, icon library, and a website UI kit with reusable React components.
user-invocable: true
---

# Offbeat Service — Design Skill

Read **`README.md`** first — it contains the full brand brief, content fundamentals, visual foundations, and iconography rules. Then explore the other files as needed:

- `colors_and_type.css` — the design tokens (CSS custom properties). Always `@import` this at the top of any new HTML you make.
- `fonts/` — Montserrat (display), Lato (body), Noto Sans Devanagari (Hindi / Marathi).
- `assets/` — logos (`logo.svg`, `logo-white.svg`, `logo-mark.svg`), service illustrations (`illus-claim.svg`, `illus-selection.svg`, `illus-b2b.svg`), the `wave-divider.svg`, `language-badge.svg`, `whatsapp.svg`, and a curated set of Lucide `icons/`.
- `preview/` — atomic design-system specimens. Read these to see exact spacing, colour usage, button states, the JargonSwap component, the WhatsApp FAB, the top nav, the contact form.
- `ui_kits/website/` — a hi-fi interactive prototype of `offbeatservice.com`, broken into small reusable JSX components. Copy components when you need to compose new mockups.

## Working rules

- The brand is **"insurance, in plain English"** — the voice is everything. **Sentence case** for all UI copy. **Lowercase** wordmark. **No emoji.** Reference the *Content Fundamentals* section of the README on every piece of copy you write.
- Colour: navy is the body, **orange owns CTAs**, teal supports B2B contexts. Never use orange on more than ~10% of a viewport. Never invent new colours — the palette in `colors_and_type.css` is complete.
- Type: **Montserrat 700** for display, **Lato** for everything else, **Noto Sans Devanagari** for any `lang="hi"` or `lang="mr"` content. Don't introduce a third typeface.
- **Always include the `EN | HI | MR` language badge** in the top navigation, and the floating **WhatsApp FAB** at the bottom-right of any full-page mock. Both are non-negotiable brand affordances.
- The **JargonSwap** component (left column muted + struck-through, right column orange-bordered with the plain-English version) is the brand's signature pattern. Use it wherever you can.
- No gradients as background fills. No glass-morphism in body content. No drop-shadows with colour. Stick to the two-level shadow system in the tokens.

## When invoked

If the user invokes this skill without other guidance, ask them what they want to build or design (a slide, a landing-page section, an email, a social asset, a feature mock). Ask follow-ups, then act as an expert designer. Output a single self-contained HTML artifact (importing `colors_and_type.css` and the relevant assets), unless they're working in production code — in which case copy assets/tokens out and reference the design rules as your guide.

If you can't find a component you need in `ui_kits/website/`, compose a new one from the existing tokens and atomic components rather than starting from scratch.
