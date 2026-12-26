# DIGITAL AD MARKETING AGENCY — Official Website

Official multi-page website of **DIGITAL AD MARKETING AGENCY** — Digital Marketing, Website Development, Software Development, AI Agents, and Business Automation.

- **Official WhatsApp:** `03281470616` ([https://wa.me/923281470616](https://wa.me/923281470616))
- **GitHub Repository:** [https://github.com/realskills756/digitaladagency](https://github.com/realskills756/digitaladagency)
- **GitHub Pages URL:** [https://realskills756.github.io/digitaladagency/](https://realskills756.github.io/digitaladagency/)
- **Target Hosting:** GitHub Pages (with custom domain + HTTPS to be connected)

---

## Website Features

- **12 Complete SEO-Ready Pages:**
  1. Home (`/`)
  2. About Us (`/about/`)
  3. Digital Marketing Services (`/digital-marketing/`) — all 16 services
  4. Website Development (`/website-development/`) — all 7 services
  5. Software Development (`/software-development/`) — all 10 services
  6. AI Agents Development (`/ai-agents/`) — all 8 services
  7. AI Automation (`/ai-automation/`) — all 7 services
  8. Industries We Serve (`/industries/`)
  9. Our Portfolio (`/portfolio/`) — filterable solution blueprints
  10. Client Reviews (`/reviews/`) — transparent verified-only review policy
  11. Blog (`/blog/`) — filterable articles with full built-in modal reader
  12. Contact Us (`/contact/`) — client-side brief builder launching WhatsApp directly
- **Responsive Design System:** Deep Navy, Royal Blue, Electric Blue, Purple, Violet, Cyan, Magenta, Orange, White, and Dark Charcoal palette.
- **Zero Invented Information:** No fabricated email addresses, street addresses, client testimonials, or company statistics.
- **Original Logo Slot:** Automatically preserves original logo proportions when `assets/logo/logo.png` is placed in the repository.
- **SEO Foundations:** Unique page titles, meta descriptions, canonical tags, Open Graph tags, `robots.txt`, `sitemap.xml`, `Organization` & `BreadcrumbList` JSON-LD structured data, semantic HTML5, and descriptive image alt text.
- **Interactive UX:** Sticky header with dropdown menu, accessible mobile navigation drawer, scroll reveal animations (`prefers-reduced-motion` aware), category filters, FAQ accordions, article reader modal, and floating WhatsApp button.

---

## Technology Stack

- **HTML5** (multi-page static directory routing for optimal static SEO on GitHub Pages)
- **CSS3** (custom properties, CSS Grid, Flexbox, glassmorphism, responsive breakpoints)
- **Vanilla JavaScript** (zero runtime dependencies, no exposed secrets)
- **GitHub Actions** (automated deployment to GitHub Pages)

---

## Folder Structure

```text
/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages deployment workflow
├── assets/
│   ├── css/
│   │   └── style.css           # Global design system & responsive styles
│   ├── images/                 # Optimized custom JPG visuals
│   ├── js/
│   │   └── main.js             # Navigation, filters, FAQ, modals & WhatsApp form
│   └── logo/
│       └── README.txt          # Place original logo.png here
├── about/index.html
├── ai-agents/index.html
├── ai-automation/index.html
├── blog/index.html
├── contact/index.html
├── digital-marketing/index.html
├── industries/index.html
├── portfolio/index.html
├── reviews/index.html
├── software-development/index.html
├── website-development/index.html
├── 404.html
├── index.html
├── robots.txt
├── sitemap.xml
├── .gitignore
├── .nojekyll
└── README.md
```

---

## Local Preview

Because this is a pure static site with zero build dependencies, no `npm install` is required.

You can preview locally with any static HTTP server, for example:

- **VS Code Live Server extension** (open `index.html`)
- **Node.js (if installed):** `npx serve .`
- **Python (if installed):** `python -m http.server 8080`

No production build step is needed — the root files are the production output.

---

## Adding the Original Company Logo

Place the official logo file at:

```text
assets/logo/logo.png
```

Keep original proportions (transparent PNG recommended). CSS renders it using `height: 46px; width: auto; object-fit: contain;` so it is never distorted or cropped.

---

## GitHub Repository & GitHub Pages Deployment

1. Repository: [https://github.com/realskills756/digitaladagency](https://github.com/realskills756/digitaladagency)
2. Connect the remote and push the `main` branch:
   ```bash
   git remote add origin https://github.com/realskills756/digitaladagency.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages → Build and deployment**:
   - Set **Source** to **GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` runs automatically on every push to `main` and publishes the live website.

---

## Custom Domain & Canonical URL Setup

Once your custom domain is ready:

1. Replace every `https://realskills756.github.io/digitaladagency` URL in the HTML `<link rel="canonical">`, `og:url`, `og:image`, JSON-LD, `robots.txt`, and `sitemap.xml` with your final custom domain (e.g., `https://www.yourdomain.com`).
2. Add a `CNAME` file in the repository root containing only your preferred custom domain (e.g., `www.yourdomain.com` or `yourdomain.com`).
3. Configure DNS records at your domain registrar following the official GitHub Pages documentation:
   - [GitHub Pages Custom Domain Docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
   - Root (`@`) `A` records pointing to GitHub Pages IPv4 addresses:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Optional `AAAA` records for IPv6:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - `CNAME` record for `www` pointing to `realskills756.github.io.`
   - **Important:** Do not modify or delete existing `MX`, `SPF`, `DKIM`, or `DMARC` email records.
4. In GitHub → **Settings → Pages**, enter your custom domain, wait for DNS verification, and enable **Enforce HTTPS**.

---

## Maintenance Notes

- **Verified Client Reviews:** Add authentic client reviews to `reviews/index.html` and the homepage review section only with written client consent.
- **Portfolio Case Studies:** Replace blueprint cards in `portfolio/index.html` with approved client case studies as projects are cleared for public sharing.
- **Contact Form Backend:** GitHub Pages is static hosting; the contact form safely builds a pre-filled WhatsApp inquiry link client-side. If email delivery or CRM storage is required later, connect a dedicated backend or form endpoint securely.
- **Security:** Never commit API keys, tokens, passwords, or `.env` files to this repository.
