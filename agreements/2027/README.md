# 2027 IAR Agreement, Box Sign template and quote design

Project memory for the January 2027 pricing change. Last updated 2026-11-25.

## Sources
- **Agreement master:** Box › RIA Top Level › Compliance › Agreements › `IAR Agreement.docx` (Box file 1952863196410), Ver. 1.1.26. There's no Google Doc version.
- **2027 pricing:** Google Sheet "Primary Rossby_Core_Variable_Costs", Pricing tab.
- **Per-firm 2027 billing:** Google Sheet "Rossby 2027 Partner Firm Billing", 2027 Invoices tab (accounts, licensed people, discount, totals).
- The calculator (`index.html`) still uses **2026** pricing. The owner will update it separately.

## 2027 pricing (Schedule A – Cost Sheet 2027)
| Item | 2027 |
|---|---|
| Base Access Fee | $25,000 / office / year ($2,083.33/mo in HubSpot) |
| Data, accounts 1–100 | $8.00 / account / month |
| Data, accounts 101–500 | $6.75 |
| Data, accounts 501–1,300 | $5.50 |
| Data, accounts 1,301+ | Negotiated |
| Additional advisors, office total 1–3 | $7,500 each / year |
| Additional advisors, office total 4+ | $6,000 each, applied to **every** additional advisor |

- **Data rates are graduated:** each rate applies only to the accounts inside its band. Check: 150 accounts with 1 person = $25,000 + (100×8 + 50×6.75)×12 = **$38,650**.
- "Base w/ Tech Group" ($30,000) is **dropped**.
- Firms pay their own card/ACH processing fees from 01/01/2027.
- Current offices get up to a 15% discount. Founders offices are folded in, and there's no longer a Founders section.

## IAR Agreement Ver. 1.1.27: changes from 1.1.26
Body wording is otherwise verbatim from 1.1.26. The owner edits other wording themselves.
- **§2(b) and §2(c):** "commissions" changed to "advisory fees". §4(j) intentionally still says "commissions".
- **§6 opening paragraph adds:**
  - Where a DBA is named in Schedule B, Rossby remits advisory fees, net of Schedule A, to the DBA, and the DBA pays the Representative.
  - Special considerations go in Schedule B.
  - Schedule B controls over Schedule A and §6.
- **§6(g) Client Fee Billing:**
  - The advisor sets up, activates and maintains billing.
  - Rossby confirms the authority to bill and may help, but isn't operationally responsible.
  - Rossby disclaims **only** unbilled or under-billed fees, and keeps supervising for **overbilling and client harm**.
  - Schedule A fees are owed regardless.
- **§7(a)(11):** the advisor indemnifies billing errors and omissions, including overbilling refunds.
- **§4(l) marketing:** now follows Rossby's compliance policies and procedures then in effect (prior approval vs post-publication review), instead of prior approval for all marketing. Changed 12/18/2026 after Scott Blackley's review, released as **Ver. 1.1.27a** so it can be told apart from agreements already signed as 1.1.27 (which have the old prior-approval wording). Nothing else changed; the Box Sign field positions are the same.
- **§15:** "Schedule A and Schedule B attached hereto are incorporated into and form part of this Agreement."
- **Schedule A:** the clean-card Cost Sheet 2027, with three added sentences: graduated rates, the 4+ advisor rule, and card/ACH fees.
- **Schedule B – Special Considerations:**
  - "No special considerations" box
  - Card 01 Discount (applies-to, % or set price, dates, conditions)
  - Card 02 **DBA Responsibility** (the DBA and Representative are jointly and severally liable for Schedule A fees; Rossby invoices the DBA; internal comp and overrides are the DBA's business, not Rossby's)
  - Card 03 Other Considerations
  - Initials
- **DBA signature page:** "By signing below, the DBA agrees to the obligations of the DBA set out in Section 6 and Schedule B." The card title "Signature of Representative" is kept as is.
- **Layout:** 12 pages. Schedule A is page 10, Schedule B page 11, the DBA signature page 12. Footer "Ver. 1.1.27a".
- **Compliance counsel should review §6(g), §7(a)(11), the DBA terms and Schedule B before use.**

## Design system (used for the agreement, schedules and quote)
- **Colors:** navy #23286C (titles, prices), purple #4A2E80 (labels), gold #CBA96A (rules, numbers, card edge), cream #F7F3EC (card fill), slate #2F3441 (body), line #E4DCCB, muted #6B6F7B.
- **Type:** Arial. Body text is 9.5pt in the docx.
- **Cards:**
  - A cream fill with a thick gold left edge
  - A gold number plus a purple caps label
  - Prices right-aligned in navy
