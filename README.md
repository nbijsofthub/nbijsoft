# nBijSoft Digital Solutions - Website

A high-performance, static agency website for **nBijSoft Digital Solutions** built with Next.js 14 (App Router) and Tailwind CSS. Deployed on Azure Static Web Apps with zero-database architecture.

## Features

- **Static Site Generation (SSG)** - Pre-rendered at build time for near-zero millisecond edge loading
- **No Database** - Content driven from centralized `siteConfig.ts` configuration
- **Dark/Light Mode** - System preference detection with manual toggle
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **SEO Optimized** - Service landing pages, Open Graph, Twitter Cards, JSON-LD structured data, sitemap.xml, robots.txt, llms.txt
- **Security Hardened** - CSP, security headers, XSS protection
- **Interactive Elements** - Contact form (Azure Function + SMTP), WhatsApp integration
- **Performance Focused** - Self-hosted fonts, minimal JS, optimized assets

## Tech Stack

- **Framework**: Next.js 14 (App Router) with `output: 'export'`
- **Styling**: Tailwind CSS 3.4+
- **Language**: TypeScript 5.6+
- **Font**: Inter (self-hosted via `next/font/google`)
- **Deployment**: Azure Static Web Apps
- **CI/CD**: GitHub Actions
- **Form Backend**: Azure Static Web Apps managed Function with Nodemailer SMTP
- **Messaging**: WhatsApp Business API (wa.me links)

## Project Structure

```
nbijsoft/
├── .github/
│   └── workflows/
│       └── azure-static-web-apps.yml    # CI/CD pipeline
├── public/
│   ├── favicon.svg                      # App icon
│   ├── logo.svg                         # Brand lockup
│   ├── logo-mark.svg                    # Header/footer logo
│   ├── og-image.png                     # Open Graph and Twitter image
│   ├── llms.txt                         # AI crawler documentation
│   ├── site.webmanifest                 # PWA manifest
│   └── staticwebapp.config.json         # Azure SWA config (headers, routing)
├── src/
│   ├── app/
│   │   ├── globals.css                  # Global styles + Tailwind imports
│   │   ├── layout.tsx                   # Root layout with SEO metadata
│   │   ├── page.tsx                     # Home page (composes sections)
│   │   ├── services/[slug]/page.tsx     # Static service pages and metadata
│   │   ├── sitemap.ts                   # Auto-generated sitemap.xml
│   │   ├── robots.ts                    # Auto-generated robots.txt
│   ├── components/
│   │   ├── Header.tsx                   # Navigation + theme toggle
│   │   ├── Hero.tsx                     # Hero section with typing effect
│   │   ├── Services.tsx                 # Services grid
│   │   ├── ProfileContact.tsx           # Company profile & contact info
│   │   ├── ContactForm.tsx              # Contact form (Azure Function SMTP)
│   │   ├── Footer.tsx                   # Footer with links
│   │   ├── WhatsAppFloat.tsx            # Floating WhatsApp button
│   │   ├── ThemeToggle.tsx              # Dark/light mode toggle
│   │   └── TestComponent.tsx            # Test component
│   ├── config/
│   │   ├── siteConfig.ts                # Centralized site configuration
│   │   └── servicePages.ts              # Service landing page content and metadata
│   ├── hooks/
│   │   └── useTheme.ts                  # Theme management hook
│   └── lib/
│       └── utils.ts                     # Utility functions
├── next.config.js                       # Next.js configuration
├── tailwind.config.js                   # Tailwind CSS configuration
├── tsconfig.json                        # TypeScript configuration
├── package.json                         # Dependencies
└── .gitignore                           # Git ignore rules
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+
- Git

### Local Development

```bash
# Clone the repository
git clone <repository-url>
cd nbijsoft

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the site.

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production (static export) |
| `npm run start` | Preview production build locally |
| `npm run lint` | Run ESLint |

## Configuration

### Site Configuration

All site content is centralized in `src/config/siteConfig.ts`:

```typescript
export const siteConfig = {
  name: "nBijSoft Digital Solutions",
  type: "Design and Development",
  contactPerson: "Balasaheb Bhuktare",
  contactNumber: "8600940234",
  email: "nbijsoft@gmail.com",
  website: "nbijsoft.com",
  address: "Near Zudio, Harpale Vasti, Fursungi Road, Pune-412308",
  services: [
    "OPD Management Software Solutions",
    "IPD Management Software Solutions",
    "Custom Web Design & High-Performance Development",
    "Tailored Cloud Deployment and SaaS Software Solutions"
  ]
};
```

Update this file to change site-wide content.

### Contact Form (SMTP Email in Background + Toast)

