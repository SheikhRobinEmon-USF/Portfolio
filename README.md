# Sheikh Robin Emon · Portfolio

**Live site: https://sheikhrobinemon-usf.github.io/Portfolio/**

Portfolio for Sheikh Robin Emon: AI product manager, forward deployed AI engineer and business
analyst. It covers seven independent projects, 23 case studies from previous roles, three product
requirement documents and a link to a separate UI/UX portfolio.

The site is plain HTML, CSS and JavaScript with no framework, build step or dependencies. Fonts
and images are in the repository.

![Portfolio home page](assets/img/og.png)

## View it

- **Online:** https://sheikhrobinemon-usf.github.io/Portfolio/
- **Locally:** clone the repository and open `index.html` in a browser.

## Contents

- **Projects.** An index of nine projects and a case study for each of the seven software projects:
  PayLineage, Venture Decision OS, Hospital Ops Copilot, PathStory, PrismLab, FeedCraft and
  ModelROI AI. Each page has screenshots, test and evaluation results, design decisions,
  limitations, and links to the source and to a live demo where one is deployed. Figures come from
  each repository's own evaluation and status documents, linked at a fixed commit.
- **Pilot readiness scorecard.** The Hospital Ops Copilot page scores ten proposed pilot criteria.
  Technical criteria link to repository evidence. Customer criteria (time saved, trust, adoption,
  decision impact) stay "Not measured" until a pilot produces customer evidence. The page counts
  how many criteria are supported and states the expansion decision.
- **Work from previous roles.** 23 case studies from Arena by PTC, Riseup Labs, AdPlay and VU
  Mobile, filterable by category.
- **Product requirement documents.** PRDs for Hospital Ops Copilot, PayLineage and a proposed
  ModelROI AI redesign, in Lenny Rachitsky's template, each followed by a feature specification in
  GitHub Spec Kit's format. See `prd/`.
- **UI/UX design.** A summary of the separate UI/UX portfolio. `/uiux/` redirects there.
- **Role view.** The "View as" switch reorders projects, experience and skills for product
  management, engineering or analytics roles.
- **Search.** `⌘K` / `Ctrl K` opens a page and project search.
- **Themes and accessibility.** Dark and light themes, keyboard navigation, `prefers-reduced-motion`
  support and layouts down to 320 px. The background is a decorative WebGL particle animation.

## Edit the content

All text lives in `assets/js/data.js` and `assets/js/prds.js`. Edit, save and refresh.

| Section | Holds |
|---|---|
| `profile` | Name, links, location, summary for each role view |
| `metrics` | Figures in the Impact section |
| `experience` | Roles and bullets |
| `caseStudies` | The seven project pages, including evidence links, status notes and pilot scorecards |
| `projectIndex` | The nine-project index (end of `data.js`) |
| `design` | The UI/UX design section (end of `data.js`) |
| `shipped` | The 23 case studies from previous roles |
| `technologies`, `capabilities` | The Skills section |
| `education`, `awards`, `story`, `strengths` | The About section |
| `assets/js/prds.js` | The three PRDs and their specifications |

The project pages follow the project repositories, not the résumé. Each case study has a
`source` field with the repository and the commit it was written from. When a repository moves on,
read its new commits and current status or evaluation documents, update the case study, and set
`source.commit` and every evidence link for that project to the new commit.

## Checks

`node tests/check-pilot.mjs` checks every pilot scorecard in `data.js`. It needs only Node.js 18 or
later. It fails when a supported criterion has no GitHub link pinned to a commit, when a customer
criterion is supported by anything other than customer evidence, or when an unmeasured criterion
carries a link. Add `--repo hospital-ops-copilot=<path to a local clone>` to confirm that each
linked file exists at its pinned commit.

`node scripts/check-sources.mjs` fails when an evidence link uses a different commit from its
project's `source.commit`. With `--remote` it also lists projects whose repository has newer
commits than the page.

## Files

```
index.html                     home page
work/<slug>.html               one case study page per project
prd/index.html                 PRD list and template notes
prd/<slug>.html                one PRD and specification per project
uiux/index.html                redirect to the UI/UX portfolio
404.html                       not-found page for GitHub Pages
assets/css/styles.css          styles and design tokens
assets/js/data.js              site content
assets/js/prds.js              PRD and specification content
assets/js/main.js              rendering, role view, theme, search, case study drawer
assets/js/field.js             WebGL background
assets/fonts/                  Bricolage Grotesque, Geist, Geist Mono, Instrument Serif
assets/img/                    portrait, screenshots, icon, social preview
tests/check-pilot.mjs          evidence rules for pilot scorecards
scripts/check-sources.mjs      case study source commits against the project repositories
```

## Publish changes

GitHub Pages serves the `main` branch. After a push to `main`, the live site updates within a
few minutes.

## Credits

Fonts are under the SIL Open Font License: Bricolage Grotesque (Mathieu Triay), Geist and Geist
Mono (Vercel), Instrument Serif (Instrument). Icons are paths from Lucide (ISC license).

## License

MIT, see [LICENSE](LICENSE).
