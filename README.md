# Offbeat Service — Design System

> Simplifying insurance through customer language.

## What is Offbeat Service?

**Offbeat Service** is a niche consultancy in the General Insurance space, based in Maharashtra, India. Its core promise: **bridge the gap between complex insurance structures and the common policyholder**. The "Offbeat" in the name signals a deliberately unconventional posture — warm, plain-spoken, and pro-customer in an industry usually known for the opposite.

It serves two audiences:

- **B2C — Individuals & Families.** Need-based plan selection, claim-settlement assistance (Motor, Health, etc.), and "translation" of policy documents from jargon into customer language.
- **B2B — Insurance Companies.** CX-journey consulting and language transformation — rewriting corporate communication so policyholders actually understand it.

The website is the primary surface for both. It is **English-first in UI**, but consultations are offered in **English, Hindi, and Marathi** — so the brand consistently shows an **EN | HI | MR** language badge throughout, and includes a floating **WhatsApp** widget for direct contact in any of the three.

## Sources used to build this design system

- `uploads/Offbeat_Service_Website_PRD.docx_20260514_133101_0000.pdf` — the only attached source. Contains: project overview, service pillars, technical requirements, contact-form spec, and a visual-identity directive (Deep Blue with Teal/Orange accents; sans-serif typography like Lato or Montserrat).
- **No existing codebase, Figma file, logo, or visual artifact** was provided. Everything in this system is a **first-draft brand interpretation** of the PRD — meant to be a starting point for the founders to react to, not a finished identity. See **Caveats** at the bottom of this file.

## Index

```
README.md                  ← you are here
SKILL.md                   ← agent-skill entry point
colors_and_type.css        ← all design tokens (CSS custom properties)
fonts/                     ← Montserrat + Lato (Google Fonts, OFL)
assets/                    ← logo, language badge, WhatsApp icon, illustrations
preview/                   ← design-system cards (rendered in the Design System tab)
ui_kits/
  website/                 ← the offbeatservice.com marketing site (mobile + desktop)
    README.md
    index.html             ← interactive click-through prototype
    *.jsx                  ← Header, Hero, ServiceCard, JargonSwap, Contact, etc.
```

(The **CONTENT FUNDAMENTALS**, **VISUAL FOUNDATIONS**, and **ICONOGRAPHY** sections are below.)

---

## CONTENT FUNDAMENTALS

The single most important thing about Offbeat Service's voice is the **anti-jargon principle**: every sentence the brand publishes should pass the test "would a 55-year-old shopkeeper in Pune understand this?" If not, it gets rewritten.

### Voice & tone

- **Plain, conversational, human.** Short sentences. Active voice. The brand sounds like a knowledgeable friend, not a corporate broker.
- **Confident, never condescending.** It explains, it doesn't lecture. The reader is treated as a smart adult who simply hasn't been told the truth in plain words before.
- **Quietly opinionated.** Offbeat Service has views — about what's wrong with insurance communication today. It states them. It does not hedge.
- **Warm, slightly dry humour.** Allowed, but never at the customer's expense — only at the absurdity of insurance jargon.

### Pronouns & address

- **"You"** for the reader (always, including B2B pages — the reader is a person).
- **"We"** for Offbeat Service. Never "Offbeat Service helps you…"; always "We help you…".
- **No "the customer"**, **no "the insured"**, **no "policyholder"** in front-stage copy. Those are jargon. Use "you".

### Casing

- **Sentence case** for everything — headlines, buttons, navigation, form labels. **Never Title Case.**
- The wordmark **offbeat service** is set lowercase. The "O" is only capitalised when the brand name appears mid-sentence in body copy.
- Acronyms allowed where universally understood: **EN**, **HI**, **MR**, **B2B**, **B2C**, **CX**, **IRDAI**. Anything else gets spelled out.

### Numerals & units

- Indian numbering — **₹1,20,000**, not ₹120,000.
- **"₹"** symbol, with no space, before the amount.
- Lakhs and crores spelled out in long-form copy ("₹5 lakh cover"), digits in tables.
- Phone numbers in the format **+91 98XXX XXXXX**.

### Emoji & decoration

