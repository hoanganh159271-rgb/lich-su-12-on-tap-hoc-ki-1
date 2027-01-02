'use strict';
// node tests/exam.cjs
const assert=require('node:assert/strict');
global.window={};
for(let id=1;id<=3;id++) require('../topic'+id+'.js');
const bank=require('../study.js')(window.QUIZ_TOPICS);
const exam=require('../exam.js')(bank);
const scope=code=>bank.scopes.get('thi-'+code);
const keys=rows=>rows.map(row=>row.key);
const allowed=exam.all.rows;
const excluded=new Set(keys(exam.excluded));
assert.equal(allowed.length,722);
assert.equal(excluded.size,47);
assert.deepEqual(new Set(keys([...allowed,...exam.excluded])),new Set(keys(bank.all.rows)));
assert.deepEqual(allowed,Array.from({length:9},(_,i)=>scope(i+1).rows).flat());
assert.deepEqual(scope('1-6').rows.length,456);
assert.deepEqual([...scope('1-6').rows,...scope('7-9').rows],allowed);
assert.deepEqual(new Set([...scope('nb').rows,...scope('th').rows]),new Set(scope('1-6').rows));
for (const row of exam.excluded) {
  const {lesson,level,reason}=exam.info.get(row.key);
  assert.ok(lesson<=6 && level==='vd' && reason);
}
for (const row of allowed) {
  const {lesson,level}=exam.info.get(row.key);
  assert.ok(lesson>=1 && lesson<=9 && !excluded.has(row.key));
  assert.ok(lesson<=6 ? ['nb','th'].includes(level) : level==='all');
}
for(const n of [7,8,9]) assert.deepEqual(scope(n).rows,bank.scopes.get('b'+n).rows);
assert.equal(scope('7-9').rows.length,266);
const source=bank.scopes.get('t2').rows.filter(row=>row.q.number>=143 && row.q.number<=149);
assert.equal(source.length,7);
assert.ok(source.every(row=>excluded.has(row.key)));
const duplicates=bank.scopes.get('t2').rows.filter(row=>row.q.number===2);
assert.deepEqual(duplicates.map(row=>excluded.has(row.key)),[false,false]);
assert.deepEqual(bank.scopes.get('t1').rows.filter(row=>row.q.number===7).map(row=>exam.info.get(row.key).lesson),[3,1]);
assert.equal(scope(6).rows.length,89);
assert.ok(scope(6).rows.every(r=>r.q.number<=90));
assert.equal(exam.excluded.filter(r=>r.q.lesson===6).length,40);
for (const n of [15,20,68]) assert.ok(scope(6).rows.some(row=>row.q.number===n));
for (const n of [91,95,103,104,112,115,127,130]) assert.ok(!scope(6).rows.some(row=>row.q.number===n));
for (const n of [1,2,14,16,19,21,27]) assert.ok(scope(6).rows.some(row=>row.q.number===n));

const answers=Object.fromEntries(bank.all.rows.map(row=>[row.key,row.q.answer]));
for (const s of exam.scopes) {
  const sample=bank.select(s.rows,{},'new',0,true);
  assert.deepEqual(new Set(keys(sample)),new Set(keys(s.rows)));
  const state={answers,last:{[s.id]:sample[0].key},round:{id:'demo',scope:s.id,last:0,keys:keys(sample),answers:{}}};
  assert.deepEqual(bank.restore(JSON.parse(JSON.stringify(state))),state);
  const cleared=bank.reset(state,s);
  assert.equal(Object.keys(cleared.answers).length,769-s.rows.length);
  assert.equal(cleared.round,undefined);
  assert.equal(cleared.last[s.id],undefined);
  for (const id of excluded) assert.equal(cleared.answers[id],answers[id]);
  const invalid={...state.round,keys:[exam.excluded[0].key]};
  assert.equal(bank.restore({...state,round:invalid}).round,undefined);
}
assert.equal(Object.keys(answers).length,769);
const cleared=bank.reset({answers,last:{1:0,2:0,3:89,'lesson-6':89,'thi-2':scope(2).rows[0].key}},exam.all);
assert.deepEqual(cleared.last,{3:89,'lesson-6':89});
assert.deepEqual(new Set(Object.keys(cleared.answers)),excluded);
console.log('Đã kiểm tra 722 câu trong giới hạn, 47 câu đã loại, đủ Bài 7–9 và các lượt luyện theo từng bộ lọc.');
