# Launch roadmap

## Operating rule

The first useful outcome is a public portfolio URL that lets a hiring manager
open a project and contact Alexandr. Ship that path before any visual redesign,
new infrastructure, or editorial polish.

## Current baseline

- `main` is clean and matches `origin/main`.
- The homepage builds and renders successfully as a Vinext/Cloudflare Worker.
- `npm run lint`, `npm run typecheck`, and `npm test` pass.
- The homepage has responsive navigation, contact links, reduced-motion support,
  and three project previews, but previews currently link to `#contact`.
- Project copy and images are demonstration material in `content/projects.ts`.
- There is no verified public deployment URL, `/work/[slug]` route, real case
  content, CMS, database, or form backend.

## P0 — PUBLIC PORTFOLIO

Goal: a working public URL from `main` with the existing usable homepage.

1. **Verify production deployment path.** Confirm the configured OpenAI Sites /
   Cloudflare project accepts this repository's build output and configure the
   production deployment from `main`.
   - Done when a public HTTPS URL serves `/` with status 200.

2. **Run the release gate on the deployed build.** Run `npm run lint`,
   `npm run typecheck`, and `npm test`; then open the public URL on one desktop
   and one mobile viewport.
   - Done when all commands pass and the homepage, menu, contact email, and
     Telegram link work on both viewports.

3. **Record the production URL in `README.md`.** Add the URL only after it is
   confirmed working.
   - Done when the README links to the live production site.

Parallelism: tasks 1 and 2 are sequential because task 2 needs the deployed
URL. Preparing real case materials for P2 can start in parallel immediately.

## P1 — CASE PAGE SYSTEM

Goal: the minimum code needed for real pages at `/work/[slug]`.

1. **Expand the existing project data object in `content/projects.ts`.** Keep
   one explicit typed object per case with only the fields used by the page:
   title, summary, category, year, role, problem, approach, outcome, cover,
   and ordered content blocks/images.
   - Done when all three project slugs can supply page content without another
     content source, CMS, or MDX layer.

2. **Add the dynamic route `app/work/[slug]/page.tsx`.** Resolve an entry by
   slug, render a direct case layout, and return a 404 for an unknown slug.
   - Done when each known slug returns a usable page and an invalid slug is a
     404.

3. **Connect homepage project cards to their routes.** Preserve the current
   card layout; replace only the `#contact` CTA destination.
   - Done when each project card opens its matching `/work/[slug]` page.

4. **Add one route-level smoke test.** Extend the existing Node test to verify
   a known case route returns 200 and an unknown slug returns 404.
   - Done when the test fails if routing or the project link contract breaks.

Parallelism: task 1 must land before tasks 2–4. Once it lands, tasks 2 and 4
can proceed in parallel; task 3 is a small follow-up and should merge with or
after task 2.

## P2 — CONTENT

Goal: replace all three demonstrations with credible, publishable cases.

For each case:

1. Gather approved title, role, timeframe, context, problem, decisions,
   outcomes, cover image, and supporting visuals.
   - Done when every claim and visual is approved for public use.

2. Replace its data in `content/projects.ts` and add optimized images under
   `public/images`.
   - Done when the homepage card and its `/work/[slug]` page render the real
     case with no placeholder copy or image.

3. Check the narrative in a browser at desktop and mobile widths.
   - Done when the case is readable, images retain useful crops, and contact
     links remain available.

Parallelism: the three case-content tasks can run in parallel after P1's data
shape is merged. They should use separate branches and should not edit the
same project object or image filenames.

## P3 — APPLICATION READY

Goal: no obvious obstacle between an application reviewer and contact.

1. **Metadata.** Set the verified production URL as the metadata base and give
   each case a specific title, description, canonical URL, and social image.
   - Done when homepage and case pages have correct, absolute production
     metadata.

2. **Navigation and CTAs.** Verify header, mobile menu, project links,
   back-to-work route, email, Telegram, and footer links on every page.
   - Done when every visible navigation control reaches its intended working
     destination.

3. **Responsive QA.** Check homepage and one representative case at 390px,
   768px, and 1440px, including keyboard navigation and reduced motion.
   - Done when there is no horizontal overflow, clipped core content, trapped
     menu, broken image, or inaccessible focus path.

4. **Production release check.** Run the full local test gate and repeat the
   essential navigation check on the public URL after deployment.
   - Done when the release URL is current and all prior P3 checks pass.

Parallelism: metadata and responsive QA can run in parallel after P1/P2. The
final release check is last.

## P4 — POST-LAUNCH (explicitly deferred)

- Separate About page.
- CMS, MDX framework, database, or custom admin UI.
- Project filters and case filtering.
- Advanced page transitions or additional complex animations.
- Expanded SEO beyond basic per-page metadata.
- Analytics, monitoring, and event tracking.
- Theme systems.
- Generic content builders or page-builder abstractions.
- Visual redesign and non-blocking design polish.
- Contact form and its backend; `mailto:` and Telegram already cover launch.

## Parallel workstreams and branches

| Workstream | Branch | Scope | Start condition |
| --- | --- | --- | --- |
| Production deployment | `codex/p0-public-deploy` | Configure and verify public deployment; document URL | Now |
| Case-page foundation | `codex/p1-case-page-system` | Data shape, `/work/[slug]`, card links, routing smoke test | After P0 is underway; merge before content branches |
| Case 1 content | `codex/p2-case-luxury-commerce` | Only the first case's copy and assets | After P1 merges |
| Case 2 content | `codex/p2-case-design-system` | Only the second case's copy and assets | After P1 merges |
| Case 3 content | `codex/p2-case-attribute-management` | Only the third case's copy and assets | After P1 merges |
| Launch QA and metadata | `codex/p3-application-ready` | Production metadata, navigation, responsive QA, release gate | After all P2 branches merge |

## Recommended merge order

1. `codex/p0-public-deploy` — establish the public release path first.
2. `codex/p1-case-page-system` — establishes the contract consumed by content.
3. `codex/p2-case-luxury-commerce`.
4. `codex/p2-case-design-system`.
5. `codex/p2-case-attribute-management`.
6. `codex/p3-application-ready` — validate and polish the merged launch state.

The three P2 branches may merge in any order after P1 because their edits
should be isolated by project. Rebase each one onto current `main` before its
merge to resolve any shared content-file conflict deliberately.