- **No emoji in product copy or marketing surfaces.** The brand reads as credible, not cute.
- One exception: the WhatsApp floating-widget tooltip may use the WhatsApp glyph (as an icon, not an emoji).
- **Em-dashes (—)** are encouraged for asides. **Curly quotes** ("…", '…'). **No exclamation marks** except in genuinely celebratory contexts (e.g. "claim approved!").

### Multilingual surfaces

- The website UI is English. Consultation copy ("Talk to us in Hindi / Marathi") is shown in-language where it serves the reader: **हिंदी**, **मराठी**.
- Language script must use the correct typeface — **Noto Sans Devanagari** for Hindi and Marathi (loaded alongside Lato).
- Never transliterate Hindi/Marathi into Latin script in finished copy ("Aapki insurance" → ❌). Use Devanagari.

### Examples — Offbeat voice in the wild

| ❌ Insurance-industry default | ✅ Offbeat Service |
|---|---|
| "Comprehensive coverage tailored to your unique needs." | "A plan that fits you — not the other way around." |
| "Submit the requisite documentation to initiate the claim process." | "Send us the documents. We'll start your claim today." |
| "Our esteemed clientele benefits from end-to-end advisory." | "We sit with you until the claim is paid. That's it." |
| "Policyholder grievance redressal mechanism." | "Something went wrong with your claim? We'll fix it." |
| "Get a quote." (button) | "See my options" or "Talk to a human" |

The "jargon swap" pattern — left column in the industry's language, right column in plain English — is so central it appears as a **named component** in the UI kit (`JargonSwap.jsx`).

---

## VISUAL FOUNDATIONS

The visual brief from the PRD is: **deep blue for professionalism, with teal or orange accents for "modern / offbeat", and highly legible sans-serif typography.** This system commits to **deep blue + warm orange + supporting teal**, set against a warm off-white paper background — credible and grown-up, but warmer than the typical fintech navy-on-white.

### Colour vibe

- **Trust-warm, not trust-cold.** Where most insurance brands lean cyan-blue on stark white, Offbeat Service uses an ink-navy on a slightly **warm off-white** (`#FAF6EF`). This avoids the sterile-lab feeling and reads as paper / honest document.
- **Orange does the heavy emotional lifting.** It is reserved for: primary CTAs, the "plain English" side of jargon-swap comparisons, the language-badge highlight, and the WhatsApp brand cue. Used sparingly — never as a fill on more than ~10% of a viewport.
- **Teal is the quiet supporting voice.** Used for B2B accents, secondary tags, illustration strokes, and the "Hindi / Marathi" language pill highlights. Never used for primary CTAs (orange owns that).
- Imagery (when used) is **warm, candid, slightly grainy** — real photographs of real people. No stock-photo handshake-over-spreadsheet. No corporate gradients.

### Typography

- **Montserrat** for display + headings — geometric, confident, slightly editorial at large sizes. Used at weights 600 (semibold) and 700 (bold).
- **Lato** for body, captions, form labels, UI — highly legible at small sizes, friendly humanist proportions. Weights 400 / 500 / 700.
- **Noto Sans Devanagari** for Hindi / Marathi snippets. Weights 400 / 700.
- **No third typeface.** No serif accents. No monospace except inside the (small) developer-facing surfaces.
- Display sizes are **tight** (`line-height: 1.05–1.15`, slight negative tracking at large sizes). Body sets at **1.6** line-height for breathing room.

### Spacing & layout

- **8-pt base grid.** Spacing tokens go `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`.
- Mobile-first. Default container is `100vw - 32px`. Desktop max content width is **1120px** centred; full-bleed sections use `100vw` with `1120px` inner.
- Two-column desktop content uses a generous **64px** gap. Cards are never closer than **24px** apart.
- Hero sections breathe — **96–128px** vertical padding on desktop, **64px** on mobile. Don't compress them.
- Fixed elements: the **top navigation** (translucent, see Transparency); the **floating WhatsApp widget** bottom-right (`24px` from each edge on desktop, `16px` on mobile); the **language badge** lives inside the top nav, not floating.

### Backgrounds

- **No gradients as background fills.** Ever. Gradients are a tired fintech trope and conflict with the "plain, honest" voice.
- Default page background is the warm off-white `#FAF6EF`. Sections that need separation use `#FFFFFF` (pure white) — a *less-warm* white reads as "this is a panel" against the page.
- The deep navy `#0E2A47` is used for **one** big section per page — typically a quote, a CTA band, or the footer. Used too much, it kills the warmth.
- One repeating motif allowed: a **thin wavy line** ("the offbeat") used as a section divider and as the underline beneath active nav items. Never used as a background pattern fill.
- Hero images are framed (rounded, with `16px` radius), never full-bleed-to-edge except on mobile.

