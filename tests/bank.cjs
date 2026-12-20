// Chạy bằng node tests/bank.cjs. Không cần cài thêm thư viện.
const assert = require('node:assert/strict');
global.window = {};
for (let id of [1,2,3]) require('../topic'+id+'.js');
const topics = window.QUIZ_TOPICS;
assert.deepEqual(topics.map(t=>[t.id, t.questions.length]),[[1,186],[2,188],[3,395]]);
const [world,asean,vietnam] = topics.map(t=>t.questions);
const bank = [...world,...asean,...vietnam];
const validText = value=>typeof value==='string' && value.trim().length>0;
const seen = new Map();
for (const q of bank) {
  const label = q.section+' / '+q.number;
  assert.ok([q.section,q.prompt,q.explanation,q.recap].every(validText),label);
  assert.ok(q.keywords.length>0 && q.keywords.every(validText),label);
  assert.equal(q.options.length, q===world.at(-2) ? 3 : 4,label);
  assert.ok(q.options.every(validText),label);
  const accepted = q.accepted || [q.answer];
  assert.ok(accepted.includes(q.answer) && accepted.every(i=>Number.isInteger(i) && q.options[i]),label);
  if (q.passage) assert.ok(validText(q.passage),label);
  if (q.source) assert.ok(validText(q.source[0]) && new URL(q.source[1]).protocol==='https:',label);
  // Cùng câu dẫn và cùng lựa chọn thì đáp án phải trùng nội dung, kể cả khi đảo thứ tự.
  const id = JSON.stringify([q.prompt,q.passage||'',q.options.slice().sort()]);
  const correct = accepted.map(i=>q.options[i]).sort();
  if (seen.has(id)) assert.deepEqual(seen.get(id),correct,label);
  seen.set(id,correct);
}
assert.equal(bank.filter(q=>q.passage).length,40);
assert.equal(asean.filter(q=>q.accepted).length,6);
assert.equal(world.at(-9).number,199);
assert.equal(world.at(-9).answer,3);
assert.equal(world.at(-2).number,206);
const range = (start,end)=>Array.from({length:end-start+1},(_,k)=>k+start);
// Chuỗi đáp án được lưu theo vị trí của bản đề, kể cả khi số câu bị nhảy.
const blocks = [
  [world.slice(178), range(200,207), undefined, 'BBDACCCD'],
  [asean.slice(176), range(193,204), undefined, 'DCAAAABADABA'],
  [vietnam.slice(0,129), range(1,130).filter(n=>n!==26), 6, 'ABDADAADCCADACDADAADBCAACDDCADBBCADCDDCABBAABCAAABCBCDDABACACAACDDAACBBBCACDABAACADBDCDADAABBABADCCADCCADAACAAADDADCADADABBABCACD'],
  [vietnam.slice(129,206), range(1,77), 7, 'CCACADADDCCABBBDDBADBCDCCBDBCDCBBCCCBADBDCBBCDCBCCDADBCACCAABADBBADACBACBACBC'],
  [vietnam.slice(206,332), range(1,126), 8, 'ACBBCABAAADACDBABCABBDADAACBACAAAACAAABABBBDDDBAABDBAACCDCCBCDCDCCADBACDBABCBACCCADDDACADCDDABCABBDDCADBABDDDBDBBBABABCDDBBBAC'],
  [vietnam.slice(332), range(1,63), 9, 'CDBCDADDBBAACDBADADDAAAADDCBBAABCABACAABCDCCCBCCABBCDBABBAADDBB'],
];
let count=0;
for (const [rows,numbers,lesson,answers] of blocks) {
  assert.deepEqual(rows.map(q=>q.number),numbers);
  assert.ok(rows.every(q=>q.lesson===lesson));
  assert.equal(rows.map(q=>'ABCD'[q.answer]).join(''),answers);
  count+=rows.length;
}
assert.equal(count,415);
console.log('Đạt kiểm tra dữ liệu cho '+bank.length+' câu, gồm '+count+' câu mới.');
