# CVPAdvisorCalculator: project memory

- `index.html` is the Advisor CVP calculator. Its pricing (`rossbyPerAccountRate`, `additionalAdvisorFee`, $20,000 base) is still **2026**. The owner will update it to 2027.
- The **2027 IAR Agreement work** (Ver. 1.1.27a; 1.1.27 before the 12/18 §4(l) change, Schedule A – Cost Sheet 2027, Schedule B – Special Considerations, Box Sign template, template messages, HubSpot quote design) is in `agreements/2027/`. **Read `agreements/2027/README.md` first** for the decisions, sources, pricing, design system and rebuild steps.
- 2027 pricing in brief:
  - $25,000 base
  - Graduated data at $8.00 (1–100) / $6.75 (101–500) / $5.50 (501–1,300) / negotiated (1,301+) per account per month
  - Additional advisors at $7,500 each (office of 1–3), then $6,000 for every additional advisor once the office reaches 4+
  - Firms pay card/ACH fees
- Box Sign tags: signer `0` = Sender (Rossby), `1` = Placeholder (advisor). Field size comes from the tag's font size and padding. Tags can't make radio buttons.
- Brand palette: navy #23286C, purple #4A2E80, gold #CBA96A, cream #F7F3EC, slate #2F3441.
