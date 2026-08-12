# AccountKit Design System v2.0 (AK3)

The design system for **AccountKit** — an accounting-practice management platform (client & entity management, jobs/compliance workflows, document management, trust accounting, and a large set of integrations: Xero Practice Manager, Google Drive, FYI, NowInfinity, GovReports, Office 365, Dropbox, Slack, Teams, and more).

This project is the machine-readable source of truth: design tokens, typography, brand assets, reusable React components, and a product UI kit. Consuming projects link `styles.css` and pull components from the compiled bundle (`window.AccountKitDesignSystem_3ca8c7`).

## Source
- **Figma:** "AccountKit / Design System 2.0" (mounted `.fig`). The file contains a ~1,400-icon Iconoir-based library (3 weights), a custom-icon set, integration logos, the full token collections (Primitives / Semantics / Ungrouped), and the UI component families. All token values, component geometry and colours in this system are transcribed verbatim from that file.

---

## Content fundamentals
How AccountKit writes copy:
- **Voice:** professional but warm and human — it addresses the practitioner directly ("Good morning, Priya", "Here's what's happening across your practice today"). Second person ("you"/"your practice").
- **Casing:** **Sentence case** everywhere — buttons ("New client", "Create client", "View all"), headings, menu items. Not Title Case. Table column headers are the exception: UPPERCASE micro-labels.
- **Tone:** action-oriented and concise. Buttons are verb-first ("Add new client", "Export", "Create client", "Send for signing").
- **Domain language:** Australian accounting vocabulary — BAS, ABN, Division 7a, Franking Account Register, Fuel Tax Credit, trust account, reconcile, compliance.
- **Emoji:** none. The brand does not use emoji in product UI.
- **Numbers:** currency in AUD ($248,910); short relative times ("12m ago", "Yesterday").

## Visual foundations
- **Colour:** the brand is **violet** — `--violet-600` `#7F22FE` is the primary action colour; `--purple-500` `#AD46FF` is the brand text accent. **Teal** (`--teal-400` `#00D5BE`) is the secondary accent, most visibly in the signature **violet→teal gradient** (`--gradient-brand`). Neutrals are a warm-cool gray ramp; primary text is `--gray-950` `#030712` (near-black, never pure black). A full set of hue ramps (red/orange/amber/green/blue/etc.) backs status and data-viz. Light and **dark themes** are both defined (`:root[data-theme="dark"]`).
- **Type:** **Inter** is the UI workhorse (400/500/600/700). **DM Sans** Bold is used for accent/display headings. **Plus Jakarta Sans** appears only at micro sizes (10px labels). Body text is 14px; inputs/content 16px; controls set line-height to 100%. See `tokens/typography.css`.
- **Spacing & radius:** controls and fields use an **8px** radius; cards/dropdowns **12px**; modals **16px**; the content area **24px**. Spacing follows a 4px base.
- **Elevation:** soft, low-opacity neutral shadows over borders (`--shadow-sm`/`-md`/`-lg`), never heavy. Cards often use a hairline `--border-default` instead of shadow.
- **Backgrounds:** mostly flat surfaces — light gray app background (`--background-secondary`), white cards. The **top nav is dark** (`--gray-950`) or a violet→teal gradient. Flyout menus are solid violet gradients with teal accent dots.
- **Borders:** 1px `--border-default` (gray-200) hairlines; focus uses a 1.5px violet ring plus a soft `--focus-ring` halo. Outline ("linear") buttons use a 1.5px inset brand stroke.
- **States:** hover lightens (gray-50 / violet-50 tints); selected uses violet tints (`--background-table-select`, violet-50). Toggles/checkboxes fill violet when on. No bouncy motion — transitions are short (~120ms) opacity/background fades.
- **Corners & cards:** cards are white, 12px radius, hairline border or soft shadow, generous 16–24px padding.

