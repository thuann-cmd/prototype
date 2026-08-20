# Vendor Register — Developer handoff

Prototype: `Vendor Register.dc.html` (AccountKit AK3 design system). This doc describes the intended behaviour to implement; the prototype is the visual + interaction reference.

---

## 1. Purpose

A practice-wide register of third-party vendors (software, suppliers, contractors) with a governed lifecycle: draft → approval → periodic review → suspension/offboarding. Includes saved views, filtering, an approval workflow with inline comments, and role-based permissions.

## 2. Roles & personas

| Role | Persona (demo) | Can do |
|---|---|---|
| `practice_admin` | Sam Lee | Everything: create/edit vendors, submit, suspend, offboard, reinstate, manage all views |
| `approver` | Priya Nair | Approve / request changes, sign off reviews, resume suspended vendors |
| `vendor_owner` | Cuong Tran | Create/edit/submit **own** vendors only, respond to change requests |
| `team_member` | Trinh Vo | Read-only |

Role is a runtime switch (prototype: Tweaks prop + `localStorage.ak_vr_role`, synced across tabs). Production: from auth/session.

## 3. Vendor lifecycle (status machine)

Statuses: **Draft → Pending approval → (Changes requested ⇄ Pending approval) → Current → Suspended / Legacy**.

### Status definitions

| Status | Badge colour | Meaning |
|---|---|---|
| Draft | orange | Being prepared — not yet submitted. Editable by admin/owner; not counted as an active vendor. |
| Pending approval | blue | Submitted, waiting for sign-off from the named approver. Record is read-only for the submitter (except withdraw); approver can comment per section. |
| Changes requested | amber | The approver asked for changes before sign-off. Owner must address/resolve the change notes, then resubmit. |
| Current | green | Authorised and in good standing. Has an approver, approval date, review cadence and a computed next-review date. The only status where reviews run. |
| Suspended | red | Use paused while an issue is investigated (reason recorded). Only an approver can resume; admin can offboard. |
| Legacy | gray | No longer in use — kept for records. Offboarding checklist may still be open; can be reinstated (back to Draft, re-approval required). |

Status is never edited directly — it only changes through the transitions below, and every transition writes an audit-log entry (date, action, actor, optional note).

Transitions (from → to, allowed roles, guards):

| Action | From → To | Roles | Notes |
|---|---|---|---|
| Submit for approval | Draft → Pending approval | admin, owner | Via onboarding wizard (4 steps) |
| Withdraw submission | Pending approval → Draft | admin, owner | |
| Approve & authorise | Pending approval → Current | approver | Guard: approver ≠ submitter |
| Request changes | Pending approval → Changes requested | approver | Sends section comments as-is; requires confirm modal |
| Resubmit for review | Changes requested → Pending approval | admin, owner | Guard: all change notes resolved |
| Start review | Current (cadence due) | admin, owner | Guided review flow; one open review at a time |
| Sign off review / Request changes (review) | Current | approver | Change request requires a note |
| Suspend vendor | Current → Suspended | admin | Reason required; destructive styling |
| Resume use | Suspended → Current | approver | Resolution note required |
| Start offboarding | Current/Suspended → Legacy | admin | Note listing open items |
| Complete offboarding | Legacy | admin | Guard: all offboarding tasks done |
| Reinstate vendor | Legacy → Draft | admin | Reason required |

`vendor_owner` can only act on vendors where `owner === persona`.

### Row badges (Current only, priority order)
re-auth required > overdue > awaiting sign-off > review paused > review in progress > review due soon.

## 4. Approval flow + comments

- Approver opens a Pending-approval vendor (detail drawer, tabs: Details / Due diligence / Risk & review / Sign-off).
- **Inline comment threads per section**: comment icon + unresolved-count badge on each section header; sticky comment icon on the tab row (aligned with section icons, accounts for scrollbar width).
- Composer: avatar header, auto-height textarea, "Tip: Ctrl + Enter to post", Post button (violet when non-empty). Replies use the same composer; multiple replies per thread.
- Thread actions: resolve/unresolve toggle; edit/delete for the author only while thread is open.
- **Comments panel**: popover anchored to the tab-row button, threads grouped by section.
- **Request changes** (approver): secondary button, sends comments without changing status until confirmed. Confirm modal shows unresolved-comment count with options review / proceed. Approve has the same modal gate.
- Vendor owner sees all comments and must resolve change notes before resubmitting.

## 5. Register table

- Columns: VENDOR, TYPE, DESCRIPTION, STATUS, OWNER, AUTHORISED, NEXT REVIEW, CONTACT, PHONE, EMAIL, CADENCE, RISK. Default hidden: PHONE, EMAIL, CADENCE, RISK.
- Column features: show/hide (field menu with search), reorder (drag), pin, resize (widths persisted per view).
- Row layout: vendor name on top line; type tag below with status badge to its right (headers and collapsed groups match).
- Sort per column; grouping: none / status / type / owner / attention (Overdue, Due soon, Pending, On track).
- Filters: field chips (Status, Type, Risk, Owner, Authorised date range, Next-review date range, tag). Filter panel toggles; active-filter count badge on the Filter button.
- Search + pagination; empty state when no rows match.

## 6. Saved views

A view = exactly four things: **filters + column config (order/visibility/pins) + sort + grouping**.

### Model
```
view {
  id, label, description, createdBy,
  config: { filters, columns, sort, group },
  shared: bool,            // public to the practice
  sharedWith: string[],    // shared with specific people
  shareEditable: bool,     // false = only creator + practice_admin can edit
  viewLocked: bool,        // layout locked at save time
}
user prefs: favourites[] (tab bar), defaultViewId, activeView
```
"All" is a locked system view — always first in the tab bar, never removable.

