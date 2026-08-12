# ♣️ Marketplace

| | |
|---|---|
| **Area** | Integration |
| **Lifecycle** | Shaping |
| **Target** | September, after the External API MVP |
| **Owner** | To assign (prototype can come later, not this week's priority) |
| **Appetite** | Fixed-time cycle, length to confirm with Luke/Paul. |

---

## Delivery model this cycle

The Marketplace prototype is the simplest of the three and does not have to happen this week. It can be built after the e-signing and Vendor Register prototypes. The prototype is close to the shippable feature: a page that lists integrations with a logo and a description, and a click-through to an authorise page. The catalogue can run on **mock apps**, with the fake e-signing app from the External API work as the hero listing. Real listings arrive once real partners integrate.

---

## Problem

When we let a third-party partner integrate with us, we want organisations to turn that integration on and off from a marketplace. A firm browses, finds an integration, chooses it, and it is enabled for their org. We also want a public page that shows the integrations for marketing, so people can find them without logging in.

The Marketplace turns "an integration exists in admin only" into something public and discoverable, and it is meant to become a marketing engine. Our market is two-sided: accountants and apps. If building against us is easy and valuable, partners talk about us, and if the integrations are valuable, accountants talk about us.

**Who feels it:** customers choosing integrations, partners wanting reach, and us as the gatekeeper and the beneficiary of the marketing.

**Sequencing:** September, after the end-of-August External API MVP. The build can be separated from the API (it does not need to know exactly how the API works), though the runtime dependency remains.

---

## Solution direction

A UI that shows the available integrations in a marketplace, plus a public marketing page viewable while logged out. Customers slice and dice by type (for example, filter for e-signing), and each listing surfaces the information that helps a firm decide: the partner's security stance, where their data is stored, ISO/SOC 2 status, reviews. The partner is responsible for providing that information, and it shows in the store.

### Two sides of the flow

1. **Admin side.** We create an app that a partner can build to. When we authorise it, it becomes visible in the store for everyone.
2. **Customer side.** An admin in an org clicks authorise (or "I want to use it"), and it is enabled for their org. A non-admin sees a prompt to ask their admin. On authorise, the integration is pushed into the Vendor Register in a pending/draft state while it is being tested, and once approved it forms part of the vendor review.

### First slice: curated, not self-serve

Assume the listings are partners we have manually enabled. We ask friendly partners to integrate against our API, then reward them with a prominent place in the store so customers can find them and so we can market them. That inversion (partners integrate with us, rather than us integrating with them) is the point: integrate once and reach all of our customers, with a better experience than us trying to integrate with a partner that has no API.

### Registration, later

When we do open registration, give partners an identity in the style of GitHub apps: an identity plus a page to add their details, then they build against a well-documented API. The hard parts of any API programme (how to register, how to test, how to authorise, how to handle errors and rate limits) are what we invest in over time.

---

## Scope (first slice, September)

- Marketplace UI listing integrations with logo, description and decision-support details (security stance, data location, ISO/SOC 2, reviews).
- Public marketing page, viewable logged out.
- Filter by integration type.
- Authorise flow: admin authorises and it is enabled for the org, non-admin is prompted to ask their admin.
- On authorise, push the integration into the Vendor Register (pending/draft, then part of the vendor review).
- Catalogue seeded with mock apps, with the fake e-signing app as the hero listing.

## Boundaries (No-gos / later)

- **Self-serve partner submission and security-review workflow.** Curated partners only for the first slice.
- **Monetisation.** No paid installs or revenue share yet. The first move is goodwill integrations rewarded with prominence.
- **Private apps** (accountant-built, shared privately with a trusted firm via a private key). Long-term, out of scope now, but the strategic reason it matters: it lets people centralise their own apps alongside the public ones instead of leaving them in silos.
- **Extra Marketplace surfaces** beyond browse, list and authorise.

---

## Rabbit holes and risks

- **Circular reference with Vendor Register.** Marketplace pushes into the vendor list, and the vendor list expects to link back to Marketplace. They land in different months. Resolve by building Vendor Register standalone first (already decided) and wiring the push-in as a separate flow when the Marketplace lands.
- **Depends on the External API scope taxonomy.** The security details and scopes shown on a listing come from the scope model defined in the External API work. If that taxonomy is not settled, the listing content has nothing solid to show.
- **Cross-tenant acting.** Public apps acting on behalf of many firms is a step up from single-tenant keys, and it rests on the multi-tenant/token decision made in the External API work.

---

## Dependencies

- **Upstream:** External API (runtime dependency, and the scope taxonomy and multi-tenant/token model as inputs).
- **Sideways:** Vendor Register (authorise pushes an entry into it).

## Shared decisions to resolve once (not per brief)

1. **Token ownership: individual vs firm.** The cross-firm story here rests on it.
2. **Scope taxonomy** from the External API work feeds the listing security details and any future review.
3. **Naming and data model** for the shared authorised-vendor list.

## Open questions

- Who owns the Marketplace prototype and when. Owner: Luke, dev team.
- Do first-slice listings include the security-detail fields, or is that display-only until the API taxonomy is final? Owner: Luke.
- Appetite / time-box. Owner: Luke, Paul.

## Action item from kickoff

- Marketplace prototype can be done after e-signing and Vendor Register. It is a web page listing apps with a click-through to an authorise page. Low urgency this week.