## Iconography
- **Primary icon set: Central Icons — line variant** (radius-2 / stroke-2), materialised from the attached **“central-icons_line.fig”**. Shipped via the **`Icon`** component, which renders each glyph's SVG path data **inline from `components/icons/central-icon-data.js`** (offline, no network) at 24×24, tinted with `currentColor`.
- **Usage:** `<Icon name="MagnifyingGlassSearch" size={20} />`. Name lookup is case- and separator-insensitive (`"trash-can…"` ≈ `"TrashCan…"`); `ICON_NAMES` lists every key.
- **Coverage:** the **entire icon library — all 37 categories — is materialised (1,215 named icons)** into `central-icon-data.js`. Icons the source file collapses into un-named variant groups are omitted (they can't be individually named from the file); everything with a distinct name in the file is included.
- **Integration logos** (Xero, Google Drive, FYI, NowInfinity, Dropbox, Slack, Teams, Office 365, OneDrive, Gmail, GovReports, BGL, Nimbus, SuiteFiles, Annature, FuseSign, Twilio) are shipped as PNGs in `assets/integrations/` via the `IntegrationLogo` component.
- **Emoji / unicode:** not used as icons.

## Logo
`assets/logo/AccountKitLogoHorizontal.jsx` — the real AccountKit mark: a **briefcase glyph + "AccountKit" wordmark** in violet. `type="full"` is the lockup; `type="type2"` is the mark only (recolour via `style={{ color }}`). This is the genuine mark extracted from the Figma file.

---

## Components
Reusable primitives (React, styled entirely via CSS custom properties). Import from `window.AccountKitDesignSystem_3ca8c7`.

- **Buttons:** `Button` (v2.0 — type filled/outline/ghost × hierarchy primary/secondary/destructive × sizes sm/md/lg; states selected/focused/disabled; legacy `variant`/`tone` props still mapped), `IconButton`, `DailyPlanButton`.
- **Forms:** `TextInput` (basic single-line field — label/40px input/helptext), `Input`, `SearchField`, `Checkbox`, `CheckboxV2` (v2.0 — 20px square, unchecked/checked/indeterminate), `Radio`, `RadioV2` (v2.0 — 20px circle, unselected/selected), `Toggle`, `ToggleV2` (v2.0 — 36×20 switch, off/on).
- **Data display:** `Avatar` (circular — image & initials placeholder, sizes sm/md/lg/xxl, optional `online` dot), `AvatarOnlineIndicator`, `Tag`.
- **Surfaces:** `Card`, `Modal`, `Drawer`, `Accordion`, `ContrastInnerBorder`.
- **Overlays:** `Dropdown`, `Tooltip`.
- **Data:** `Table`, `Calendar`, `ActionItem`, `StatCard`.
- **Navigation:** `NavItem`, `Tabs`, `Breadcrumb`, `Pagination`, `Stepper`, `NavBar`, `SideNav`, `AppShell`.
- **App shell:** `TopBar` (64px brand top bar — logo, search, icon actions, avatar), `SideNav` (gradient side-nav rail — expandable groups, indented items), `AppContent` (blank white content region).
- **Feedback:** `ProgressBar`, `SectionHeading`, `Alert`, `EmptyState`, `Badge` (one variant per primitive colour × filled/soft/outline).
- **Integrations:** `IntegrationLogo` (17 partner logos).
- **Icons:** `Icon` (Central Icons line set — 128 Interface & General glyphs, rendered inline from bundled path data).
- **Brand:** `AccountKitLogoHorizontal`.

Each component directory has `<Name>.jsx` + `<Name>.d.ts` + `<Name>.prompt.md` and a `@dsCard` HTML specimen.

### Intentional additions
The source encodes controls as hundreds of per-variant symbols rather than clean prop APIs. The components above consolidate those variant families into a small, prop-driven set with values transcribed from the source. A few systematised helper tokens (spacing scale, intermediate radii, elevation, focus ring, `--gradient-brand`) were added in `tokens/foundations.css` because the source stores these implicitly; base control/field/content radii and all colours come straight from the file.

**Note on kit-family coverage:** the two attached Figma files scope different things — the original AK3 file is icon-heavy, and `TopBar_Sample.fig` covers only the app-shell top bar. Standard primitives with no 1:1 kit symbol (`Button`, `Badge`, `Tag`, `Table`, `Alert`, `EmptyState`, `ProgressBar`, `SectionHeading`, `StatCard`, `ActionItem`, `Calendar`, `Stepper`, `TextInput`, `CheckboxV2`, `RadioV2`, `ToggleV2`, `Avatar`, `TopBar`, …) are **intentional additions** — the design-system control set the products need, built to the file's tokens/type. `BADGE_COLORS` is a data export, not a component. Kit families still unbuilt are icon glyphs and legacy/duplicate symbols already consolidated here.

## Templates
- **`templates/practice-dashboard/`** — the app-shell dashboard as a copyable starting point (Design Component) for consuming projects.

## Coverage — what's built vs. intentionally skipped

### The attached "Central Icons.fig" is an icon set — intentionally not shipped
The currently-mounted `Central Icons.fig` defines **1,888 icon families, each × ~30 style variants** and **nothing else** — no buttons, inputs, or screens. Per the maintainer's decision, the icon glyphs are **not shipped** in this project (see Iconography). The design-system check counts each icon family as a "component to build"; that count is expected to stay low for an icon-only file, and icons are consumed from the licensed package in consuming apps instead.

### Earlier AccountKit kit families
The prior AccountKit design-system file encoded controls as hundreds of per-variant symbols plus legacy duplicates (old nav bars `_Nav-bar`/`-old`/`2`, `_App Shell-Old`, `_Side Nav - Old`, `_Drawer/*` states, `_Contrast inner border`, one-offs like `_Daily Plan Button`). Those were consolidated into the prop-driven components below — `NavBar`, `SideNav`, `AppShell`, `StatCard`, `DailyPlanButton`, `AvatarOnlineIndicator`, `ContrastInnerBorder` cover the named families; the rest are authoring-convenience variants, not distinct components.

The **built components** cover the real, reusable UI vocabulary (buttons, forms, data display, surfaces, overlays, data, navigation, feedback, brand). Everything above is a conscious, documented skip, not an omission.

## Templates
- **`templates/app-shell/`** — the main **App Shell** template: brand-gradient frame with the transparent `TopBar`, the `SideNav` (client dropdown + full workspace/compliance/consulting/integrations nav) and a blank `AppContent` region to fill.

## Repository index
- `styles.css` — global entry (imports only).
- `tokens/fig-tokens.css` — Figma Variables (colours + numeric tokens, light + dark).
- `tokens/typography.css` — fonts, type scale, `.ak-*` text classes.
- `tokens/foundations.css` — radius, spacing, elevation, focus, gradient helpers.
- `components/<group>/` — reusable primitives (+ `@dsCard` specimens).
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Spacing, Brand).
- `assets/logo/` — AccountKit logo component + brand card.
- `templates/app-shell/` — the main App Shell template.
- `SKILL.md` — Agent-Skill entry point.

