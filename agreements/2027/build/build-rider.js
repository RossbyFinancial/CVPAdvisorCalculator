// Schedule B-1 rider: per-advisor special terms that don't fit Schedule B's four lines.
// Usage: [SIGN_TAGS=1] node build-rider.js <out.docx> <logo.png> <rider.json>
const fs = require('fs');
const { Document, Packer, Paragraph, ImageRun, Header, Footer, AlignmentType } = require('docx');
const { C, FONT, r, card, gap, eyebrow, title, headerRow, textRow, tag, TAGS, uw } = require('./lib');

const [OUT, LOGO, DATA] = process.argv.slice(2);
const D = JSON.parse(fs.readFileSync(DATA, 'utf8'));

const lab = (t) => r(t, { bold: true, color: C.navy });
const blank = (type, signer, n) => (TAGS ? tag(type, signer, { widthPt: uw(n), bg: C.white, line: true }) : r('_'.repeat(n), { color: C.muted }));
const para = (t) => {
  const m = t.match(/^([A-Z][^.]{0,30}\.) (.*)$/);   // bold a short run-in heading
  return m ? [r(m[1] + ' ', { bold: true, color: C.navy }), r(m[2])] : [r(t)];
};

const children = [
  eyebrow('SCHEDULE B-1'),
  title('Special Terms'),
  new Paragraph({ spacing: { before: 60, after: 60 }, children: [
    r(D.rep, { bold: true, size: 22, color: C.purple }), r(D.firm ? '   ·   ' + D.firm : '', { size: 22, color: C.muted }) ] }),
  new Paragraph({ spacing: { before: 60, after: 240, line: 276 }, children: [
    r(D.intro, { size: 18, color: C.muted, italics: true }) ] }),
];

D.sections.forEach((s, i) => {
  if (i) children.push(gap());
  children.push(card([
    headerRow(String(i + 1).padStart(2, '0'), s.label, s.price || null, s.unit || ''),
    textRow(s.paras.map(para), true),
  ]));
});

children.push(new Paragraph({ spacing: { before: 420, after: 0 }, children: [
  lab('Initials:   Representative  '), blank('i', 1, 12),
  lab('        Rossby  '), blank('i', 0, 12),
  lab('        Date  '), blank('d', 1, 14),
] }));

const doc = new Document({
  creator: 'Rossby Financial', title: 'Schedule B-1 — Special Terms — ' + D.rep,
  styles: { default: { document: { run: { font: FONT, size: 19, color: C.slate } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 },
      margin: { top: 1300, bottom: 900, left: 720, right: 720, header: 450, footer: 450 } } },
    headers: { default: new Header({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      new ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 120, height: 47 } })] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [r('Ver. 1.1.27a', { size: 16, color: C.muted })] })] }) },
    children,
  }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log('wrote', OUT); });
