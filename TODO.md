# TODO

## Completed for the 17-company release

- [x] Searchable company directory for exactly 17 requested companies: Microsoft, Google, Amazon, TCS, Infosys, Wipro, Accenture, Deloitte, Oracle, Adobe, Salesforce, Qualcomm, Flipkart, Cognizant, HCLTech, Tech Mahindra, and Capgemini.
- [x] Keep the existing company profiles and visual style; make search, role filters, skill chips, and all directory/profile counts work from the current dataset.
- [x] Verify official careers and student/early-career URLs on 21 Dec 2026; show link status and explain blocked, unverified, or unavailable pages instead of inventing replacements.
- [x] Verify Hyderabad location links only where an official source supports them; show when a location page was not verified.
- [x] Keep roles and skills labeled as unverified student research prompts. Do not claim active vacancies, salary, or hiring. Keep interview-report and community-note lists empty.
- [x] Add a dependency-free sitemap for home, standards, and all 17 company pages; reference it from `public/robots.txt`.
- [x] Add a dependency-free script to check all careers, student/early-career, and location URLs.
- [x] Keep the project static: no backend, database, login, or added tracking.
- [x] Update README, requirements, and this TODO for the 17-company release.
- [x] Cloudflare Pages project is GitHub-connected on `main`; its verified configuration builds to `dist/` and deploys from GitHub pushes.

## Release verification

- [x] Run `pnpm install` and `pnpm build`; the build produced 17 company pages, home, standards, and `/sitemap.xml` (19 routes total).
- [x] Run `node scripts/check-links.mjs`; 34 URL fields returned HTTP 200, 3 Cognizant fields returned HTTP 403, 14 official URL fields were intentionally missing, and there were no hard failures.
- [x] Test search, role filters, and skill filters; inspect 1440px, 900px, and 390px layouts with no horizontal overflow.
- [ ] Commit and push the clean build to GitHub `main`, then verify the Cloudflare Pages deployment and live 17-profile site.