### Border radius

- `4px` — chips, small badges, language pills
- `8px` — form inputs, secondary buttons
- `12px` — primary buttons, small cards
- `16px` — image frames, content cards
- `24px` — hero illustrations, large panels
- **No fully-round** corners (`9999px`) on anything except the WhatsApp FAB and avatar circles.

### Shadows & elevation

A two-level shadow system. Very restrained — the brand prefers borders to shadows.

- **`shadow-1`** — `0 1px 2px rgba(14, 42, 71, 0.06), 0 1px 1px rgba(14, 42, 71, 0.04)`. Cards at rest.
- **`shadow-2`** — `0 8px 24px rgba(14, 42, 71, 0.10), 0 2px 6px rgba(14, 42, 71, 0.06)`. Hover-lifted cards, the WhatsApp FAB, dropdowns.
- **No inner shadows.** No coloured shadows. No glow effects.

### Borders

- Default hairline is `1px solid rgba(14, 42, 71, 0.10)` (navy at 10% opacity over the warm bg). Reads as "drawn in pencil" rather than "boxed".
- Hovered/active borders darken to `rgba(14, 42, 71, 0.24)`.
- Focus ring is **2px** orange (`#F26B3A`) with **2px** offset — high-contrast, accessibility-first.

### Hover & press states

- **Primary button (orange):** hover deepens to `#D8552A`; press shrinks to `transform: scale(0.98)` over `90ms`.
- **Secondary button (navy outline):** hover fills with navy at `8%`; press fills at `16%`.
- **Text links:** underline on hover (animated `text-decoration-thickness` from 1px → 2px); navy → orange colour shift only on truly conversational links, not nav links.
- **Cards:** hover lifts from `shadow-1` to `shadow-2` and translates `-2px` on Y. `180ms ease-out`.
- **No background-colour flash** on tap (mobile). Use a brief `opacity: 0.9` for `120ms` instead.

### Animation

- **Quiet motion only.** `cubic-bezier(0.2, 0.8, 0.2, 1)` is the house easing — a soft ease-out with no bounce.
- Durations: micro-interactions **120–180ms**; section reveals on scroll **400ms**; nothing longer.
- **No parallax. No autoplaying carousels. No "scroll-jacked" pinned sections.** Static beats clever.
- Page transitions are instant. Skeleton states use a single shimmer pass, not a looping pulse.

### Transparency & blur

- The **top navigation** uses `backdrop-filter: blur(12px)` over `rgba(250, 246, 239, 0.78)` — the warm bg, semi-transparent — so content scrolls subtly under it.
- The **language badge** background uses `rgba(14, 42, 71, 0.04)` against the warm bg, no blur.
- **No glassmorphism panels** in the body of the page. Blur is reserved for floating chrome.

### Cards

A card is: warm-off-white or pure-white fill, **1px** hairline border, **16px** radius, **24px** padding (32px on desktop), `shadow-1` at rest. Headline in Montserrat 600, supporting copy in Lato 400. **No coloured left-border accent stripes** — that's a tropey saas pattern that conflicts with this brand.

### Imagery & illustration

- Photography is **warm, candid, documentary** — slight grain, golden-hour light, real people. Maharashtra-grounded where relevant (a Pune street, an Aurangabad shopfront) rather than generic stock.
- Illustration, if used, is **flat 2-colour line art** (navy line, orange highlight) — never gradient-y, never 3D-isometric, never the "Corporate Memphis" wavy-armed-people style.
- All hero imagery is colour-graded toward warm tones (`temperature: +200K` in editing terms).

### Layout rules — fixed elements

| Element | Position | Spacing |
|---|---|---|
| Top nav | `position: sticky; top: 0` | `64px` tall mobile, `72px` desktop |
| Language badge | Inside top nav, right-aligned | `12px` from logo / CTA |
| WhatsApp FAB | `position: fixed; bottom + right` | `16px` mobile, `24px` desktop |
| Footer | End of page, navy background | Full-bleed |

