'use strict';
// Chạy bằng node tests/trong-tam.cjs. Không cần cài thêm thư viện.
const assert = require('node:assert/strict');
global.window = {};
for (const id of [1, 2, 3]) require('../topic' + id + '.js');
const bank = require('../study.js')(window.QUIZ_TOPICS);
const exam = require('../exam.js')(bank);
const guide = require('../trong-tam.js');

assert.equal(guide.SECTIONS.length, 10, 'Phải đủ 10 mục (Bài 1–9 + Phần 4)');
assert.deepEqual(
  guide.SECTIONS.map(s => s.id),
  ['bai-1', 'bai-2', 'bai-3', 'bai-4', 'bai-5', 'bai-6', 'bai-7', 'bai-8', 'bai-9', 'phan-4']
);

const byId = Object.fromEntries(guide.SECTIONS.map(s => [s.id, s]));
const countRows = id => byId[id].blocks.filter(b => b.type === 'table').map(t => t.rows.length);

// Kiểm tra số hàng các bảng cốt lõi khớp đầy đủ 11 trang PDF
assert.deepEqual(countRows('bai-1'), [1], 'LHQ bảng 3 cột (1 hàng 3 cột)');
assert.equal(byId['bai-1'].blocks.find(b => b.type === 'table').headers.length, 3);
assert.deepEqual(countRows('bai-4'), [4], 'ASEAN 4 giai đoạn');
assert.deepEqual(countRows('bai-5'), [3], '3 trụ cột Cộng đồng ASEAN');
assert.deepEqual(countRows('bai-7'), [6], 'Kháng chiến chống Pháp 6 thắng lợi/mốc');
assert.deepEqual(countRows('bai-8'), [5, 3], 'Chống Mỹ 5 giai đoạn + Tổng kết 3 dòng');
assert.deepEqual(countRows('phan-4'), [7, 3], 'Ma trận bẫy 7 cặp + Mặt trận sau 1975 3 dòng');

// Kiểm tra các mốc lịch sử trọng yếu có mặt đầy đủ
const allText = JSON.stringify(guide.SECTIONS);
const mustHave = [
  '12/6/1941', '1/1/1942', '28/11–1/12/1943', '4–11/2/1945', '25/4–26/6/1945', '24/10/1945',
  '20/9/1977', 'Chương trình nghị sự 2030', 'Tuyên ngôn 1960',
  'Tơ-ru-man', 'NATO (1949)', 'Vác-sa-va (1955)', '12/1989', 'cách mạng Trung Quốc 1949',
  'G20-1999', '2010',
  'ASA (1961', 'MAPHILINDO (1963', '8/8/1967', '31/12/2015', '22/11/2015', 'Tuyên bố Hà Nội',
  '13/8/1945', '18/8/1945', '2/9/1945', '23/9/1945', '19/12/1946',
  '7/5/1954', '16.200 địch', '27/1/1973', '30/4/1975', 'Châu Đốc',
  '7/1/1979', '17/2/1979', 'Vị Xuyên', 'Gạc Ma', 'UNCLOS 1982', 'DOC (2002)', 'Hải Dương-981',
  'Nghị quyết 15', 'Nghị quyết 21'
];
for (const m of mustHave) {
  assert.ok(allText.includes(m), `Thiếu mốc/từ khóa cốt lõi: ${m}`);
}

// Kiểm tra mọi practiceHref đều hợp lệ với exam.js hoặc #de-thi
const validExamCodes = new Set(exam.scopes.map(s => '#gioi-han/' + s.code));
for (const s of guide.SECTIONS) {
  assert.ok(validExamCodes.has(s.practiceHref) || s.practiceHref === '#de-thi', `Liên kết luyện không hợp lệ: ${s.practiceHref}`);
}

// Kiểm tra entryCard
const card = guide.entryCard();
assert.ok(card.includes('#trong-tam'), 'entryCard phải trỏ tới #trong-tam');
assert.ok(card.includes('80/20'), 'entryCard phải nêu rõ 80/20');

console.log(`Đã kiểm tra ${guide.SECTIONS.length} mục trọng tâm 80/20, đủ 8 bảng tổng hợp và ${mustHave.length} mốc cốt lõi.`);
