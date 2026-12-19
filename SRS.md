# Theo Tuk Tuk Tours Kandy

## Software Requirements Specification

Draft 0.1 for JaniduDev Studio. 19 December 2026. Demo requested; build not approved.

Goal: Help international visitors compare Kandy tours on their phones, see clear prices and send a complete enquiry directly to Theo. Give Theo a private dashboard to update the tour catalogue without a developer.

## 1. Business details and source checks

**Business and location:** Theo Tuk Tuk Tours; Kandy, Kandy District, Central Province, Sri Lanka. The public listing establishes the city, not a verified street address or Google Business Profile pin.

**Project WhatsApp:** +94 77 119 2222 (local: 077 119 2222). Verified in Theo’s project conversation. Confirm this is also the intended public booking number before publishing. [Open WhatsApp](https://wa.me/94771192222)

**Tripadvisor operator:** Theo Tuk Tuk Tours, attraction ID 32855638. The indexed US listing shows 5.0/5, 104 reviews and a 2026 Travelers’ Choice badge; review totals vary by page and date. Do not hard-code the count in production. [Operator listing and reviews](https://www.tripadvisor.com/Attraction_Review-g304138-d32855638-Reviews-Theo_Tuk_Tuk_Tours-Kandy_Kandy_District_Central_Province.html)

**Featured tour:** Kandy Tuk Tuk Tour Temple of the Tooth Gardens, Tripadvisor activity ID 34224256, product code 5593347P2. Listed stops include the Temple of the Tooth and the Royal Botanical Gardens, Peradeniya. [Tour listing](https://www.tripadvisor.com/AttractionProductReview-g304138-d34224256-Kandy_Tuk_Tuk_Tour_Temple_of_the_Tooth_Gardens-Kandy_Kandy_District_Central_Provin.html)

**Pickup:** The public tour listing describes hotel pickup within about 5 km of Kandy city. This is listing-specific; ask Theo to confirm direct-booking coverage, surcharges and any meeting point. [Published pickup details](https://www.tripadvisor.com.au/AttractionProductReview-g304138-d34224256-Kandy_Tuk_Tuk_Tour_Temple_of_the_Tooth_Gardens-Kandy_Kandy_District_Central_Provin.html)

**Not yet verified:** Exact Maps pin or service-area link, full street address, booking email, social profiles, final domain and current direct-booking prices. Do not use nearby businesses’ addresses or marketplace support numbers.

## 2. Project status

Theo wants a tailored mobile demo before deciding. He said his budget is limited and he cannot confirm the LKR 49,900 package or pay an advance yet. The Seren Isle link already sent was a general sample, not his tailored demo.

Janidu confirmed SEO and an editor for tour packages and prices. Theo also requested photo editing, a personal admin login, full website control, Google Maps and Tripadvisor reviews. Treat the exact scope and costs of these additions and integrations as pending confirmation.

## 3. Public website requirements

**WEB-01  Website structure.** Use Home, Tours, Destinations, About and Contact, with a reusable itinerary page for each published tour. The Business Tourism guide allows up to 15 launch itineraries and two revision rounds; agree the actual launch list with Theo.

**WEB-02  Compare tours.** Use consistent mobile-friendly tour cards so visitors can compare price and price basis, duration, key stops, pickup and what is included. Show the currency and whether the rate is per person, per group or starts from a stated amount. Use “Ask for a price” if Theo has not supplied a rate. Never reuse marketplace rates as direct prices without approval.

**WEB-03  Tour details.** Each itinerary shows its title, short summary, itinerary stops, duration, images, group or vehicle capacity if confirmed, pricing, pickup rules, inclusions and exclusions. Leave unconfirmed values unpublished. Use Theo-approved images and copy.

**WA-01  Tour-specific WhatsApp enquiries.** Collect the selected tour, travel date, hotel or pickup location and number of travellers. Require a valid date that is not in the past, nonblank pickup and a positive whole-number group size. A guest may enter a pickup area if they have not booked a hotel. Optional notes may be included.

**WA-02  Message and fallback.** Open a correctly encoded WhatsApp draft to the verified booking number. Let the guest review and send it. Provide “Copy enquiry” and display the booking number if WhatsApp is unavailable. Do not store enquiry details on the site by default or add them to analytics. Email enquiry, if retained from the package, needs Theo’s confirmed email and a separate delivery test.

**WA-03  Manual confirmation.** Label the action “Enquire on WhatsApp”. Show that availability, price and pickup are confirmed by Theo. A message is not a booking confirmation. Live availability, instant booking, payments, dispatch, CRM and finance are out of scope.

**Example draft:** Hi Theo, I’m interested in the Kandy City Tour on 12 January 2027 for 3 guests. Pickup: Example Hotel, Kandy. Could you confirm availability and the total price?

## 4. Maps and reviews

**INT-01  Google Maps.** Use a verified meeting pin or Google Business Profile link approved by Theo. Until then, show Kandy as the service area and say hotel pickup is confirmed on request; do not suggest there is a fixed office. A map embed is conditional on configuration. [Maps URL guidance](https://developers.google.com/maps/documentation/urls/get-started)

**INT-02  Tripadvisor.** Link “Read reviews” to the operator page and use its official review flow. A live review feed or on-site review widget is conditional on Theo’s listing eligibility and agreement. Use the official widget or authorized API with attribution if available; do not scrape or copy reviews. [Tripadvisor widget guidance](https://www.tripadvisor.com/business/insights/hotels/resources/display-rating-and-latest-tripadvisor-review-on-website/)

## 5. Owner dashboard and content

**ADM-01  Owner access.** Provide a private sign-in and owner password-reset flow in the proposed scope. Use Theo’s own email and verify access at handover. Unauthenticated visitors cannot reach admin screens or change data. Confirm whether additional staff are needed; do not share one password.

**ADM-02  Package editor.** Janidu confirmed editing packages and prices. At minimum Theo can edit titles, descriptions, itinerary stops, duration, pickup, inclusions and price. Proposed controls: save as draft, preview, publish and hide. Confirm whether Theo can add and remove tours himself, and how new tours count against the agreed launch scope.

**ADM-03  Photo editing.** Requested by Theo but not explicitly confirmed by Janidu. Decide before pricing or promising it. If included, let Theo upload, replace, reorder and remove package photos and add alt text. Validate file type and size on the server, compress delivery images and confirm storage limits and charges. Otherwise use studio-managed photo updates.

**ADM-04  Publishing rules.** Validate required fields and price basis on save. Keep hidden and draft tours off public pages and search indexing. Show a success or error message; verify a published change appears on the tour card and detail page without a redeploy.

### Minimum tour record

Unique slug, title, status, short description, duration, itinerary stops, price amount or “ask”, currency, price basis, pickup notes, inclusions, exclusions and images with alt text. Optional: capacity, featured flag and verified external listing link. Keep demo entries separate from production.

## 6. Quality, privacy and handover

**NFR-01  Mobile and accessibility.** Test on a narrow phone viewport and desktop. No horizontal scrolling; readable text, useful focus states, labelled form controls and usable tap targets. Optimise image sizes; defer optional maps and reviews where practical.

**NFR-02  Search setup.** Provide standard Google SEO setup: unique page titles and descriptions, readable URLs, sitemap, robots rules and useful image alt text. Confirm whether Search Console setup is included and use Theo-approved ownership. No ranking or bookings guarantee.

**NFR-03  Security and privacy.** Use HTTPS, server-side input validation and authenticated admin writes. Use only the traveller data needed to make the enquiry. Explain that WhatsApp opens a third-party service. Confirm backups, restore duties and support coverage before launch.

**NFR-04  Handover.** Theo agreed to register the domain in his name or business name and email. Separately agree who owns and can access hosting, database, photo storage, source code, backups and analytics; document transfer/export and who pays each renewal. Admin login is not the same as infrastructure or source-code ownership.

## 7. Demo and acceptance checks

**Demo scope:** Show two tours on mobile: the verified Kandy City Tour and a countryside/tea-tour example clearly marked as sample content. Show the tour card, price basis, pickup details, WhatsApp draft and a price edit in the demo admin. Use test data and do not send a live WhatsApp message. If photo editing is shown as a concept, mark it subject to scope confirmation.

- **UAT-01: Compare** A mobile visitor can compare two tours without sideways scrolling and can tell what each price covers.

- **UAT-02: Enquire** A valid request opens a draft with the exact tour, date, pickup and group size; invalid inputs show clear errors. No instant confirmation appears.

- **UAT-03: Edit** Theo can sign in, change a tour price and verify the published update on both public views. Signed-out users cannot edit.

- **UAT-04: Publish and trust** Hidden tours do not appear publicly. The Tripadvisor link lands on the correct operator. Either an approved map pin opens or the site shows service-area text without a false pin.

- **UAT-05: Hand over** Theo receives the agreed access, renewal responsibilities and a short owner walkthrough. If photo editing is approved, test upload, replacement, removal and mobile rendering.

## 8. Commercial terms shared with Theo

LKR 49,900 one-time build quote: LKR 24,950 to start development and LKR 24,950 before launch, only if Theo decides to proceed. No acceptance or deposit is recorded.

Recurring options in the studio’s current Sri Lanka pricing: hosting LKR 1,250/month or LKR 12,000/year; optional bug-fix maintenance LKR 1,000/month; hosting and maintenance bundle LKR 20,250/year. The chat shows hosting and care details were sent, not that Theo chose a plan. Standard .lk domain is around LKR 5,000/year and paid separately by Theo. [LK Domain Registry pricing](https://www.domains.lk/domain-payments/)

## 9. Decisions to close before production

Ask Theo for his initial tour list, direct prices and currency, capacity, pickup area/pin, booking number confirmation, email/social links, logo and rights-cleared photos. Agree photo editing, Maps and review integration, hosting and care plan, and exactly what is handed over. Get written scope approval before production work.

Private inputs: full JaniduDev Studio WhatsApp thread with Theo, 19 December 2026 (24 records, including attachments); Business Tourism package guide; current Sri Lanka hosting and care poster. The supported WhatsApp number and the above discussion are project information, not publicly sourced contact claims.
