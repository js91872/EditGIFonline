# Google Search and Publisher Quality Policy
Version 1.0 | 2026-12-11 | Owner: Edit GIF Online

## Scope and objective
Mandatory for all human and AI contributors, all routes, tools, editorial content, translations, metadata, marketing and releases. User utility, reliability, privacy and originality take precedence over ranking targets. Alignment with published Google guidance is required; indexing, ranking and AdSense approval are not guaranteed.

## 1. Publication eligibility
Every indexable page must have a distinct documented user purpose, independently useful primary content or working functionality, accurate metadata, accessible navigation and an accountable reviewer. Shared components and engines are encouraged. Do not publish placeholders, broken tools, generic filler, arbitrary word-count targets, or pages that merely funnel users to another tool. A concise working utility can be sufficient; add instructions, limitations, examples and troubleshooting where they genuinely help.

## 2. Scaled content, doorway and duplication controls
Maintain a canonical route and search-intent inventory before adding pages. Consolidate equivalent synonyms and presets (trim/cut/shorten; compression target sizes; resize dimensions; OS variants). Separate pages require demonstrated distinct user value, not merely search volume. No automated mass publishing, scraped or spun content, cross-site replication without distinct value, or unreviewed translations. AI-assisted material requires factual, functional and editorial verification. Near-duplicate detection is a review signal, not a Google-defined threshold. Reuse factual boilerplate where appropriate; never fabricate differences.

## 3. URL and discovery stability
Preserve existing useful URLs, canonical signals, GSC verification, domain, HTTPS, robots access and internal links. Record all additions, removals and redirects; use direct permanent redirects only to relevant equivalents, otherwise appropriate 404/410. Do not blanket noindex or block robots because a page has low traffic or is not yet indexed. Indexable pages must return 200, have coherent canonical and robots directives, be internally discoverable and be eligible for sitemap inclusion. Sitemap includes only intended canonical indexable URLs; lastmod reflects significant actual changes. Keep editing sessions and private user files out of indexing. Use authentication for private previews; noindex must remain crawlable to be detected.

## 4. Functional and privacy standards
Test supported file types, transparency, disposal modes, variable delays, loop behavior, malformed inputs, large files, cancellation, export validity and desktop/mobile workflows as applicable. Claims about quality, limits, privacy, local processing, free access and watermarks must match verified behavior. Never upload user files without explicit informed consent; avoid collecting file contents or names in analytics. Use original or appropriately licensed examples and document provenance. No deceptive buttons, cloaking, hidden keywords, fabricated reviews or link schemes.

## 5. Editorial and structured data
Use real authorship, honest qualifications, original tested examples and accurate references. Do not invent benchmarks, testimonials, ratings, screenshots or publication dates. No keyword stuffing or mandatory article length. Schema must accurately describe actual visible content and meet applicable eligibility rules; preserve WebSite site-name metadata. Maintain working contact, privacy, terms and correction channels. Review substantive claims before publishing.

## 6. AdSense readiness
Do not enable ads without owner approval and a separate publisher-policy review. Avoid low-value, unfinished, replicated and non-content screens for ad inventory. Keep ads distinct from editing/upload/download controls and avoid misleading placements, excessive ads, invalid traffic or incentives. Implement applicable consent and privacy disclosures and correct ads.txt when monetization is authorized. Search eligibility and publisher approval are independent.

## 7. Mandatory PR release gate
Before merging changes affecting public pages, supply:
- Before/after canonical URL inventory and justification for new pages, redirects or indexability changes.
- Page-level retain/improve/consolidate/exclude decisions and search-intent mapping.
- Build and typecheck results, functional regression evidence, mobile and accessibility checks.
- Rendered output checks for HTTP status, unique appropriate titles/H1s, canonical, robots, sitemap, internal links and valid accurate schema.
- Originality and editorial review of changed content, with similarity flags resolved by a reviewer.
- Privacy, copyright and publisher-policy review where relevant.
- Deployment and rollback plan; no unapproved URL expansion, migrations or monetization.
Block release for failed mandatory checks, deceptive claims, broken core tools, accidental noindex/robots changes, unexplained duplication or missing review. Never report checks passed when not run. Automate reproducible checks in CI; manual review remains mandatory. Documentation alone is not automated enforcement.

## 8. Controlled discovery-phase rollout
Capture current GSC indexing, sitemap status, impressions, clicks, canonical examples and production URL inventory before release where available; record unavailable data. Fix existing quality and functionality first; introduce new URLs only when independently justified. Ship tested increments, preserve architecture, verify production HTML and sitemap after deployment. Resubmit the existing sitemap once if materially updated or needed; request indexing only for the homepage and a small set of materially changed priority pages. Do not repeatedly submit unchanged sitemaps or use the Indexing API for ordinary GIF pages. Monitor weekly for at least four weeks (internal cadence, not a Google requirement). Investigate material regressions before expansion; rollback verified release-induced defects, not ordinary ranking fluctuations.

## 9. Governance
Owner approves material URL changes, expansion, exceptions and production release. No exception may authorize spam, deceptive functionality or privacy violations. Review this policy on material Google policy updates and at least quarterly. Record exceptions, evidence and corrective actions in PRs. Maintain the canonical route inventory and CI checks as follow-up implementation requirements.

## Official references
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- https://developers.google.com/search/docs/crawling-indexing/canonicalization
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- https://support.google.com/publisherpolicies/answer/10502938
