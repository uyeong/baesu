// Problem engine: templates, checkers, hints, step-by-step solutions, twin generators.
// No DOM access, so it can be tested in Node.
(function (root) {
'use strict';

// ---------- Korean particles for numbers ----------
const BAT = [1, 1, 0, 1, 0, 0, 1, 1, 1, 0]; // 영 일 이 삼 사 오 육 칠 팔 구
function bat(x) {
  const s = String(x);
  if (s.endsWith('□')) return false;
  const d = s.replace(/\D/g, '');
  if (!d) return false;
  if (d.length > 1 && d.endsWith('0')) return true; // 십, 백, 천
  return !!BAT[+d[d.length - 1]];
}
const J = (x, a, b) => (bat(x) ? a : b);
const eun = x => x + J(x, '은', '는');
const iga = x => x + J(x, '이', '가');
const eul = x => x + J(x, '을', '를');
const ieyo = x => x + J(x, '이에요', '예요');
const iraseo = x => x + J(x, '이라서', '라서');
const gwa = x => x + J(x, '과', '와');

const KW = ['', '한', '두', '세', '네', '다섯'];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
const range = (a, b) => { const r = []; for (let i = a; i <= b; i++) r.push(i); return r; };
const digitsOf = n => String(n).split('').map(Number);
const dsum = n => digitsOf(n).reduce((a, b) => a + b, 0);
const pad2 = n => String(n % 100).padStart(2, '0');
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));

// ---------- conditions ----------
const COND = {
  m2: { label: '2의 배수', d: 2, rule: 'r2' },
  m3: { label: '3의 배수', d: 3, rule: 'r3' },
  m4: { label: '4의 배수', d: 4, rule: 'r4' },
  m5: { label: '5의 배수', d: 5, rule: 'r5' },
  m6: { label: '6의 배수', d: 6, rule: 'r6' },
  m9: { label: '9의 배수', d: 9, rule: 'r9' },
  m10: { label: '10의 배수', d: 10, rule: 'r10' },
  even: { label: '짝수', rule: 'reo' },
  odd: { label: '홀수', rule: 'reo' },
};
function test(k, n) {
  if (k === 'even') return n % 2 === 0;
  if (k === 'odd') return n % 2 === 1;
  return n % COND[k].d === 0;
}
const RULE_LINE = {
  m2: '일의 자리 숫자가 0, 2, 4, 6, 8이에요.',
  m5: '일의 자리 숫자가 0이나 5예요.',
  m10: '일의 자리 숫자가 0이에요.',
  m4: '끝의 두 자리 수가 00이거나 4의 배수예요.',
  m3: '각 자리 숫자를 모두 더한 수가 3의 배수예요.',
  m9: '각 자리 숫자를 모두 더한 수가 9의 배수예요.',
  m6: '짝수이면서 3의 배수예요.',
  even: '일의 자리 숫자가 0, 2, 4, 6, 8이에요.',
  odd: '일의 자리 숫자가 1, 3, 5, 7, 9예요.',
};

function explain(k, n) {
  const ok = test(k, n), u = n % 10, U = `일의 자리 숫자가 ${iraseo(u)}`;
  const s = dsum(n), plus = digitsOf(n).join(' + ');
  switch (k) {
    case 'm2': return { ok, short: `일의 자리 ${u}`, text: ok ? `${U} 2의 배수예요.` : `${U} 2의 배수가 아니에요. 2의 배수는 일의 자리 숫자가 0, 2, 4, 6, 8이에요.` };
    case 'even': return { ok, short: `일의 자리 ${u}`, text: ok ? `${U} 짝수예요.` : `${U} 짝수가 아니에요. 짝수는 일의 자리 숫자가 0, 2, 4, 6, 8이에요.` };
    case 'odd': return { ok, short: `일의 자리 ${u}`, text: ok ? `${U} 홀수예요.` : `${U} 홀수가 아니에요. 홀수는 일의 자리 숫자가 1, 3, 5, 7, 9예요.` };
    case 'm5': return { ok, short: `일의 자리 ${u}`, text: ok ? `${U} 5의 배수예요.` : `${U} 5의 배수가 아니에요. 5의 배수는 일의 자리 숫자가 0이나 5예요.` };
    case 'm10': return { ok, short: `일의 자리 ${u}`, text: ok ? `${U} 10의 배수예요.` : `${U} 10의 배수가 아니에요. 10의 배수는 일의 자리 숫자가 0이에요.` };
    case 'm4': {
      const t = n % 100, tt = n < 100 ? String(n) : pad2(n);
      const lead = n < 100 ? eun(n) : `끝의 두 자리 수 ${eun(tt)}`;
      const short = n < 100 ? `${n}` : `끝 두 자리 ${tt}`;
      if (ok) {
        if (n >= 100 && t === 0) return { ok, short, text: '끝의 두 자리가 00이라서 4의 배수예요.' };
        return { ok, short, text: `${lead} 4로 나누어떨어져요. (4 × ${t / 4} = ${t}) 그래서 4의 배수예요.` };
      }
      const q = Math.floor(t / 4);
      const near = q === 0 ? '4 × 1 = 4' : `4 × ${q} = ${4 * q}, 4 × ${q + 1} = ${4 * q + 4}`;
      return { ok, short, text: `${lead} 4로 나누어떨어지지 않아요. (${near}) 그래서 4의 배수가 아니에요.` };
    }
    case 'm3': case 'm9': {
      const d = COND[k].d;
      return { ok, short: `${digitsOf(n).join('+')}=${s}`, text: ok
        ? `각 자리 숫자를 더하면 ${plus} = ${ieyo(s)}. ${eun(s)} ${d}의 배수라서 ${eun(n)} ${d}의 배수예요.`
        : `각 자리 숫자를 더하면 ${plus} = ${ieyo(s)}. ${eun(s)} ${d}의 배수가 아니라서 ${eun(n)} ${d}의 배수가 아니에요.` };
    }
    case 'm6': {
      const e = n % 2 === 0, t3 = s % 3 === 0;
      const short = `${e ? '짝수' : '홀수'}, 합 ${s}`;
      if (ok) return { ok, short, text: `${U} 짝수이고, 각 자리 숫자를 더한 ${eun(s)} 3의 배수예요. 2의 배수이면서 3의 배수라서 6의 배수예요.` };
      if (!e) return { ok, short, text: `${U} 짝수가 아니에요. 6의 배수는 짝수여야 해요.` };
      return { ok, short, text: `짝수이지만 각 자리 숫자를 더한 ${iga(s)} 3의 배수가 아니에요. 그래서 6의 배수가 아니에요.` };
    }
  }
}
function divText(n, d) { const q = Math.floor(n / d), r = n % d; return r ? `${n} ÷ ${d} = ${q} … ${r}` : `${n} ÷ ${d} = ${q}`; }
function verifyLine(k, n) {
  const c = COND[k];
  if (c.d) return `${divText(n, c.d)} → 나누어떨어지니까 ${c.label} ✓`;
  return `일의 자리 숫자 ${n % 10} → ${c.label} ✓`;
}