### Tab bar (`PageActionBar` component)
- Max 4 tabs + overflow "⋮ More views" menu (active hidden view is swapped into the visible set).
- Tab shows: shared icon (if shared), label, count badge, amber dot when the current layout differs from the saved config (**dirty**).
- **+ button → Save view popover**: name, description (optional), three icon toggles — ★ favourite (default on), ⌂ set as default view, 🔒 lock layout — and a Save button. Only name is required.
- Selecting a view applies its config; changing anything marks the tab dirty (config compare is normalised deep-equal).

### View menu (chevron on tab / right-click)
With edit permission:
1. **Save** (only when dirty) — writes current layout to the view
2. **Edit view** — reopens the Save-view popover (title "Edit view", prefilled, button "Save changes"; updates name/description/favourite/default/lock)
3. **Duplicate** — copies config into "<name> copy", private, favourited, active
4. **Share** — panel below
5. divider, **Delete** — confirm modal ("This permanently deletes the view … cannot be undone", notes if shared)

Without edit permission (see §6 permissions): menu shows only **Duplicate** and **Copy view link**.

### Share panel
- Visibility: **Private** (only me) / **Public** (anyone in the practice can add it)
- **Editing**: **Editable** (anyone it's shared with can edit) / **Locked** (only creator + practice admins) — default Locked
- Share with individual people (toggle per person)
- Copy share link (`?view=<id>`)

### Permissions
```
canEdit = !(viewLocked || (isShared && !shareEditable))
          || role === practice_admin
          || createdBy === currentUser
```
Applies to Save / Edit view / Delete / (rename). System views are never editable.

### + menu (add existing view)
Lists non-favourited views with sub-line: `Created by [x] — Public | Shared | Private` (system views: "System view"). Selecting favourites + activates it.

### Default view
`defaultViewId` applies on page load (register opens on that view's config). One default per user; toggled via ⌂ in Save/Edit popover.

## 7. Onboarding wizard (new vendor / submit)

Entry points: "New vendor" (blank), or "Submit for approval" on a Draft (prefilled, `editId` set — saves update the same record). Available to `practice_admin` and `vendor_owner` only.

### Steps & validation
The wizard validates per step on Continue; failing fields get inline errors, an error summary banner ("N fields need attention…"), and the panel scrolls to + focuses the first invalid field. Steps already visited can be revisited freely.

1. **Vendor details** — required: name, description. Optional: type (drives the question set), website, contact, addresses (business + postal, postal = business toggle), ACN/ABN, logo.
2. **Due diligence** — question set = standard set + type-specific questions (contract, data location, sub-processors, access control, scopes, breach process, uptime SLA, offboarding, certifications…). Every required question must be answered **or explicitly marked N/A** (N/A is a deliberate answer, not a skip). Per-question notes and doc attachments supported.
3. **Risk & review** — required: all handled via: risk rating (Low/Medium/High, informed by the 5 axes: data sensitivity, business impact, security posture, concentration, compliance), rationale (free text), review cadence, anchor date. `nextReview` is computed from cadence + anchor on approval.
4. **Review & submit** — read-back of everything; required: choose the approver (`authorisedBy`). Optional note to the approver. Primary button label switches to "Submit for approval".

### Rules on commit
- **Save as draft** (available from any step): only requires a name → status `Draft`, audit "Saved as draft during onboarding".
- **Submit**: status → `Pending approval`, `submittedBy` = current user, `approver` = chosen approver; `approvedBy/approvedOn/authorised/nextReview` stay null until approval. Audit: "Submitted for approval — waiting for [approver]".
- The submitter cannot approve their own submission (guard `notSubmitter`).
- After approval: `approvedBy/approvedOn` set, vendor becomes `Current`, `nextReview` computed.
- Resubmission after "Changes requested" requires all approver change notes resolved (guard `notesDone`) and returns the vendor to `Pending approval`.

## 8. Reviews

- Cadence per vendor (e.g. Annual) with anchor date → `nextReview`; due-soon / overdue derived from today.
- Review flow re-asks the due-diligence + risk questions, tracks per-question notes/docs, can pause/resume; completion → "Awaiting sign-off" → approver signs off (sets new next review) or requests changes with a note.
- Every action appends to the vendor's **audit log** (date, action, actor, optional comment).

## 9. Empty/loading/error, toasts, confirmations

- All destructive/irreversible actions get a confirm modal (design-system `ConfirmDialog` pattern; body ends "Are you sure you want to …?").
- Every mutation shows a toast (e.g. "View 'X' created — public to the practice, set as your default, locked").
- Table empty state offers clearing filters.

## 10. Design system

AccountKit DS v2 (`AccountKitDesignSystem_3ca8c7`): Inter, violet-600 primary, gray-950 text, 8px control radius / 12px cards, hairline borders, sentence case everywhere, no emoji. Components used: AppShell/TopBar/SideNav, Table, Badge, Tag, Button, Modal, Icon (Central Icons), Avatar, EmptyState, Toggle/Checkbox.

## 11. Out of scope of the prototype (needs real backend)

- Persistence of vendors, views, favourites, default view, comments (prototype is in-memory; role + e-signing bridge use localStorage)
- Real users/permissions, notifications (owner notified on request-changes), share links, file uploads for due-diligence docs
- Audit log storage; concurrency on shared editable views (recommend last-write-wins + updatedAt, or optimistic lock)
