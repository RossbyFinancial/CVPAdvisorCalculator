const fs = require('fs');
const path = require('path');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  Header, Footer, AlignmentType, WidthType, BorderStyle, ShadingType,
  VerticalAlign, TableLayoutType,
} = require('docx');

const OUT = process.argv[2];
const LOGO = process.argv[3];

const C = {
  purple: '4A2E80', navy: '23286C', gold: 'CBA96A', cream: 'F7F3EC',
  slate: '2F3441', line: 'E4DCCB', muted: '6B6F7B', white: 'FFFFFF',
};
const FONT = 'Arial';
const W = 10800;              // 7.5" usable width
const COLS = [7300, 3500];

const r = (text, o = {}) => new TextRun({ text, font: FONT, color: C.slate, size: 19, ...o });
const none = { style: BorderStyle.NONE, size: 0, color: 'auto' };
const hair = { style: BorderStyle.SINGLE, size: 4, color: C.line };
const noBorders = { top: none, bottom: none, left: none, right: none };

const goldL = { style: BorderStyle.SINGLE, size: 24, color: C.gold };
function cell(children, { width, span, borders = noBorders, fill = C.cream, margins } = {}) {
  const first = span === 2 || width === COLS[0];
  if (first) borders = { ...borders, left: goldL };
  return new TableCell({
    children, columnSpan: span,
    width: { size: width, type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill },
    borders, verticalAlign: VerticalAlign.CENTER,
    margins: margins || { top: 60, bottom: 60, left: 260, right: 260 },
  });
}

// Card header: "01  LABEL" left, big price / unit right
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

function card(rows) {
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: COLS, layout: TableLayoutType.FIXED,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: C.line },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line },
      right: { style: BorderStyle.SINGLE, size: 4, color: C.line },
      left: { style: BorderStyle.SINGLE, size: 24, color: C.gold },
      insideHorizontal: none, insideVertical: none,
    },
    rows,
  });
}
const gap = (pts = 160) => new Paragraph({ spacing: { before: 0, after: 0, line: pts, lineRule: 'exact' }, children: [] });

// ---------- Content ----------
const baseText = 'This is the recurring fee the lead registered Advisor pays for their firm to have access to and use our RIA platform. This fee includes coverage for but is not limited to Books & Records, Supervisory Teams, Communications Surveillance & Archiving, and Annual Supervisory visits.';
const dataText = 'This covers the primary technology stack support and connections. This is based on the amount of accounts IARs and Firms have associated with the RIA. Accounts are defined as any account within a custodial arrangement, Third Party Money Manager, Solicitor Arrangements, Financial Planning Engagement, or any other client engagement that requires supervision by the RIA of the activity inside of stated accounts.';
const dataAdd = 'Rates are graduated: each rate applies only to the accounts within its range.';
const advText = 'This will be charged for each additional licensed person in your office besides the practice lead. We do bill the above referenced fees on other members of your practice.';
const advAdd = 'When the total number of licensed advisors reaches four (4) or more, each additional advisor is billed at $6,000.';
const payText = 'Beginning January 1, 2027, Representative is responsible for all card and ACH processing fees on payments made to Rossby.';

const children = [
  new Paragraph({ spacing: { before: 120, after: 40 }, children: [
    r('SCHEDULE A', { bold: true, size: 17, color: C.gold, characterSpacing: 60 }) ] }),
  new Paragraph({ spacing: { after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: C.gold, space: 8 } },
    children: [r('Cost Sheet 2027', { bold: true, size: 44, color: C.navy })] }),
  new Paragraph({ spacing: { before: 120, after: 240, line: 276 }, children: [
    r('This is the listing of our costs and fees to have access to our RIA, tools, and technology services. Providers are subject to change based on the needs of the RIA and our Advisors.', { size: 18, color: C.muted, italics: true }) ] }),

  card([ headerRow('01', 'Base Access Fee', '$25,000', 'per year'), textRow([[r(baseText)]], true) ]),
  gap(),
  card([
    headerRow('02', 'Data Usage', null, 'per account / month'),
    textRow([[r(dataText)], [r(dataAdd, { bold: true, color: C.purple })]]),
    colHeadRow('Account # Ranges', 'Usage Fee'),
    tierRow('1 – 100', '$8.00'),
    tierRow('101 – 500', '$6.75'),
    tierRow('501 – 1,300', '$5.50'),
    tierRow('1,301 +', 'Negotiated', true),
  ]),
  gap(),
  card([
    headerRow('03', 'Additional Advisors in Practice', null, 'per additional advisor / year'),
    textRow([[r(advText)], [r(advAdd, { bold: true, color: C.purple })]]),
    colHeadRow('Total # of Licensed Firm Advisors', 'Cost per Additional Advisor'),
    tierRow('1 – 3', '$7,500.00'),
    tierRow('4 +', '$6,000.00', true),
  ]),
  gap(),
  card([
    new TableRow({ cantSplit: true, children: [
      cell([new Paragraph({ spacing: { after: 0, line: 276 }, children: [
        r('04   ', { bold: true, size: 20, color: C.gold }),
        r('PAYMENT PROCESSING   ', { bold: true, size: 21, color: C.purple, characterSpacing: 20 }),
        r(payText),
      ] })], { width: W, span: 2, margins: { top: 160, bottom: 160, left: 260, right: 260 } }),
    ] }),
  ]),

  new Paragraph({ spacing: { before: 420, after: 0 }, alignment: AlignmentType.LEFT, children: [
    r('Initial of Representative:  ', { size: 19, bold: true, color: C.navy }),
    r('______________________', { color: C.muted }),
    r('          Date:  ', { size: 19, bold: true, color: C.navy }),
    r('______________________', { color: C.muted }),
  ] }),
];

const doc = new Document({
  creator: 'Rossby Financial', title: 'Schedule A — Cost Sheet 2027',
  styles: { default: { document: { run: { font: FONT, size: 19, color: C.slate } } } },
  sections: [{
    properties: { page: {
      size: { width: 12240, height: 15840 },
      margin: { top: 1300, bottom: 900, left: 720, right: 720, header: 450, footer: 450 },
    } },
    headers: { default: new Header({ children: [ new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 120, height: 47 } }) ] }) ] }) },
    footers: { default: new Footer({ children: [ new Paragraph({ children: [
      r('Ver. 1.1.27a', { size: 16, color: C.muted }) ] }) ] }) },
    children,
  }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log('wrote', OUT); });
