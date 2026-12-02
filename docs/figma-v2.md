# Figma v2 update guide

Documents the home page changes applied from the Figma mockup **"naKnow site web maquette" → "Desktop 10/26"** (referred to as **figma v2**), and how to maintain them.

File: `https://www.figma.com/design/hLnEyUy13gSFYMirpo8u6y/naKnow-site-web-maquette` (frame `Desktop 10/26`, node `613:2`).

## Home page section order

`app/pages/index.vue` composes the home page in this order (matches figma v2):

1. Hero (`home-modules-hero`)
2. Cards (`home-modules-cards`)
3. Scope — "Understand the scope of naKnow" (`home-modules-scope`)
4. Roadmap — "Mission & objectives" + timeline (`home-modules-roadmap`)
5. Goal — "Outputs" (`home-modules-goal`)
6. Axes — "Methods" (`home-modules-axes`)
7. Partners (`home-modules-partners`)
8. Projects + France 2030 banner (`home-modules-projects`)
9. Events (`home-modules-events`)
10. FAQ (`home-modules-faq`)
11. Contact (`home-modules-contact`)

## Side margins

Global side padding comes from `styles/variables/size.ts`:

```ts
'size-padding': 'clamp(2rem, 9.375vw, 7.5rem)',
```

Figures v2 uses **116–120px** side margins on a ~1280px canvas (9.375vw, capped at 7.5rem). Every section picks this up through the `section-padding` mixin (`styles/mixins/container.pcss`). Changing margins site-wide = edit this one variable. **Note:** `styles/variables/*.ts` is read at dev-server startup — restart `pnpm dev` to see changes.

## Chapter titles

All section titles follow the v2 pattern: **centered, bold, uppercase, dark blue, with a hatch-marks row underneath** (`app/assets/icons/ui/hatches.svg`, rendered as `<svgo-ui-hatches>`).

Sections currently using it: scope, roadmap, goal, axes, projects, events, faq, contact. Roadmap ("Mission & objectives"), goal ("Outputs") and axes ("Methods") reuse the `header.links.*` locale keys as chapter titles.

To restyle a title, keep `align-self: center` on the `h2` — the global `h2` mixin (`styles/mixins/fonts.pcss`) sets `align-self: flex-start` and will otherwise override centering.

## naKnow picto

The updated picto lives in two places, kept identical:

- `app/assets/icons/naknow-full.svg` — used by `svgo-naknow-full` (projects banner, footer).
- `public/naknow.svg` — used by the header (`app/components/navigation/modules/header.vue`).

Both are the Figma export `logo-carre-sans-cadre-2026 1` with the `clip-path`/`defs` wrapper stripped (Figma writes fixed ids like `clip0_680_87`; duplicated ids break when the SVG is inlined more than once on a page — always strip them after re-exporting).

`app/assets/icons/naknow-small.svg` (the squiggle ornament in the hero) is unchanged in v2.

## Menu

`app/components/navigation/modules/header.vue`:

- Links sit in a **dashed-border rounded container** (`.links`).
- The logo sits on a **white rounded card with a soft shadow**, hanging below the bar (`.logo`).
- A **chevron** (`svgo-navigation-header-chevron`) next to the gold menu icon toggles the links (same `opened` state as the menu icon).

## Outputs section (`goal.vue`)

- Three text boxes: "An open knowledge base documenting", "For selected categories of digital components" (new `home.goal.models.title` key), "All datasets and knowledge produced within naKnow are :".
- Third photo is `public/img/outputs-components.jpg` (chip close-up, replaced the landscape).
- The globe is the outline version (`app/assets/icons/home/goal/earth.svg`, Figma export `ensemble-globe_.svg`), width ~30%, aligned right.
- Background is `ui-icon-lines` in **blue** at 40% opacity (subtle curves, no gold hatch).

## Methods section (`axes.vue`)

- Row: Europe map (`app/assets/icons/home/axes/europe.svg`) + LCA diagram (`public/img/methods-schema.png`).
- The three method points are **plain titles with hatch rows** and `< >` arrows between them — no boxes.
- The old lens-photo background was removed.
- The missions timeline graphic is `public/img/roadmap.png` (v2 `schema-timeline-web5`, adds PROJECT #4).

## France 2030 banner

Lives at the **bottom of the Projects section** (moved from Partners). It is full-bleed: inside the padded section it uses `margin: 0 calc(-1 * $size-padding)`. Its text is `home.partners.france2030` (Loco).

## Loco keys changed with the v2 update

`i18n/locales/en-US.json` was edited directly; **mirror these keys in Loco** (`https://localise.biz/naknow/naknow`) or the next `pnpm locales` overwrites them:

- `home.hero.title` → "…for the electronics and semiconductor industry"
- `home.roadmap.title` → new multi-paragraph mission text
- `home.goal.open.title` → "An open knowledge base documenting" (+ shortened `values`)
- `home.goal.models.title` → **new key** "For selected categories of digital components" (+ updated `values`)
- `home.contact.description` → "…to join, contribute or ask…"

Note: the Figma shows `contact@naknow.com` but the site keeps `contact@naknow.eco` (intentional until the domain changes).

## Comparing implementation against Figma

The workflow used for this update (reusable for future ones):

- Per-change comparisons live in `.figma-compare/<task>/` (gitignored): `1-figma.png` (Figma render), `2-before.png`, `3-after.png`, and `0-compare.png` (side-by-side composite).
- Helpers in `~/.figma-mcp/`: `shot.mjs` (site screenshot, `--selector` for one section), `crop.mjs` (crop a region from the Figma render), `compare.sh` (builds the composite). They need `playwright` installed in `~/.figma-mcp` (`npm i playwright`) plus `~/.figma-mcp/.env` holding a Figma token with *File content: Read* scope.
- Figma API gotcha: on a **starter plan** the REST API (files/nodes/images endpoints) rate-limits quickly; image *fills* are downloadable via `GET /v1/files/:key/images` (works when renders are blocked). Vector assets must be exported by hand from Figma desktop (right-click → Copy as SVG).
- The dev server reads `styles/variables/*.ts` at startup — restart it before taking "after" screenshots of style-variable changes.