// ---------- shared pieces ----------
function condSegs(conds) {
  const out = [];
  conds.forEach((k, i) => {
    if (i) out.push({ t: i === 1 ? '이면서' : '이고', g: 1 });
    out.push({ t: COND[k].label, c: COND[k].label, r: COND[k].rule });
  });
  return out;
}
function makeAsk(options, correct) {
  const order = shuffle(options.map((o, i) => i));
  return { options: order.map(i => options[i]), correct: order.indexOf(correct) };
}
const condLabels = segs => segs.filter(s => s.c).map(s => s.c);
function notesHtml(notes) {
  return `<ul class="notes">${notes.map(([l, d]) => `<li><span class="note-k">${l}</span><span class="note-v">${d}</span></li>`).join('')}</ul>`;
}
const MARK = ok => `<span class="mk ${ok ? 'y' : 'n'}" aria-label="${ok ? '맞음' : '아님'}">${ok ? '✓' : '✗'}</span>`;

// =========================================================
// A. blank digit
// =========================================================
function validA(p) {
  const idx = p.num.indexOf('_');
  const fill = d => Number(p.num.replace('_', String(d)));
  return range(0, 9).filter(d => !(idx === 0 && d === 0)).filter(d => p.conds.every(k => test(k, fill(d))));
}
function makeA(p) {
  const idx = p.num.indexOf('_'), len = p.num.length, last = len - 1;
  const show = p.num.replace('_', '□');
  const fill = d => Number(p.num.replace('_', String(d)));
  const cand = range(0, 9).filter(d => !(idx === 0 && d === 0));
  const valid = validA(p);
  const all = p.q === 'all';
  const ans = all ? valid : (p.q === 'max' ? Math.max(...valid) : Math.min(...valid));
  const goal = p.q === 'max' ? '가장 큰 숫자' : '가장 작은 숫자';
  const segs = [{ t: '다음 수가' }, ...condSegs(p.conds), { t: '일 때,', g: 1 }, { t: '□ 안에' }, { t: '들어갈 수 있는 숫자' },
    ...(all ? [{ t: '를', g: 1 }, { t: '모두', c: '모두 찾기' }, { t: '고르세요.' }] : [{ t: '중에서' }, { t: goal, c: goal }, { t: '를 구하세요.', g: 1 }])];
  const known = p.num.split('').filter(c => c !== '_').map(Number);
  const S = known.reduce((a, b) => a + b, 0);
  const labels = condLabels(segs);

  function ruleHint(k) {
    const c = COND[k];
    if (['m2', 'm5', 'm10', 'even', 'odd'].includes(k)) {
      if (idx === last) return `${c.label}인지는 일의 자리 숫자만 보면 알 수 있어요. 이 문제에서는 □가 바로 일의 자리예요.`;
      const u = +p.num[last];
      return `${c.label}인지는 일의 자리 숫자만 보면 알 수 있어요. 일의 자리 숫자가 ${iraseo(u)} 이 조건은 □와 상관없이 ${test(k, u) ? '이미 맞아요' : '맞지 않아요'}.`;
    }
    if (k === 'm4') { const tt = show.slice(-2); return `4의 배수인지는 끝의 두 자리 수만 보면 알 수 있어요. 이 문제에서 끝의 두 자리는 ${ieyo(tt)}.`; }
    if (k === 'm3' || k === 'm9') return `각 자리 숫자를 모두 더해 봐요. □를 뺀 숫자의 합은 ${known.join(' + ')} = ${ieyo(S)}. 여기에 □를 더한 수가 ${c.d}의 배수가 되면 돼요.`;
    if (k === 'm6') return `6의 배수는 짝수이면서 3의 배수예요. □를 뺀 숫자의 합은 ${known.join(' + ')} = ${ieyo(S)}. 짝수인지와 합이 3의 배수인지를 모두 확인해요.`;
  }
  const strategy = all
    ? `□에 ${cand[0]}부터 9까지 하나씩 넣어서 연습장에 써 보세요. 조건에 맞는 숫자에 동그라미를 쳐요.`
    : p.q === 'max' ? '□에 9부터 8, 7, … 차례로 넣어 보세요. 처음으로 조건에 맞는 숫자가 답이에요.'
      : `□에 ${cand[0]}부터 차례로 넣어 보세요. 처음으로 조건에 맞는 숫자가 답이에요.`;
  const hints = [
    `답은 □ 안에 들어갈 ${all ? '숫자 모두' : '숫자 하나'}예요. 조건은 ${labels.join(', ')}, 이렇게 ${labels.length}가지예요.`,
    p.conds.map(ruleHint).join(' '),
    strategy,
  ];

  // solution steps
  const order = all ? cand : p.q === 'max' ? cand.slice().reverse() : cand;
  let rows = order;
  if (!all) { const i = order.findIndex(d => valid.includes(d)); rows = order.slice(0, i + 1); }
  const table = `<table class="scan"><thead><tr><th>□</th><th>만든 수</th>${p.conds.map(k => `<th>${COND[k].label}</th>`).join('')}</tr></thead><tbody>${rows.map(d => {
    const n = fill(d), ok = valid.includes(d);
    return `<tr class="${ok ? 'hit' : ''}"><td class="num">${d}</td><td class="num">${show.replace('□', `<b class="put">${d}</b>`)}</td>${p.conds.map(k => { const e = explain(k, n); return `<td>${MARK(e.ok)} ${e.short}</td>`; }).join('')}</tr>`;
  }).join('')}</tbody></table>`;
  const tip = (p.conds.length === 1 && (p.conds[0] === 'm3' || p.conds[0] === 'm9'))
    ? `<p class="tip">팁: □를 뺀 숫자의 합이 ${ieyo(S)}. ${S}에 더해서 ${COND[p.conds[0]].d}의 배수가 되는 숫자만 찾으면 돼요.</p>` : '';
  const concl = all ? `<p>조건에 맞는 숫자는 <b>${ieyo(valid.join(', '))}</b>.</p>`
    : `<p><b>${ans}</b>에서 멈춰요. ${p.q === 'max' ? '큰' : '작은'} 숫자부터 확인했으니 ${eun(ans)} ${goal}예요. 나머지는 확인하지 않아도 돼요.</p>`;
  const answers = all ? valid : [ans];
  const steps = [
    { title: '무엇을 구하나요?', html: `<p>□ 안에 들어갈 <b>숫자 ${all ? '모두' : '하나'}</b>를 구해요.</p><p class="muted">${KW[len]} 자리 수 ${show} 전체를 쓰는 게 아니에요. □에 들어갈 숫자${all ? '를 모두' : '만'} 답해요.</p>` },
    { title: '조건을 확인해요', html: notesHtml([...p.conds.map(k => [COND[k].label, ruleHint(k)]), all ? ['모두 찾기', '들어갈 수 있는 숫자를 빠짐없이 모두 골라요.'] : [goal, `들어갈 수 있는 숫자 중에서 ${p.q === 'max' ? '제일 큰' : '제일 작은'} 숫자 하나를 골라요.`]]) },
    { chalk: rows.map(d => { const n = fill(d), bad = p.conds.find(k => !test(k, n)); return { t: String(n), ok: !bad, note: bad ? `${COND[bad].label} 아님` : '맞음' }; }),
      title: all ? '□에 0부터 9까지 넣어 봐요' : `□에 ${p.q === 'max' ? '큰' : '작은'} 숫자부터 넣어 봐요`, html: `${idx === 0 ? '<p class="muted">맨 앞자리에는 0이 올 수 없어서 1부터 넣어요.</p>' : ''}${table}${tip}${concl}` },
    { title: '답을 확인해요', html: `<p class="answer">답: ${answers.join(', ')}</p><ul class="verify">${answers.map(d => p.conds.map(k => `<li>${verifyLine(k, fill(d))}</li>`).join('')).join('')}</ul>` },
  ];

  function check(v) {
    if (all) {
      const sel = v.slice().sort((a, b) => a - b);
      const wrong = sel.filter(d => !valid.includes(d)), right = sel.filter(d => valid.includes(d)), missing = valid.filter(d => !sel.includes(d));
      const items = [];
      if (right.length) items.push({ ok: true, kind: 'cond', text: `${eun(right.join(', '))} 들어갈 수 있어요. 잘 찾았어요.` });
      wrong.forEach(d => { const n = fill(d); const k = p.conds.find(k => !test(k, n)); items.push({ ok: false, kind: 'cond', text: `□에 ${eul(d)} 넣으면 ${ieyo(n)}. ${explain(k, n).text}` }); });
      if (missing.length) items.push({ ok: false, kind: 'opt', text: `들어갈 수 있는 숫자가 ${missing.length}개 더 있어요. ${cand[0]}부터 9까지 하나씩 넣어 확인해 봐요.` });
      return { ok: !wrong.length && !missing.length, items };
    }
    const d = +v;
    if (idx === 0 && d === 0) return { ok: false, items: [{ ok: false, kind: 'format', text: '맨 앞자리에는 0을 넣을 수 없어요.' }] };
    const n = fill(d), items = [{ ok: true, kind: 'info', text: `□에 ${eul(d)} 넣으면 ${ieyo(n)}.` }];
    p.conds.forEach(k => items.push({ ...explain(k, n), kind: 'cond' }));
    const condOk = p.conds.every(k => test(k, n));
    if (condOk) {
      if (d === ans) items.push({ ok: true, kind: 'opt', text: `${d}보다 ${p.q === 'max' ? '큰' : '작은'} 숫자는 들어갈 수 없어요. 그래서 ${iga(d)} ${goal}예요.` });
      else items.push({ ok: false, kind: 'opt', text: `${d}도 들어갈 수 있어요! 그런데 ${d}보다 ${p.q === 'max' ? '큰' : '작은'} 숫자 중에도 들어갈 수 있는 숫자가 있어요.` });
    }
    return { ok: condOk && d === ans, items };
  }
  return {
    kind: 'A', params: p, segs, display: { type: 'num', text: show },
    ask: makeAsk([`□ 안에 들어갈 숫자 하나`, `□ 안에 들어갈 숫자 모두`, `${KW[len]} 자리 수 전체`], all ? 1 : 0),
    input: all ? { type: 'digits', exclude: idx === 0 ? [0] : [] } : { type: 'number', slots: 1 },
    check, hints, steps, rules: [...new Set(p.conds.map(k => COND[k].rule))],
    answer: all ? valid : String(ans), answerText: all ? valid.join(', ') : String(ans), _valid: valid,
  };
}
function genA(p) {
  const idx = p.num.indexOf('_'), len = p.num.length, base = validA(p);
  for (let t = 0; t < 800; t++) {
    let s = '';
    for (let i = 0; i < len; i++) s += i === idx ? '_' : String(i === 0 ? rnd(1, 9) : rnd(0, 9));
    if (s === p.num) continue;
    const v = validA({ ...p, num: s });
    if (!v.length) continue;
    if (p.q === 'all') { if (v.length > 5 || v.length < Math.min(2, base.length)) continue; }
    else if (base.length >= 2 && v.length < 2) continue;
    return { ...p, num: s };
  }
  return p;
}

