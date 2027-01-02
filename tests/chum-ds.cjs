'use strict';
// Chạy bằng node tests/chum-ds.cjs. Không cần cài thêm thư viện.
const assert = require('node:assert/strict');
global.window = {};
for (const i of [1, 2, 3]) require('../topic' + i + '.js');
for (const i of [1, 2, 3]) require('../exams-' + i + '.js');
const api = require('../chum-ds.js');

const bank = api.buildBank(true);
const clusters = bank.filter(x => x.type === 'cluster');
const tfs = bank.filter(x => x.type === 'tf');

// Không trùng ID, bài hợp lệ 1..9
assert.equal(new Set(bank.map(x => x.id)).size, bank.length, 'Không được trùng ID');
assert.ok(bank.every(x => Number.isInteger(x.lesson) && x.lesson >= 1 && x.lesson <= 9), 'Mọi mục phải có lesson 1..9');

assert.equal(clusters.length, 7, 'Phải đủ 7 cụm câu hỏi chùm khử trùng');
assert.equal(tfs.length, 69, 'Phải đủ 69 câu Đúng/Sai khử trùng');
assert.equal(bank.length, 76);

const count = (lesson, type) => bank.filter(x => x.lesson === lesson && (!type || x.type === type)).length;

// Kiểm tra chính xác phân bổ 4 bài trọng tâm (4, 6, 8, 9)
assert.equal(count(4, 'cluster'), 1);
assert.equal(count(4, 'tf'), 13);
assert.equal(count(6, 'cluster'), 1);
assert.equal(count(6, 'tf'), 12);
assert.equal(count(8, 'cluster'), 1);
assert.equal(count(8, 'tf'), 10);
assert.equal(count(9, 'cluster'), 1);
assert.equal(count(9, 'tf'), 0);

const focus = api.filterItems('focus', 'all', 'all');
const other = api.filterItems('khac', 'all', 'all');
assert.equal(focus.length, 39, '4 bài trọng tâm phải có 39 mục');
assert.equal(focus.filter(x => x.type === 'cluster').length, 4);
assert.equal(focus.filter(x => x.type === 'tf').length, 35);
assert.equal(other.length, 37, 'Nhóm bài khác phải có 37 mục');
assert.equal(other.filter(x => x.type === 'cluster').length, 3);
assert.equal(other.filter(x => x.type === 'tf').length, 34);

// Kiểm tra chấm điểm chùm (0..3) và Đúng/Sai (thang GDPT 2018)
const sampleCl = clusters[0];
const fullCl = Object.fromEntries(sampleCl.questions.map(q => [q.num, q.answer]));
assert.deepEqual(api.scoreCluster(sampleCl, fullCl), { hits: 3, total: 3, perfect: true });
assert.deepEqual(api.scoreCluster(sampleCl, {}), { hits: 0, total: 3, perfect: false });

const sampleTf = tfs[0];
for (let k = 0; k <= 4; k++) {
  const picks = Object.fromEntries(sampleTf.statements.map((s, i) => [s.key, i < k ? s.answer : !s.answer]));
  assert.equal(api.scoreTF(sampleTf, picks).pts, [0, 0.1, 0.25, 0.5, 1.0][k]);
  assert.equal(api.scoreTF(sampleTf, picks).perfect, k === 4);
}

// Kiểm tra entryCard
const card = api.entryCard();
assert.ok(card.includes('#chum-ds'), 'entryCard phải trỏ tới #chum-ds');
assert.ok(card.includes('Bài 4, 6, 8, 9'), 'entryCard phải nêu rõ Bài 4, 6, 8, 9');

console.log('Đã kiểm tra 7 chùm + 69 câu Đ/S khử trùng (4 bài trọng tâm 4,6,8,9: 4 chùm + 35 Đ/S = 39 mục; bài khác: 37 mục) và thang điểm GDPT 2018.');