- **Logo:** `logos/rossby-lockup-black.png`, centered in the page header.

## Box Sign template (`output/IAR Agreement 1.1.27a - Box Sign Template.*`)
- **Two signers only:** `0` is the **Sender** (Rossby), `1` is the **Placeholder** (the advisor, who signs both as Representative and for the DBA).
- **Tag syntax** is `[[type|signer|r:0]]`:
  - `s` signature, `i` initials, `d` **date signed** (auto-filled by Box), `t` text, `c` checkbox
  - `r:0` marks a field optional
- **Field size comes from the tag's font size**, and padding spaces inside the tag widen it. Text tags are 10pt and padded to the line width; signatures are 12pt.
- Checkbox tags replace the ☐ glyph so the field sits on the box.
- Tags are drawn in the background color (white, or cream inside cards).
- The Sender fills page 1 and all of Schedule B; everything in Schedule B is optional.
- **Box tags can't make radio buttons.** "Applies to" (4 choices) and the discount type (2 choices) are left as printed ☐ guides. Add radio groups over them in the template editor, assigned to the Sender and set optional.
- The setup steps and the field list are in `output/Box Sign Template Setup.md`. Docs: https://docs.box.com/en/box-sign/templates/creating-templates-using-tags
- The Box connector **can't upload docx or pdf files** (text only) and has **no Box Sign tools**, so uploads to Box are manual.

## HubSpot (portal "Rossby", STANDARD, USD)
- **What the connection can do:**
  - Products, Deals, Line items and Companies: read and write
  - Quotes and Invoices: read only
  - Subscriptions: read only
  - Workflows: no tool
- **Catalog:** it already has the 2027 products: Firm Access Fee $2,083.33/mo, data tiers $8 / $6.75 / $5.50 / $5, advisors $625/mo (1–3) and $500/mo (4+). The **old 2026 tiers are still there** ($3, $2, $1 and $0.75 data; advisors 6–8, 9–13, 14+). The owner said leave them for now.
- **Subscriptions** are already built in HubSpot by the team, so the process build was dropped.
- **Quote design:** "Agreement match". See `output/Rossby Quote Mockup - Rivlin.*` and `build/quote.tpl.html`.
  - Layout: header with meta row; 3 cards (Platform Access, Data Usage, Additional Advisors), each with a discount line; a navy monthly-total box; a What's-included list; terms that cite Schedules A and B; and signature plus "Accept & Pay by ACH".
  - HubSpot's built-in quote templates only allow logo, colors, fonts and section toggles. An exact match needs a **custom coded quote template**, usually Sales or Commerce Hub Pro or higher.
- **Pilot firm:** The Rivlin Group PC agreed to be the test. 89 accounts, 2 licensed people, 20% discount, which comes to $2,736.26/mo.

## Rebuilding (from `agreements/2027/build/`)
```
npm install docx      # if not already available
node build-agreement.js "../output/IAR Agreement 1.1.27a.docx" ../../../logos/rossby-lockup-black.png
SIGN_TAGS=1 node build-agreement.js "../output/IAR Agreement 1.1.27a - Box Sign Template.docx" ../../../logos/rossby-lockup-black.png
node build-schedule-a.js ../output/Schedule_A_Cost_Sheet_2027.docx ../../../logos/rossby-lockup-black.png
```
- **Filled sample:** add a third argument pointing to a JSON file with `rep`, `dba`, `sample`, and `schedB.{dba, dbaLead, discount{applies,pct,from,noEnd,cond}, other[]}`.
- **Body text** lives in `agreement-content.js`; styles and schedules live in `lib.js`.
- **Quote mockup:**
  1. Replace `__LOGO__` in `quote.tpl.html` with the base64 of the logo.
  2. Run `node render-quote.js quote.html out.pdf out.png`, which needs Playwright.

## Open items
- Upload the final files to Box (Compliance › Agreements) by hand, and build the Box Sign template there. Send one test first.
- HubSpot has two "Sequence Asset Management" companies (sequencewm.com 204361465535 and sequenceam.com 282673541836), possibly a duplicate.
- Retire the 2026 HubSpot products when ready.
- Update the CVP calculator to 2027 pricing.
- Fill in the [NAME] and [PHONE / EMAIL] placeholders in the template messages and the quote footer.