// =========================================================
// Search problems (B: conditions, C: cards, D: dice)
// =========================================================
const PRI = ['m10', 'm5', 'even', 'odd', 'm2', 'm4', 'm6', 'm9', 'm3'];
function fmtLen(k) {
  return s => {
    if (s[0] === '0') return { ok: false, kind: 'format', text: '맨 앞자리에는 0이 올 수 없어요.' };
    if (s.length !== k) return { ok: false, kind: 'format', text: `${KW[k]} 자리 수를 답해야 해요.` };
    return { ok: true, kind: 'format', text: `${KW[k]} 자리 수예요.` };
  };
}
function fmtCards(cards) {
  return s => {
    const left = cards.slice();
    for (const ch of s) {
      const x = +ch, i = left.indexOf(x);
      if (i < 0) return { ok: false, kind: 'format', text: cards.includes(x) ? `${x} 카드는 한 장뿐이라서 한 번만 쓸 수 있어요.` : `${eun(x)} 카드에 없는 숫자예요.` };
      left.splice(i, 1);
    }
    return { ok: true, kind: 'format', text: '카드를 한 번씩만 사용했어요.' };
  };
}
function fmtDice(distinct) {
  return s => {
    for (const ch of s) if (+ch < 1 || +ch > 6) return { ok: false, kind: 'format', text: `주사위 눈은 1부터 6까지만 있어요. ${eun(ch)} 나올 수 없어요.` };
    if (distinct) for (const ch of s) if (s.split(ch).length > 2) return { ok: false, kind: 'format', text: `주사위 눈이 모두 달라야 해요. ${iga(ch)} 두 번 나왔어요.` };
    return { ok: true, kind: 'format', text: distinct ? '1부터 6까지의 서로 다른 눈으로 만들었어요.' : '모든 자리가 1부터 6까지의 주사위 눈이에요.' };
  };
}

