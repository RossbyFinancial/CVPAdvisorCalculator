const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun, Header, Footer,
  AlignmentType, WidthType, BorderStyle, ShadingType, VerticalAlign, TableLayoutType,
  LevelFormat, PageNumber, PageBreak, TabStopType,
} = require('docx');
const L = require('./lib');
const { C, FONT, W, r, none, hair, goldL, noBorders } = L;
const A = require('./agreement-content');

const [OUT, LOGO, DATA] = process.argv.slice(2);
const D = DATA ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : {};
const val = (v, n) => (v ? [r('  ' + v + '  ', { underline: {}, bold: true, color: C.navy })]
  : L.TAGS ? [L.tag('t', 0, { widthPt: n * 0.556 * 9.5, bg: C.white, line: true })] : [r(blank(n))]);
const BODY = { line: 276, after: 120 };
const blank = (n) => '_'.repeat(n);

// Render text, italicizing any listed phrases.
function runs(text, italic = []) {
  if (!italic.length) return [r(text)];
  const out = []; let rest = text;
  for (const phrase of italic) {
    const i = rest.indexOf(phrase);
    if (i < 0) continue;
    out.push(r(rest.slice(0, i)), r(phrase, { italics: true }));
    rest = rest.slice(i + phrase.length);
  }
  out.push(r(rest));
  return out;
}

const p = (children, o = {}) => new Paragraph({ spacing: BODY, alignment: AlignmentType.JUSTIFIED, children, ...o });

function sectionHeading(n, label) {
  return new Paragraph({
    keepNext: true, keepLines: true, spacing: { before: 300, after: 140 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 4 } },
    children: [
      r(`${n}.`, { bold: true, size: 21, color: C.gold }),
      r('   '),
      r(label.toUpperCase(), { bold: true, size: 20, color: C.purple, characterSpacing: 20 }),
    ],
  });
}

function block(b) {
  switch (b.type) {
    case 'p': return [p(runs(b.text, b.italic))];
    case 'sub': return [p([r(b.label + ' ', { bold: true, color: C.navy }), ...runs(b.text, b.italic)])];
    case 'item': {
      const ind = b.indent === 2 ? { left: 1080, hanging: 400 } : { left: 500, hanging: 360 };
      return [new Paragraph({
        spacing: { line: 276, after: 80 }, alignment: AlignmentType.JUSTIFIED, indent: ind,
        tabStops: [{ type: TabStopType.LEFT, position: ind.left }],
        children: [r(b.label, { bold: true, color: C.navy }), r('\t' + b.text)],
      })];
    }
    case 'bullets':
      return b.items.map((t) => new Paragraph({
        numbering: { reference: 'disc', level: 0 }, spacing: { line: 276, after: 60 },
        children: [r(t)],
      }));
    default: throw new Error('unknown block ' + b.type);
  }
}

// Signature block: label above a ruled line.
function sigField(label, width, { tall = false, value, tag, bg = C.white, inner = 0 } = {}) {
  return [
    new Paragraph({ spacing: { before: L.TAGS ? (tall ? 200 : 120) : (tall ? 360 : 240), after: 0 }, children: value ? [r(value, { bold: true, color: C.navy })]
      : (L.TAGS && tag) ? [L.tag(tag[0], tag[1], { widthPt: (width - inner) / 20 - 6, bg, size: tag[0] === 's' ? 24 : 20 })] : [r(' ')],
      border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: C.slate, space: 2 } } }),
    new Paragraph({ spacing: { before: 40, after: 0 }, children: [
      r(label, { size: 14, color: C.muted, bold: true, allCaps: true, characterSpacing: 15 })] }),
  ];
}
function sigTable(leftHead, leftFields, rightHead, rightFields) {
  const colW = [5100, 600, 5100];
  const head = (t) => new Paragraph({ spacing: { after: 60 }, children: [
    r(t, { bold: true, size: 19, color: C.navy, characterSpacing: 10 })] });
  const col = (h, fields) => new TableCell({
    width: { size: colW[0], type: WidthType.DXA }, borders: noBorders,
    margins: { top: 0, bottom: 0, left: 0, right: 0 },
    children: [head(h), ...fields.flatMap(([l, o]) => sigField(l, colW[0], o))],
  });
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: colW, layout: TableLayoutType.FIXED,
    borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
    rows: [new TableRow({ cantSplit: true, children: [
      col(leftHead, leftFields),
      new TableCell({ width: { size: colW[1], type: WidthType.DXA }, borders: noBorders, children: [new Paragraph('')] }),
      col(rightHead, rightFields),
    ] })],
  });
}

