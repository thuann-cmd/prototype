# Vendor Register — Lifecycle, CTA & Role Spec (v2)

> Paste-ready spec for the Claude Design chat. Target file: `Vendor Register.dc.html` (plus the Marketplace screen where noted).
> Keep the existing layout, side peek width (938px) and scroll-spy tabs. This spec replaces the current status model, footer CTAs and role handling.

---

## 1. Roles

Replace the current `admin / member` switcher with four roles plus an implicit System actor:

| Role | Key | Who |
|---|---|---|
| Practice admin | `practice_admin` | Owns the register, settings, offboarding |
| Approver | `approver` | Authorises new vendors and signs off reviews |
| Vendor owner | `vendor_owner` | Does the legwork on the vendors assigned to them |
| Team member | `team_member` | Read-only consumer of the register |

**Rule:** `vendor_owner` permissions apply only to vendors where `owner == current user`. For other vendors they behave as `team_member`. `practice_admin` inherits everything **except** approval sign-off (which needs `approver`), so four-eyes is preserved.

System actor handles: due-soon / overdue flag calculation, reminder emails, and the re-authorisation flag when a Marketplace listing changes scopes.

---

## 2. Statuses

Nine states. The description copy is used in the tooltip and in the status detail line — not as an editable dropdown any more.

| Status | Chip style | Description copy | Meaning |
|---|---|---|---|
| Draft | Grey | "Being prepared — not yet submitted" | Record created, vendor details incomplete |
| In due diligence | Blue | "Due diligence in progress" | Details done, DD questions being answered |
| Pending approval | Amber | "Waiting for sign-off from {approver}" | Submitted, locked for editing |
| Rejected | Red outline | "Not approved for use" | Approver declined; can be revised |
| Current | Green | "Authorised and in good standing" | Approved and in use |
| In review | Blue | "A periodic review is in progress" | Review wizard started, vendor still usable |
| Suspended | Red | "Use paused while an issue is investigated" | Still authorised on paper, must not be used |
| Offboarding | Orange | "Being wound down — access is being removed" | Offboarding checklist open |
| Legacy | Grey | "No longer in use — kept for records" | Terminal state |

**Derived flags** — badges next to the chip and filters in the list, never statuses:

- **Review due soon** / **Review overdue** — computed from `nextReviewDate` vs `reviewWindowDays`
- **Re-authorisation required** — set when a Marketplace listing changes the data it can access

---

## 3. Transitions

Only these transitions exist. Anything not listed is impossible — do not allow the chip to jump states freely.

| Action (CTA label) | From | To | Actor | Guardrail |
|---|---|---|---|---|
| Add vendor | — | Draft | admin, owner | — |
| Authorise from Marketplace | — | In due diligence | admin, owner | Modal confirm; prefills details from listing |
| Continue onboarding → step 2 | Draft | In due diligence | admin, owner | Vendor details step valid |
| Submit for approval | In due diligence | Pending approval | admin, owner | All required DD + risk fields valid; approver chosen; cannot self-approve |
| Withdraw submission | Pending approval | In due diligence | owner (submitter), admin | — |
| Approve & authorise | Pending approval | Current | approver (named) | Must differ from submitter; review cadence + anchor date required here |
| Request changes | Pending approval | In due diligence | approver | Note required, shown to owner |
| Reject | Pending approval | Rejected | approver | Reason required |
| Revise and resubmit | Rejected | In due diligence | admin, owner | — |
| Start review | Current | In review | admin, owner | Review record created with anchor date |
| Sign off review | In review | Current | approver | Risk rating + rationale required; writes back to vendor record; sets next review date |
| Request changes (review) | In review | In review | approver | Note required; returns wizard to owner |
| Suspend vendor | Current, In review | Suspended | admin | Reason required |
| Resume use | Suspended | Current | approver | Resolution note required |
| Start offboarding | Current, Suspended | Offboarding | admin | Confirm modal listing open items |
| Complete offboarding | Offboarding | Legacy | admin | All checklist items ticked |
| Reinstate vendor | Legacy | Draft | admin | Creates a fresh onboarding — never straight to Current |
| Re-authorise scopes | Current (flagged) | Pending approval | admin, owner | Only the scope questions are re-asked |

The status chip stays clickable but opens a **transition menu** showing only the transitions the current role is allowed to make from the current status, each with its confirm modal. Remove the free "pick any status" dropdown.

Every transition writes an Activity entry: {actor} · {action} · {timestamp} · {note}.