function makeSearch(p) {
  const valid = p.universe.filter(n => p.conds.every(k => test(k, n)));
  const sorted = valid.slice().sort((a, b) => a - b);
  const isCount = p.q === 'count';
  const ans = p.q === 'max' ? sorted[sorted.length - 1] : p.q === 'min' ? sorted[0] : valid.length;
  const labels = condLabels(p.segs);
  const bigger = p.q === 'max' ? '큰' : '작은';

  const primary = p.conds.length > 1 ? PRI.find(k => p.conds.includes(k)) : null;
  let list = p.universe.slice().sort((a, b) => (p.q === 'max' ? b - a : a - b));
  if (primary) list = list.filter(n => test(primary, n));
  const others = primary ? p.conds.filter(k => k !== primary) : p.conds;
  const vset = new Set(valid);
  let rows;
  if (isCount) rows = list;
  else { const i = list.findIndex(n => vset.has(n)); rows = list.slice(0, i + 1); }
  let shown = rows.map(n => ({ n }));
  if (rows.length > 9) shown = [...rows.slice(0, 5).map(n => ({ n })), { gap: rows.length - 7 }, ...rows.slice(-2).map(n => ({ n }))];
  const table = `<table class="scan"><thead><tr><th>수</th>${others.map(k => `<th>${COND[k].label}</th>`).join('')}<th></th></tr></thead><tbody>${shown.map(r => {
    if (r.gap) return `<tr class="gap"><td colspan="${others.length + 2}">… ${r.gap}개를 더 확인해요 …</td></tr>`;
    const ok = vset.has(r.n);
    return `<tr class="${ok ? 'hit' : ''}"><td class="num">${r.n}</td>${others.map(k => { const e = explain(k, r.n); return `<td>${MARK(e.ok)} ${e.short}</td>`; }).join('')}<td>${ok ? '<b class="hit-tag">조건에 맞음</b>' : ''}</td></tr>`;
  }).join('')}</tbody></table>`;
  const primaryNote = primary ? `<p>먼저 <b>${COND[primary].label}</b>만 골라서 확인하면 빨라요. ${eun(COND[primary].label)} ${RULE_LINE[primary]}</p>` : '';
  const concl = isCount ? `<p>조건에 맞는 수는 <b>${valid.join(', ')}</b>, 모두 <b>${ans}개</b>예요.</p>`
    : `<p>처음으로 모든 조건에 맞는 수는 <b>${ieyo(ans)}</b>. ${bigger} 수부터 확인했으니 이 수가 가장 ${bigger === '큰' ? '커요' : '작아요'}.</p>`;

  const steps = [
    { title: '무엇을 구하나요?', html: p.goalHtml },
    { title: '조건을 정리해요', html: notesHtml(p.notes) },
    { chalk: shown.map(r => { if (r.gap) return { gap: r.gap }; const bad = others.find(k => !test(k, r.n)); return { t: String(r.n), ok: !bad, note: bad ? `${COND[bad].label} 아님` : '맞음' }; }),
      title: '후보를 차례로 확인해요', html: `<p>${p.scanIntro}</p>${primaryNote}${table}${concl}` },
    { title: '답을 확인해요', html: isCount
      ? `<p class="answer">답: ${ans}개</p><ul class="verify">${valid.map(n => `<li>${n}: ${p.conds.map(k => COND[k].label + ' ✓').join(', ')}</li>`).join('')}</ul>`
      : `<p class="answer">답: ${ans}</p><ul class="verify">${p.formats.map(f => `<li>${f(String(ans)).text} ✓</li>`).join('')}${p.conds.map(k => `<li>${verifyLine(k, ans)}</li>`).join('')}<li>${ans}보다 ${bigger} 수 중에는 조건에 맞는 수가 없어요 ✓</li></ul>` },
  ];
  const hints = [
    `답은 ${p.answerShape}예요. 조건은 ${labels.join(', ')}, 이렇게 ${labels.length}가지예요.`,
    p.conds.map(k => `${eun(COND[k].label)} ${RULE_LINE[k]}`).join(' '),
    p.strategy,
  ];
  function check(s) {
    s = String(s);
    if (isCount) {
      const n = +s;
      if (n === ans) return { ok: true, items: [{ ok: true, kind: 'count', text: `조건에 맞는 수는 ${valid.join(', ')}, 모두 ${ans}개예요.` }] };
      return { ok: false, items: [{ ok: false, kind: 'count', text: n < ans ? '조건에 맞는 수가 더 있어요. 빠뜨린 수가 없는지 차례로 다시 써 봐요.' : '센 수 중에 조건에 맞지 않는 수가 있어요. 하나씩 조건을 모두 확인해 봐요.' }] };
    }
    const n = +s, items = p.formats.map(f => f(s));
    p.conds.forEach(k => items.push({ ...explain(k, n), kind: 'cond' }));
    const allOk = items.every(i => i.ok);
    if (allOk) {
      if (n === ans) items.push({ ok: true, kind: 'opt', text: `${n}보다 ${bigger} 수 중에는 조건에 맞는 수가 없어요. 그래서 ${iga(n)} 가장 ${bigger === '큰' ? '커요' : '작아요'}.` });
      else items.push({ ok: false, kind: 'opt', text: `조건은 모두 맞아요! 그런데 ${n}보다 ${bigger} 수 중에도 조건에 맞는 수가 있어요. 더 ${bigger} 수부터 다시 확인해 봐요.` });
    }
    return { ok: allOk && n === ans, items };
  }
  return {
    kind: p.kind, params: p.params, segs: p.segs, display: p.display, ask: p.ask,
    input: isCount ? { type: 'number', slots: 0, max: 2, unit: '개' } : { type: 'number', slots: p.k },
    check, hints, steps, rules: p.rules, answer: String(ans), answerText: isCount ? `${ans}개` : String(ans), _valid: valid,
  };
}

// ---------- B ----------
function makeB(p) {
  const isCount = p.q === 'count';
  const goal = p.q === 'max' ? '가장 큰' : '가장 작은';
  const condNotes = p.conds.map(k => [COND[k].label, RULE_LINE[k]]);
  if (isCount) {
    const [lo, hi] = p.range, rl = `${lo}보다 크고 ${hi}보다 작은 수`;
    const segs = [{ t: rl, c: rl }, { t: '중에서' }, ...condSegs(p.conds), { t: '인 수는', g: 1 }, { t: '모두 몇 개', c: '개수 세기' }, { t: '일까요?', g: 1 }];
    const primary = PRI.find(k => p.conds.includes(k));
    return makeSearch({
      kind: 'B', params: p, conds: p.conds, q: 'count', universe: range(lo + 1, hi - 1), formats: [], segs,
      display: null, k: 0,
      ask: makeAsk(['조건에 맞는 수의 개수', '조건에 맞는 가장 큰 수', '조건에 맞는 수 하나'], 0),
      answerShape: '조건에 맞는 수의 개수',
      goalHtml: '<p>조건에 맞는 수가 <b>몇 개</b>인지 구해요.</p><p class="muted">수를 쓰는 게 아니라 개수를 답해요.</p>',
      notes: [[rl, `${lo + 1}부터 ${hi - 1}까지예요. ${gwa(lo)} ${eun(hi)} 들어가지 않아요.`], ...condNotes, ['개수 세기', '조건에 맞는 수를 모두 찾아서 몇 개인지 세요.']],
      scanIntro: `${lo + 1}부터 ${hi - 1}까지의 수를 차례로 확인해요.`,
      strategy: `${COND[primary].label}만 ${lo + 1}부터 차례로 연습장에 써 보세요. 그중에서 다른 조건도 맞는 수에 동그라미를 치고 세어 봐요.`,
      rules: [...new Set(p.conds.map(k => COND[k].rule))],
    });
  }
  const k = p.k, kl = `${KW[k]} 자리 수`, lo = 10 ** (k - 1), hi = 10 ** k - 1;
  const top = p.q === 'max' ? hi : lo;
  const segs = [...condSegs(p.conds), { t: '인 수 중에서', g: 1 }, { t: goal, c: goal }, { t: kl, c: kl }, { t: '는 무엇일까요?', g: 1 }];
  const primary = PRI.find(x => p.conds.includes(x));
  return makeSearch({
    kind: 'B', params: p, conds: p.conds, q: p.q, universe: range(lo, hi), formats: [fmtLen(k)], segs, display: null, k,
    ask: makeAsk(['두 자리 수', '세 자리 수', '네 자리 수'], k - 2),
    answerShape: `${kl} 하나`,
    goalHtml: `<p>조건에 모두 맞는 <b>${goal} ${kl}</b> 하나를 구해요.</p>`,
    notes: [...condNotes, [goal, `조건에 맞는 수 중에서 제일 ${p.q === 'max' ? '큰' : '작은'} 수 하나를 골라요.`], [kl, `${lo}부터 ${hi}까지의 수예요.`]],
    scanIntro: `${goal} ${eun(kl)} ${ieyo(top)}. 여기서부터 ${p.q === 'max' ? '거꾸로' : '차례로'} 확인해요.`,
    strategy: `${goal} ${eun(kl)} ${ieyo(top)}. ${top}부터 ${p.q === 'max' ? '하나씩 내려가며' : '하나씩 올라가며'} 확인해 보세요. ${COND[primary].label}만 골라서 확인하면 더 빨라요.`,
    rules: [...new Set(p.conds.map(x => COND[x].rule))],
  });
}
const POOL_B = {
  two: [['m2', 'm5'], ['m3', 'even'], ['m3', 'odd'], ['m5', 'odd'], ['m9', 'even'], ['m9', 'odd'], ['m3', 'm5']],
  three: [['m3', 'even'], ['m3', 'odd'], ['m5', 'odd'], ['m5', 'even'], ['m9', 'odd'], ['m9', 'even'], ['m3', 'm5'], ['m2', 'm5']],
  four: [['m4', 'm5'], ['m4', 'm3'], ['m4', 'm9'], ['m6', 'm5'], ['m4', 'm6'], ['m9', 'm5'], ['m6', 'm9']],
  tri: [['m3', 'even', 'm5'], ['m3', 'odd', 'm5'], ['m9', 'even', 'm5'], ['m9', 'odd', 'm5']],
  count: [['m4', 'm6'], ['m3', 'm4'], ['m2', 'm9'], ['m6', 'm9'], ['m4', 'm5'], ['m3', 'm5']],
};
function answerOf(make, p) { try { return make(p).answer; } catch (e) { return null; } }
function genB(p) {
  const orig = answerOf(makeB, p);
  for (let t = 0; t < 400; t++) {
    const conds = pick(POOL_B[p.tier]);
    let q;
    if (p.q === 'count') {
      const lo = rnd(2, 7) * 10; q = { ...p, conds, range: [lo, lo + 30] };
      const m = makeB(q); const c = m._valid.length;
      if (c < 1 || c > 4 || m.answer === orig && lo === p.range[0]) continue;
      return q;
    }
    q = { ...p, conds };
    if (conds.join() === p.conds.join()) continue;
    const m = makeB(q);
    if (!m._valid.length || m.answer === orig) continue;
    return q;
  }
  return p;
}