`Send Enquiry` posts to `/api/send-enquiry`, an Azure Static Web Apps managed Function. The function uses Nodemailer and server-side SMTP settings to send the enquiry to `SMTP_TO` and a confirmation to the visitor, with the visitor's email set as Reply-To on the enquiry. The form does not send data to Web3Forms or FormSubmit. The Project Details box creates an editable template as the contact fields are filled; the text below `Project Details:` is sent as the enquiry message and used for WhatsApp.

- Local: copy `.env.example` to `.env.local` (gitignored) and set `SMTP_PASS` to a Gmail App Password. Gmail requires 2-Step Verification.
- Deployed: in Azure Portal → Static Web App → Settings → Environment variables, set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_TO`. Never expose SMTP credentials through `NEXT_PUBLIC_` variables.
- Local test on Windows:
  1. Ensure `.env.local` has the SMTP settings above. `SMTP_TO` is optional and defaults to `SMTP_USER`.
  2. Stop `npm run dev` before building; Next.js dev and production builds share the `.next` directory.
  3. Run `npm run build`.
  4. Start the built-site preview and its local SMTP API with `npm run preview:local -- --port 3004`.
  5. Open `http://localhost:3004/#contact` and submit a real test enquiry. The preview server stays open in the terminal; use Ctrl+C to stop it. A plain `npm run dev` server or static file server does not host the Azure Function API.
- Azure test after deployment:
  1. Confirm the GitHub Actions deployment to `main` completed successfully.
  2. In the Azure Static Web App's **Settings → Environment variables**, verify `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_TO` are set for the production environment. `SMTP_PASS` must be a Gmail App Password.
  3. Open `https://www.nbijsoft.com/#contact` and submit a real test enquiry using an email address you can check. Verify the enquiry arrives at `SMTP_TO` and the confirmation reaches the visitor's inbox or spam folder.
  4. If it fails, check the Static Web App API/function logs for SMTP configuration or authentication errors. Do not send SMTP credentials in chat or put them in GitHub build variables.

`Send on WhatsApp` opens WhatsApp (`wa.me/918600940234`) with the same enquiry template pre-filled.

### WhatsApp Integration

WhatsApp links are auto-generated using the phone number from `siteConfig.ts`:
- Format: `https://wa.me/<PHONE_NUMBER>?text=<ENCODED_MESSAGE>`
- Phone number is cleaned of non-digits
- Pre-filled message includes contact person and website reference

## Deployment

### Azure Static Web Apps (Recommended)

1. **Create Azure Static Web App**:
   - Go to Azure Portal → Create a resource → Static Web App
   - Choose the Free plan, connect GitHub, and select `nbijsofthub/nbijsoft` on branch `main`.
   - The existing workflow builds the static export and uploads `out/` plus the `api/` Functions. Since it prebuilds the site, the deploy action uses `app_location: out`, `output_location: ''`, and `skip_app_build: true`. If the portal creates a second workflow, keep only one active deployment workflow.

2. **Configure the deployment token**:
   - In the Static Web App resource, open **Manage deployment token** and copy the token.
   - In GitHub, open the repository → **Settings → Secrets and variables → Actions → New repository secret**.
   - Set the secret name to `AZURE_STATIC_WEB_APPS_API_TOKEN` (the existing workflow expects this exact name) and paste the token as its value. Never put this deployment token in source code, Azure app environment variables, or chat.
   - Re-run the failed GitHub Actions workflow after adding the secret; the deploy job must finish successfully.

3. **Configure enquiry email separately**:
   - In the Static Web App's **Settings → Environment variables**, set `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_TO`.
   - These are runtime settings for the API, not GitHub deployment credentials.

4. **Custom Domain and HTTPS** (required before production search indexing):
   - Add `nbijsoft.com` and, if desired, `www.nbijsoft.com` as custom domains in Azure Static Web Apps.
   - Configure only the DNS records Azure shows for that Static Web App; do not use an assumed hosting IP.
   - Wait for Azure to issue the managed certificate and verify the chosen canonical host loads over HTTPS without a certificate warning.

### GitHub Actions Workflow

The workflow (`.github/workflows/azure-static-web-apps.yml`) handles:
- Trigger on push to `main` branch
- Node.js 20 setup with npm cache
- `npm ci` for clean install
- `npm run build` for static export
- Deploy to Azure Static Web Apps

### Other Platforms

The static export in `out/` can be deployed to:
- **Vercel**: Connect repo, auto-detects Next.js
- **Netlify**: Build command `npm run build`, publish `out`
- **Cloudflare Pages**: Build command `npm run build`, output `out`
- **GitHub Pages**: Use `gh-pages` package or Actions
- **Any static host**: Upload `out/` contents

Azure Static Web Apps applies the response headers from `public/staticwebapp.config.json`. Static export does not apply `headers()` from `next.config.js`; configure equivalent security and cache headers in the hosting platform if deploying elsewhere.

