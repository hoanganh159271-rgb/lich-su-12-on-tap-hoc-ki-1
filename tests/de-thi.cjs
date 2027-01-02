'use strict';
// Chạy bằng node tests/de-thi.cjs. Không cần cài thêm thư viện.
const assert = require('node:assert/strict');
global.window = {};
for (let i = 1; i <= 3; i++) require('../exams-' + i + '.js');
const api = require('../de-thi.js');

const exams = window.EXAM_SETS;
assert.equal(exams.length, 30, 'Phải đủ 30 đề');
assert.deepEqual(exams.map(e => e.code), Array.from({ length: 30 }, (_, i) => String(101 + i)));

const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim();
const p1Seen = new Map();
const p2Seen = new Map();
const starred = [];
const missing = [];
const noted = [];
let p1Total = 0;
let p2StmtTotal = 0;
let explCount = 0;

for (const e of exams) {
  assert.equal(e.duration, 45);
  assert.equal(e.part1.length, 24, e.code);
  assert.equal(e.part2.length, 4, e.code);
  assert.equal(e.passages.length, 1, e.code);
  const cl = e.passages[0];
  assert.equal(cl.to - cl.from, 2, e.code);
  assert.ok(cl.text.length > 50 && cl.source.length > 10, e.code);

  for (const q of e.part1) {
    assert.ok(q.prompt.trim().length > 0 && !/-\n/.test(q.prompt));
    assert.equal(q.options.length, 4);
    assert.ok(q.options.every(o => o.trim().length > 0 && !/-\n/.test(o)));
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3);
    assert.equal(q.passageId === 'c1', q.num >= cl.from && q.num <= cl.to);
    if (q.starred) starred.push(`${e.code}-Q${q.num}`);
    if (q.missingContext) missing.push(`${e.code}-Q${q.num}`);
    if (q.note) noted.push(`${e.code}-Q${q.num}`);
    if (q.explanation) explCount++;
    const pk = norm(q.prompt);
    const ans = norm(q.options[q.answer]);
    if (p1Seen.has(pk)) assert.equal(p1Seen.get(pk), ans, `Xung đột P1 tại ${e.code}-Q${q.num}`);
    p1Seen.set(pk, ans);
    p1Total++;
  }

  for (const q of e.part2) {
    assert.ok(q.passage.trim().length > 50 && q.source.trim().length > 10);
    assert.equal(q.statements.map(s => s.key).join(''), 'abcd');
    for (const s of q.statements) {
      assert.ok(s.text.trim().length > 5 && !/-\n/.test(s.text));
      assert.equal(typeof s.answer, 'boolean');
      p2StmtTotal++;
    }
    const sk = norm(q.statements.map(s => s.text).join('|'));
    const av = q.statements.map(s => s.answer ? 1 : 0).join('');
    if (p2Seen.has(sk)) assert.equal(p2Seen.get(sk), av, `Xung đột P2 tại ${e.code}-Q${q.num}`);
    p2Seen.set(sk, av);
  }
}

assert.equal(p1Total, 720);
assert.equal(p2StmtTotal, 480);
assert.deepEqual(starred.sort(), ['102-Q5', '105-Q7', '108-Q4', '109-Q24', '111-Q22', '118-Q10', '121-Q16', '121-Q24', '122-Q2', '125-Q3', '125-Q6', '125-Q22'].sort());
assert.deepEqual(missing.sort(), ['105-Q7', '108-Q4', '109-Q24', '118-Q10', '121-Q24', '122-Q2', '125-Q3', '125-Q6', '125-Q22'].sort());
assert.deepEqual(noted.sort(), [...starred, '109-Q19', '119-Q7'].sort());

// Kiểm tra thang điểm lũy tiến GDPT 2018: 0 -> 0 | 1 -> 0,10 | 2 -> 0,25 | 3 -> 0,50 | 4 -> 1,00
const sample = exams[0];
const fullP1 = Object.fromEntries(sample.part1.map(q => [q.num, q.answer]));
const fullP2 = Object.fromEntries(sample.part2.map(q => [q.num, Object.fromEntries(q.statements.map(s => [s.key, s.answer]))]));
assert.equal(api.scoreExam(sample, { p1: fullP1, p2: fullP2 }).total, 10);
assert.equal(api.scoreExam(sample, { p1: {}, p2: {} }).total, 0);
const partialP2 = {};
sample.part2.forEach((q, qi) => {
  const hitsWanted = qi + 1; // 1, 2, 3, 4
  partialP2[q.num] = Object.fromEntries(q.statements.map((s, si) => [s.key, si < hitsWanted ? s.answer : !s.answer]));
});
const partRes = api.scoreExam(sample, { p1: {}, p2: partialP2 });
assert.deepEqual(
  sample.part2.map(q => partRes.p2Details[q.num].pts),
  [0.1, 0.25, 0.5, 1.0]
);
assert.equal(partRes.p2Score, 1.85);
assert.equal(partRes.total, 1.85);

// Kiểm tra định danh số đề 1–30 và tương thích ngược mã cũ 101–130
assert.equal(api.getExamByCode('1').number, 1);
assert.equal(api.getExamByCode('30').number, 30);
assert.equal(api.getExamByCode('101').number, 1);
assert.equal(api.getExamByCode('130').number, 30);
const entry = api.entryCard();
assert.ok(entry.includes('Đề số 1 – 30'), 'entryCard phải hiển thị Đề số 1 – 30');
assert.ok(!/Mã đề|101/.test(entry), 'entryCard không được chứa Mã đề hay 101');

console.log(`Đã kiểm tra 30 đề (${p1Total} câu Phần I, ${p2StmtTotal} ý Đ/S, ${explCount} lời giải, ${starred.length} câu lưu ý *) và thang điểm GDPT 2018.`);