// ---------- C ----------
function perms(arr, k) {
  const out = new Set(), used = arr.map(() => false), cur = [];
  (function rec() {
    if (cur.length === k) { out.add(cur.join('')); return; }
    for (let i = 0; i < arr.length; i++) { if (used[i]) continue; used[i] = true; cur.push(arr[i]); rec(); cur.pop(); used[i] = false; }
  })();
  return [...out].filter(s => s[0] !== '0').map(Number);
}
function makeC(p) {
  const k = p.k, kl = `${KW[k]} 자리 수`, goal = p.q === 'max' ? '가장 큰' : '가장 작은';
  const segs = [{ t: '다음 숫자 카드를' }, { t: '한 번씩만 사용하여', c: '카드는 한 번씩만' }, { t: '만들 수 있는' }, { t: kl, c: kl }, { t: '중에서' }, ...condSegs(p.conds), { t: '인', g: 1 }, { t: goal, c: goal }, { t: '수를 구하세요.' }];
  const N = p.cards.length;
  const c0 = p.conds[0];
  const condTip = c0 === 'm4' ? '4의 배수는 끝의 두 자리 수가 중요해요. 앞자리는 크게 두고, 끝의 두 자리가 4의 배수가 되게 만들어요.'
    : (c0 === 'm3' || c0 === 'm9') ? `${COND[c0].label}는 고른 카드 숫자의 합이 중요해요. 어떤 카드를 고를지 먼저 생각해요.`
      : c0 === 'm6' ? '6의 배수는 일의 자리가 짝수이고, 고른 카드 숫자의 합이 3의 배수여야 해요.'
        : '일의 자리에 올 수 있는 카드를 먼저 정해요.';
  const lead = p.q === 'max' ? '큰 숫자 카드를 앞자리에 놓을수록 큰 수가 돼요.' : `작은 숫자 카드를 앞자리에 놓을수록 작은 수가 돼요.${p.cards.includes(0) ? ' 단, 0은 맨 앞자리에 올 수 없어요.' : ''}`;
  return makeSearch({
    kind: 'C', params: p, conds: p.conds, q: p.q, universe: perms(p.cards, k), formats: [fmtLen(k), fmtCards(p.cards)], segs,
    display: { type: 'cards', cards: p.cards }, k,
    ask: makeAsk([kl, '카드 한 장의 숫자', '카드에 적힌 숫자의 합'], 0),
    answerShape: `카드로 만든 ${kl} 하나`,
    goalHtml: `<p>카드로 만들 수 있는 수 중에서 조건에 맞는 <b>${goal} ${kl}</b>를 구해요.</p>`,
    notes: [['카드는 한 번씩만', N === k ? `카드 ${N}장을 모두 한 번씩 써요.` : `카드 ${N}장 중에서 ${k}장을 골라 한 번씩만 써요. 같은 카드를 두 번 쓸 수 없어요.`],
      [kl, `${kl}를 만들어요.${p.cards.includes(0) ? ' 0은 맨 앞자리에 올 수 없어요.' : ''}`],
      ...p.conds.map(x => [COND[x].label, RULE_LINE[x]]), [goal, `조건에 맞는 수 중에서 제일 ${p.q === 'max' ? '큰' : '작은'} 수를 골라요.`]],
    scanIntro: `${lead} 만들 수 있는 수를 ${p.q === 'max' ? '큰' : '작은'} 수부터 차례로 확인해요. ${condTip}`,
    strategy: `${lead} ${p.q === 'max' ? '가장 큰' : '가장 작은'} 수부터 만들어 보고, 조건에 맞지 않으면 그다음 수를 만들어 확인해요. ${condTip}`,
    rules: [...new Set([...p.conds.map(x => COND[x].rule), 'rmake'])],
  });
}
function genC(p) {
  const hasZero = p.cards.includes(0), N = p.cards.length;
  const ord = arr => arr.sort((a, b) => (p.q === 'max' ? b - a : a - b));
  const origUni = ord(perms(p.cards, p.k));
  const origTrivial = p.conds.every(k => test(k, origUni[0]));
  for (let t = 0; t < 800; t++) {
    let pool = shuffle(range(1, 9)).slice(0, hasZero ? N - 1 : N);
    if (hasZero) pool.push(0);
    pool = shuffle(pool);
    if (sameSet(pool, p.cards)) continue;
    const q = { ...p, cards: pool };
    const uni = perms(pool, p.k).sort((a, b) => (p.q === 'max' ? b - a : a - b));
    const valid = uni.filter(n => p.conds.every(k => test(k, n)));
    if (!valid.length) continue;
    if (!origTrivial && p.conds.every(k => test(k, uni[0]))) continue; // keep the original's need to scan
    return q;
  }
  return p;
}

