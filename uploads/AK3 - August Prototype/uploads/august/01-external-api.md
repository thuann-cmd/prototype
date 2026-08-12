# 🎼 External API

| | |
|---|---|
| **Area** | Integration |
| **Lifecycle** | Shaping → ready to bet |
| **Target** | End-of-August MVP (alongside Vendor Register) |
| **Owner** | Dev team (Cuong) building the e-signing prototype, Luke pairing |
| **Appetite** | Fixed-time cycle, length to confirm with Luke/Paul. Scope below is the variable that gets cut to fit the time, not the reverse. |

---

## Delivery model this cycle

We deliver a working feature slice, shaped by a throwaway prototype. The prototype (a fake e-signing app built against a fake API) is how we discover what the API actually needs to be. We are not blocked on real data: DMS and Client List are still being built in the current cycle, so the API slice and the prototype run on **mock data** for those surfaces where the real integration is not ready. The point is to lock the shape of keys, scopes, auth, the exposed surface and the iframe contract, not to ship production data flows.

---

## Problem

AK3's strategy is to be an integration layer. We connect to the tools accountants already use and give them somewhere to build. The core we have built (DMS, Client List) is locked inside the app, with no programmatic way in.

The first job is **not** to let customers build their own integrations. It is to let **third-party partners** build integrations into us, so we stop building every connector by hand. Instead of us integrating with Content Snare or an e-signing platform, we give them a clean way to integrate with us and hand that work back to them. Customer-built apps come later.

Everything else on the roadmap (Marketplace, AI, accountant-built apps) sits on top of this. Nothing downstream ships without it.

**Who feels it:** third-party partners who want to build against AK3, and us. Nothing else on the integration roadmap moves without this.

**Sequencing:** end-of-August MVP alongside Vendor Register. Marketplace builds on this and comes after.

---

## Solution direction

The shaping vehicle is a **fake e-signing app**. e-signing is a good probe because it forces at least two surfaces: Client List (which client) and DMS (which document), plus our whole authorisation story. Build the app against a fake API, find the kinks, and let that define the real API layer. We build the API and something that uses it in the same motion, so a partner is not the first to hit the rough edges.

The e-signing flow we are modelling: from inside AK3 a user picks documents from the DMS, we identify the client and entity, the partner's app collects recipients and signing fields, the user hits send, the partner does the signing work on their side, and the signed document lands back in the DMS. The user never leaves AK3.

### Two things the API has to do

1. **Data layer.** Partners read and write Client List and DMS (and Xero/QuickBooks) through the API so they can find the client, find the document and act on it.
2. **UI layer (iframe).** Partners drop UI into AK3. A nav dropdown labelled Integrations lists installed integrations, and each one opens a surface (an iframe) that the partner controls. Without a UI, a customer cannot tell an integration is installed. The iframe is not just a dashboard, it holds the action button (for example, "send for signing"). This is core to the slice, not a later add-on.

### Access model this cycle

Provisioning is gated, not self-serve. A partner contacts us, we create an app for them in the admin panel, and they manage it through a developer portal in the style of the Xero app store (webhooks, return addresses, logos, keys, test environment). This differs from the original "Resend-style self-serve" bet in the brief. See open questions.

### Exposed surface (deliberately narrow)

Client List, DMS, and Xero/QuickBooks to start. We do **not** expose email sending, rate-limit configuration or login. If an odd partner needs the admin panel later, we handle that then.

---

## Scope this cycle (Delivers)

- Fake e-signing app prototype, built against a fake/mock API, using Client List and DMS.
- API key issuance and a scope model (the scope taxonomy is load-bearing: Vendor Register and Marketplace both inherit it).
- Authentication and multi-tenant enforcement (each key sees only its own org's data).
- Read/write endpoints for Client List and DMS on mock data, plus the Xero/QuickBooks surface subject to the legal check below.
- The iframe contract: how a partner loads a surface, how we pass session and user context into it.
- Developer portal basics (manage app, keys, webhooks, return addresses, logo).
- A test environment: a fake org seeded with Client List and DMS mock data that partners connect to.
- API docs and a versioned contract (/v1) so future changes do not break partners.
- Partner authorisation lives in the admin panel (ties to AK30-6 Integration Management Panel): add a partner, capture who they are and their scopes.

## Boundaries (No-gos / later)

- **Customer self-build.** Not this cycle. Partners first.
- **Full self-serve key generation** (Resend model). Deferred pending the access-model decision.
- **Public / cross-tenant apps acting on many firms.** Belongs to Marketplace.
- **Extra surfaces** beyond the main dashboard iframe (client-group pages and so on).
- **Full versioning tooling.** Commit to /v1 and a deprecation policy, do not build an engine.

---

## Rabbit holes and risks

- **User-mapping / authorisation is the hardest part, and it is unresolved.** DMS is per-user access, so e-signing needs to know which AK3 user is acting to even upload to SharePoint. That means mapping an AK3 user to a user in the partner's tool. Open question: does the authorise button map users one-to-one, or is it an admin-connect like XPM/Xero (one admin connects, the integration inherits that user's data access)? This is the same token-ownership question (individual vs firm) that recurs across briefs. Resolve it centrally before the prototype drives into it.
- **Xero/QuickBooks re-exposure is a legal constraint.** Both platforms restrict re-exposing their API data through third-party platforms (flagged in the Accounting Integration brief). Confirm the boundary before the e-signing prototype reads any accounting data through our API. e-signing needs only Client List and DMS, so the MVP can likely avoid this, but state it explicitly.
- **Building the API on surfaces still in flux.** DMS (SharePoint) and Client List (XPM/FYI/Karbon) are still being built. Mock data covers this for the prototype, but the endpoint shape should not assume a surface that is still changing.
- **Rate limits and abuse.** "Sensible rate limits" is not a policy. Decide per-key/per-firm limits and abuse handling before real partners connect.

---

## Dependencies

- **Downstream:** Marketplace (cross-tenant story), and the software-intake side of Vendor Register both build on this.
- **Upstream:** stable-enough DMS and Client List shapes to model against (mock data bridges the gap this cycle).

## Shared decisions to resolve once (not per brief)

1. **Token ownership: individual vs firm.** Spans External API, Marketplace, Vendor Register (software side) and Accounting Integration. Owners: Luke, Paul.
2. **Scope taxonomy.** Defined here, consumed by Marketplace's review and Vendor Register's security details.
3. **Naming and data model for the vendor/authorised list.** "Vendor Register" vs "Authorised Vendors" vs "Authorised Providers List" are drifting across pages.
4. **Two separate vendor/review systems.** Keep the workspace Vendor Register distinct from the admin-panel integration-partner authorisation, they are easy to confuse.

## Open questions

- Self-serve keys (brief) vs admin-provisioned apps (this meeting). Which is the MVP? Owner: Luke.
- Authorise-button / user-mapping model (see rabbit holes). Owner: Luke, Paul.
- Xero/QuickBooks re-exposure boundary. Owner: Keerthi (Xero/QuickBooks detail), Luke.
- Appetite / time-box. Owner: Luke, Paul.

## Action items from kickoff

- Dev team builds the fake e-signing prototype against a fake API (Client List, DMS), shares with Luke. Target this week.
- Dev team assigns owners across the three briefs and notifies Luke.
