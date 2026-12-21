# hyd-tech-guide

## Hyderabad Tech Guide

A student-focused, source-linked directory for researching technology companies and early-career pathways in Hyderabad. Built with Astro as a static site: each company profile is available in the initial HTML and the project publishes to Cloudflare Pages.

The directory contains exactly 17 profiles: Microsoft, Google, Amazon, TCS, Infosys, Wipro, Accenture, Deloitte, Oracle, Adobe, Salesforce, Qualcomm, Flipkart, Cognizant, HCLTech, Tech Mahindra, and Capgemini.

### Run locally

Requirements: Node.js 22 and pnpm 11.

```sh
pnpm install
pnpm dev
```

Create the production site with `pnpm build`; Astro writes it to `dist/`.

### Verify links

Run the dependency-free checker from the repository root:

```sh
node scripts/check-links.mjs
```

It reports each company’s careers, student/early-career, and location URL, follows redirects, checks official-domain suffixes, and calls out missing, blocked, or failing URLs. A 403 is reported as blocked/unverifiable, not as proof that a page is dead. Deliberately absent official links are shown as missing rather than replaced with guessed URLs.

### Sitemap and robots

`src/pages/sitemap.xml.ts` generates `/sitemap.xml` from the dataset: home, standards, and all 17 company profiles. `public/robots.txt` points crawlers to `https://hyd-tech-guide.pages.dev/sitemap.xml`.

### Cloudflare Pages

Cloudflare Pages project `hyd-tech-guide` is connected to GitHub repository `HARI30015/hyd-tech-guide`, production branch `main`, with deployments enabled. The Pages API was checked on 21 Dec 2026: the current build command is `npm run build`, the output directory is `dist`, and the latest production deployment was triggered by a GitHub push. This project does not change that hosting configuration.

### Content and accuracy

Company entries live in `src/data/companies.ts`. The checked-on date is 21 Dec 2026. `verifiedContext` uses official company sources only; link statuses and notes distinguish verified, blocked/unverifiable, and not-found pages. Role and skill tags are unverified student research prompts, not employer requirements or promises of a Hyderabad vacancy. No active vacancies are claimed, and interview-report lists stay empty until supported by a real sourced report. Company pages and openings can change, so re-check the official source and each role’s location and eligibility before relying on it.

The site remains static and has no backend, database, login, or added analytics/tracking.
