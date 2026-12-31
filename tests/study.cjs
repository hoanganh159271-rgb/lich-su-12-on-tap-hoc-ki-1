'use strict';
// Chạy bằng node tests/study.cjs, không cần bộ nhớ của trình duyệt.
const assert = require('node:assert/strict');
const createStudyBank = require('../study.js');
global.window={};
for (let i=1;i<=3;i++) require('../topic'+i+'.js');
const bank=createStudyBank(window.QUIZ_TOPICS);
const {all,scopes,byKey}=bank;
const lesson=scopes.get('b7');
assert.equal(byKey.size,769);
assert.deepEqual(lesson.rows.map(row=>row.index),Array.from({length:77},(_,i)=>129+i));
assert.ok(all.rows.some(row=>row.repeated));
const original=all.rows.map(row=>row.key);

// Lưu theo chỉ số gốc, bỏ qua lựa chọn ngoài phạm vi, hỗ trợ nhiều đáp án.
const old={answers:{'3-0':0,'3-129':0,'3-130':1,'2-0':1,'1-0':0},last:{1:0,2:0,3:129,'lesson-6':0,'lesson-7':129}};
assert.deepEqual(bank.restore(old),old);
const broken=bank.restore({answers:{...old.answers,'1-184':3,'1-1':-1,'3-10':'0','1-900':0},last:{...old.last,'lesson-9':0}});
assert.deepEqual(broken,old);
assert.deepEqual(bank.restore(null),{answers:{},last:{}});
for (const row of all.rows) {
  assert.equal(bank.status(row,{}),'new');
  row.q.options.forEach((_,i)=>{
    const ok=(row.q.accepted || [row.q.answer]).includes(i);
    assert.equal(bank.status(row,{[row.key]:i}),ok?'correct':'wrong');
  });
}
assert.equal(bank.nextOpen(lesson.rows,old.answers,0),2);
const complete=Object.fromEntries(all.rows.map(row=>[row.key,row.q.answer]));
assert.equal(bank.nextOpen(all.rows,complete),-1);
const gap={...complete};
delete gap['3-129'];
assert.equal(bank.nextOpen(lesson.rows,gap,50),0);
assert.equal(bank.stats(all.rows,complete).correct,769);

// Mọi phạm vi chỉ xóa câu của chính nó, giữ bản trước khi làm lại để hoàn tác.
for (const scope of scopes.values()) {
  const next=bank.reset({answers:complete,last:old.last},scope);
  const selected=new Set(scope.rows.map(row=>row.key));
  for (const row of all.rows) {
    assert.equal(next.answers[row.key],selected.has(row.key)?undefined:row.q.answer);
    assert.equal(complete[row.key],row.q.answer);
  }
}
assert.deepEqual(bank.reset(old,lesson),{answers:{'1-0':0,'2-0':1,'3-0':0},last:{1:0,2:0,'lesson-6':0}});
assert.deepEqual(bank.reset(old,scopes.get('t3')),{answers:{'1-0':0,'2-0':1},last:{1:0,2:0}});
assert.deepEqual(bank.reset(old,all),bank.restore());

// Khi luyện câu sai, thứ tự không thay đổi sau khi người học sửa đúng.
const wrong=bank.select(all.rows,old.answers,'wrong');
assert.ok(wrong.length);
assert.deepEqual(wrong.map(row=>row.key),all.rows.filter(row=>bank.status(row,old.answers)==='wrong').map(row=>row.key));
assert.equal(bank.select(lesson.rows,old.answers,'new',0,false).length,75);
assert.equal(bank.select(lesson.rows,old.answers,'new',10,false)[0].index,131);
assert.equal(bank.select(lesson.rows,complete,'wrong',10,true).length,0);
for (const limit of [10,20,40,0]) {
  const sample=bank.select(lesson.rows,old.answers,'all',limit,true);
  assert.equal(new Set(sample).size,limit||77);
  assert.ok(sample.every(row=>row.q.lesson===7));
}
assert.deepEqual(all.rows.map(row=>row.key),original);
const round={id:'start123',scope:'all',keys:['3-129','2-0'],answers:{'3-129':0,'2-0':1},last:1};
const state={...old,round};
assert.deepEqual(bank.restore(JSON.parse(JSON.stringify(state))),state);
const partial=bank.reset(state,lesson);
assert.deepEqual(partial.round.answers,{'2-0':1});
assert.deepEqual(state.round.answers,{'3-129':0,'2-0':1});
assert.deepEqual(bank.reset(state,all),bank.restore());
const short={...state,round:{...round,scope:'b7',keys:['3-129'],answers:{'3-129':0},last:0}};
assert.equal(bank.reset(short,scopes.get('t3')).round,undefined);
assert.deepEqual(bank.reset(short,scopes.get('t1')).round,short.round);
assert.equal(bank.resetImpact(short,lesson).clearRound,true);
assert.equal(bank.resetImpact(state,lesson).clearRound,false);
assert.equal(bank.resetImpact(state,lesson).partialRound,true);
assert.equal(bank.resetImpact({answers:{},last:{3:129}},lesson).hasPosition,true);
for (const bad of [{keys:['1-0','1-0']},{keys:['2-999']},{keys:[]},{scope:'b6'},{id:'<bad>'},{keys:null}]) {
  assert.deepEqual(bank.restore({...old,round:{...round,...bad}}),old);
}
console.log('Đã kiểm tra '+scopes.size+' phạm vi, 769 câu, tiến độ cũ, thứ tự trộn và khôi phục lượt luyện.');
