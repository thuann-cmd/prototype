# AccountKit 3.0 — Design System

**Heart of the Firm.** AccountKit is a practice-management platform for accounting firms — the hub where a firm runs its clients, jobs, workflow, documents and compliance work. It serves accounting professionals across Australia, New Zealand, the United Kingdom and the United States, and integrates deeply with the tools those firms already use (Xero Practice Manager, FYI, NowInfinity, BGL, GovReports, and document stores like Google Drive, OneDrive, Dropbox and SuiteFiles).

This project is the AccountKit design system: the tokens, typography, iconography, reusable components and product UI kit used to build AccountKit interfaces — for production or for throwaway mocks and prototypes.

> **Audience note:** the product speaks to accounting professionals. The voice is **professional, precise, and respectful of their expertise** — direct without being blunt, never condescending. See *Content fundamentals* below.

---

## Sources

Everything here was extracted from the design file the user provided:

- **Figma file:** *"AccountKit _ Design System 2.0.fig"* (mounted as a read-only virtual filesystem). Pages covered: Colors, Foundations, Icons, Custom Icons, Logo, Buttons, Fields, Forms, Cards, Dropdown, Modals, Navigation, Table, File, Workflow, App Shells, Avatar, Misc, plus About/Content-Design and Customize-Theme.
- Token values, component specs, the logo and integration assets were read directly from that file (`fig_materialize` / `fig_read`) and transcribed verbatim — sizes, radii, colours and spacing are the file's exact values, not snapped to a grid.

If you have access to the file, treat it as the source of truth over anything here.

---

## What's in this project (manifest)

| Path | What |
|------|------|
| `styles.css` | Global CSS entry point (import this one file). `@import`s everything below. |
| `tokens/fig-tokens.css` | 331 Figma Variables — full colour system + light/dark modes + float tokens. |
| `tokens/fonts.css` | `@font-face` / font-family stacks (Inter, DM Sans). |
| `tokens/typography.css` | Type scale (display → caption) as `font:` shorthand tokens. |
| `tokens/spacing.css` | Spacing, radii, control heights, shadows, modal/dropdown geometry. |
| `tokens/base.css` | Light resets + type utility classes (`.ak-heading`, `.ak-body`…). |
| `components/ak.css` | Class-based styling for every component (states live here). |
| `components/**` | React component library (see list below). |
| `assets/logo/` | AccountKit logo (horizontal lockup + icon mark), materialized as vector. |
| `assets/integrations/` | Integration brand logos (XPM, FYI, NowInfinity, Google Drive, OneDrive). |
| `guidelines/` | Foundation specimen cards (colours, type, spacing, brand). |
| `ui_kits/practice-app/` | Interactive practice-management app kit (dashboard, clients, client detail). |
| `SKILL.md` | Agent-Skill manifest for using this system in Claude Code. |

## Component-family coverage

The source file reports **1,658 component families**. That number is dominated by the icon set, so here is the honest reconciliation:

| Bucket | ~Count | Status |
|--------|-------:|--------|
| Iconoir icon families (3 weights each) | ~1,400 | **Intentionally not rebuilt** — linked from the Iconoir CDN (identical to the source). See *Iconography*. |
| Custom icons (file-type, spot, integration logos) | ~60 | Rebuilt as `FileType`; integration logos copied to `assets/`; spot glyphs map to Iconoir. |
| Duplicate / archived / "-Old" families (`_Nav-bar-old`, `_App Shell-Old`, `_Side Nav - Old`, Archive page…) | ~40 | **Intentionally skipped** — superseded variants kept in the source for history. |
| Deep instance variants (every button/field/badge state as its own set) | many | Collapsed into a single prop-driven component (one `Button` covers 32 source variants, etc.). |
| Real, distinct UI-primitive families | ~40 | **Built** — the component library below. |

So the 33 compiled components cover the product's real primitive inventory; the large residual is the Iconoir set (CDN) plus duplicate state-variants collapsed into props. Composite screens (full nav shells, document manager, workflow board) are recreated in the **UI kit** rather than as standalone primitives. Tell me if you want any specific family promoted to its own component and I'll build it to the source's exact spec.

### Components (built)

Foundational primitives, grouped by concern. Every one reads the design tokens and works in light + dark.

