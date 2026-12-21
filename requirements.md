# Hyderabad Tech Guide — current release requirements

## Scope

Maintain an Astro static site for Hyderabad-focused student research. Keep the existing visual style and the three original companies (Microsoft, Google, Amazon); add only TCS, Infosys, Wipro, Accenture, Deloitte, Oracle, Adobe, Salesforce, Qualcomm, Flipkart, Cognizant, HCLTech, Tech Mahindra, and Capgemini, for exactly 17 profiles. Do not add Uber.

## Source and accuracy rules

- Careers, student/early-career, and location URLs must be official company domains and checked on 21 Dec 2026. Record redirects and distinguish verified, blocked/unverifiable, and not-found states; do not invent replacement URLs.
- `verifiedContext` may describe only information supported by official company sources. Do not claim current vacancies, salary, locations, hiring, eligibility, or interview facts without a current official source.
- Role and skill tags are unverified student research prompts. Interview-note arrays remain empty unless a real, sourced report is verified.
- Keep the site static and free of backend, database, login, and added tracking.

## Directory behavior and routes

- Search, role filters, and skill chips work across all 17 profiles; all displayed profile totals are computed from the dataset.
- Add a dependency-free `src/pages/sitemap.xml.ts` covering `/`, `/standards/`, and each of the 17 `/company/<slug>/` routes. Reference it from `public/robots.txt`.
- Add a dependency-free script that checks every careers, student/early-career, and location URL in `companies.ts`, including explicit output for missing or blocked links.

## Validation and delivery

- `pnpm install` and `pnpm build` must pass; `dist/` must contain 17 profile pages and `/sitemap.xml`.
- Check the responsive directory/profile layouts at desktop, tablet, and mobile widths; test search and both filter types.
- Keep `README.md` and `TODO.md` accurate for the completed 17-profile state.
- If repository write access is available, commit and push the verified build to GitHub `main`; use the existing Cloudflare Pages auto-deploy integration without changing hosting configuration.