---

## ICONOGRAPHY

### Icon system

- **Lucide Icons** (https://lucide.dev) is the chosen library. Reasons: open-licensed (ISC), `1.5px` stroke is a near-perfect match for the brand's "drawn-in-pencil" hairline weight, and the library covers every UI need Offbeat Service has (phone, message, shield, file-text, check, chevron, menu, X, globe, map-pin, languages, hand-coins, briefcase, headset).
- **Linked from CDN** — see `colors_and_type.css` for the import. Not vendored. A local copy is provided in `assets/icons/` for the most-used icons so HTML mocks render offline.
- **Stroke width:** Lucide's default `1.5` is kept. Never bump to `2` — it makes them feel chunky and clashes with Lato's stroke contrast.
- **Icon colour:** inherits from text `currentColor`. Active / branded icons are explicitly coloured navy or orange.
- **Sizing:** `16 / 20 / 24 / 32`. Body-inline icons are `16`. UI buttons are `20`. Section iconography is `32`.

> **Substitution flag:** the PRD did not specify an icon library. Lucide is a designer pick — open, consistent, and stroke-matched to the brand's voice. If the founders want to swap to **Phosphor (light)** or **Tabler**, both are stylistically compatible and the swap is a one-line CDN change.

### Logo & brand marks

- **`assets/logo.svg`** — primary horizontal wordmark, navy on transparent. Lockup is **lowercase "offbeat service"** with a small **wave glyph** (the "offbeat" — a single sine ripple) replacing the dot of the "i" / sitting before the wordmark.
- **`assets/logo-mark.svg`** — the wave glyph alone, square. Used for favicon, app icon, social avatar.
- **`assets/logo-white.svg`** — same wordmark inverted for use on the navy footer / quote band.
- The wordmark is **never** stretched, recoloured outside the approved palette, or set in a non-Montserrat substitute.

> **Substitution flag:** no logo was provided. The SVG wordmark in this folder is a designer-drafted placeholder using Montserrat 700 + a custom wave glyph. **Replace it with the real logo before shipping.**

### Other visual assets

- `assets/language-badge.svg` — the `EN | HI | MR` pill, reusable across surfaces.
- `assets/whatsapp.svg` — WhatsApp's official brand glyph (used inside the floating widget). Trademark of Meta.
- `assets/wave-divider.svg` — the thin offbeat-wave divider used between sections.
- `assets/illus-claim.svg`, `assets/illus-selection.svg`, `assets/illus-b2b.svg` — three flat 2-colour service illustrations.

### Emoji & unicode

- **No emoji** in product or marketing. (One narrow exception: in the WhatsApp widget's tooltip, the WhatsApp glyph itself — but that's an SVG asset, not a unicode emoji.)
- **No unicode icons** (✓, ★, →) — even the checkmark in feature lists uses the Lucide `check` SVG. Consistency matters.

---

## Caveats — read this

This design system is a **first-pass brand interpretation** built from a PRD only. Specifically:

- **No real logo.** The wordmark in `assets/logo.svg` is a designer draft. Replace it.
- **The colour values** (`#0E2A47`, `#F26B3A`, `#2BB5A6`) are designer-chosen within the PRD's "deep blue + teal/orange" brief. They're a coherent system but not "the brand's official colours" — there are none yet.
- **No real photography.** Image slots in the UI kit are placeholders.
- **Lato + Montserrat** are pulled directly from the PRD's example fonts. If the founders want a more distinctive pair (e.g. Manrope + Lora), this is a swap of two files.
- **Hindi / Marathi sample copy** in the UI kit is conservative ("नमस्ते", "मराठीत बोला"). A native speaker should review final copy.
- **WhatsApp brand glyph** is used under fair-use for a real WhatsApp deeplink. Confirm trademark guidelines before launch.

## Clear ask to iterate

To make this perfect, the founders should send:

1. **A real logo** — even a napkin sketch.
2. **Confirmation on the palette** — is deep navy + warm orange + supporting teal the direction, or do you want to try a different deep-blue (e.g. Prussian) or a different accent (e.g. mustard)?
3. **One real photograph** of the founder / team — to anchor the "talk to a human" promise visually.
4. **Two or three real "jargon-swap" examples** from policies you've worked on. The `JargonSwap` component shines with real examples.
