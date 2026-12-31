'use strict';

// Các câu trùng số trên đề có thể thuộc hai nhóm khác nhau. Mọi thao tác
// đều dùng vị trí gốc, kể cả khi trộn hoặc chỉ ôn một phần của ngân hàng.
function createStudyBank(topics) {
  const byKey = new Map();
  const scopes = new Map();
  const sections = new Map();
  const all = { id:'all', title:'Toàn bộ', rows:[] };
  scopes.set(all.id, all);
  for (const topic of topics) {
    const unit = { id:'t'+topic.id, title:'Chủ đề '+topic.id, rows:[] };
    const groups = new Map();
    scopes.set(unit.id, unit);
    sections.set(topic.id, groups);
    const seen = new Set();
    topic.questions.forEach((q,index)=>{
      const key = topic.id+'-'+index;
      if (!groups.has(q.section)) {
        const group = {
          id:q.lesson ? 'b'+q.lesson : 's'+key,
          title:q.lesson ? 'Bài '+q.lesson : q.section, rows:[]
        };
        scopes.set(group.id, group);
        groups.set(q.section, group);
      }
      const group = groups.get(q.section);
      const printed = group.id+'-'+q.number;
      const row = { topic, index, key, q, group, offset:group.rows.length, repeated:seen.has(printed) };
      seen.add(printed);
      byKey.set(key,row);
      all.rows.push(row);
      unit.rows.push(row);
      group.rows.push(row);
    });
  }

  function answer(row,answers) {
    const value = answers[row.key];
    return Number.isInteger(value) && value>=0 && value<row.q.options.length ? value : null;
  }
  function status(row,answers) {
    const picked = answer(row,answers);
    if (picked===null) return 'new';
    if (row.q.ungraded) return 'read';
    return correctOptions(row.q).includes(picked) ? 'correct' : 'wrong';
  }
  function stats(rows,answers) {
    const counts = {new:0,correct:0,wrong:0,read:0};
    for (const row of rows) counts[status(row,answers)]++;
    return counts;
  }
  function nextOpen(rows,answers,start=0) {
    for (let n=0; n<rows.length; n++) {
      const i=(start+n)%rows.length;
      if (answer(rows[i],answers)===null) return i;
    }
    return -1;
  }
  function select(rows,answers,filter,limit,shuffle) {
    const pool = rows.filter(row=>filter==='all' || status(row,answers)===filter);
    if (shuffle) {
      for (let i=pool.length-1; i>0; i--) {
        const j = Math.floor(Math.random()*(i+1));
        [pool[i],pool[j]]=[pool[j],pool[i]];
      }
    }
    return pool.slice(0,limit || pool.length);
  }

  // Đọc cả dữ liệu phiên bản cũ. Chỉ phục hồi một lượt khi các vị trí
  // vẫn tồn tại, không trùng và thuộc phạm vi đã chọn.
  function restore(saved) {
    const answers = {};
    const last = {};
    for (const [key,value] of Object.entries(saved?.answers || {})) {
      if (byKey.has(key) && answer(byKey.get(key),saved.answers)!==null) answers[key]=value;
    }
    for (const topic of topics) {
      const index = saved?.last?.[topic.id];
      if (Number.isInteger(index) && topic.questions[index]) last[topic.id]=index;
      for (const {rows} of sections.get(topic.id).values()) {
        const lesson=rows[0].q.lesson;
        if (!lesson) continue;
        const id='lesson-'+lesson, i=saved?.last?.[id];
        if (Number.isInteger(i) && topic.questions[i]?.lesson===lesson) last[id]=i;
      }
    }
    for (const [id,key] of Object.entries(saved?.last || {})) {
      const scope=scopes.get(id);
      if (scope?.exam && scope.rows.includes(byKey.get(key))) last[id]=key;
    }
    const result = { answers, last };
    const r=saved?.round, scope=scopes.get(r?.scope);
    if (scope && typeof r.id==='string' && /^[a-z0-9]{1,32}$/.test(r.id) &&
        Array.isArray(r.keys) && r.keys.length && r.keys.length<=scope.rows.length) {
      const keys = new Set(r.keys);
      const valid = scope.rows.filter(row=>keys.has(row.key));
      if (r.keys.length===valid.length) {
        const picks={};
        for (const row of valid) {
          const value=answer(row,r.answers || {});
          if (value!==null) picks[row.key]=value;
        }
        result.round={id:r.id,scope:r.scope,keys:r.keys,answers:picks,
          last:Number.isInteger(r.last) && r.last>=0 && r.last<r.keys.length ? r.last : 0};
      }
    }
    return result;
  }

  function resetImpact(state,scope) {
    const {round,last}=state;
    const selected=new Set(scope.rows.map(row=>row.key));
    const hasPosition=selected.has(last[scope.id]) || scope.rows.some(({topic,index,q})=>
      last[topic.id]===index || (q.lesson && last['lesson-'+q.lesson]===index));
    return {
      hasPosition,
      clearRound:!!round && round.keys.every(key=>selected.has(key)),
      partialRound:!!round && Object.keys(round.answers).some(key=>selected.has(key))
    };
  }

  // Giữ nguyên bản cũ để có thể hoàn tác. Không tác động đến tuỳ chọn hiển thị.
  function reset(state,scope) {
    if (scope===all) return { answers:{}, last:{} };
    const answers={...state.answers}, last={...state.last};
    const next={answers,last};
    if (state.round && !resetImpact(state,scope).clearRound) next.round={...state.round,answers:{...state.round.answers}};
    const selected=new Set(scope.rows.map(row=>row.key));
    for (const [id,key] of Object.entries(last)) {
      if (scopes.get(id)?.exam && selected.has(key)) delete last[id];
    }
    for (const row of scope.rows) {
      const {topic}=row;
      delete answers[row.key];
      if (next.round) delete next.round.answers[row.key];
      if (last[topic.id]===row.index) delete last[topic.id];
      if (row.q.lesson && last['lesson-'+row.q.lesson]===row.index) delete last['lesson-'+row.q.lesson];
    }
    return next;
  }
  return { all, byKey, scopes, sections, answer, status, stats, nextOpen, select, restore, resetImpact, reset };
}

function correctOptions(q) { return q.accepted || [q.answer]; }
if (typeof module!=='undefined') module.exports = createStudyBank;