## Caveats / to iterate
- **Icons are not shipped** — the Central Icons library was removed from this project (licensed set). Consume it from the licensed package in consuming apps, or pass your own icon nodes into components that accept `icon`/`actions` props. Some components render simple built-in inline SVG defaults.
- **Migration note:** some component/UI-kit specimen cards still reference an Iconoir CDN stylesheet for incidental demo decoration only; this is not the system's icon set.
- **Fonts:** the type system is **single-family Inter** (weights 400/500/600/700), loaded from Google Fonts. Source of truth is `uploads/textStyles.json`: three tiers — **Heading** (XXLarge 30 Bold, then XLarge 20 / Large 18 / Medium 16 / Small 14 / XSmall 12, all Semibold), **Title** (Large 16 / Medium 14, Medium weight), **Body** (Medium 14 / Small 12 / XSmall 10, Regular). Letter-spacing 0. Earlier accent/display/micro families (DM Sans, Plus Jakarta, Gramatika) are retired — their `--font-*` aliases now resolve to Inter, and legacy `.ak-*` classes map to the nearest new style. Provide the real font file to restore it.
- The full component set consolidates 1,600+ Figma variant symbols; the built primitives cover the real UI families. Deep/legacy variant families (old nav bars, drawers, workflow-specific tiles) are not individually reproduced.