// ---------- D ----------
function diceNums(n, distinct) {
  const out = [];
  (function rec(s) {
    if (s.length === n) { out.push(+s); return; }
    for (let d = 1; d <= 6; d++) { if (distinct && s.includes(String(d))) continue; rec(s + d); }
  })('');
  return out;
}
function makeD(p) {
  const n = p.n, k = n, kl = `${KW[k]} 자리 수`, goal = p.q === 'max' ? '가장 큰' : '가장 작은';
  const uni = diceNums(n, p.distinct);
  const top = p.q === 'max' ? Math.max(...uni) : Math.min(...uni);
  const segs = [{ t: `주사위 ${n}개`, c: '주사위 눈은 1~6' }, { t: '를 던져서', g: 1 }, { t: '나오는 눈의 수로' }, { t: '만들 수 있는' }, { t: kl, c: kl }, { t: '중에서' }, ...condSegs(p.conds), { t: '인', g: 1 }, { t: goal, c: goal }, { t: '수를 구하세요.' },
    ...(p.distinct ? [{ t: '단,' }, { t: '주사위 눈은 모두 서로 달라요.', c: '서로 다른 눈' }] : [])];
  return makeSearch({
    kind: 'D', params: p, conds: p.conds, q: p.q, universe: uni, formats: [fmtLen(k), fmtDice(p.distinct)], segs,
    display: { type: 'dice', n, distinct: !!p.distinct }, k,
    ask: makeAsk([kl, '주사위 한 개의 눈', '주사위 눈의 합'], 0),
    answerShape: `주사위 눈으로 만든 ${kl} 하나`,
    goalHtml: `<p>주사위 ${n}개의 눈을 한 자리씩 써서 만든 <b>${kl}</b> 중에서 조건에 맞는 ${goal} 수를 구해요.</p><p class="muted">주사위 눈 하나나 눈의 합을 구하는 게 아니에요.</p>`,
    notes: [['주사위 눈은 1~6', '주사위 한 개에서 나오는 눈은 1, 2, 3, 4, 5, 6이에요. 0, 7, 8, 9는 나올 수 없어요. 주사위 하나가 한 자리를 맡아요.'],
      [kl, `주사위 ${n}개로 ${kl}를 만들어요.`],
      ...(p.distinct ? [['서로 다른 눈', '같은 숫자를 두 번 쓸 수 없어요.']] : []),
      ...p.conds.map(x => [COND[x].label, RULE_LINE[x]]), [goal, `조건에 맞는 수 중에서 제일 ${p.q === 'max' ? '큰' : '작은'} 수를 골라요.`]],
    scanIntro: `주사위 눈으로 만들 수 있는 ${goal} 수는 ${ieyo(top)}. 여기서부터 ${p.q === 'max' ? '거꾸로' : '차례로'} 확인해요.`,
    strategy: `주사위 눈으로 만들 수 있는 ${goal} 수는 ${ieyo(top)}. 여기서부터 ${p.q === 'max' ? '하나씩 내려가며' : '하나씩 올라가며'} 확인해 보세요. 0, 7, 8, 9는 쓸 수 없어요.`,
    rules: [...new Set(p.conds.map(x => COND[x].rule))],
  });
}
const POOL_D = {
  d2: [['m2'], ['m5'], ['m3'], ['m4'], ['m9']],
  d3: [['m2'], ['m5'], ['m3'], ['m4'], ['m9']],
  d3pair: [['odd', 'm3'], ['even', 'm9'], ['even', 'm3'], ['odd', 'm9']],
  d3dist: [['m4'], ['m3'], ['m5'], ['m2'], ['m9']],
  d3six: [['m6'], ['m9'], ['m4'], ['m3']],
};
function genD(p) {
  const orig = answerOf(makeD, p);
  for (let t = 0; t < 400; t++) {
    const q = { ...p, conds: pick(POOL_D[p.tier]), q: pick(['max', 'min']) };
    if (q.conds.join() === p.conds.join() && q.q === p.q) continue;
    const m = makeD(q);
    if (!m._valid.length || m.answer === orig) continue;
    return q;
  }
  return p;
}

// =========================================================
// E. find the rule
// =========================================================
const DIS = {
  lastEven: { text: '일의 자리 숫자가 짝수예요.', pred: n => n % 2 === 0, cex: n => `일의 자리 숫자가 ${iraseo(n % 10)} 짝수가 아니에요` },
  last05: { text: '일의 자리 숫자가 0이나 5예요.', pred: n => n % 5 === 0, cex: n => `일의 자리 숫자가 ${ieyo(n % 10)}` },
  last0: { text: '일의 자리 숫자가 0이에요.', pred: n => n % 10 === 0, cex: n => `일의 자리 숫자가 ${ieyo(n % 10)}` },
  last2m4: { text: '끝의 두 자리 수가 00이거나 4의 배수예요.', pred: n => (n % 100) % 4 === 0, cex: n => `끝의 두 자리 수 ${eun(pad2(n))} 4의 배수가 아니에요` },
  sum3: { text: '각 자리 숫자를 모두 더하면 3의 배수예요.', pred: n => dsum(n) % 3 === 0, cex: n => `각 자리 숫자를 더한 ${eun(dsum(n))} 3의 배수가 아니에요` },
  sum9: { text: '각 자리 숫자를 모두 더하면 9의 배수예요.', pred: n => dsum(n) % 9 === 0, cex: n => `각 자리 숫자를 더한 ${eun(dsum(n))} 9의 배수가 아니에요` },
  tensEven: { text: '십의 자리 숫자가 짝수예요.', pred: n => Math.floor(n / 10) % 2 === 0, cex: n => `십의 자리 숫자가 ${iraseo(Math.floor(n / 10) % 10)} 짝수가 아니에요` },
  sumEven: { text: '각 자리 숫자를 모두 더하면 짝수예요.', pred: n => dsum(n) % 2 === 0, cex: n => `각 자리 숫자를 더한 ${eun(dsum(n))} 짝수가 아니에요` },
  allTwo: { text: '모두 두 자리 수예요.', pred: n => n >= 10 && n < 100, cex: n => `${eun(n)} ${KW[String(n).length]} 자리 수예요` },
  allOdd: { text: '모두 홀수예요.', pred: n => n % 2 === 1, cex: n => `${eun(n)} 짝수예요` },
  last369: { text: '일의 자리 숫자가 0, 3, 6, 9 중 하나예요.', pred: n => (n % 10) % 3 === 0, cex: n => `일의 자리 숫자가 ${ieyo(n % 10)}` },
  last09: { text: '일의 자리 숫자가 0이나 9예요.', pred: n => n % 10 === 0 || n % 10 === 9, cex: n => `일의 자리 숫자가 ${ieyo(n % 10)}` },
  last048: { text: '일의 자리 숫자가 0, 4, 8 중 하나예요.', pred: n => (n % 10) % 4 === 0, cex: n => `일의 자리 숫자가 ${ieyo(n % 10)}` },
  firstSmall: { text: '맨 앞자리 숫자가 5보다 작아요.', pred: n => +String(n)[0] < 5, cex: n => `맨 앞자리 숫자가 ${ieyo(String(n)[0])}` },
};
const ECORRECT = { 2: 'lastEven', 5: 'last05', 10: 'last0', 3: 'sum3', 9: 'sum9', 4: 'last2m4' };
const EPREF = {
  2: ['tensEven', 'sumEven', 'allTwo', 'last05', 'firstSmall'],
  5: ['lastEven', 'last0', 'sum3', 'tensEven', 'allOdd'],
  10: ['sum3', 'tensEven', 'allTwo', 'firstSmall', 'sumEven'],
  3: ['last369', 'lastEven', 'sumEven', 'tensEven', 'allTwo'],
  9: ['last09', 'lastEven', 'tensEven', 'allTwo', 'sumEven'],
  4: ['last048', 'sum3', 'tensEven', 'allTwo', 'sumEven'],
};
const eligibleE = (d, nums) => EPREF[d].filter(k => nums.some(n => !DIS[k].pred(n)));

