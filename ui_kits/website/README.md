# Offbeat Service — Website UI Kit

A hi-fi, click-through prototype of **www.offbeatservice.com**, built against this design system. The kit is deliberately mobile-first (the PRD calls out Instagram-Reels traffic as the primary acquisition channel) and renders the four core surfaces of the site:

| Surface | What it shows |
|---|---|
| **Home** | Hero, three service pillars, jargon-swap section, contact form, WhatsApp FAB |
| **For Individuals** | B2C-focused page — claim-help process and need-based selection |
| **For Insurers** | B2B page — CX-journey + language-transformation services |
| **About** | Founder statement, mission, contact |

Open `index.html` to navigate. The top-right viewport toggle switches between **Desktop** (1280px) and **Mobile** (390px) framings.

## Components

```
Header.jsx         — sticky top nav, language badge, primary CTA, mobile menu
WhatsAppFAB.jsx    — floating bottom-right widget, EN/HI/MR
Footer.jsx         — navy footer with nav, social, language, contact

Hero.jsx           — large display headline + supporting copy + CTA
LanguageBadge.jsx  — the EN|HI|MR pill, reusable
WaveDivider.jsx    — the offbeat wave between sections
ServiceCard.jsx    — illustration + title + copy + link
JargonSwap.jsx     — "policy says / we mean" two-column contrast
StepRow.jsx        — numbered process step
QuoteBlock.jsx     — testimonial / pull-quote panel
ContactForm.jsx    — full lead-gen form, all PRD fields
SectionHeader.jsx  — eyebrow + title + lead

Button.jsx         — primary / secondary / ghost / whatsapp variants
Icon.jsx           — inline-SVG Lucide icon wrapper

App.jsx            — top-level shell + viewport toggle + simple router
```

## What this kit does NOT do

- It is **not production code**. No real form submission, no analytics, no SEO scaffolding, no i18n routing — those are flagged as TODOs for engineering.
- It does not render the full Hindi/Marathi UI (the UI is English-first per the PRD); only consultation-language affordances are localised.
- Imagery is illustrated, not photographic. Real photos are a clear next step.
