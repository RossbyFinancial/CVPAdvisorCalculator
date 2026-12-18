# IAR Agreement 1.1.27a: Box Sign template setup (v2)

**Files**
- `IAR Agreement 1.1.27a - Box Sign Template.pdf`: upload this one to Box Sign.
- `IAR Agreement 1.1.27a - Box Sign Template.docx`: the same document, editable, with the same tags.

## Two signers

| Tag # | Role | Who |
|---|---|---|
| 0 | **Sender** | Rossby. Fills in page 1 and Schedule B, then signs and initials for Rossby. |
| 1 | **Placeholder** | The advisor. Signs as Representative and as the DBA's authorized signer. |

In Box, tag `0` always means the sender, and tag `1` is the first recipient you add. Add just the one placeholder signer.

## How the fields are built
- **Size:** each tag is set at 10pt and padded with spaces to the width of its line. Box sizes each field from that, so text fields fill the line and take 10pt text. Signature fields are 12pt so the signature has room.
- **Dates:** every date uses Box's **Date Signed** field (`[[d|N]]`). Box fills it in automatically with the day that person signs, and nobody can edit it.
- **Checkboxes:** the tag sits exactly where the ☐ box is printed, at 11pt. In the tagged file the printed box is hidden so the field sits on top of it, not beside it.
- **Optional:** every Schedule B field is optional (`r:0`). All signatures, initials, names and dates are required.

## Radio buttons (one manual step)
Box's documentation says tags can't create radio buttons, so I left two either/or choices on Schedule B untagged, with their ☐ boxes printed as guides:
1. **Applies to:** Base Access Fee / Data Usage / Additional Advisors / All fees
2. **Discount:** % off Schedule A / Set annual price

In the template editor, add a **radio group** over each set of boxes, assign it to the **Sender**, and make it **optional**.

## Field list

| Page | Field | Type | Signer | Required |
|---|---|---|---|---|
| 1 | Representative name | Text | Sender | Yes |
| 1 | Representative address | Text | Sender | Yes |
| 9 | Rossby: By | Signature | Sender | Yes |
| 9 | Rossby: Name, Title | 2 text | Sender | Yes |
| 9 | Rossby: Date | Date signed | Sender | Auto |
| 9 | Representative: By | Signature | Placeholder | Yes |
| 9 | Representative: Name | Text | Placeholder | Yes |
| 9 | Representative: Date | Date signed | Placeholder | Auto |
| 10 | Schedule A: Initial of Representative | Initials | Placeholder | Yes |
| 10 | Schedule A: Date | Date signed | Placeholder | Auto |
| 11 | No special considerations apply | Checkbox | Sender | Optional |
| 11 | N/A on cards 01, 02, 03 | 3 checkboxes | Sender | Optional |
| 11 | Applies to (4 choices) | **Radio group, add by hand** | Sender | Optional |
| 11 | Discount type (2 choices) | **Radio group, add by hand** | Sender | Optional |
| 11 | % amount, Set annual price $ | 2 text | Sender | Optional |
| 11 | Effective, Ends | 2 text | Sender | Optional |
| 11 | No end date | Checkbox | Sender | Optional |
| 11 | Conditions (2 lines) | 2 text | Sender | Optional |
| 11 | DBA, DBA Lead | 2 text | Sender | Optional |
| 11 | Other considerations 1–4 | 4 text | Sender | Optional |
| 11 | Initials: Representative | Initials | Placeholder | Yes |
| 11 | Initials: Rossby | Initials | Sender | Yes |
| 11 | Initials: Date | Date signed | Placeholder | Auto |
| 12 | DBA card: DBA / Firm Name | Text | Placeholder | Yes |
| 12 | DBA card: Authorized signer | Signature | Placeholder | Yes |
| 12 | DBA card: Name | Text | Placeholder | Yes |
| 12 | DBA card: Date | Date signed | Placeholder | Auto |
| 12 | DBA card: Address, City/State/ZIP | 2 text | Placeholder | Yes |
| 12 | Rossby card: Authorized signer | Signature | Sender | Yes |
| 12 | Rossby card: Name | Text | Sender | Yes |
| 12 | Rossby card: Date | Date signed | Sender | Auto |

**Tag totals:** 40. Sender: 27 (5 checkboxes, 17 text, 2 signatures, 1 initials, 2 dates). Placeholder: 13 (5 text, 2 signatures, 2 initials, 4 dates). Plus the 2 radio groups you add by hand.

## Steps
1. Upload the PDF to Box (Compliance › Agreements), then start a new Box Sign template from it.
2. Set it up with yourself as the sender and one placeholder signer.
3. Check that fields appeared on each tag, and compare them with the table above.
4. Add the two radio groups on Schedule B, assigned to the Sender and optional.
5. Save the template, and send one test to yourself before using it with an advisor.

## If a field is still off
Box doesn't document which corner of the tag a field anchors to, so a field can land a little high or low. Drag it onto the line in the template editor. That fix stays in the saved template.
