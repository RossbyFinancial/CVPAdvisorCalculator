// Shared Rossby clean-card styling for docx builds.
const {
  Paragraph, TextRun, Table, TableRow, TableCell, AlignmentType, WidthType,
  BorderStyle, ShadingType, VerticalAlign, TableLayoutType,
} = require('docx');

const C = {
  purple: '4A2E80', navy: '23286C', gold: 'CBA96A', cream: 'F7F3EC',
  slate: '2F3441', line: 'E4DCCB', muted: '6B6F7B', white: 'FFFFFF',
};
const FONT = 'Arial';
const W = 10800;
const COLS = [7300, 3500];

const r = (text, o = {}) => new TextRun({ text, font: FONT, color: C.slate, size: 19, ...o });
const none = { style: BorderStyle.NONE, size: 0, color: 'auto' };
const hair = { style: BorderStyle.SINGLE, size: 4, color: C.line };
const goldL = { style: BorderStyle.SINGLE, size: 24, color: C.gold };
const noBorders = { top: none, bottom: none, left: none, right: none };

function cell(children, { width, span, borders = noBorders, fill = C.cream, margins, goldEdge = true, valign } = {}) {
  const first = span === 2 || width === COLS[0];
  if (first && goldEdge) borders = { ...borders, left: goldL };
  return new TableCell({
    children, columnSpan: span,
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill },
    borders, verticalAlign: valign || VerticalAlign.CENTER,
    margins: margins || { top: 60, bottom: 60, left: 260, right: 260 },
  });
}

function headerRow(num, label, price, unit) {
  const right = [];
  if (price) right.push(new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 },
    children: [r(price, { bold: true, size: 30, color: C.navy })] }));
  right.push(new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 },
    children: [r(unit, { size: 15, color: C.muted, allCaps: true, characterSpacing: 10 })] }));
  return new TableRow({ cantSplit: true, children: [
    cell([new Paragraph({ spacing: { after: 0 }, children: [
      r(num + '   ', { bold: true, size: 20, color: C.gold }),
      r(label, { bold: true, size: 21, color: C.purple, allCaps: true, characterSpacing: 20 }),
    ] })], { width: COLS[0], margins: { top: 200, bottom: 60, left: 260, right: 120 } }),
    cell(right, { width: COLS[1], margins: { top: 200, bottom: 60, left: 120, right: 260 } }),
  ] });
}

function textRow(paras, last = false) {
  return new TableRow({ cantSplit: true, children: [
    cell(paras.map((p) => new Paragraph({ spacing: { after: 80, line: 276 }, children: p })),
      { width: W, span: 2, margins: { top: 40, bottom: last ? 200 : 100, left: 260, right: 260 } }),
  ] });
}

function colHeadRow(a, b) {
  const s = { size: 14, color: C.muted, bold: true, allCaps: true, characterSpacing: 15 };
  return new TableRow({ cantSplit: true, children: [
    cell([new Paragraph({ spacing: { after: 0 }, children: [r(a, s)] })],
      { width: COLS[0], margins: { top: 60, bottom: 40, left: 260, right: 120 } }),
    cell([new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 }, children: [r(b, s)] })],
      { width: COLS[1], margins: { top: 60, bottom: 40, left: 120, right: 260 } }),
  ] });
}

function tierRow(range, price, last = false) {
  const b = { top: hair, bottom: none, left: none, right: none };
  const bm = last ? 200 : 70;
  return new TableRow({ cantSplit: true, children: [
    cell([new Paragraph({ spacing: { after: 0 }, children: [r(range, { size: 20 })] })],
      { width: COLS[0], borders: b, margins: { top: 70, bottom: bm, left: 260, right: 120 } }),
    cell([new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 },
      children: [r(price, { size: 20, bold: true, color: C.navy })] })],
      { width: COLS[1], borders: b, margins: { top: 70, bottom: bm, left: 120, right: 260 } }),
  ] });
}

function card(rows, columnWidths = COLS) {
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths, layout: TableLayoutType.FIXED,
    borders: {
      top: hair, bottom: hair, right: hair, left: goldL,
      insideHorizontal: none, insideVertical: none,
    },
    rows,
  });
}
const gap = (pts = 160) => new Paragraph({ spacing: { before: 0, after: 0, line: pts, lineRule: 'exact' }, children: [] });

function eyebrow(text, pageBreakBefore = false) {
  return new Paragraph({ pageBreakBefore, spacing: { before: 120, after: 40 }, children: [
    r(text, { bold: true, size: 17, color: C.gold, characterSpacing: 60 }) ] });
}
function title(text, size = 44) {
  return new Paragraph({ spacing: { after: 100 }, keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.gold, space: 8 } },
    children: [r(text, { bold: true, size, color: C.navy })] });
}