function makeEPattern(p) {
  const d = p.d, ck = ECORRECT[d], label = `${d}의 배수`;
  const opts = shuffle([ck, ...eligibleE(d, p.nums).slice(0, 3)]);
  const segs = [{ t: '다음 수들은' }, { t: '모두' }, { t: label, c: label, r: COND['m' + d].rule }, { t: '예요.', g: 1 }, { t: '모든 수에 똑같이 맞는', c: '모든 수에 맞아야 해요' }, { t: '공통점을' }, { t: '고르세요.' }];
  const rowFor = k => {
    const bad = p.nums.find(n => !DIS[k].pred(n));
    return `<tr class="${bad === undefined ? 'hit' : ''}"><td>${DIS[k].text}</td><td>${bad === undefined ? `${MARK(true)} 모든 수에 맞아요` : `${MARK(false)} ${eun(bad)} ${DIS[k].cex(bad)}`}</td></tr>`;
  };
  const facts = d === 4 ? n => `끝 두 자리 ${n >= 100 ? pad2(n) : n}` : (d === 3 || d === 9) ? n => `${digitsOf(n).join('+')}=${dsum(n)}` : n => `일의 자리 ${n % 10}`;
  const steps = [
    { title: '무엇을 구하나요?', html: `<p>모든 수에 <b>똑같이 맞는 설명 하나</b>를 골라요.</p><p class="muted">몇 개의 수에만 맞는 설명은 공통점이 아니에요.</p>` },
    { title: '수를 살펴봐요', html: `<table class="scan"><thead><tr><th>수</th><th>살펴볼 것</th></tr></thead><tbody>${p.nums.map(n => `<tr><td class="num">${n}</td><td>${facts(n)}</td></tr>`).join('')}</tbody></table>` },
    { title: '설명을 하나씩 대어 봐요', html: `<p>설명 하나를 모든 수에 대어 봐요. 맞지 않는 수가 하나라도 있으면 지워요.</p><table class="scan"><tbody>${opts.map(rowFor).join('')}</tbody></table>` },
    { title: '답을 확인해요', html: `<p class="answer">답: ${DIS[ck].text}</p><p>${eun(label)} ${RULE_LINE['m' + d]} 왜 그런지는 규칙 노트에서 볼 수 있어요.</p>` },
  ];
  function check(i) {
    const k = opts[i];
    if (k === ck) return { ok: true, items: [{ ok: true, kind: 'choice', text: `모든 수가 '${DIS[k].text.replace(/\.$/, '')}'에 맞아요.` }] };
    const fit = p.nums.filter(n => DIS[k].pred(n)), bad = p.nums.find(n => !DIS[k].pred(n));
    const items = [];
    if (fit.length) items.push({ ok: true, kind: 'choice', text: `${p.nums.length}개 중 ${fit.length}개는 이 설명에 맞아요.` });
    items.push({ ok: false, kind: 'choice', text: `하지만 ${eun(bad)} ${label}인데 ${DIS[k].cex(bad)}. 그래서 이 설명은 모든 수의 공통점이 아니에요.` });
    return { ok: false, items };
  }
  return {
    kind: 'E', params: p, segs, display: { type: 'nums', nums: p.nums },
    ask: makeAsk(['모든 수에 맞는 설명 하나', `가장 큰 ${label}`, `${label} 하나 더 쓰기`], 0),
    input: { type: 'choice', options: opts.map(k => DIS[k].text) },
    check, steps, rules: [COND['m' + d].rule],
    hints: ['설명 하나를 골라 모든 수에 대어 보세요. 맞지 않는 수가 하나라도 있으면 공통점이 아니에요.',
      '각 수의 일의 자리 숫자를 연습장에 써 보세요. 그다음 각 자리 숫자를 더한 값도 써 보세요.',
      `${label}의 규칙을 규칙 노트에서 찾아보세요.`],
    answer: opts.indexOf(ck), answerText: DIS[ck].text,
  };
}
function genEPattern(p) {
  const d = p.d;
  for (let t = 0; t < 400; t++) {
    const set = new Set();
    for (const len of shuffle([2, 2, 3, 3, pick([3, 4])])) {
      const lo = 10 ** (len - 1), hi = 10 ** len - 1;
      set.add(d * rnd(Math.ceil(lo / d), Math.floor(hi / d)));
    }
    const nums = [...set];
    if (nums.length < 5 || eligibleE(d, nums).length < 3) continue;
    return { ...p, nums };
  }
  return p;
}

function makeEPick(p) {
  const d = p.d, k = 'm' + d, label = `${d}의 배수`, isMode = p.mode === 'is';
  const target = p.nums.find(n => (isMode ? test(k, n) : !test(k, n)));
  const segs = isMode
    ? [{ t: '다음 중' }, { t: label, c: label, r: COND[k].rule }, { t: '인 것을', g: 1 }, { t: '하나 고르세요.' }]
    : [{ t: '다음 중' }, { t: label, c: label, r: COND[k].rule }, { t: '가', g: 1 }, { t: '아닌 것', c: '아닌 것' }, { t: '을', g: 1 }, { t: '고르세요.' }];
  const steps = [
    { title: '무엇을 구하나요?', html: `<p>보기의 수 중에서 <b>${label}${isMode ? '인' : '가 아닌'} 수 하나</b>를 골라요.</p>${isMode ? '' : '<p class="muted">"아닌 것"을 찾는 문제예요. 거꾸로 읽지 않게 조심해요.</p>'}` },
    { title: '규칙을 떠올려요', html: notesHtml([[label, RULE_LINE[k]]]) },
    { chalk: p.nums.map(n => ({ t: String(n), ok: test(k, n), note: test(k, n) ? `${label}` : `${label} 아님` })),
      title: '보기를 하나씩 확인해요', html: `<table class="scan"><thead><tr><th>수</th><th>${label}</th></tr></thead><tbody>${p.nums.map(n => { const e = explain(k, n); return `<tr class="${n === target ? 'hit' : ''}"><td class="num">${n}</td><td>${MARK(e.ok)} ${e.short}</td></tr>`; }).join('')}</tbody></table>` },
    { title: '답을 확인해요', html: `<p class="answer">답: ${target}</p><ul class="verify"><li>${divText(target, d)}</li><li>${explain(k, target).text}</li></ul>` },
  ];
  function check(i) {
    const n = p.nums[i], e = explain(k, n);
    if (n === target) return { ok: true, items: [{ ok: true, kind: 'cond', text: `${n}: ${e.text}` }] };
    return { ok: false, items: [{ ok: false, kind: 'cond', text: isMode ? `${n}: ${e.text}` : `${n}: ${e.text} 우리는 ${label}가 아닌 수를 찾고 있어요.` }] };
  }
  return {
    kind: 'E', params: p, segs, display: null,
    ask: makeAsk(['보기 중 수 하나', '보기의 수를 모두 더한 값', '나눗셈의 몫'], 0),
    input: { type: 'choice', options: p.nums.map(String), big: true },
    check, steps, rules: [COND[k].rule],
    hints: [isMode ? `${label}인 수는 보기 중에 하나뿐이에요.` : '"아닌 것"을 찾는 문제예요. 조건을 거꾸로 읽지 않게 조심해요.',
      `${eun(label)} ${RULE_LINE[k]}`, '보기의 수를 하나씩 연습장에 쓰고 ✓, ✗ 표시를 해 보세요.'],
    answer: p.nums.indexOf(target), answerText: String(target),
  };
}
function genEPick(p) {
  const d = p.d, k = 'm' + d, len = String(p.nums[0]).length, lo = 10 ** (len - 1), hi = 10 ** len - 1;
  const mult = () => d * rnd(Math.ceil(lo / d), Math.floor(hi / d));
  const non = (pred = () => true) => { for (let t = 0; t < 500; t++) { const n = rnd(lo, hi); if (!test(k, n) && pred(n)) return n; } return lo + 1; };
  for (let t = 0; t < 300; t++) {
    let nums;
    if (p.mode === 'is') {
      let decoys;
      if (d === 4) decoys = [non(n => n % 2 === 0), non(n => n % 2 === 0), non()];
      else if (d === 9) decoys = [non(n => n % 3 === 0), non(n => n % 3 === 0), non()];
      else if (d === 6) decoys = [non(n => n % 2 === 0), non(n => n % 3 === 0), non()];
      else decoys = [non(), non(), non()];
      nums = shuffle([mult(), ...decoys]);
    } else nums = shuffle([non(), mult(), mult(), mult()]);
    if (new Set(nums).size !== 4) continue;
    const cnt = nums.filter(n => test(k, n)).length;
    if (p.mode === 'is' ? cnt !== 1 : cnt !== 3) continue;
    if (sameSet(nums, p.nums)) continue;
    return { ...p, nums };
  }
  return p;
}

