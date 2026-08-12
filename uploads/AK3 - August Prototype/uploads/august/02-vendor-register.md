# 📅 Vendor Register

| | |
|---|---|
| **Area** | Integration |
| **Lifecycle** | Shaping → ready to bet |
| **Target** | End-of-August MVP (alongside External API) |
| **Owner** | Paul (prototype), Trinh to capture the flow with him |
| **Appetite** | Fixed-time cycle, length to confirm with Luke/Paul. Scope is the variable cut to fit the time. |

---

## Delivery model this cycle

Paul drives the prototype, because he already has a clear picture and an existing tool (the external providers list he built in the AK2 / DK dashboard). The prototype can live anywhere throwaway (Replit, Cloud Design, or local with a Loom). It is mainly a UI/UX prototype: this is a workspace list feature, and the engineering approach is well understood, so the prototype's job is to settle how it should look and what the functionality is. We deliver the feature slice off the back of it, seeded with **mock vendors** (a lawyer, the ATO, a software provider) where we do not have real records yet.

---

## Problem

Accounting practices need visibility over everyone they are authorised to work with, and a record that those people have been through some due diligence. Today that lives in a manual spreadsheet (the one Paul built) or nowhere at all, which exposes the practice to vendor risk. The spreadsheet gives visibility and nothing more.

The job is to turn that into a proper list inside AK3: one place where a practice sees "who do we use for this?" and trusts that each entry has been vetted.

The key insight is that a vendor is broader than software. It is anyone the firm is authorised to work with: the lawyer down the road, the ATO, the security company, the cleaners, the bookkeeper, as well as technology providers and integrations. That breadth is why it is Authorised **Vendors**, not Authorised **Integrations**.

**Who feels it:** practice managers and owners who need to demonstrate due diligence over their providers, and anyone in the firm asking "who are we allowed to use for X?"

**Sequencing:** end-of-August MVP alongside External API. The non-technology side is simple and standalone. The software/integration intake connects to Marketplace, which comes after.

---

## Solution direction

This is a **workspace feature, per organisation, not the admin panel.** Every customer gets their own vendor list. A user with an admin role inside the workspace opens it and manages their own firm's vendors. It is not super-admin.

**Build it standalone, without waiting for the Marketplace.** Luke's call: build the vendor list, onboarding and review now, and wire the Marketplace-fed software intake in later as a separate flow that adds entries to the same list. Do not anticipate the Marketplace in the data model beyond leaving room for a later link.

### Onboarding is an internal process, not vendor-facing

Onboarding is the firm's own checklist for allowing a vendor: what are the details, contacts, which due-diligence questions matter, and who signs off and approves. Paul wants **customisable templates per vendor type**, because onboarding a software provider is very different from onboarding the cafe next door. Provide a couple of sensible default templates and let firms create their own types and templates and pick which one fits a given provider. The prototype should show template selection/creation even if the full builder is trimmed to fit the cycle.

### Review is a separate state, with an audit trail

Editing a field (for example, a name) is not a review. A review is a distinct state: it happened, on this date, by this owner, signed off, with optional comments, and it lands in the audit trail. Each vendor has an attributed owner who gets the reminder. Not every vendor has a review. The cadence is regular and comes from the ISO 27001 vendor-review concept. To review, the owner hits a button and works through each item until complete, confirming everything is correct and the vendor is still valid.

The review detail is not fully settled. Paul will have more clarity after he builds his integration tool tonight, which will carry an annual review on integrations.

### Notifications

Start with a summary email of anything outstanding or upcoming, driven by a cron job. Later add in-app notifications and a visible prompt on opening the list that surfaces anything overdue or upcoming.

### Data model note

A vendor can belong to multiple organisations. A shared vendor (for example, Xero) exists across orgs, but each firm holds its own details (its own contact). Model this as a shared vendor with per-org overrides.

---

## Scope this cycle (Delivers)

- Per-org vendor list in the workspace, admin-role gated.
- Vendor record: name, contact details, type, when authorised, responsible owner, status.
- Add/edit form for non-technology vendors.
- Default onboarding templates plus the ability to choose (and ideally create) a template per vendor type.
- Review as a separate state, with owner attribution, sign-off, comments and an audit trail entry.
- Status lifecycle: Under review / Current / Legacy, with a required comment when the status changes.
- Reminder email via cron for upcoming/overdue reviews.
- Export the list based on the current filtered view.
- Seed with mock vendors for the prototype and demo.

## Boundaries (No-gos / later)

- **Marketplace-fed software intake** (providers flowing in with scopes and security details). Wire in with the Marketplace slice.
- **Information asset inventory feed** and access reviews. Later, tied to the software side.
- **Advanced table** (saved views, grouping, custom column show/hide, adjustable widths/order, sticky headers). Start with a fixed sensible column set and basic sort/filter, add the rest if time allows.
- **Web-address scraping and favicon** for provider data. Nice-to-have, defer.
- **Full questionnaire builder and scoring engine.** Ship default templates first, keep the builder minimal.

---

## Rabbit holes and risks

- **Two "vendor/review" systems that look alike.** This workspace Vendor Register is separate from the integration-partner authorisation/review that lives in the admin panel (External API). Name them distinctly so they do not get merged by accident.
- **Table scope creep.** The full flexible-table wish list is effectively "build a mini Airtable". Hold it back or it eats the cycle.
- **Template builder scope.** Customisable per-type templates are wanted, but a full form builder plus scoring is a product on its own. Prototype the selection/creation experience, build the minimum.
- **Migration from Paul's spreadsheet.** Decide whether we import his existing list or start fresh. One line in the brief, but worth settling.

---

## Dependencies

- **Independent of External API technically.** They ship in the same window but share no build coupling. The real connection point is with the Marketplace (software intake, later).
- **Downstream link:** when the Marketplace authorises an integration, it will push that integration into this list in a pending/draft state until approved, at which point it becomes part of the vendor review.

## Shared decisions to resolve once (not per brief)

1. **Token ownership: individual vs firm** (affects the software-intake side later).
2. **Naming and data model** for the vendor/authorised list across all three pages.
3. **Keep this distinct from admin-panel partner authorisation.**

## Open questions

- Import Paul's spreadsheet or start fresh? Owner: Paul.
- How much of the template builder is in scope this cycle vs prototype-only? Owner: Paul, Trinh.
- Appetite / time-box. Owner: Luke, Paul.

## Action items from kickoff

- Paul prototypes Vendor Register UI/UX including onboarding templates, review cadence, notifications and audit trail, shares with Luke.
- Paul records a walkthrough of the existing external providers list in the DK dashboard as a reference.
- Trinh sits with Paul to capture the flow.