// DBA page: two cream cards side by side.
function dbaCards() {
  const colW = [5250, 300, 5250];
  const cardCell = (h, fields) => new TableCell({
    width: { size: colW[0], type: WidthType.DXA },
    shading: { type: ShadingType.CLEAR, color: 'auto', fill: C.cream },
    borders: { top: hair, bottom: hair, right: hair, left: goldL },
    verticalAlign: VerticalAlign.TOP,
    margins: { top: 240, bottom: 280, left: 280, right: 280 },
    children: [
      new Paragraph({ spacing: { after: 60 }, children: [
        r(h, { bold: true, size: 19, color: C.purple, allCaps: true, characterSpacing: 15 })] }),
      ...fields.flatMap(([l, o]) => sigField(l, colW[0], o)),
    ],
  });
  return new Table({
    width: { size: W, type: WidthType.DXA }, columnWidths: colW, layout: TableLayoutType.FIXED,
    borders: { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none },
    rows: [new TableRow({ cantSplit: true, children: [
      cardCell('Signature of Representative', [
        ['DBA / Firm Name', { value: D.dba, tag: ['t', 1], bg: C.cream, inner: 560 }], ['Authorized signer of DBA / Firm', { tall: true, tag: ['s', 1], bg: C.cream, inner: 560 }],
        ['Name', { value: D.rep, tag: ['t', 1], bg: C.cream, inner: 560 }], ['Date', { tag: ['d', 1], bg: C.cream, inner: 560 }],
        ['Primary Address of DBA / Firm', { tag: ['t', 1], bg: C.cream, inner: 560 }], ['City, State, ZIP', { tag: ['t', 1], bg: C.cream, inner: 560 }],
      ]),
      new TableCell({ width: { size: colW[1], type: WidthType.DXA }, borders: noBorders, children: [new Paragraph('')] }),
      cardCell('Signature for Rossby Financial L.L.C.', [
        ['Authorized signer for Rossby Financial L.L.C.', { tall: true, tag: ['s', 0], bg: C.cream, inner: 560 }], ['Name', { tag: ['t', 0], bg: C.cream, inner: 560 }], ['Date', { tag: ['d', 0], bg: C.cream, inner: 560 }],
      ]),
    ] })],
  });
}

// ---------- Assemble ----------
const children = [
  L.eyebrow('ROSSBY FINANCIAL'),
  L.title('Investment Adviser Representative Service Agreement', 38),
  p([r(A.parties.pre), ...val(D.rep, 34), r(A.parties.mid), ...val(D.address, 60), r(A.parties.post)], { spacing: { before: 200, line: 300, after: 160 } }),
  ...A.recitals.map((t, i) => p(i === A.recitals.length - 1 ? [r(t, { bold: true, color: C.navy })] : [r(t)])),
];

A.sections.forEach((s, i) => {
  children.push(sectionHeading(i + 1, s.title));
  s.blocks.forEach((b) => children.push(...block(b)));
});

children.push(
  p([r('IN WITNESS WHEREOF', { bold: true, color: C.navy }), r(', ' + A.witness)], { spacing: { before: 360, line: 276, after: 240 } }),
  L.card([new TableRow({ cantSplit: true, children: [
    L.cell([new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 0 }, children: [
      r(A.arbitrationNotice, { bold: true, size: 19, color: C.purple, characterSpacing: 10 })] })],
      { width: W, span: 2, margins: { top: 160, bottom: 160, left: 260, right: 260 } }),
  ] })]),
  new Paragraph({ spacing: { before: 200, after: 0 }, children: [] }),
  sigTable('ROSSBY FINANCIAL, LLC', [['By', { tag: ['s', 0] }], ['Name', { tag: ['t', 0] }], ['Title', { tag: ['t', 0] }], ['Date', { tag: ['d', 0] }]],
           'REPRESENTATIVE', [['By', { tag: ['s', 1] }], ['Name', { tag: ['t', 1] }], ['Date', { tag: ['d', 1] }]]),
  ...L.scheduleA(true),
  ...L.scheduleB(true, D.schedB || {}),
  new Paragraph({ pageBreakBefore: true, alignment: AlignmentType.CENTER, spacing: { before: 120, after: 160 }, children: [
    r('{Continued from previous page}', { italics: true, color: C.muted, size: 18 })] }),
  new Paragraph({ spacing: { after: 300, line: 276 }, alignment: AlignmentType.CENTER, children: [
    r('By signing below, the DBA agrees to the obligations of the DBA set out in Section 6 and Schedule B.', { size: 18, color: C.slate })] }),
  dbaCards(),
);

const doc = new Document({
  creator: 'Rossby Financial', title: 'Investment Adviser Representative Service Agreement — Ver. 1.1.27a',
  styles: { default: { document: { run: { font: FONT, size: 19, color: C.slate } } } },
  numbering: { config: [{ reference: 'disc', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•',
    alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 860, hanging: 300 } },
      run: { color: C.gold } } }] }] },
  sections: [{
    properties: { page: {
      size: { width: 12240, height: 15840 },
      margin: { top: 1300, bottom: 1000, left: 720, right: 720, header: 450, footer: 450 },
    } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 120, height: 47 } })] }),
      ...(D.sample ? [new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 40 }, children: [
        r(D.sample, { bold: true, size: 15, color: 'C96B4B', characterSpacing: 40 })] })] : [])] }) },
    footers: { default: new Footer({ children: [new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: W }],
      border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 6 } },
      children: [
        r('Ver. 1.1.27a', { size: 16, color: C.muted }),
        new TextRun({ font: FONT, size: 16, color: C.muted, children: ['\tPage ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES] }),
      ] })] }) },
    children,
  }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log('wrote', OUT); });