// =========================================================
// The 50 problems
// =========================================================
const UNITS = [
  { id: 'A', title: '□ 안의 숫자 찾기', desc: '배수 규칙으로 빈칸에 들어갈 숫자를 찾아요.' },
  { id: 'B', title: '조건이 두 개인 수', desc: '조건을 하나도 빠뜨리지 않고 확인해요.' },
  { id: 'C', title: '숫자 카드로 만들기', desc: '만들 수 있는 수를 차례로 확인해요.' },
  { id: 'D', title: '주사위로 만들기', desc: '주사위 눈은 1부터 6까지예요.' },
  { id: 'E', title: '규칙 찾기', desc: '여러 수의 공통점을 찾아요.' },
];
const def = (unit, no, make, gen, p) => ({ id: unit + no, unit, no, p, make: () => make(p), twin: () => make(gen(p)) });
const DEFS = [
  def('A', 1, makeA, genA, { num: '34_', conds: ['m2'], q: 'max' }),
  def('A', 2, makeA, genA, { num: '47_', conds: ['m5'], q: 'all' }),
  def('A', 3, makeA, genA, { num: '12_', conds: ['m3'], q: 'min' }),
  def('A', 4, makeA, genA, { num: '25_', conds: ['m3'], q: 'all' }),
  def('A', 5, makeA, genA, { num: '135_', conds: ['m4'], q: 'max' }),
  def('A', 6, makeA, genA, { num: '72_', conds: ['m4'], q: 'all' }),
  def('A', 7, makeA, genA, { num: '4_6', conds: ['m9'], q: 'max' }),
  def('A', 8, makeA, genA, { num: '52_', conds: ['m6'], q: 'all' }),
  def('A', 9, makeA, genA, { num: '_52', conds: ['m3'], q: 'max' }),
  def('A', 10, makeA, genA, { num: '2_5', conds: ['m5', 'm3'], q: 'all' }),
  def('B', 1, makeB, genB, { conds: ['m2', 'm5'], k: 2, q: 'max', tier: 'two' }),
  def('B', 2, makeB, genB, { conds: ['m3', 'even'], k: 2, q: 'max', tier: 'two' }),
  def('B', 3, makeB, genB, { conds: ['m5', 'odd'], k: 3, q: 'min', tier: 'three' }),
  def('B', 4, makeB, genB, { conds: ['m3', 'even'], k: 3, q: 'max', tier: 'three' }),
  def('B', 5, makeB, genB, { conds: ['m4', 'm5'], k: 3, q: 'max', tier: 'four' }),
  def('B', 6, makeB, genB, { conds: ['m9', 'odd'], k: 3, q: 'min', tier: 'three' }),
  def('B', 7, makeB, genB, { conds: ['m3', 'm5'], k: 3, q: 'max', tier: 'three' }),
  def('B', 8, makeB, genB, { conds: ['m4', 'm3'], k: 3, q: 'min', tier: 'four' }),
  def('B', 9, makeB, genB, { conds: ['m4', 'm6'], range: [50, 80], q: 'count', tier: 'count' }),
  def('B', 10, makeB, genB, { conds: ['m3', 'even', 'm5'], k: 3, q: 'min', tier: 'tri' }),
  def('C', 1, makeC, genC, { cards: [3, 8, 5], k: 3, conds: ['m2'], q: 'max' }),
  def('C', 2, makeC, genC, { cards: [4, 1, 0], k: 3, conds: ['m5'], q: 'max' }),
  def('C', 3, makeC, genC, { cards: [2, 7, 6], k: 3, conds: ['m2'], q: 'min' }),
  def('C', 4, makeC, genC, { cards: [1, 3, 5, 4], k: 3, conds: ['m5'], q: 'max' }),
  def('C', 5, makeC, genC, { cards: [3, 6, 4], k: 3, conds: ['m4'], q: 'max' }),
  def('C', 6, makeC, genC, { cards: [1, 2, 4, 6], k: 3, conds: ['m3'], q: 'min' }),
  def('C', 7, makeC, genC, { cards: [1, 0, 2, 5, 7], k: 4, conds: ['m4'], q: 'max' }),
  def('C', 8, makeC, genC, { cards: [0, 3, 6, 8], k: 4, conds: ['m4'], q: 'min' }),
  def('C', 9, makeC, genC, { cards: [4, 9, 2, 7], k: 3, conds: ['m3'], q: 'max' }),
  def('C', 10, makeC, genC, { cards: [1, 3, 5, 6, 8], k: 3, conds: ['m6'], q: 'max' }),
  def('D', 1, makeD, genD, { n: 2, conds: ['m2'], q: 'max', tier: 'd2' }),
  def('D', 2, makeD, genD, { n: 2, conds: ['m5'], q: 'max', tier: 'd2' }),
  def('D', 3, makeD, genD, { n: 2, conds: ['m3'], q: 'min', tier: 'd2' }),
  def('D', 4, makeD, genD, { n: 3, conds: ['m5'], q: 'max', tier: 'd3' }),
  def('D', 5, makeD, genD, { n: 3, conds: ['m5'], q: 'min', tier: 'd3' }),
  def('D', 6, makeD, genD, { n: 3, conds: ['m4'], q: 'max', tier: 'd3' }),
  def('D', 7, makeD, genD, { n: 3, conds: ['m9'], q: 'min', tier: 'd3' }),
  def('D', 8, makeD, genD, { n: 3, conds: ['odd', 'm3'], q: 'max', tier: 'd3pair' }),
  def('D', 9, makeD, genD, { n: 3, distinct: true, conds: ['m4'], q: 'max', tier: 'd3dist' }),
  def('D', 10, makeD, genD, { n: 3, conds: ['m6'], q: 'min', tier: 'd3six' }),
  def('E', 1, makeEPattern, genEPattern, { d: 2, nums: [14, 36, 58, 120, 72] }),
  def('E', 2, makeEPattern, genEPattern, { d: 5, nums: [25, 40, 115, 60, 235] }),
  def('E', 3, makeEPattern, genEPattern, { d: 10, nums: [30, 150, 70, 1000, 260] }),
  def('E', 4, makeEPattern, genEPattern, { d: 3, nums: [12, 51, 213, 111, 402] }),
  def('E', 5, makeEPattern, genEPattern, { d: 9, nums: [18, 81, 243, 405, 999] }),
  def('E', 6, makeEPattern, genEPattern, { d: 4, nums: [312, 516, 1024, 728, 900] }),
  def('E', 7, makeEPick, genEPick, { d: 3, mode: 'not', nums: [123, 456, 512, 711] }),
  def('E', 8, makeEPick, genEPick, { d: 4, mode: 'is', nums: [314, 526, 732, 950] }),
  def('E', 9, makeEPick, genEPick, { d: 9, mode: 'is', nums: [1234, 3456, 2345, 4567] }),
  def('E', 10, makeEPick, genEPick, { d: 6, mode: 'is', nums: [314, 522, 435, 742] }),
];

root.Engine = { UNITS, DEFS, COND, RULE_LINE, explain, test, dsum, divText, josa: { eun, iga, eul, ieyo, iraseo } };
})(typeof window !== 'undefined' ? window : globalThis);
