# OffbeatService — Website

Static single-page website for OffbeatService, an insurance education and awareness platform based in Pune, Maharashtra. Built per the BRD, PDR, and Website Content specifications.

## What's inside

```
offbeatservice/
├── index.html              # 8 sections: Home, About, Vision, Services, Customer Views, Real Problems, FAQs, Contact
├── styles.css              # All component CSS (~700 lines)
├── i18n.js                 # EN / HI / MR translation dict + SPA routing + interactions
├── colors_and_type.css     # Brand design tokens (colors, fonts, spacing, shadows)
├── assets/                 # SVG logos, illustrations, icons
└── fonts/                  # Montserrat, Lato, Noto Sans Devanagari (woff2)
```

## Run locally

It's a static site — no build step, no dependencies.

**Option 1: Just open the file**

```
Double-click index.html  →  opens in your default browser
```

**Option 2: Local web server** (recommended for development — fixes some browser quirks with `file://`)

```bash
# Python 3 (most systems)
cd offbeatservice
python -m http.server 8000
# then open http://localhost:8000

# Or Node.js
npx serve .
```

## Deploy (free)

Drop the entire `offbeatservice/` folder onto either of these:

- **Netlify**: drag-and-drop at https://app.netlify.com/drop — live in seconds.
- **Vercel**: `npx vercel` inside the folder, or import the folder via dashboard.
- **GitHub Pages**: push to a repo, enable Pages on main branch root.
- **Cloudflare Pages**: same as above; free SSL included.

No backend needed.

## Before launch — replace these placeholders

| Placeholder | Where to find it | Replace with |
|---|---|---|
| `+91 98XXX XXXXX` | Contact page, footer, WhatsApp FAB | Real WhatsApp Business number |
| `https://wa.me/919800000000` | WhatsApp links (search globally) | `https://wa.me/91<your number>` |
| `hello@offbeatservice.com` | Contact page, footer | Real email address |
| Contact form `<form id="contact-form">` | `index.html` near bottom of contact page | Wire to Google Forms / Formspree — see below |

## Wire the contact form to Google Forms (free)

1. Create a Google Form with these fields, in this order: Name, Phone, Type, Need, Language, Message.
2. Click ⋮ → "Get pre-filled link", fill any value in each field, click "Get link". The URL contains `entry.XXXXXXXX` parameters — these are the field IDs.
3. The form action URL is the same URL but ending in `/formResponse` instead of `/viewform`.
4. Edit `i18n.js`, find the `form.addEventListener('submit', ...)` block, and replace the placeholder with:

```js
form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData();
  data.append('entry.AAAAAAA', document.getElementById('cf-name').value);
  data.append('entry.BBBBBBB', document.getElementById('cf-phone').value);
  data.append('entry.CCCCCCC', document.getElementById('cf-type').value);
  data.append('entry.DDDDDDD', document.getElementById('cf-need').value);
  data.append('entry.EEEEEEE', document.querySelector('input[name="lang"]:checked').value);
  data.append('entry.FFFFFFF', document.getElementById('cf-msg').value);
  fetch('https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse', {
    method: 'POST', mode: 'no-cors', body: data
  });
  document.getElementById('contact-form').style.display = 'none';
  document.getElementById('form-success').style.display = 'flex';
});
```

Alternative: [Formspree](https://formspree.io/) free tier accepts up to 50 submissions/month with no JS setup — change `<form>` to `<form action="https://formspree.io/f/your-id" method="POST">` and remove the JS handler.

## Language switcher

- Three clickable spans in the header badge (`EN | HI | MR`) trigger `applyLanguage(lang)` in `i18n.js`.
- Selected language is saved to `localStorage` under the key `offbeat-lang`.
- On first visit, the script checks `navigator.language` — if it starts with `hi` or `mr`, it auto-applies that language.
- All translatable elements use `data-i18n="key"` attributes; placeholders use `data-i18n-ph`.
- Devanagari script uses Noto Sans Devanagari (auto-applied via `:lang(hi)` / `:lang(mr)` in `colors_and_type.css`).

To add/edit a translation, open `i18n.js` and update the `I18N.en / I18N.hi / I18N.mr` objects. All three should have the same keys.

## SEO note

This is a JS-routed SPA — Google can crawl it but each "page" shares the same URL (just a different `#hash`). For better SEO post-launch, consider migrating to multi-page (one `.html` file per section), or add a build step that pre-renders each section. Both are out of scope for the launch.

## Compliance reminders (from BRD)

- ✅ No "IRDAI-licensed advisory" claims anywhere — replaced with "Insurance educators, not agents".
- ✅ Disclaimer banner above footer on every page.
- ✅ Footer copyright is "Insurance education and awareness" — no IRDAI reference.
- ✅ Services page has an explicit "we do not sell insurance / settle claims / act as agent" footnote.
- ✅ The "94% claim success rate" stat (claims-handling claim) has been rewritten to "94% of clients said they felt more prepared".
- ✅ All "we'll fight your claim" / "we sit with you at the insurer's office" language is gone.

If you add new copy later, avoid the words `advisor`, `advisory`, `broker`, `agent`, `sell`, `recommend`, `settle (a claim)`. Use `educator`, `guidance`, `explain`, `understand` instead.

## Browser support

- Chrome / Edge 90+, Firefox 90+, Safari 14+
- Uses `:has()` selector for form pills (Safari 15.4+, Firefox 121+) — gracefully degrades.
- Tested at 375px, 768px, 1024px, 1440px viewports.

---

Built per: `OffbeatService_BRD.pdf`, `OffbeatService_PDR.pdf`, `OffbeatService_Website_Content.pdf`. May 2026.
