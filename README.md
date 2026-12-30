# Amit Drugs & Surgicals — Editorial 3D B2B Wholesale Showcase

A static, zero-build, security-hardened B2B sample preview website for **Amit Drugs & Surgicals** (Darya Ganj, New Delhi – 110002).

> **Local-only status:** Not pushed to GitHub. Ready for final client confirmation and deployment whenever approved.

## Project Structure

| File | Purpose |
|---|---|
| `index.html` | Editorial 3D showcase shell (`inlineScripts: 0`, strict CSP meta, OG/Twitter tags, skip link) |
| `styles.css` | Warm alabaster design system, scalloped arch wheel, parabolic 3D arc, spotlight & cold-room chapters, responsive layout |
| `app.js` | Interactive 3D arc wheel, Read-the-Label scroll scanner, Cold-Room `25°C → 2°C` countdown, catalog/filter/table toggle, Inquiry Bag, GST WhatsApp form, cursor-reactive footer wordmark |
| `assets/` | 5 studio product photographs (`oncology.jpg`, `critical-care.jpg`, `tablets-capsules.jpg`, `surgical-gloves.jpg`, `iv-syringes.jpg`) |
| `favicon.svg` | Branded apothecary cross favicon |
| `_headers` | Production HTTP security headers (`HSTS`, `CSP`, `X-Frame-Options: DENY`, `nosniff`, `Permissions-Policy`, `COOP`, `CORP`) |
| `privacy.html` | Zero-cookie / localStorage & WhatsApp handoff privacy policy (`script-src 'none'`) |
| `404.html` | Branded fallback page with zero path/stack leaks (`script-src 'none'`) |
| `.well-known/security.txt` | RFC 9116 vulnerability contact (`mailto:ads_pharma@yahoo.co.in`) |
| `robots.txt`, `sitemap.xml` | Crawler rules & sitemap template (replace `EXAMPLE-DOMAIN.com` after launch) |
| `.gitignore`, `.nojekyll` | Secret/artifact ignores for future Git init & GitHub Pages compatibility |

## Security Controls

- **Strict CSP:** `script-src 'self'` (zero `'unsafe-inline'`, zero `'unsafe-eval'`) in both `index.html` and `_headers`.
- **Safe DOM rendering:** Form feedback built exclusively via `createElement` + `textContent` + strict `wa.me` / `mailto:` prefix checks.
- **Storage validation:** `localStorage` key `ads_inquiry_v1` parsed into a null-prototype object, filtered by `VALID_SKU_IDS`, and integer-clamped (`1..9999`).
- **Input & bot defenses:** `maxlength`, ASCII control-char stripping, WhatsApp text cap (`1800 chars`), 15-char GSTIN regex, honeypot (`website_hp`), `2.5s` min fill-time guard, and `5s` submit cooldown.
- **Zero secrets / zero backend:** No API keys, no `.env`, no cookies, no third-party analytics.

## Pre-Publish Client Confirmation Checklist

Before putting this site live for **Amit Drugs & Surgicals**:
- [ ] Confirm official `GSTIN` (`07ABBFA6714D1ZW`), `Est. 1994`, and exact office address / business hours
- [ ] Replace the 18 representative sample SKUs with their verified brand list, pack sizes, MOQs, and GST slabs
- [ ] Add their official logo & Drug License (DL) numbers if they want them displayed
- [ ] Replace `https://EXAMPLE-DOMAIN.com` in `sitemap.xml` and `robots.txt` with the live domain
- [ ] Add an absolute `https://...` URL to `og:image` for WhatsApp/social preview cards
- [ ] Remove the `"Sample Preview"` label once approved by the client

## Deploying Later (When Ready)

**Cloudflare Pages (Recommended — enforces `_headers`):**
1. Upload the folder via Cloudflare Pages Direct Upload (or connect a private/public repo later).
2. No build command required; output directory is `/`.
3. Verify security headers on the live URL (`HSTS`, `CSP`, `X-Frame-Options: DENY`).

---
*Preview crafted by Lucky Kewat · Independent Web & Software Developer*