// Schedule A – Cost Sheet 2027 (approved design)
function scheduleA(pb = false) {
  const baseText = 'This is the recurring fee the lead registered Advisor pays for their firm to have access to and use our RIA platform. This fee includes coverage for but is not limited to Books & Records, Supervisory Teams, Communications Surveillance & Archiving, and Annual Supervisory visits.';
  const dataText = 'This covers the primary technology stack support and connections. This is based on the amount of accounts IARs and Firms have associated with the RIA. Accounts are defined as any account within a custodial arrangement, Third Party Money Manager, Solicitor Arrangements, Financial Planning Engagement, or any other client engagement that requires supervision by the RIA of the activity inside of stated accounts.';
  const dataAdd = 'Rates are graduated: each rate applies only to the accounts within its range.';
  const advText = 'This will be charged for each additional licensed person in your office besides the practice lead. We do bill the above referenced fees on other members of your practice.';
  const advAdd = 'When the total number of licensed advisors reaches four (4) or more, each additional advisor is billed at $6,000.';
  const payText = 'Beginning January 1, 2027, Representative is responsible for all card and ACH processing fees on payments made to Rossby.';
  return [
    eyebrow('SCHEDULE A', pb),
    title('Cost Sheet 2027'),
    new Paragraph({ spacing: { before: 120, after: 240, line: 276 }, children: [
      r('This is the listing of our costs and fees to have access to our RIA, tools, and technology services. Providers are subject to change based on the needs of the RIA and our Advisors.', { size: 18, color: C.muted, italics: true }) ] }),
    card([ headerRow('01', 'Base Access Fee', '$25,000', 'per year'), textRow([[r(baseText)]], true) ]),
    gap(),
    card([
      headerRow('02', 'Data Usage', null, 'per account / month'),
      textRow([[r(dataText)], [r(dataAdd, { bold: true, color: C.purple })]]),
      colHeadRow('Account # Ranges', 'Usage Fee'),
      tierRow('1 – 100', '$8.00'), tierRow('101 – 500', '$6.75'),
      tierRow('501 – 1,300', '$5.50'), tierRow('1,301 +', 'Negotiated', true),
    ]),
    gap(),
    card([
      headerRow('03', 'Additional Advisors in Practice', null, 'per additional advisor / year'),
      textRow([[r(advText)], [r(advAdd, { bold: true, color: C.purple })]]),
      colHeadRow('Total # of Licensed Firm Advisors', 'Cost per Additional Advisor'),
      tierRow('1 – 3', '$7,500.00'), tierRow('4 +', '$6,000.00', true),
    ]),
    gap(),
    card([ new TableRow({ cantSplit: true, children: [
      cell([new Paragraph({ spacing: { after: 0, line: 276 }, children: [
        r('04   ', { bold: true, size: 20, color: C.gold }),
        r('PAYMENT PROCESSING   ', { bold: true, size: 21, color: C.purple, characterSpacing: 20 }),
        r(payText),
      ] })], { width: W, span: 2, margins: { top: 160, bottom: 160, left: 260, right: 260 } }),
    ] }) ]),
    new Paragraph({ spacing: { before: 420, after: 0 }, children: [
      r('Initial of Representative:  ', { bold: true, color: C.navy }),
      sigBlank('i', 1, 22),
      r('          Date:  ', { bold: true, color: C.navy }),
      sigBlank('d', 1, 22),
    ] }),
  ];
}

// ---------- Schedule B – Special Considerations ----------
const BOX = '☐';
// ---- Box Sign tag mode (SIGN_TAGS=1). Signer 0 = Rossby sender, 1 = placeholder (Representative/DBA).
// Field height follows the tag's font size; trailing spaces inside the tag widen the field.
const TAGS = process.env.SIGN_TAGS === '1';
function tag(type, signer, { opt = false, widthPt = 0, size = 20, bg = C.cream, line = false } = {}) {
  const head = `[[${type}|${signer}${opt ? '|r:0' : ''}`;
  const textPt = (head.length + 2) * 0.5 * (size / 2);
  const pad = widthPt ? Math.max(1, Math.round((widthPt - textPt) / (0.278 * size / 2))) : 0;
  const o = { size, color: bg };
  if (line) o.underline = { type: 'single', color: C.muted };
  return r(head + ' '.repeat(pad) + ']]', o);
}
const uw = (n) => n * 0.556 * 9.5;   // width in pt of n underscores at 9.5pt
const lab = (t) => r(t, { bold: true, color: C.navy });
const blankR = (n) => r('_'.repeat(n), { color: C.muted });
const box = (t, on = false, tagIt = true) => [TAGS && tagIt && !on ? tag('c', 0, { opt: true, size: 22 }) : r((on ? '☒' : BOX) + ' ', { size: 22, color: C.purple }), r(' ' + t + '     ', on ? { bold: true, color: C.navy } : {})];
const radio = (t, on = false) => box(t, on, false); // radio groups: Box tags can't make radios, keep glyph as a guide
const fill = (v, n) => (v ? [r('  ' + v + '  ', { underline: {}, bold: true, color: C.navy })]
  : TAGS ? [tag('t', 0, { opt: true, widthPt: uw(n), line: true })] : [blankR(n)]);