---

## 4. Footer CTAs in the side peek

Primary button on the right, secondary/tertiary to its left, destructive actions inside a "…" menu. When a role has no available action, hide the footer buttons and show helper text instead.

| Status | Practice admin | Approver | Vendor owner | Team member |
|---|---|---|---|---|
| Draft | **Continue onboarding** · … Discard draft | *(helper: "Not submitted yet")* | **Continue onboarding** | *(no footer)* |
| In due diligence | **Continue due diligence** · Save & close | View answers *(read-only)* | **Continue due diligence** · Save & close | *(no footer)* |
| Pending approval | View submission · … Withdraw submission | **Approve & authorise** · Request changes · … Reject | Withdraw submission *(helper: "Waiting for {approver}")* | *(no footer)* |
| Rejected | **Revise and resubmit** | View reason | **Revise and resubmit** | *(no footer)* |
| Current | **Start review** · … Suspend vendor, Start offboarding | *(helper: "No action needed")* | **Start review** | *(no footer)* |
| In review | **Continue review** · Save & close | **Sign off review** · Request changes | **Continue review** · Save & close | *(no footer)* |
| Suspended | **Request resumption** · … Start offboarding | **Resume use** | Request resumption | *(no footer)* |
| Offboarding | **Continue offboarding** · Complete offboarding | *(helper: "Offboarding in progress")* | **Continue offboarding** | *(no footer)* |
| Legacy | **Reinstate vendor** | *(no footer)* | *(no footer)* | *(no footer)* |

If **Re-authorisation required** is set on a Current vendor, the primary becomes **Re-authorise scopes** and a banner appears above the tabs:

> "{Vendor} has changed the data it can access. Re-authorise to keep using it."

---

## 5. Role-based display conditions

- **List view:** all roles see all vendors and all columns. `team_member` sees no "+ Add vendor", no bulk actions, no row hover actions; clicking a row still opens the side peek in read-only mode.
- **Filter tabs:** add **Pending** (Pending approval + Rejected) alongside All / Overdue / Due soon. For `approver`, default the list to Pending and show a count badge.
- Replace the "Pending sign-off" text currently squeezed into the Next review column with the real **Pending approval** chip; Next review shows "—" until approval.
- `team_member` sees Details, Due diligence, Risk & review and Sign-off as read-only text (no Edit links, no inputs); the Activity tab is hidden.
- `approver` sees everything read-only except the approval and review sign-off screens.
- **Marketplace:** `team_member` sees only the "Team member" and "View public page" tabs, and no **Add to your practice** / **Revoke** buttons. Never show **Revoke** and **Add to your practice** on the same listing at once — pick one based on whether the app is already in the register.
- **Practice settings** (risk question set, reminder cadence and recipients, approver list) are `practice_admin` only.

---

## 6. Wizard and review fixes

- **Sequential steps:** a wizard step is only clickable once the previous one is valid.
- **Never fail silently:** on **Continue**, if validation fails, show an error summary at the top ("2 fields need attention") and scroll to the first invalid field.
- **Save as draft on every step** of both wizards, toast: "{Vendor} saved — continue from the vendor panel." Reopening resumes at the last completed step.
- Draft and In due diligence vendors must show "Authorised from: —". The field only becomes settable at the Approve step, labelled "Set on approval".
- **Review write-back:** signing off a review must update the vendor's Risk & review section (today it still shows "—") and append to Review history.
- Review cadence, anchor date, next review date and reminder recipient are **required to complete approval**, so no Current vendor can exist without a next review date.
- A paused review shows the **In review** chip in the list plus a "Paused" badge, so it is not invisible.

---

## 7. Offboarding checklist (new panel section)

Visible only in Offboarding status:

1. Revoke access / API tokens
2. Confirm data export received
3. Confirm data deletion request sent
4. Remove from Marketplace authorisations
5. Final owner sign-off

Each item has a checkbox, an optional note and a document link. **Complete offboarding** stays disabled until all items are ticked; then the vendor becomes Legacy with an immutable record and the full Activity trail preserved.

---

## 8. Acceptance checks

- A `team_member` cannot edit anything, cannot change status and cannot sign off a review.
- A submitter cannot approve their own submission.
- A Draft vendor cannot become Current without passing through Pending approval.
- A Legacy vendor cannot become Current without a fresh onboarding.
- Every status change appears in Activity with actor, timestamp, and reason where required.
