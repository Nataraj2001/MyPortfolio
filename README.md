# Nataraj Lakkundi — Java Full Stack Developer Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, designed for production deployment on **Vercel**.

---

## Features

- **7 Structured Sections**: Home, About, Experience, Projects, Skills, Education (with Key Highlights), and Contact.
- **Sticky Navigation & Scroll-Spy**: Active section highlighting via `IntersectionObserver` plus accessible mobile drawer.
- **Configurable Personal & Career Data**: Update Brillio joining/last-working dates, contact info, LinkedIn/GitHub URLs, and project links in `src/config/portfolio.ts` or via `.env.local` without editing UI components.
- **Real Contact Form Backend (`/api/contact`)**: Validates inputs, blocks spam via honeypot, and delivers messages via **Resend** or **SMTP (`nodemailer`)**. Never fakes a success state when unconfigured.
- **Safe Resume Download (`/api/resume`)**: Streams your PDF from `public/resume/Nataraj_Lakkundi_Resume.pdf` (or redirects to `NEXT_PUBLIC_RESUME_URL`), with a clean status dialog if no PDF has been uploaded yet.
- **SEO & Production Polish**: Dynamic Open Graph image (`/opengraph-image`), `robots.txt`, `sitemap.xml`, custom SVG favicon, loading state, and custom 404 page.

---

## 1. Local Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```
   *(If npm reports an ESLint peer-dependency conflict on your system, run `npm install --legacy-peer-deps`.)*

2. **Create your local environment file**:
   ```bash
   cp .env.example .env.local
   ```
   Fill in any values you want to configure (Brillio dates, email, phone, LinkedIn, GitHub, project repo/demo links, and either `RESEND_API_KEY` + `CONTACT_TO_EMAIL` or SMTP settings).

3. **Upload your Resume PDF**:
   Place your latest resume PDF at:
   ```text
   public/resume/Nataraj_Lakkundi_Resume.pdf
   ```
   *(Alternatively, set `NEXT_PUBLIC_RESUME_URL` in `.env.local`.)*

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Verify TypeScript, ESLint, and Production Build**:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## 2. GitHub Repository Setup

```bash
git init
git add .
git commit -m "feat: build Java Full Stack Developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

> Never commit `.env.local` or secret API keys. `.gitignore` excludes `.env*` files by default.

---

## 3. Vercel Deployment

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import your `<your-repo-name>` repository (Vercel automatically detects **Next.js**).
3. Under **Environment Variables**, add:
   - `NEXT_PUBLIC_SITE_URL` (your production Vercel URL, e.g. `https://nataraj-lakkundi.vercel.app`)
   - `NEXT_PUBLIC_BRILLIO_START_DATE` and `NEXT_PUBLIC_BRILLIO_END_DATE`
   - `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`
   - `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL`
   - Optional project links: `NEXT_PUBLIC_SPM_GITHUB_URL`, `NEXT_PUBLIC_SPM_DEMO_URL`, `NEXT_PUBLIC_LOAN_GITHUB_URL`, `NEXT_PUBLIC_LOAN_DEMO_URL`
   - Contact email delivery (server-only): `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (or `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`)
4. Click **Deploy**.
5. After deployment, verify the live URL, test the contact form, and confirm the resume download works.
