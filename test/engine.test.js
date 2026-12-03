require('../src/engine.js');
const { DEFS } = globalThis.Engine;
const EXPECT = {
  A1:'8',A2:'0,5',A3:'0',A4:'2,5,8',A5:'6',A6:'0,4,8',A7:'8',A8:'2,8',A9:'8',A10:'2,5,8',
  B1:'90',B2:'96',B3:'105',B4:'996',B5:'980',B6:'117',B7:'990',B8:'108',B9:'2',B10:'120',
  C1:'538',C2:'410',C3:'276',C4:'435',C5:'436',C6:'126',C7:'7520',C8:'3068',C9:'972',C10:'816',
  D1:'66',D2:'65',D3:'12',D4:'665',D5:'115',D6:'664',D7:'126',D8:'663',D9:'652',D10:'114',
  E1:'일의 자리 숫자가 짝수예요.',E2:'일의 자리 숫자가 0이나 5예요.',E3:'일의 자리 숫자가 0이에요.',
  E4:'각 자리 숫자를 모두 더하면 3의 배수예요.',E5:'각 자리 숫자를 모두 더하면 9의 배수예요.',
  E6:'끝의 두 자리 수가 00이거나 4의 배수예요.',E7:'512',E8:'732',E9:'3456',E10:'522',
};
let fail = 0;
const bad = (id, m) => { fail++; console.log('FAIL', id, m); };
function audit(id, p, twin) {
  const txt = JSON.stringify([p.segs, p.hints, p.steps, p.ask, p.input]);
  if (/undefined|NaN|Infinity|null개/.test(txt)) bad(id, 'bad text ' + txt.match(/.{40}(undefined|NaN|Infinity).{20}/)?.[0]);
  if (p.steps.length !== 4) bad(id, 'steps');
  if (p.hints.length !== 3) bad(id, 'hints');
  if (!p.segs.some(s => s.c)) bad(id, 'no conditions');
  const ans = p.input.type === 'digits' ? p.answer : p.answer;
  const r = p.check(ans);
  if (!r.ok) bad(id, (twin ? 'twin ' : '') + 'answer does not pass check ' + JSON.stringify(p.params));
  // wrong answers must not pass and must give at least one ✗ item
  if (p.input.type === 'number') {
    const k = p.input.slots || 2;
    for (let t = 0; t < 30; t++) {
      const s = String(Math.floor(Math.random() * 10 ** k)).padStart(k, '1');
      const rr = p.check(s);
      if (s !== String(p.answer) && rr.ok) bad(id, 'wrong passes ' + s);
      if (!rr.ok && !rr.items.some(i => !i.ok)) bad(id, 'no fail item for ' + s);
    }
  } else if (p.input.type === 'choice') {
    p.input.options.forEach((o, i) => { const rr = p.check(i); if ((i === p.answer) !== rr.ok) bad(id, 'choice ' + i); if (!rr.ok && !rr.items.some(x => !x.ok)) bad(id,'no fail item'); });
  } else {
    if (p.check([]).ok) bad(id, 'empty passes');
  }
}
for (const d of DEFS) {
  const p = d.make();
  const got = Array.isArray(p.answer) ? p.answer.join(',') : (p.input.type === 'choice' ? p.input.options[p.answer] : p.answer);
  if (got !== EXPECT[d.id]) bad(d.id, `expected ${EXPECT[d.id]} got ${got}`);
  audit(d.id, p, false);
  const seen = new Set();
  for (let i = 0; i < 300; i++) {
    const t = d.twin();
    audit(d.id, t, true);
    seen.add(JSON.stringify(t.params));
    if (JSON.stringify(t.params) === JSON.stringify(d.p)) bad(d.id, 'twin identical to original');
  }
  if (seen.size < 3) bad(d.id, 'few twin variants: ' + seen.size);
}
console.log(DEFS.length, 'problems;', fail ? fail + ' failures' : 'all checks passed');
// sample output for eyeballing
const s = DEFS.find(d => d.id === 'B4').make();
console.log(s.check('999').items.map(i => (i.ok ? '✓ ' : '✗ ') + i.text).join('\n'));
console.log(DEFS.find(d => d.id === 'C7').make().check('7512').items.map(i => (i.ok ? '✓ ' : '✗ ') + i.text).join('\n'));
console.log(DEFS.find(d => d.id === 'D4').make().check('3').items.map(i => (i.ok ? '✓ ' : '✗ ') + i.text).join('\n'));
process.exit(fail ? 1 : 0);