## Security

### Content Security Policy (CSP)

Configured in `public/staticwebapp.config.json` for Azure Static Web Apps:

- Restricts scripts, styles and fonts to self-hosted assets
- Allows form API connections only to the same origin
- Blocks frames, objects, mixed content
- Direct form submissions are limited to the same origin

### Security Headers

Applied via `staticwebapp.config.json`:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`

### Best Practices Implemented

- No inline scripts (except necessary for CSP)
- No `eval()` or `Function()` constructors
- Form validation on client and the Azure Function
- HTTPS enforced via Azure Static Web Apps
- DNS prefetch for third-party APIs
- No sensitive data in client-side code

## Performance

### Optimizations

- **Static Export**: All pages pre-rendered at build time
- **Self-hosted Fonts**: Inter font via `next/font/google` (no external requests)
- **Tailwind Purging**: Unused CSS removed automatically
- **Minimal JavaScript**: Only interactive components use client-side JS
- **Server-side Email**: SMTP credentials are kept in Azure Static Web Apps environment variables
- **Cache Headers**: Long-term caching for static assets
- **Compression**: Azure Static Web Apps enables Brotli/Gzip automatically

### Core Web Vitals Targets

- **LCP**: < 2.5s (static HTML + critical CSS)
- **FID**: < 100ms (minimal JS, deferred)
- **CLS**: < 0.1 (explicit dimensions, no layout shifts)

## SEO

### Implemented

- **Page Metadata**: Canonical title, description and Open Graph/Twitter metadata for OPD, IPD, custom software and web development pages
- **Open Graph**: 1200×630 PNG social preview
- **Twitter Cards**: Summary large image
- **JSON-LD**: Organization, website and service structured data
- **Breadcrumbs**: Visible and structured breadcrumbs on service pages
- **Sitemap**: Auto-generated `sitemap.xml` with only canonical pages
- **Robots**: Auto-generated `robots.txt`
- **LLMs**: Public `llms.txt` file
- **Canonical URLs**: Explicit canonical URL per page
- **Semantic HTML**: Proper heading hierarchy, landmarks

### Verification

Test SEO with:
- Google Rich Results Test
- Facebook Sharing Debugger
- Twitter Card Validator
- `npm run build` → check `out/sitemap.xml`, `out/robots.txt`, `out/llms.txt` and service pages

Before launch, verify that the canonical domain resolves to this deployment and its HTTPS certificate is valid. Then verify the domain property in Google Search Console, submit `https://nbijsoft.com/sitemap.xml`, inspect the homepage and service URLs, and monitor indexing and search performance. Keep the Google Business Profile address and contact information accurate for the Pune location; request only genuine customer reviews. Publish original, useful case studies and product documentation as they become available. Rankings depend on competition, relevance, site authority and user experience, so code changes cannot guarantee a top position or placement for every related keyword.

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML5 elements
- ARIA labels and roles
- Focus management
- Color contrast ratios
- Keyboard navigation
- Reduced motion support
- Alt text for images

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:

```javascript
colors: {
  primary: { ... },  // Brand primary colors
  dark: { ... },     // Dark mode colors
}
```

### Animations

Custom animations in `tailwind.config.js`:
- `fade-in`, `slide-up`, `slide-down`
- `scale-in`, `pulse-slow`, `typing`

### Components

Each section is a separate component in `src/components/`:
- Modify individual sections without affecting others
- Reuse components across pages if needed

## Troubleshooting

### Build Failures

1. **JSX Parse Errors**: Ensure all components have `import React from 'react'` at top
2. **Type Errors**: Run `npx tsc --noEmit` to check types
3. **Tailwind Classes Missing**: Ensure content paths in `tailwind.config.js` include all component files

### Deployment Issues

1. **Azure SWA 404**: Check `staticwebapp.config.json` has `navigationFallback` to `/index.html`
2. **Headers Not Applied**: Verify `staticwebapp.config.json` is in `public/` and deployed
3. **Form Not Submitting**: Check the Azure Function logs and SMTP environment variables

### Performance Issues

1. **Large Bundle**: Check `npm run build` output for chunk sizes
2. **Font Loading**: Verify Inter font is self-hosted (no Google Fonts requests)
3. **Image Optimization**: Use WebP/AVIF formats, proper dimensions

## License

MIT License - see LICENSE file for details.

## Contact

- **Website**: https://nbijsoft.com
- **Email**: nbijsoft@gmail.com
- **Phone**: +91 86009 40234
- **WhatsApp**: https://wa.me/918600940234
- **Address**: Near Zudio, Harpale Vasti, Fursungi Road, Pune-412308

---

Built with ❤️ by the nbijsoft team using Next.js + Tailwind CSS