const ck = (on) => r((on ? '☒' : BOX) + ' ', { size: 22, color: C.purple }); // radio guide glyph
const line = (v, n) => (v ? [r(v)] : TAGS ? [tag('t', 0, { opt: true, widthPt: uw(n), line: true })] : [blankR(n)]);
const sigBlank = (type, signer, n, bg = C.white) => (TAGS ? tag(type, signer, { widthPt: uw(n), bg, line: true }) : blankR(n));

function naHeaderRow(num, label, na = false) {
  return new TableRow({ cantSplit: true, children: [
    cell([new Paragraph({ spacing: { after: 0 }, children: [
      r(num + '   ', { bold: true, size: 20, color: C.gold }),
      r(label, { bold: true, size: 21, color: C.purple, allCaps: true, characterSpacing: 20 }),
    ] })], { width: COLS[0], margins: { top: 200, bottom: 80, left: 260, right: 120 } }),
    cell([new Paragraph({ alignment: AlignmentType.RIGHT, spacing: { after: 0 }, children: [
      TAGS && !na ? tag('c', 0, { opt: true, size: 22 }) : r((na ? '☒' : BOX) + ' ', { size: 22, color: C.purple }), r(' N/A', { size: 16, color: C.muted, bold: true, characterSpacing: 10 }),
    ] })], { width: COLS[1], margins: { top: 200, bottom: 80, left: 120, right: 260 } }),
  ] });
}
function fieldRow(children, last = false) {
  return new TableRow({ cantSplit: true, children: [
    cell([new Paragraph({ spacing: { after: 0, line: 300 }, children })],
      { width: W, span: 2, margins: { top: 90, bottom: last ? 220 : 90, left: 260, right: 260 } }),
  ] });
}

function scheduleB(pb = false, d = {}) {
  const dc = d.discount || {}; const o = d.other || [];
  return [
    eyebrow('SCHEDULE B', pb),
    title('Special Considerations'),
    new Paragraph({ spacing: { before: 120, after: 120, line: 276 }, children: [
      r('This Schedule B sets out any special pricing or terms agreed between Rossby and Representative. Except as written below, all fees in Schedule A apply in full.', { size: 18, color: C.muted, italics: true }) ] }),
    new Paragraph({ spacing: { after: 240 }, children: [
      TAGS ? tag('c', 0, { opt: true, size: 22, bg: C.white }) : r((d.none ? '☒' : BOX) + ' ', { size: 24, color: C.purple }), r(' No special considerations apply.', { bold: true, color: C.navy }) ] }),

    card([
      naHeaderRow('01', 'Discount'),
      fieldRow([lab('Applies to:   '), ...radio('Base Access Fee', dc.applies === 'base'), ...radio('Data Usage', dc.applies === 'data'), ...radio('Additional Advisors', dc.applies === 'adv'), ...radio('All fees', dc.applies === 'all')]),
      fieldRow([lab('Discount:   '), ck(!!dc.pct), ...fill(dc.pct, 6), r('% off Schedule A          '),
        ck(!!dc.setPrice), r('Set annual price  $'), ...fill(dc.setPrice, 12)]),
      fieldRow([lab('Effective:  '), ...fill(dc.from, 14), lab('     Ends:  '), ...fill(dc.to, 14), r('     '), ...box('No end date', !!dc.noEnd)]),
      fieldRow([lab('Conditions:  '), ...line(dc.cond, 78)]),
      fieldRow([...line(dc.cond2, 92)], true),
    ]),
    gap(),
    card([
      naHeaderRow('02', 'DBA Responsibility', !!d.dbaNA),
      fieldRow([lab('DBA:  '), ...fill(d.dba, 40), lab('     DBA Lead:  '), ...fill(d.dbaLead, 26)]),
      textRow([
        [r('The DBA named above and Representative are jointly and severally responsible for all fees set out in Schedule A. Rossby will invoice the DBA, and the rights of offset and lien in Section 6 apply to amounts payable to the DBA or to Representative.')],
        [r('Any compensation, override, or revenue-sharing arrangement between Representative and the DBA or its DBA Lead is solely a matter between them. Rossby Financial, L.L.C. is not a party to, does not set, and will not resolve disputes about any such arrangement.')],
      ], true),
    ]),
    gap(),
    card([
      naHeaderRow('03', 'Other Considerations'),
      ...[1, 2, 3, 4].map((n) => fieldRow([lab(n + '.   '), ...line(o[n - 1], 88)], n === 4)),
    ]),
    new Paragraph({ spacing: { before: 420, after: 0 }, children: [
      lab('Initials:   Representative  '), sigBlank('i', 1, 12),
      lab('        Rossby  '), sigBlank('i', 0, 12),
      lab('        Date  '), sigBlank('d', 1, 14),
    ] }),
  ];
}

module.exports = { C, FONT, W, COLS, r, none, hair, goldL, noBorders, cell, headerRow, textRow,
  colHeadRow, tierRow, card, gap, eyebrow, title, scheduleA, scheduleB, tag, TAGS, uw };
