# TODO

## Completed for the 17-company release

- [x] Add exactly 17 company profiles: Microsoft, Google, Amazon, TCS, Infosys, Wipro, Accenture, Deloitte, Oracle, Adobe, Salesforce, Qualcomm, Flipkart, Cognizant, HCLTech, Tech Mahindra, and Capgemini.
- [x] Keep the existing visual style; search, role filters, skill chips, and directory/profile counts work from the dataset.
- [x] Check careers, student/early-career, and Hyderabad location URLs on 21 Dec 2026. Show verified, unverified, blocked, and not-found states. Do not invent replacement URLs.
- [x] Use official sources for company context only. Label role/skill tags as unverified research prompts. Make no vacancy, salary, or hiring claims. Keep interview-note lists empty.
- [x] Add a dependency-free sitemap for home, standards, and all 17 profiles; list it in `public/robots.txt`.
- [x] Add a dependency-free URL checker for all careers, student/early-career, and location fields.
- [x] Keep the site static, with no backend, database, login, or added tracking.
- [x] Update README and requirements for the 17-company release.
- [x] Run `pnpm install` and `pnpm build`; all 19 static routes were produced, including 17 company pages and `/sitemap.xml`.
- [x] Run `node scripts/check-links.mjs`: 34 URL fields returned HTTP 200, 3 Cognizant fields returned HTTP 403, 14 official URL fields were intentionally missing, and there were no hard failures.
- [x] Test directory search, role filters, and skill chips. Check 1440px, 900px, and 390px layouts; they used 3, 2, and 1 columns with no horizontal overflow.
- [x] Push the release to GitHub `main`. Code commit `dacba9ceb7a6742d60645e5168e3bafda1777401` deployed successfully on Cloudflare Pages.
- [x] Verify the public homepage has 17 company cards. `/standards/`, all 17 profiles, `/sitemap.xml`, and `/robots.txt` returned HTTP 200. The sitemap is XML with 19 unique URLs, and robots.txt points to it.

## Known link limits

Google’s Students and Hyderabad routes return HTTP 200, but extracted content contains only site shell/navigation, so those page details remain unverified. The three Cognizant official URLs returned HTTP 403 in the direct checker. No official Hyderabad location URL was confirmed for 11 companies. Flipkart has no verified careers or student URL; Tech Mahindra has no verified student/early-career URL. All these gaps are shown in the profiles.
