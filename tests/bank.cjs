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
  for (const [title,url] of [q.source,...(q.otherSources||[])].filter(Boolean)) {
    assert.ok(validText(title) && new URL(url).protocol==='https:',label);
  }
  if (q.reviewFlag) assert.ok(validText(q.note),label);
  if (q.previousAnswer) assert.ok(q.options['ABCD'.indexOf(q.previousAnswer)] && q.previousAnswer!=='ABCD'[q.answer] && q.source,label);
  // Cùng câu dẫn và cùng lựa chọn thì đáp án phải trùng nội dung, kể cả khi đảo thứ tự.
  const id = JSON.stringify([q.prompt,q.passage||'',q.options.slice().sort()]);
  const correct = accepted.map(i=>q.options[i]).sort();
  if (seen.has(id)) assert.deepEqual(seen.get(id),correct,label);
  seen.set(id,correct);
}
assert.equal(bank.filter(q=>q.passage).length,40);
assert.equal(asean.filter(q=>q.accepted).length,5);
assert.equal(world.at(-2).number,206);
const range = (start,end)=>Array.from({length:end-start+1},(_,k)=>k+start);
function checkBlock(rows, numbers, lesson, answers) {
  assert.deepEqual(rows.map(q=>q.number),numbers);
  assert.equal(answers.length,rows.length);
  rows.forEach((q,i)=>{
    const label = q.section+' / '+q.number;
    assert.equal(q.lesson,lesson,label);
    assert.equal('ABCD'[q.answer],answers[i],label);
    assert.deepEqual(q.accepted || [q.answer],[q.answer],label);
  });
  return rows.length;
}
// Bài 6 nhảy số từ 25 sang 27. Giữ kiểm tra cho cả phần trước bản sửa.
checkBlock(vietnam.slice(0,112),range(1,113).filter(n=>n!==26),6,
  'ABDADAADCCADACDADAADBCAACDDCADBACADCDDCABBAABCAAABCBCDDABACACAACDDAACBBBCACDABAACADBDCDADAABBABADCCADCCADAACAAAD');

// Đáp án theo từng nhóm trong bảng đối chiếu 305 câu, kể cả câu 40 Bài 7 tạm chọn B.
const blocks = [
  [world.slice(177), range(199,207), undefined, 'BBBDACCCD'],
  [asean.slice(175), range(192,204), undefined, 'ADCAAAABADABA'],
  [vietnam.slice(112,129), range(114,130), 6, 'DADCADADABBABCACD'],
  [vietnam.slice(129,206), range(1,77), 7, 'CCACADADDCCABBBDDBADBCDCCBDBCDCBBCCCBADBDCBBCDCBCCDADBCACCAABADBBADACBACBACBC'],
  [vietnam.slice(206,332), range(1,126), 8, 'ACBBCABAAADACDBABCABBDADAACBACAAAACAAABABBBDDDBAABDBAACCDCCBCDCDCCADBACDBABCBACCCADDDACADCDDABCABBDDCADBABDDDBDBBBABABCDDBBBAC'],
  [vietnam.slice(332), range(1,63), 9, 'CDBCDADDBBAACDBADADDAAAADDCBBAABCABACAABCDCCCBCCABBCDBABBAADDBB'],
];
const count = blocks.reduce((sum,block)=>sum+checkBlock(...block),0);
assert.equal(count,305);
const matched=blocks.flatMap(([rows])=>rows);
assert.deepEqual(bank.filter(q=>q.previousAnswer),[vietnam[137],vietnam[168],vietnam[267],vietnam[272],vietnam[371]]);
assert.equal('ABCD'[world[55].answer], 'D');
assert.equal('ABCD'[world[177].answer], 'B');
assert.equal('ABCD'[asean[96].answer], 'C');
assert.equal(asean[96].accepted, undefined);
assert.equal('ABCD'[asean[112].answer], 'C');
assert.equal('ABCD'[vietnam[31].answer], 'A');
assert.deepEqual(matched.filter(q=>q.provisional),[vietnam[168]]);
assert.equal(matched.filter(q=>q.reviewFlag).length,8);
console.log('Đã kiểm tra '+bank.length+' câu, trong đó có '+count+' câu khớp với bảng đối chiếu cuối học kì I.');