- **Buttons** — `Button` (9 variants × 3 sizes), `IconButton` (4 sizes × 4 tones)
- **Forms** — `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `Calendar`
- **Data display** — `Avatar`, `AvatarGroup`, `Badge`, `DotBadge`, `Tag`, `Table`, `FileType`, `ActionItem`, `BulkSelect`, `Progress`
- **Layout** — `Card`, `AppShell`
- **Feedback** — `Modal`, `Drawer`, `Alert`, `Tooltip`, `EmptyState`
- **Navigation** — `NavBar`, `Tabs`, `Menu` (+ `MenuItem`/`MenuLabel`/`MenuDivider`), `Dropdown`, `NavItem`, `Breadcrumb`, `Stepper`
- **Brand** — `AccountKitLogoHorizontal` (logo lockup + icon mark)

Each component directory carries `<Name>.jsx`, `<Name>.d.ts` (props + docs) and `<Name>.prompt.md` (usage), plus one `@dsCard` HTML specimen.

### Intentional additions

- **`FileType`** — a colour-coded document badge component. The source defines file-type glyphs (PDF/Excel/Doc/Image/Folder) as flattened symbols; this rebuilds them as one scalable, labelled component so file lists can use them by name.

---

## Content fundamentals

AccountKit's content design is a first-class part of the system (the source file dedicates a whole section to it). How copy is written:

- **Voice:** professional, precise, respectful of the user's expertise. Direct without being blunt; never condescending. Not formal or stiff — clear and human.
- **Person:** address the user as **"you"**; the product is the actor ("AccountKit will sync your client list every 24 hours"). Prefer **active voice**.
- **Sentences:** short, one idea each. Front-load the important word. Easier to scan under load and easier to translate.
- **Casing:** **Sentence case** everywhere — headings, buttons, labels, menu items. Not Title Case.
- **Buttons:** a verb or verb + noun describing the outcome — "Add client", "Send invitation", "Download report". Never bare "OK" / "Submit" / "Confirm". Destructive labels name the thing: "Delete client", not "Remove".
- **Headings:** short, specific, scannable — "Client details", "Active integrations", "Billing history". Not "About this client".
- **Placeholders:** show the *format* only (`example@firm.com.au`), never used as a label substitute.
- **Errors:** answer two questions — what went wrong and what to do now. *"We couldn't connect to XPM. Check your API credentials in Integration Settings and try again."* Never blame the user; never vague ("Connection failed. Please try again.").
- **Empty states:** heading (what's missing) + body (why / what it's for) + action ("Add your first client"). Never just "No data".
- **Confirmations:** state exactly what will happen and to what — *"Delete ABC Pty Ltd? This will permanently remove the client and all associated records. This cannot be undone."*
- **Global-ready:** neutral date/number formats ("12 June 2025"), no idioms or cultural metaphors, design for ~30–40% text expansion in translation.
- **Emoji:** not used in the product UI.

---

## Visual foundations

- **Colour.** The brand is **violet** — `violet-600` `rgb(127,34,254)` is the primary action, brand text and focus colour, on a full 50→950 ramp. **Teal** (`teal-400` `rgb(0,213,190)`) is the accent, and the two form the brand gradient (violet → teal). A parallel **purple** ramp supplies softer brand text (`text-brand` = `purple-500`). Neutrals are a cool **gray** ramp (25→950) where **`gray-950` `rgb(3,7,18)` is the near-black used for all text** — never pure `#000`. Semantic families: green (success), amber (warning), red (error/destructive), blue (info). Everything is expressed as semantic aliases (`--text-*`, `--background-*`, `--border-*`, `--icon-*`, `--button-*`) so themes and per-tenant colours re-skin the whole product from a handful of tokens.
- **Theming / white-label.** Each firm can set its own primary/secondary colour and logo, and switch light/dark. Components never hard-code brand hex — they read `--button-*`, `--text-brand`, `--icon-brand`, so re-pointing those aliases re-brands everything. A full **dark mode** ships in `fig-tokens.css` (`:root[data-theme="dark"]`).
- **Typography.** **Inter** is the single product typeface across a compact, dense scale; **DM Sans** appears for occasional display headings. Bold (700) for headings and numeric badges; Semibold (600) is the UI workhorse; labels/controls use **tight 100% line-height**, running body uses 1.4–1.5. Sizes are transcribed exactly (e.g. 8px badge, 13/14px UI, 24/30/48px headings).
- **Spacing & density.** 4px base rhythm; the product is data-heavy so density is high — 42px default control height, 32px small. Named layout tokens (`--spacing-responsive` 24px, medium 144px, large 304px) come straight from the file.
- **Shape.** Radii: controls & inputs **8px**, cards/dropdowns **12px**, media/large cards **16px**, content areas **24px**, feature panels **32px**, icon tiles **5px**. Pills/avatars fully round.
- **Borders over shadows.** The UI leans on **1px hairline borders** (`--border-default`) far more than elevation. Linear buttons and focus rings use **1.5px**. Shadows are soft, low-spread and neutral-tinted; reserved for dropdowns, modals and hover-lift on interactive cards. Modals sit on a **blurred scrim** (24px blur over `alpha-modal-background`).
- **Cards.** White surface, hairline border (`inset 0 0 0 1px`), 12px radius; optional soft shadow when raised. Header/body/footer separated by hairline dividers.
- **States.** Hover = a step-darker token (or tinted fill on linear/text buttons); press = the next step darker; **disabled = 40% opacity** (the file's `disabled-opacity` = 40). Focus = 1.5px violet border + a soft `violet-100` ring. Transitions are quick (0.1–0.18s ease) — no bounces or decorative looping.
- **Imagery.** The system itself is UI-first; imagery is mostly avatars (people = round, firms/entities = rounded-square) and third-party integration logos. No stock photography in the core kit.

---

## Iconography

- **Icon set: [Iconoir](https://iconoir.com)** — the file's icon page is the Iconoir open-source library (1,600+ icons; names match exactly, e.g. `activity`, `align-center`, `arrow-down-tag`). Icons carry three weights in the file (Regular / Light / Solid) via stroke width.
- **How to use it:** link the Iconoir web-font CSS and use `<i class="iconoir-<name>">`:
  ```html
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/iconoir-icons/iconoir@main/css/iconoir.css" />
  <i class="iconoir-group"></i>
  ```
  Icons inherit `color` and `font-size`. In components, pass an icon element as a prop/child (`iconLeft`, `children`).
- **Why CDN, not materialized:** the file's icon set *is* Iconoir, unchanged. Rather than duplicate ~1,600 icons × 3 weights into the project (identical to the public set), the system links Iconoir from its CDN and documents it. **Flagged for the user** — if you need the icons bundled/offline, say so and they'll be vendored in.
- **Custom glyphs.** The file adds a handful of custom UI glyphs on top of Iconoir (archive-box / unarchive-box, page-landscape, link-2, link-2-break, control-slider-2, copy-large, layout-side-peek, layout-modal, caret-down/right, data-exchange, plugs). These map closely to Iconoir equivalents; substitute the nearest Iconoir icon where needed.
- **File-type icons** are provided as the `FileType` component (colour-coded page badges).
- **Integration logos** (XPM, FYI, NowInfinity, Google Drive, OneDrive) are copied into `assets/integrations/` as PNGs; more exist in the source (BGL, GovReports, Dropbox, Slack, Teams, Gmail, Outlook, Annature, FuseSign, SuiteFiles, Nimbus, Twilio). Ask if you need the full set copied in.
- **No emoji, no unicode-glyph icons** in the product UI.

---

## UI kit

`ui_kits/practice-app/` — an interactive recreation of the AccountKit practice-management app, composing the DS components:

- **Dashboard** — greeting, stat tiles, an at-risk alert, jobs-needing-attention table, activity feed.
- **Clients** — segmented filter tabs, search, bulk-select toolbar, a selectable client table (click a client to drill in).
- **Client detail** — header with status, tabs (Overview / Jobs / Documents / Billing), open-jobs table, documents (FileType badges), key contact and fees cards.

Open `ui_kits/practice-app/index.html` and click through: navigate the sidebar, filter and select clients, open a client. Information architecture (sidebar: Dashboard · Clients · Jobs · Workflow · Documents · Reports; practice switcher; admin/settings) is taken from the file's Navigation page.

---

## Fonts

**Inter** and **DM Sans** are loaded from Google Fonts (`tokens/fonts.css`). These are the exact families named in the source. The file also references *Plus Jakarta Sans* (6 tiny uses) and a single *Gramatika Trial* display string — both are negligible and not loaded; substitute Inter/DM Sans. If you need self-hosted/offline fonts, drop the woff2 files in `tokens/` and swap the `@import` for `@font-face` rules.

---

## Caveats & open questions

- **Icons are linked from the Iconoir CDN, not vendored.** Fine for prototypes and most production use; tell me if you need them bundled for offline.
- The source defines **1,658 component families, but ~1,400 are the Iconoir icon set** (see *Component-family coverage* above for the full reconciliation). This system implements the real UI-primitive families (buttons, forms, data display, feedback, navigation, layout) plus the logo and file-type / integration assets. Larger composite patterns (full nav shells, document manager, workflow board) are represented in the **UI kit** rather than as standalone primitives.
- **Integration logos** are third-party brand marks; only five are copied in so far.
- Colour/typography values are transcribed verbatim from the file. If any specific control needs pixel-exact replication of a source screen, point me at it and I'll match it precisely.
