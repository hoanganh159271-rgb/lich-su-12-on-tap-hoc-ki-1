'use strict';

const topics = window.QUIZ_TOPICS || [];
const main = document.getElementById('main');
const storageKey = 'su-ky-12-hki-v1';
const letters = 'ABCD';
const ready = typeof createStudyBank==='function' && typeof createExamGuide==='function' && [1,2,3].every(id=>
  topics.some(topic=>topic.id===id && topic.questions?.length));
const bank = ready ? createStudyBank(topics) : null;
const exam = ready ? createExamGuide(bank) : null;
let page = 0;
const pageSize = 20;
let canSave = true;
let undoReset = null;
let progress = ready ? readProgress() : null;

function storageWarning() {
  canSave = false;
  document.getElementById('storage-note').textContent = 'Tiến độ chỉ được giữ trong phiên này.';
}
function readProgress() {
  let raw;
  try { raw=localStorage.getItem(storageKey); }
  catch { storageWarning(); }
  try { return bank.restore(JSON.parse(raw || '{}')); }
  catch { return bank.restore(); }
}
function saveProgress() {
  if (!canSave) return;
  try { localStorage.setItem(storageKey,JSON.stringify(progress)); }
  catch { storageWarning(); }
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
}

function icon(name) {
  const paths = {
    bulb:'<path d="M9 18h6M10 21h4M8 15c0-2-3-3-3-7a7 7 0 1 1 14 0c0 4-3 5-3 7z"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
    expand:'<path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>',
    checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    book:'<path d="M3 5.5c3-1.2 6-.8 9 1 3-1.8 6-2.2 9-1v13c-3-1.2-6-.8-9 1-3-1.8-6-2.2-9-1zM12 6.5v13"/>',
    stack:'<path d="m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4"/>',
    check:'<path d="m5 12 4 4L19 6"/>', cross:'<path d="m6 6 12 12M18 6 6 18"/>',
    retry:'<path d="M3 10a8.5 8.5 0 1 1 1 7M3 4v6h6"/>',
    left:'<path d="m14.5 5-7 7 7 7"/>', right:'<path d="m9.5 5 7 7-7 7"/>',
    pen:'<path d="m4 15 11-11 5 5L9 20l-6 1zM12.5 6.5l5 5M4 15l5 5"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
    flag:'<path d="M5 21V4c4-3 8 3 14 0v10c-6 3-10-3-14 0"/>'
  };
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
}

function topicScope(topic) { return bank.scopes.get('t'+topic.id); }
function rowAt(topic,index) { return topicScope(topic).rows[index]; }
function statusAt(topic,index) { return bank.status(rowAt(topic,index),progress.answers); }
function stats(topic) { return bank.stats(topicScope(topic).rows,progress.answers); }
function quizLink(topic,index,retry=false) { return '#' + (retry ? 'on-lai' : 'luyen') + '/' + topic.id + '/' + (index+1); }
function lastIndex(topic) {
  const idx = progress.last[topic.id];
  return Number.isInteger(idx) && topic.questions[idx] ? idx : 0;
}

function refreshNav(isReview) {
  const hashHead = location.hash.split(/[/?]/)[0];
  const inCues = hashHead === '#tu-khoa';
  const inGuide = hashHead === '#trong-tam';
  const inExams = hashHead === '#de-thi' || hashHead === '#de' || hashHead === '#chum-ds';
  document.getElementById('keywords-nav').toggleAttribute('data-active', inCues);
  document.getElementById('guide-nav')?.toggleAttribute('data-active', inGuide);
  document.getElementById('exams-nav')?.toggleAttribute('data-active', inExams);
  document.getElementById('topics-nav').toggleAttribute('data-active', !isReview && !inCues && !inGuide && !inExams);
  document.getElementById('review-nav').toggleAttribute('data-active', isReview);
  const examWrong = window.SU_MOCK_EXAMS ? window.SU_MOCK_EXAMS.wrongCount() : 0;
  const wrong = bank.stats(bank.all.rows, progress.answers).wrong + examWrong;
  document.getElementById('wrong-count').textContent = wrong ? String(wrong) : '';
  const badge = document.getElementById('exam-badge');
  if (badge && window.EXAM_SETS) badge.textContent = String(window.EXAM_SETS.length);
}

const topicNames = {1:'Thế giới', 2:'ASEAN', 3:'Việt Nam'};
const lessonTitles = {
  6:'Cách mạng tháng Tám', 7:'Kháng chiến chống Pháp',
  8:'Kháng chiến chống Mỹ', 9:'Bảo vệ Tổ quốc'
};
const lessonYears = {6:'1945', 7:'1945–1954', 8:'1954–1975', 9:'Sau tháng 4-1975'};

// Giữ nguyên khóa theo vị trí trong chủ đề. Số in trên đề có thể lặp hoặc nhảy.
function studyGroup(topic,section) {
  const {rows}=bank.sections.get(topic.id).get(section);
  const lesson=rows[0].q.lesson;
  const last=progress.last[lesson?'lesson-'+lesson:topic.id];
  const start=Math.max(0,rows.findIndex(row=>row.index===last));
  const open=bank.nextOpen(rows,progress.answers,start);
  const done=rows.length-bank.stats(rows,progress.answers).new;
  return {total:rows.length,done,next:rows[Math.max(0,open)].index};
}
function lessonCard(topic) {
  const {questions}=topic;
  const done=questions.length-stats(topic).new;
  const groups=Array.from(bank.sections.get(topic.id).keys());
  const links=groups.map(section=>{
    const {total,done,next}=studyGroup(topic,section);
    const {lesson}=questions[next];
    const action=done===total?'Xem lại':done?'Tiếp tục từ':'Bắt đầu từ';
    return `<a class="lesson" data-lesson="${lesson}" href="${quizLink(topic,next)}" aria-label="Bài ${lesson} · ${lessonTitles[lesson]} · ${action} câu ${questions[next].number} · Đã làm ${done} trên ${total} câu">
      <span class="lesson-id">Bài ${lesson}</span>
      <span class="lesson-title">${lessonTitles[lesson]}</span>
      <span class="lesson-year">${lessonYears[lesson]}</span>
      <span class="lesson-count">${done ? done+'/'+total : total} câu ${icon(done===total?'checkCircle':'right')}</span>
      ${done?`<progress aria-label="Tiến độ bài ${lesson}" value="${done}" max="${total}"></progress>`:''}
    </a>`;
  }).join('');
  const last=lastIndex(topic);
  const group=studyGroup(topic,questions[last].section);
  const resume=!done || done===questions.length ? -1 : group.done<group.total ?
    group.next : bank.nextOpen(topicScope(topic).rows,progress.answers,last);
  return `<article class="topic-card topic-3">
    <div class="lesson-heading"><div><p class="kicker">Chủ đề 03 <span>${done?done+'/':''}${questions.length} câu</span></p>
      <h3>${esc(topic.title)}</h3></div>
      <div class="lesson-actions">
        <a class="topic-results" href="#ket-qua/3">Tiến độ ${icon('right')}</a>
        ${resume>=0 ? `<a class="btn topic-btn" href="${quizLink(topic,resume)}">Tiếp bài ${questions[resume].lesson} · Câu ${questions[resume].number} ${icon('right')}</a>` : ''}
      </div>
    </div>
    <div class="lesson-grid">${links}</div>
  </article>`;
}
function topicCard(topic) {
  if(topic.id===3) return lessonCard(topic);
  const count = topic.questions.length;
  const done = count - stats(topic).new;
  const doneAll = done === count;
  const next = bank.nextOpen(topicScope(topic).rows,progress.answers,lastIndex(topic));
  const added=topic.questions.findIndex(q=>q.number===(topic.id===1?200:193));
  const bonus=added<0?'':`<a class="bonus" href="${quizLink(topic,added)}"><span>Bổ sung</span> Câu ${topic.questions[added].number}–${topic.questions[count-1].number} ${icon('right')}</a>`;
  const art = topic.id === 1 ? 'world.webp' : 'asean.webp';
  return `<article class="topic-card topic-${topic.id}">
    <div class="card-main"><div class="card-map" style="background-image:url('./${art}')" aria-hidden="true"></div>
      <div class="card-text"><p class="kicker">Chủ đề ${String(topic.id).padStart(2,'0')}</p>
      <h3>${esc(topic.title)}</h3><p class="card-meta">${icon('stack')} ${count} câu hỏi</p></div></div>
    <div class="card-base"><a class="card-progress" href="#ket-qua/${topic.id}" aria-label="Tiến độ chủ đề ${topic.id}, đã làm ${done} trên ${count} câu"><span>${done ? `${done}/${count} câu đã làm` : 'Tiến độ'} ${icon('right')}</span><progress value="${done}" max="${count}" aria-label="Tiến độ chủ đề ${topic.id}"></progress></a>
    <a class="btn topic-btn" href="${doneAll ? '#ket-qua/'+topic.id : quizLink(topic,next)}">${doneAll ? 'Xem kết quả' : done ? 'Tiếp tục ôn' : 'Vào ôn tập'}</a></div>${bonus}</article>`;
}

function showHome() {
  const total = topics.reduce((s,t) => s+t.questions.length,0);
  main.innerHTML = `<section class="hero"><div class="hero-map" aria-hidden="true"></div><div class="hero-text">
    <p class="kicker light"><span></span> Ôn tập học kì I</p>
    <h1>Trắc nghiệm <em>Lịch sử 12</em></h1>
    <div class="hero-meta"><span>${icon('book')} ${topics.length} chủ đề</span><i></i><span>${icon('stack')} ${total} câu hỏi</span>${window.EXAM_SETS?.length ? `<i></i><span>${icon('grid')} ${window.EXAM_SETS.length} đề cuối kì</span>` : ''}</div></div></section>
    ${studyBar()}
    ${examEntry()}
    ${window.SU_MOCK_EXAMS ? window.SU_MOCK_EXAMS.entryCard() : ''}
    ${window.SU_CHUM_DS ? window.SU_CHUM_DS.entryCard() : ''}
    ${window.SU_CORE_GUIDE ? window.SU_CORE_GUIDE.entryCard() : ''}
    <section class="library"><div class="section-title"><h2>Chọn chủ đề</h2><div class="library-links">
      <a class="cue-link" href="#chum-ds">${icon('stack')} Chùm &amp; Đúng/Sai</a>
      <a class="cue-link" href="#trong-tam">${icon('book')} Kiến thức 80/20</a>
      <a class="cue-link" href="#doi-chieu">${icon('checkCircle')} Đáp án 305 câu</a>
      <a class="cue-link" href="#tu-khoa">${icon('book')} Sổ từ khóa</a>
    </div></div>
    <div class="cards">${[...topics.filter(t=>t.id===3),...topics.filter(t=>t.id!==3)].map(topicCard).join('')}</div></section>`;
}

// Tra theo số in trên đề, nhưng giữ nguyên vị trí dùng để chấm và lưu tiến độ.
function showAnswerSheet() {
  const limits = {1:[199,207],2:[192,204],6:[114,130],7:[1,77],8:[1,126],9:[1,63]};
  const groups = new Map();
  const changed = [];
  const matched = [];
  let total = 0, flagged = 0;
  for (const topic of topics) {
    topic.questions.forEach((q,index)=>{
      const range = limits[q.lesson || topic.id];
      if (!range || q.number<range[0] || q.number>range[1]) return;
      const label=q.lesson ? 'Bài '+q.lesson : 'Chủ đề '+topic.id;
      if (!groups.has(label)) groups.set(label,{title:lessonTitles[q.lesson]||topicNames[topic.id],items:[]});
      const row={q,label,url:quizLink(topic,index)};
      groups.get(label).items.push(row);
      matched.push(rowAt(topic,index));
      total++;
      if(q.reviewFlag) flagged++;
      if(q.previousAnswer) changed.push(row);
    });
  }
  const revisions=changed.map(({q,label,url})=>`
    <details class="revision">
      <summary><span><small>${label} · Câu ${q.number}${q.provisional?' · Tạm chọn':''}</small>${esc(q.keywords[0])}</span>
        <span class="revision-key">${q.previousAnswer} → <b>${letters[q.answer]}</b></span>${icon('right')}</summary>
      <div class="revision-info">
        <strong>${esc(q.options[q.answer])}</strong>
        <p>${esc(q.explanation)}</p>
        ${q.provisional?`<p class="key-caution">${esc(q.note)}</p>`:''}
        <a class="cue-link" href="${url}">Mở câu ${q.number} ${icon('right')}</a>
      </div>
    </details>`).join('');
  const sections=Array.from(groups,([label,{title,items}])=>{
    const cells=items.map(({q,url})=>`<a href="${url}" class="key-cell${q.previousAnswer?' updated':''}" ${q.reviewFlag?'data-flagged':''}
      aria-label="${label}, câu ${q.number}, đáp án ${letters[q.answer]}${q.reviewFlag?', có lưu ý':''}">
      ${q.number} <b>${letters[q.answer]}${q.reviewFlag?'*':''}</b></a>`).join('');
    return `<details class="key-group">
      <summary><span><small>${label} · Câu ${items[0].q.number}–${items.at(-1).q.number}</small>${esc(title)}</span>
        <span class="key-total">${items.length} câu</span>${icon('right')}</summary>
      <div class="key-cells">${cells}</div>
    </details>`;
  }).join('');
  main.innerHTML=`<a class="back" href="#chu-de">${icon('left')} Chủ đề</a>
    <div class="key-heading">
      <section class="page-title"><p class="kicker">Ôn tập học kì I</p><h1>Đối chiếu ${total} câu</h1></section>
      <button class="btn drill-button" id="drill-key" aria-haspopup="dialog">${icon('stack')} Luyện ${total} câu</button>
    </div>
    <div class="key-columns">
      <section><h2>${changed.length} câu đổi đáp án</h2>
        <p>Mở từng câu để xem lý do đổi đáp án so với bản lớp.</p>
        <div class="key-rows">${revisions}</div>
      </section>
      <section><h2>Tra theo bài</h2>
        <p>Chọn số câu để làm bài. Chữ đậm màu nâu là đáp án đã đổi. Dấu * chỉ câu có lưu ý trong lời giải.</p>
        <label class="key-filter"><input type="checkbox" id="flagged-only"> Chỉ xem ${flagged} câu có lưu ý</label>
        <div class="key-rows">${sections}</div>
      </section>
    </div>`;
  const filter=main.querySelector('#flagged-only');
  const groupsOnPage=main.querySelectorAll('.key-group');
  const drillKey=main.querySelector('#drill-key');
  drillKey.onclick=()=>drillPanel(bank.all,'all',filter.checked?matched.filter(row=>row.q.reviewFlag):matched);
  filter.onchange=()=>{
    drillKey.innerHTML=icon('stack')+' Luyện '+(filter.checked?flagged:total)+' câu';
    for(const group of groupsOnPage) {
      const cells=group.querySelectorAll('.key-cell');
      for(const cell of cells) cell.hidden=filter.checked && !cell.hasAttribute('data-flagged');
      const count=group.querySelectorAll('.key-cell:not([hidden])').length;
      group.hidden=count===0;
      group.querySelector('.key-total').textContent=count+' câu';
      group.open=filter.checked && count>0;
    }
  };
}

function showReview() {
  let count = 0;
  const blocks = topics.map(topic => {
    const rows = topic.questions.map((q,i) => {
      if (statusAt(topic,i) !== 'wrong') return '';
      count++;
      return `<a class="review-row" href="${quizLink(topic,i,true)}"><span><small>${esc(q.section)} · Câu ${q.number}</small><strong>${esc(q.prompt)}</strong></span><b>Làm lại</b></a>`;
    }).filter(Boolean);
    return rows.length ? `<section class="review-group"><h2>Chủ đề ${topic.id} · ${esc(topic.title)}</h2>${rows.join('')}</section>` : '';
  }).join('');
  const examWrong = window.SU_MOCK_EXAMS ? window.SU_MOCK_EXAMS.wrongCount() : 0;
  const examBlocks = window.SU_MOCK_EXAMS ? window.SU_MOCK_EXAMS.wrongItemsHtml() : '';
  const totalWrong = count + examWrong;
  main.innerHTML = `<section class="page-title"><p class="kicker">Ôn tập cá nhân</p><h1>Sổ câu sai</h1><p>${totalWrong ? totalWrong + ' câu cần ôn lại. Trả lời đúng để đưa câu ra khỏi sổ.' : 'Những câu bạn trả lời sai sẽ xuất hiện ở đây để bạn làm lại.'}</p>${count?drillButton(bank.all,'wrong','Luyện lại '+count+' câu chuyên đề'):''}</section>${examBlocks}${blocks || (!examBlocks ? `<div class="empty">${icon('book')}<h2>Chưa có câu sai</h2><a class="btn" href="#chu-de">Chọn chủ đề ôn tập</a></div>` : '')}`;
}

function showResult(topic) {
  const scope=topicScope(topic);
  const st=stats(topic);
  const count=scope.rows.length;
  const done=count-st.new;
  const next=bank.nextOpen(scope.rows,progress.answers,lastIndex(topic));
  const breakdown=Array.from(bank.sections.get(topic.id),([section,group])=>{
    const {total,done,next}=studyGroup(topic,section);
    const correct=bank.stats(group.rows,progress.answers).correct;
    return `<div class="breakdown-row"><a href="${quizLink(topic,next)}"><strong>${esc(section)}</strong><span>${correct} đúng · ${done-correct} sai · ${total-done} chưa làm ${icon('right')}</span></a>
      ${done?resetButton(group,group.rows[0].q.lesson?'Làm lại '+group.title.toLowerCase():'Làm lại nhóm'):''}</div>`;
  }).join('');
  main.innerHTML = `<a class="back" href="#chu-de">${icon('left')} Chủ đề</a><section class="result"><p class="kicker">Kết quả · Chủ đề ${topic.id}</p><h1>${esc(topic.title)}</h1>
    <p>Đã làm ${done} trên ${count} câu.</p><progress max="${count}" value="${done}" aria-label="Tiến độ"></progress>
    ${scoreboard(st)}
    <div class="actions"><a class="btn" href="${quizLink(topic,next===-1 ? 0 : next)}">${next===-1 ? 'Xem lại bài' : 'Làm tiếp câu chưa trả lời'}</a>
      ${st.wrong ? drillButton(scope,'wrong','Ôn lại '+st.wrong+' câu sai') : drillButton(scope)}
      ${resetButton(scope,'Làm lại chủ đề')}</div>
    <div class="breakdown">${breakdown}</div>
    ${st.wrong?'<a class="cue-link" href="#cau-sai">Mở Sổ câu sai</a>':''}</section>`;
}

function examHome(scope) {
  return scope===exam.all ? '#gioi-han' : '#gioi-han/'+scope.code;
}
function examLink(scope,i) {
  return '#thi/'+scope.code+'/'+(i+1);
}
function examEntry() {
  return `<a class="exam-entry" href="#gioi-han">
    <span class="exam-emblem">${icon('flag')}</span>
    <span><strong>Ôn theo giới hạn thi</strong><small>Bài 1–6 chỉ nhận biết và thông hiểu · Bài 7–9 giữ cả vận dụng</small></span>
    <b>${exam.all.rows.length} câu ${icon('right')}</b>
  </a>`;
}
function questionName(row) {
  const group=row.q.section==='Câu hỏi chùm'?'Câu chùm ':'Câu ';
  return group+row.q.number+(row.repeated?'*':'');
}
function examLessonLabel(row) {
  const {lesson,level}=exam.info.get(row.key);
  const type=level==='all'?'':` · ${exam.levels[level]}`;
  return 'Bài '+lesson+type;
}
function examNext(scope) {
  const last=progress.last[scope.id];
  const start=last ? scope.rows.findIndex(row=>row.key===last) : 0;
  return bank.nextOpen(scope.rows,progress.answers,Math.max(0,start));
}
function examGroupBody(scope,items,removed) {
  const names={new:'Chưa làm',correct:'Đúng',wrong:'Sai',read:'Đã xem'};
  return items.map(({row,index})=>{
    const {level,reason}=exam.info.get(row.key);
    const state=bank.status(row,progress.answers);
    const label=removed?'Xem trong bộ gốc':names[state];
    const url=removed ? quizLink(row.topic,row.index) : examLink(scope,index);
    return `<a class="exam-row" href="${url}">
      <span><small>${questionName(row)} · ${exam.levels[level]}</small>
        <span>${markedPrompt(row.q)}</span>
        ${removed?`<em>${esc(reason)}</em>`:''}</span>
      <b class="${removed?'':state}">${label} ${icon('right')}</b></a>`;
  }).join('');
}
function showExam(scope,removed) {
  const rows=removed ? exam.excluded : scope.rows;
  const st=bank.stats(rows,progress.answers);
  const total=rows.length, done=total-st.new;
  const next=examNext(scope);
  const groups=new Map();
  rows.forEach((row,index)=>{
    const n=exam.info.get(row.key).lesson;
    if (!groups.has(n)) groups.set(n,[]);
    groups.get(n).push({row,index});
  });
  const lessons=Array.from(groups,([n,items])=>{
    const count=items.filter(({row})=>bank.answer(row,progress.answers)!==null).length;
    return `<details class="exam-lesson" data-unit="${n}" ${groups.size===1?'open':''}>
      <summary><span><small>Bài ${n}</small><strong>${esc(exam.titles[n])}</strong></span>
        <span class="unit-count">${removed||!count?'':count+'/'}${items.length} câu</span>${icon('right')}</summary>
      <div class="exam-body"></div></details>`;
  }).join('');
  const hasRound=progress.round?.scope===scope.id;
  const currentTitle=scope===exam.all?'trong giới hạn':scope.title;
  main.innerHTML=`<a class="back" href="#chu-de">${icon('left')} Chủ đề</a>
    <section class="page-title exam-heading"><p class="kicker">Lịch sử 12 · Học kì I</p>
      <h1>Ôn theo giới hạn thi</h1>
      <p>Bài 1–6 chỉ giữ câu nhận biết và thông hiểu. Bài 7–9 giữ toàn bộ câu hỏi, kể cả vận dụng.</p>
      <details class="exam-note"><summary>Mức độ tham khảo · Xem cách phân loại</summary>
        <p>Lọc mức độ vận dụng theo đúng tiêu đề trong tài liệu ôn tập của trường: loại 7 câu <strong>Mức độ vận dụng</strong> ở Chủ đề 2 (Câu 143–149) và 40 câu <strong>Vận dụng</strong> ở Bài 6 (Câu 91–130). Các câu còn lại ở Bài 1–6 đều được giữ trong giới hạn.</p>
        <p>Nhận biết yêu cầu nhớ thông tin trực tiếp. Thông hiểu yêu cầu giải thích nguyên nhân, ý nghĩa hoặc đọc hiểu tư liệu. Những câu cần liên hệ thực tiễn, so sánh nhiều sự kiện hay lập luận để đánh giá được xếp vào vận dụng trở lên.</p>
        <p>Số câu theo đề gốc, dấu * chỉ số bị lặp. Tiến độ dùng chung với bộ ${bank.all.rows.length} câu.</p>
      </details>
    </section>
    <div class="exam-tabs">
      <a href="#gioi-han" ${removed?'':'aria-current="page"'}>Trong giới hạn <b>${exam.all.rows.length}</b></a>
      <a href="#gioi-han/loai" ${removed?'aria-current="page"':''}>Đã loại <b>${exam.excluded.length}</b></a>
    </div>
    ${removed ? `<p class="exam-hint">Các câu này vẫn có trong bộ gốc. Mở từng bài để xem câu hỏi và lý do loại.</p>`:
      `<section class="exam-controls" aria-label="Luyện theo giới hạn">
        <label class="field-label">Phạm vi ôn tập<select id="exam-scope">${exam.scopes.map(s=>
          `<option value="${s.code}" ${s===scope?'selected':''}>${esc(s.title)} (${s.rows.length})</option>`).join('')}</select></label>
        <div class="overview"><div><strong>${done}/${total} câu đã làm</strong><span>${st.correct} đúng · ${st.wrong} sai</span></div>
          <progress value="${done}" max="${total}" aria-label="Tiến độ trong giới hạn thi"></progress></div>
        <div class="exam-actions">
          <a id="exam-go" class="btn" href="${examLink(scope,Math.max(next,0))}">${next<0?'Xem lại':done?'Làm tiếp':'Bắt đầu'} ${icon('right')}</a>
          ${drillButton(scope)}
          ${st.wrong ? drillButton(scope,'wrong','Ôn '+st.wrong+' câu sai'):''}
          ${resetButton(scope,'Làm lại phần này')}
        </div>
        ${hasRound?resumeRound():''}
      </section>${undoBanner()}`}
    <div class="exam-groups" aria-label="${removed?'Câu đã loại':'Câu hỏi '+esc(currentTitle)}">${lessons}</div>`;
  const select=main.querySelector('#exam-scope');
  if (select) select.onchange=()=>navigate(examHome(bank.scopes.get('thi-'+select.value)));
  for (const group of main.querySelectorAll('.exam-lesson')) {
    const body=group.querySelector('.exam-body');
    const n=Number(group.dataset.unit);
    const fill=()=>{
      if (!group.hasAttribute('open') || body.firstChild) return;
      const single=bank.scopes.get('thi-'+n);
      const jump=removed||scope===single||scope.code==='nb'||scope.code==='th'?'':
        `<a class="exam-only" href="${examHome(single)}">Chỉ luyện Bài ${n} ${icon('right')}</a>`;
      body.innerHTML=jump+examGroupBody(scope,groups.get(n),removed);
    };
    group.ontoggle=fill;
    fill();
  }
}

function getRoute() {
  const [view,id,pos] = location.hash.slice(1).split('?')[0].split('/');
  const index = Number(pos)-1;
  if (view==='gioi-han' || view==='thi') {
    const scope=bank.scopes.get('thi-'+id);
    if (view==='thi' && scope?.rows[index]) {
      const row=scope.rows[index];
      return {view,topic:row.topic,index:row.index,examScope:scope,examOffset:index,review:false};
    }
    return {view:'gioi-han',scope:scope||exam.all,removed:id==='loai'};
  }
  if (view==='luot' || view==='tong-ket') {
    const round=progress.round;
    if (round && round.id===id) {
      if (view==='tong-ket') return {view};
      const row=bank.byKey.get(round.keys[index]);
      if (row) return {view,topic:row.topic,index:row.index,offset:index,review:false};
    }
    return {view:'expired'};
  }
  const topic = topics.find(t => String(t.id)===id);
  return {view,topic,index,review:view==='on-lai'};
}

// Dùng cùng dữ liệu ở màn làm bài và trang tra cứu. Giữ vị trí gốc vì sách có số câu lặp.
function cueTags(q) {
  return `<ul class="cue-tags" aria-label="Từ khóa chính">${q.keywords.map(word=>`<li>${esc(word)}</li>`).join('')}</ul>`;
}

function memoryBox(q) {
  return `<div class="memory-box">${cueTags(q)}<p><b>Cần nhớ</b> ${esc(q.recap)}</p></div>`;
}

function markedPrompt(q) {
  return esc(q.prompt).replace(/không (?:phải|đúng|phản ánh|thuộc|tham gia|bao gồm|gặp trở ngại|thông qua|có|được|là|thể hiện)|ngoại trừ/giu,
    piece=>`<mark class="qualifier">${piece}</mark>`);
}

// Bỏ dấu, chuẩn hóa cách viết Ba-li/Bali và I-an-ta/Ianta khi tra cứu.
function foldText(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')
    .replace(/([a-z])[-‐‑](?=[a-z])/g,'$1').replace(/[^a-z0-9]+/g,' ').trim();
}

let searchIndex;
function showKeywords(chosenTopic) {
  const rows=searchIndex ??= topics.flatMap(t=>t.questions.map((q,index)=>({
    t,q,index, text:foldText([t.title,q.section,q.prompt,q.keywords.join(' '),q.recap,q.options.join(' '),q.explanation,q.passage||''].join(' '))
  })));
  const scope=Array.from(new Set(rows.map(({t,q})=>t.id+'-'+q.section)));
  const query=new URLSearchParams(location.hash.split('?')[1] || '');
  const division=scope[Number(query.get('s'))-1];
  let statePage=Math.max(1,parseInt(query.get('p'),10)||1);
  const limit=12;
  const allChoices=[['','Tất cả câu hỏi'],...topics.map(t=>[String(t.id),topicNames[t.id]+' · Tất cả']),
    ...scope.map((id,i)=>['s'+(i+1), (id.startsWith('3-')?'':topicNames[id[0]]+' · ')+id.slice(2)])];
  main.innerHTML=`<section class="page-title keywords-head">
      <p class="kicker">Ôn nhanh theo câu</p><h1>Sổ từ khóa</h1>
      <p>Tìm không dấu, theo số câu hoặc theo bài. Ví dụ “Bài 7 câu 65–67” hoặc “ASEAN 193–204”.</p>
    </section>
    <div class="finder" role="search">
      <label>Từ khóa hoặc số câu<input type="search" id="terms" maxlength="100" autocomplete="off" placeholder="Thử “Bài 8 câu 67”, “Gạc Ma”…"></label>
      <label>Phạm vi<select id="group">${allChoices.map(([k,label])=>`<option value="${k}">${esc(label)}</option>`).join('')}</select></label>
      <button class="btn ghost" id="clear-search">Xóa lọc</button>
    </div>
    <div class="cue-results" id="cue-results">
      <div class="cue-status"><span id="cue-count" role="status"></span><button class="btn ghost" id="drill-matches" aria-haspopup="dialog">${icon('stack')} Luyện các câu này</button><div id="cue-pages"></div></div>
      <div class="cue-grid"></div>
    </div>`;
  const terms=document.getElementById('terms');
  const filter=document.getElementById('group');
  const status=document.getElementById('cue-count');
  const buttons=document.getElementById('cue-pages');
  const grid=main.querySelector('.cue-grid');
  terms.value=(query.get('q')||'').slice(0,100);
  filter.value=division?'s'+query.get('s'):chosenTopic?String(chosenTopic.id):'';
  function update(reset=false) {
    const group=filter.value;
    const selected=group.startsWith('s')?scope[Number(group.slice(1))-1]:null;
    const normalized=foldText(terms.value.replace(/(\d)\s*[-–—]\s*(?=\d)/g,'$1 den '));
    const scoped=normalized.match(/^(bai [6-9]|asean|the gioi|viet nam)(?: (.+))?$/);
    const byLesson=scoped?.[1].startsWith('bai ');
    const search=byLesson ? scoped[2]||'' : normalized;
    const match=search.match(/^(?:(asean|the gioi|viet nam) )?(?:cau )?(\d{1,3})(?: den (\d{1,3}))?$/);
    const tokens=search.split(' ').filter(Boolean);
    const result=rows.filter(({t,q,text})=>{
      if (selected ? selected!==t.id+'-'+q.section : group && group!==String(t.id)) return false;
      if(byLesson && q.lesson!==Number(scoped[1].slice(-1))) return false;
      if(match) return (!match[1] || foldText(topicNames[t.id])===match[1]) && q.number>=Number(match[2]) && q.number<=Number(match[3]||match[2]);
      return tokens.every(term=>text.includes(term));
    });
    const drill=main.querySelector('#drill-matches');
    drill.hidden=!result.length;
    drill.onclick=()=>drillPanel(bank.all,'all',result.map(({t,index})=>rowAt(t,index)));
    const nPages=Math.max(1,Math.ceil(result.length/limit));
    statePage=reset?1:Math.min(nPages,statePage);
    const start=(statePage-1)*limit;
    const visible=result.slice(start,start+limit);
    status.textContent=result.length===1?'Tìm thấy 1 câu':result.length?`${start+1}–${start+visible.length} trong ${result.length} câu`:'Không tìm thấy câu phù hợp';
    buttons.innerHTML=nPages===1?'':`<button aria-label="Trang trước" data-step="-1" class="iconbtn" ${statePage===1?'disabled':''}>${icon('left')}</button><span>${statePage} / ${nPages}</span><button aria-label="Trang sau" data-step="1" class="iconbtn" ${statePage===nPages?'disabled':''}>${icon('right')}</button>`;
    grid.innerHTML=visible.length ? visible.map(({t,q,index})=>
      `<article class="cue-card"><header><small>${q.lesson ? esc(q.section) : topicNames[t.id]+' · '+esc(q.section)}</small>
         <a href="${quizLink(t,index)}" aria-label="Mở câu ${q.number}, chủ đề ${t.id}, vị trí ${index+1}">Mở câu ${icon('right')}</a></header>
         <h2><span>Câu ${q.number}</span> ${markedPrompt(q)}</h2>
         ${memoryBox(q)}</article>`
    ).join(''):'<p>Thử một từ khóa ngắn hơn hoặc chọn tất cả câu hỏi. Đề gốc có những chỗ nhảy số.</p>';
    const params=new URLSearchParams();
    if (selected) params.set('s',group.slice(1));
    if (terms.value.trim()) params.set('q',terms.value.trim());
    if (statePage>1) params.set('p',String(statePage));
    const root='#tu-khoa'+(selected||!group?'':'/'+group);
    const hash=root+(params.toString()?'?'+params:'');
    if (hash!==location.hash) {
      try { history.replaceState(null,'',hash); } catch { /* Vẫn lọc được trong trình duyệt giới hạn lịch sử. */ }
    }
  }
  terms.oninput=filter.onchange=()=>update(true);
  document.getElementById('clear-search').onclick=()=>{
    filter.value=''; terms.value=''; update(true); terms.focus();
  };
  buttons.onclick=e=>{
    const button=e.target.closest('[data-step]');
    if (!button || button.disabled) return;
    statePage+=Number(button.dataset.step);
    update();
    document.getElementById('cue-results').scrollIntoView({block:'start'});
    const next=buttons.querySelector(`[data-step="${button.dataset.step}"]:enabled`)||buttons.querySelector('button:enabled');
    next?.focus({preventScroll:true});
  };
  update();
}

// Một màn hình làm bài. Hai vùng cố định luôn nằm ngoài phần đọc.
const preferencesKey = 'su-ky-12-hki-practice';
const preferences = { size:'auto', instant:false };
try {
  const saved = JSON.parse(localStorage.getItem(preferencesKey));
  if (['compact','auto','large','xl'].includes(saved?.size)) preferences.size = saved.size;
  preferences.instant = saved?.instant === true;
} catch { /* Vẫn làm bài được khi trình duyệt chặn bộ nhớ. */ }

const sheet = document.getElementById('study-sheet');
const wideRoom = matchMedia('(min-width: 1040px) and (min-height: 650px)');
let practice = null;
let readerObserver;
function rememberPreferences() {
  try { localStorage.setItem(preferencesKey, JSON.stringify(preferences)); } catch {}
}
function panel(name, title, body) {
  sheet.className = 'study-sheet ' + name;
  sheet.innerHTML = `<section class="sheet-inner">
    <header class="sheet-heading"><h2 id="sheet-title">${esc(title)}</h2>
      <button class="tool-button" id="close-sheet" aria-label="Đóng">${icon('cross')}</button></header>
    <div class="sheet-content">${body}</div></section>`;
  sheet.querySelector('#close-sheet').onclick = ()=>sheet.close();
  if (!sheet.open) sheet.showModal();
  else sheet.querySelector('#close-sheet').focus({preventScroll:true});
}
sheet.addEventListener('click',e=>{if(e.target===sheet) sheet.close();});
sheet.addEventListener('close',()=>{if(!sheet.open) sheet.replaceChildren();});

function scopeLabel(scope) {
  if (scope.exam) return 'Giới hạn thi · '+scope.title;
  const {topic,q}=scope.rows[0];
  if (scope===bank.all) return 'Toàn bộ câu hỏi';
  if (scope===topicScope(topic)) return `${scope.title} · ${topicNames[topic.id]}`;
  return q.lesson ? `Bài ${q.lesson} · ${lessonTitles[q.lesson]}` : `${topicNames[topic.id]} · ${scope.title}`;
}
function scopePicker(current) {
  const options=Array.from(bank.scopes.values()).filter(scope=>scope.exam===current.exam).map(scope=>
    `<option value="${scope.id}" ${current===scope?'selected':''}>${esc(scopeLabel(scope))} (${scope.rows.length})</option>`);
  return `<label class="field-label">Phạm vi<select id="scope-choice">${options.join('')}</select></label>`;
}
function resetButton(scope,label) {
  return `<button class="reset-button" data-reset="${scope.id}" aria-haspopup="dialog">${icon('retry')}${esc(label)}</button>`;
}
function drillButton(scope,filter='all',label='Luyện nhanh') {
  return `<button class="btn drill-button" data-drill="${scope.id}" data-filter="${filter}" aria-haspopup="dialog">${icon('stack')}${esc(label)}</button>`;
}
function undoBanner() {
  return undoReset ? `<div class="undo-banner" role="status"><span>Đã đặt lại ${esc(undoReset.name)}.</span><button data-undo>Hoàn tác</button></div>` : '';
}
function studyBar() {
  const {rows}=bank.all;
  const count=bank.stats(rows,progress.answers);
  const done=rows.length-count.new;
  const resume=resumeRound();
  return `<section class="study-bar" aria-label="Tiến độ và luyện tập">
    <div class="overview"><div><strong>${done}/${rows.length} câu đã làm</strong>
      <span>${count.correct} đúng · ${count.wrong} sai</span></div>
      <progress max="${rows.length}" value="${done}" aria-label="Tiến độ toàn bộ"></progress></div>
    <div class="study-buttons">${drillButton(bank.all)}${resetButton(bank.all,'Làm lại từ đầu')}</div>
    ${resume}</section>${undoBanner()}`;
}
function navigate(hash) {
  if (sheet.open) sheet.close();
  if (hash!==location.hash) location.hash=hash;
  else { render(); main.focus({preventScroll:true}); }
}
function resetPanel(initial) {
  panel('study-config','Làm lại từ đầu',`${scopePicker(initial)}
    <div class="reset-summary" role="status"></div>
    <p class="form-note">Giữ nguyên cỡ chữ và chế độ chấm. Bạn có thể hoàn tác trước khi chấm câu tiếp theo, bắt đầu lượt mới hoặc tải lại trang.</p>
    <div class="form-actions"><button class="btn ghost" id="cancel-reset">Hủy</button>
    <button class="btn confirm" id="confirm-reset">Xác nhận làm lại</button></div>`);
  const select=sheet.querySelector('#scope-choice');
  const summary=sheet.querySelector('.reset-summary');
  const confirm=sheet.querySelector('#confirm-reset');
  const cancel=sheet.querySelector('#cancel-reset');
  function update() {
    const scope=bank.scopes.get(select.value);
    const count=bank.stats(scope.rows,progress.answers);
    const done=scope.rows.length-count.new;
    const full=scope===bank.all;
    const {hasPosition,clearRound,partialRound}=bank.resetImpact(progress,scope);
    summary.innerHTML=`<strong>${esc(scopeLabel(scope))}</strong>
      <p>${done ? `Xóa ${done} đáp án đã lưu${count.wrong?`, gồm ${count.wrong} câu trong Sổ câu sai`:''}.` : 'Chưa có đáp án đã lưu trong phạm vi này.'}
      ${clearRound?'Lượt luyện nhanh hiện tại cũng sẽ bị xóa.':partialRound?'Các câu thuộc phạm vi này trong lượt luyện nhanh sẽ được đặt lại.':''}
      ${scope.exam?'Thay đổi này cũng cập nhật tiến độ chung. Câu ngoài phạm vi vẫn giữ nguyên.':full?'':'Các phần khác vẫn giữ nguyên.'}</p>`;
    confirm.disabled=!done && !hasPosition && !clearRound && !partialRound;
  }
  select.onchange=update;
  cancel.onclick=()=>sheet.close();
  confirm.onclick=()=>{
    if (confirm.disabled) return;
    const scope=bank.scopes.get(select.value);
    const first=scope.rows[0];
    undoReset={state:progress,hash:location.hash||'#chu-de',name:scope===bank.all?'toàn bộ tiến độ':scope.title};
    progress=bank.reset(progress,scope);
    saveProgress();
    navigate(scope.exam?examLink(scope,0):scope===bank.all?'#chu-de':quizLink(first.topic,first.index));
  };
  update();
  cancel.focus({preventScroll:true});
}

// Lượt luyện nhanh có thứ tự và điểm riêng. Lần chấm gần nhất của mỗi câu
// vẫn cập nhật tiến độ chung và Sổ câu sai, kể cả khi đang ôn một câu cũ.
function roundRows() {
  return progress.round.keys.map(key=>bank.byKey.get(key));
}
function roundLink(offset) { return `#luot/${progress.round.id}/${offset+1}`; }
function summaryLink() { return '#tong-ket/'+progress.round.id; }
function resumeRound() {
  const round=progress.round;
  if (!round) return '';
  const rows=roundRows();
  const open=bank.nextOpen(rows,round.answers,round.last);
  const done=rows.length-bank.stats(rows,round.answers).new;
  const scope=bank.scopes.get(round.scope);
  return `<a class="resume-round" href="${open===-1?summaryLink():roundLink(open)}">
    <span>${scope.exam?'Giới hạn thi · ':''}${open===-1?'Kết quả lượt vừa làm':'Tiếp tục luyện nhanh'} · ${done}/${rows.length} câu</span>${icon('right')}</a>`;
}
function startRound(scope,rows,retry=false) {
  if (!rows.length) return;
  undoReset=retry ? {state:progress,hash:location.hash,name:'lượt luyện'} : null;
  const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  progress={...progress,round:{id,scope:scope.id,keys:rows.map(row=>row.key),answers:{},last:0}};
  saveProgress();
  navigate(roundLink(0));
}
function drillPanel(initial,filter='all',matches=null) {
  const round=progress.round;
  const pending=round && bank.nextOpen(roundRows(),round.answers)!==-1;
  const resume=pending && (!initial.exam || round.scope===initial.id);
  panel('study-config',initial.exam?'Luyện nhanh · Giới hạn thi':'Luyện nhanh',`
    ${matches ? `<p class="match-label">Luyện trong ${matches.length} câu đã lọc</p>`:scopePicker(initial)}
    <fieldset class="drill-options"><legend>Chọn câu</legend>
      <div class="mode-options">${[['all','Tất cả'],['new','Chưa làm'],['wrong','Câu sai']].map(([id,label])=>
        `<label><input type="radio" name="filter" value="${id}" ${filter===id?'checked':''}><span>${label}<b></b></span></label>`).join('')}</div>
    </fieldset>
    <fieldset class="drill-options"><legend>Số câu mỗi lượt</legend>
      <div class="limit-options">${[10,20,40,0].map(n=>`<label><input type="radio" name="limit" value="${n}" ${n===(filter==='wrong'||matches?0:10)?'checked':''}><span>${n||'Tất cả'}</span></label>`).join('')}</div>
    </fieldset>
    <label class="shuffle-option"><input type="checkbox" id="shuffle" checked> Trộn thứ tự câu hỏi</label>
    <p class="form-note" id="round-note">Đáp án cũ được ẩn. Chỉ những câu bạn chấm mới cập nhật tiến độ và Sổ câu sai.</p>
    ${pending?`<div class="pending-round">${resume?resumeRound():''}<p>Bắt đầu lượt mới sẽ thay lượt đang làm.</p></div>`:''}
    <button class="btn" id="start-round" aria-live="polite" aria-describedby="round-note"></button>`);
  const select=sheet.querySelector('#scope-choice');
  const scope=()=>select ? bank.scopes.get(select.value) : bank.all;
  const rows=()=>matches||scope().rows;
  const mode=()=>sheet.querySelector('[name=filter]:checked').value;
  const limit=()=>Number(sheet.querySelector('[name=limit]:checked').value);
  const start=sheet.querySelector('#start-round');
  function update() {
    const list=rows();
    const counts={...bank.stats(list,progress.answers),all:list.length};
    for (const input of sheet.querySelectorAll('[name=filter]')) {
      const count=counts[input.value];
      input.nextElementSibling.querySelector('b').textContent=count;
      input.disabled=!count;
    }
    const size=counts[mode()];
    start.disabled=!size;
    start.textContent=size ? `Bắt đầu · ${Math.min(size,limit()||size)} câu` :
      mode()==='wrong'?'Không có câu sai':'Không còn câu chưa làm';
  }
  sheet.querySelector('.sheet-content').onchange=update;
  start.onclick=()=>startRound(scope(),bank.select(rows(),progress.answers,mode(),limit(),sheet.querySelector('#shuffle').checked));
  update();
}
function scoreboard(st) {
  return `<div class="scoreboard"><div><strong>${st.correct}</strong>Đúng</div><div><strong>${st.wrong}</strong>Sai</div><div><strong>${st.new}</strong>Chưa làm</div></div>`;
}
function showRoundResult() {
  const {round}=progress;
  const scope=bank.scopes.get(round.scope);
  const rows=roundRows();
  const st=bank.stats(rows,round.answers);
  const done=rows.length-st.new;
  const next=bank.nextOpen(rows,round.answers);
  main.innerHTML=`<a class="back" href="${scope.exam?examHome(scope):'#chu-de'}">${icon('left')} ${scope.exam?'Giới hạn thi':'Chủ đề'}</a>
    <section class="result"><p class="kicker">${scope.exam?'Giới hạn thi · ':''}Luyện nhanh · ${rows.length} câu</p>
      <h1>${next<0?'Kết quả lượt luyện':'Tiến độ lượt luyện'}</h1>
      <p>Đã làm ${done}/${rows.length} câu${done?` · Đúng ${Math.round(100*st.correct/done)}% số câu đã làm`:''}.</p>
      <progress value="${done}" max="${rows.length}" aria-label="Tiến độ lượt luyện"></progress>
      ${scoreboard(st)}
      <div class="actions">
        ${next>=0?`<a class="btn" href="${roundLink(next)}">Làm tiếp ${st.new} câu chưa làm</a>`:''}
        ${st.wrong?`<button class="btn ${next>=0?'ghost':''}" id="retry-missed">Ôn lại ${st.wrong} câu sai</button>`:''}
        <button class="btn ghost" id="retry-round">${icon('retry')} Làm lại lượt này</button>
        ${drillButton(scope,'all','Chọn lượt mới')}
      </div>
      <h2 class="round-review-title">Xem lại từng câu</h2>
      <div class="round-review">${rows.map((row,i)=>{
        const state=bank.status(row,round.answers);
        return `<a href="${roundLink(i)}" class="jump ${state}" aria-label="${rowLabel(row,i,state)}">${i+1}</a>`;
      }).join('')}</div>
    </section>`;
  main.querySelector('#retry-round').onclick=()=>startRound(scope,rows,true);
  const missed=main.querySelector('#retry-missed');
  if (missed) missed.onclick=()=>startRound(scope,bank.select(rows,round.answers,'wrong'),true);
}
function rowLabel(row,position,status) {
  const names={new:'Chưa làm',correct:'Đúng',wrong:'Sai',read:'Đã xem'};
  const unit=row.q.lesson?'Bài '+row.q.lesson:'Chủ đề '+row.topic.id;
  return `${unit}, câu gốc ${row.q.number}, vị trí ${position+1}, ${names[status]}`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if (!button || button.disabled) return;
  if (button.hasAttribute('data-undo') && undoReset) {
    const {state,hash}=undoReset;
    undoReset=null;
    progress=state;
    saveProgress();
    navigate(hash);
  } else if (button.dataset.reset) {
    resetPanel(bank.scopes.get(button.dataset.reset));
  } else if (button.dataset.drill) {
    drillPanel(bank.scopes.get(button.dataset.drill),button.dataset.filter);
  }
});

function sizePanel() {
  const sizes=[['compact','Gọn'],['auto','Tự động'],['large','Lớn'],['xl','Rất lớn']];
  const prompt=practice.q.prompt;
  const sample=prompt.length>72?prompt.slice(0,72).replace(/\s+\S*$/, '')+'…':prompt;
  const canExpand=document.fullscreenEnabled && document.documentElement.requestFullscreen;
  panel('preferences','Hiển thị',`
    <h3>Cỡ chữ khi làm bài</h3>
    <div class="size-picker">${sizes.map(([id,name])=>`<button data-size="${id}" aria-pressed="${id===preferences.size}">${name}</button>`).join('')}</div>
    <p class="size-sample">${esc(sample)}</p>
    <p class="size-help">Chế độ tự động ưu tiên chữ lớn và thu gọn khoảng cách cho câu dài.</p>
    ${canExpand ? `<button class="expand-button" id="full-view">${icon('expand')} <span>${document.fullscreenElement?'Thoát toàn màn hình':'Toàn màn hình'}</span></button>`:''}
    <button class="study-primary" id="finish-size">Xong</button>`);
  sheet.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{
    preferences.size=b.dataset.size;
    rememberPreferences();
    sheet.querySelectorAll('[data-size]').forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
    document.body.dataset.readsize=preferences.size;
    fitReadingArea();
  });
  sheet.querySelector('#finish-size').onclick=()=>sheet.close();
  const expand=sheet.querySelector('#full-view');
  if (expand) expand.onclick=async()=>{
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
      sheet.close();
    } catch {
      expand.querySelector('span').textContent='Trình duyệt chưa hỗ trợ toàn màn hình';
      expand.disabled=true;
    }
  };
}
function helpPanel() {
  const {q, locked, picked}=practice;
  const correct=correctOptions(q);
  const verdict=correct.map(i=>`<p class="answer-line"><b>${letters[i]}</b><span>${esc(q.options[i])}</span></p>`).join('');
  const verdictTitle=q.provisional?'Đáp án tham khảo':correct.length>1?'Các đáp án được tính đúng':'Đáp án đúng';
  const detail=locked ? `<section class="answer-key"><h3>${verdictTitle}${!correct.includes(picked)?' · Bạn chọn '+letters[picked]:''}</h3>${verdict}</section>`:'';
  const references=[q.source,...(q.otherSources||[])].filter(Boolean).map(([name,url])=>
    `<a class="reference" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${icon('book')}${esc(name)} ↗</a>`).join('');
  const source=references ? `<div class="references">${references}</div>` : '';
  const solution=locked ? `<section class="solution"><h3>${correct.length>1?'Vì sao có hai đáp án?':'Giải thích'}</h3>
      <p>${esc(q.explanation)}</p>${q.note?`<p class="note"><b>${q.reviewFlag?'Lưu ý':'Đề gốc'}</b> ${esc(q.note)}</p>`:''}${source}</section>`:'';
  panel('study-help', (locked?'Lời giải':'Từ khóa')+(q.lesson?' · Bài '+q.lesson:'')+' · Câu '+q.number, `${detail}${memoryBox(q)}${solution}`);
}
function sourcePanel() {
  const {q}=practice;
  panel('study-source','Tư liệu · Câu '+q.number,`<p class="passage-text">${esc(q.passage)}</p><p class="source-prompt">${markedPrompt(q)}</p>`);
}
// Trong một lượt trộn, số thứ tự dành cho điều hướng. Số câu trên đề
// và vị trí dùng để lưu đáp án luôn thuộc ngân hàng gốc.
function questionSet({topic,index,review,offset,examScope,examOffset}) {
  const row=rowAt(topic,index);
  if (examScope) {
    const {rows}=examScope;
    return {rows,position:examOffset,total:rows.length,current:examOffset,
      title:'Ôn thi',scope:examScope,examScope,numbered:true,answers:progress.answers,
      link:i=>examLink(examScope,i),summary:examHome(examScope)};
  }
  if (offset!==undefined) {
    const rows=roundRows();
    const scope=bank.scopes.get(progress.round.scope);
    return {rows,position:offset,total:rows.length,current:offset,link:roundLink,
      title:scope.exam?'Ôn thi':'Luyện nhanh',answers:progress.round.answers,summary:summaryLink(),numbered:true,examScope:scope.exam?scope:null};
  }
  if (review) {
    const rows=bank.all.rows.filter(item=>item===row || bank.status(item,progress.answers)==='wrong');
    const current=rows.indexOf(row);
    return {rows,current,position:current,total:rows.length,title:'Sổ câu sai',numbered:true,
      link:i=>quizLink(rows[i].topic,rows[i].index,true),summary:'#cau-sai',answers:progress.answers};
  }
  const scope=row.q.lesson?row.group:topicScope(topic);
  return {rows:row.group.rows,current:row.offset,position:row.q.lesson?row.offset:index,
    total:scope.rows.length,title:scope.title,scope,answers:progress.answers,
    link:i=>quizLink(topic,row.group.rows[i].index),summary:'#ket-qua/'+topic.id};
}
function positionButton(position,total) {
  return `<button id="open-index" class="position-button" aria-haspopup="dialog" aria-label="Danh sách câu hỏi, vị trí ${position} trên ${total}">${icon('grid')} <span>${position} / ${total}</span></button>`;
}
function practiceHeader(topic,index,set,repeat) {
  const q=topic.questions[index];
  const title=set.numbered?set.title:q.lesson?'Bài '+q.lesson:topicNames[topic.id];
  const position=set.position+1;
  const review=set.summary==='#cau-sai';
  const back=set.examScope?examHome(set.examScope):review?'#cau-sai':'#chu-de';
  const {lesson}=exam.info.get(rowAt(topic,index).key);
  const section=set.examScope?'Bài '+lesson+' · '+exam.titles[lesson]:q.lesson?q.section:topic.title;
  return `<header class="study-header"><div class="study-toolbar">
      <a class="study-return" href="${back}" aria-label="${set.examScope?'Về giới hạn thi':review?'Về sổ câu sai':'Về trang chủ đề'}">${icon('left')}<span class="mark" aria-hidden="true">✦</span><span class="practice-brand">Sử ký</span></a>
      <h1><span class="short-title">${title}</span><span class="full-title">${set.numbered?title+' · ':''}${esc(section)}</span><span class="compact-title">Câu ${q.number}${repeat?'*':''}</span></h1>
      ${q.passage?`<button class="compact-source" aria-haspopup="dialog" aria-label="Đọc tư liệu">${icon('book')} Tư liệu</button>`:''}
      ${set.examScope ? `<a class="study-nav" href="${back}">Giới hạn thi</a>
        <a class="study-nav" href="#chu-de">Bộ ${bank.all.rows.length} câu</a>` :
        `<a class="study-nav" href="#tu-khoa/${topic.id}">Sổ từ khóa</a>
        <a class="study-nav" href="#cau-sai">Sổ câu sai</a>`}
      <button class="type-control" id="open-size" aria-haspopup="dialog" aria-label="Cỡ chữ và hiển thị"><span aria-hidden="true">Aa</span><span class="type-caption">Cỡ chữ</span></button>
      ${positionButton(position,set.total)}
    </div><div class="location-track" aria-hidden="true"><span style="width:${100*position/set.total}%"></span></div>${undoBanner()}</header>`;
}
function destinations(state) {
  const {topic,index,review,set,q}=state;
  if (set.numbered) {
    const {current,total,link,summary}=set;
    const last=current+1===total;
    return {prev:current?link(current-1):null,dest:last?summary:link(current+1),
      action:last?(review?'Về sổ sai':'Kết quả'):'Câu tiếp', skip:last?(review?'Về sổ':'Kết quả'):'Bỏ qua'};
  }
  const last=index+1===topic.questions.length;
  const nextLesson=!last && q.lesson && topic.questions[index+1].lesson!==q.lesson ? topic.questions[index+1].lesson : null;
  return {prev:index>0?quizLink(topic,index-1):null,dest:last?set.summary:quizLink(topic,index+1),
    action:last?'Kết quả':nextLesson?'Bài '+nextLesson:'Câu tiếp',skip:last?'Kết quả':'Bỏ qua'};
}
function drawChoices(q,picked,locked) {
  const accepted=correctOptions(q);
  return q.options.map((option,i)=>{
    const good=locked&&!q.ungraded&&accepted.includes(i);
    const bad=locked&&!q.ungraded&&picked===i&&!good;
    const state=good?'is-correct':bad?'is-wrong':'';
    return `<label class="choice ${state}"><input type="radio" name="choice" value="${i}" ${picked===i?'checked':''} ${locked?'disabled':''}>
      <span class="letter">${letters[i]}${good||bad?icon(good?'check':'cross'):''}</span><span class="answer-text">${esc(option)}</span>
      ${good||bad?`<span class="sr-text">${good?'Đáp án đúng':'Đáp án sai'}${picked===i?', đã chọn':''}</span>`:''}</label>`;
  }).join('');
}
function resultBadge(q,picked) {
  const choices=correctOptions(q);
  const ok=choices.includes(picked);
  return `<strong class="feedback ${ok||q.ungraded?'ok':'miss'}" role="status">${icon(ok?'check':'cross')}
    <span>${q.ungraded?'Câu tham khảo':(ok?'Đúng · ':'Sai · Đáp án ')+choices.map(i=>letters[i]).join('/')}</span></strong>`;
}
function footerControls(state) {
  const {locked,picked,q}=state;
  const {prev,dest,action,skip:skipText}=destinations(state);
  const left=prev?`<a class="step-link" id="prev-question" href="${prev}" aria-label="Câu trước">${icon('left')}<span>Trước</span></a>`:
    `<button class="step-link" disabled aria-label="Câu trước">${icon('left')}<span>Trước</span></button>`;
  const go=`<a class="study-primary" id="continue" href="${dest}">${action} ${icon('right')}</a>`;
  const check=`<button class="study-primary" id="grade" aria-label="Kiểm tra đáp án" ${picked===null?'disabled':''}>${icon('checkCircle')} Kiểm tra</button>`;
  const skip=`<a class="step-link" id="skip-question" href="${dest}">${skipText} ${icon('right')}</a>`;
  const redo=`<button class="step-link" id="redo">${icon('retry')} Làm lại</button>`;
  return `<footer class="study-footer">
    <div class="study-extras">
      ${locked?resultBadge(q,picked):`<button id="quick" role="switch" aria-checked="${preferences.instant}" aria-label="Chấm ngay khi chọn đáp án"><span class="switch-track"></span>Chấm ngay</button>`}
      <button id="read-more" class="step-reader" hidden>${icon('right')}</button>
      <button id="open-help" aria-haspopup="dialog" aria-label="${locked?'Xem lời giải và từ khóa':'Từ khóa và kiến thức cần nhớ'}">${icon(locked?'book':'bulb')} ${locked?'Xem lời giải':'Từ khóa'}</button>
    </div>
    <div class="study-actions">${left}${locked?go:check}${locked?redo:skip}</div>
  </footer>`;
}

function listContents() {
  const {topic,set,q,review}=practice;
  const {rows,current,link,numbered,answers,scope}=set;
  const total=Math.ceil(rows.length/pageSize);
  const cells=rows.slice(page*pageSize,(page+1)*pageSize).map((row,i)=>{
    const n=page*pageSize+i;
    const status=bank.status(row,answers);
    const label=rowLabel(row,numbered?n:row.q.lesson?row.offset:row.index,status);
    const num=numbered?n+1:row.q.number+(row.repeated?'*':'');
    return `<a class="jump ${status} ${n===current?'current':''}" ${n===current?'aria-current="step"':''} href="${link(n)}" aria-label="${label}" title="${label}">${num}</a>`;
  }).join('');
  const unit=set.examScope ? 'Bài '+exam.info.get(rows[current].key).lesson : q.lesson?'Bài '+q.lesson:topicNames[topic.id];
  const filter=numbered ? `<p class="set-caption">${set.title} · ${unit} · ${questionName(rows[current])}</p>` :
    `<select id="section" aria-label="Nhóm câu">${Array.from(bank.sections.get(topic.id),([name,section])=>
      `<option value="${section.rows[0].index}" ${name===q.section?'selected':''}>${esc(name)}</option>`).join('')}</select>`;
  const count=bank.stats(scope?scope.rows:rows,answers);
  const rangeLabel=n=>{
    const i=n*pageSize, j=Math.min(i+pageSize,rows.length)-1;
    const first=numbered?i+1:rows[i].q.number, last=numbered?j+1:rows[j].q.number;
    return first===last?'Câu '+first:`Câu ${first}–${last}`;
  };
  const firstNew=bank.nextOpen(rows,answers);
  const status=review ? `Còn ${count.wrong} câu sai` : `${set.title} · ${set.total-count.new}/${set.total} đã làm`;
  const endLabel=review?'Về Sổ câu sai':scope?.exam?'Tiến độ phần đã lọc':numbered?'Kết quả lượt luyện':'Kết quả chủ đề';
  return `<div class="list-controls">
    ${filter}
    <div class="list-paging">
      <button class="tool-button" id="prev-page" aria-label="Trang trước" ${page===0?'disabled':''}>${icon('left')}</button>
      <select aria-label="Trang câu hỏi" id="jump-page">${Array.from({length:total},(_,n)=>`<option value="${n}" ${page===n?'selected':''}>${rangeLabel(n)}</option>`).join('')}</select>
      <button class="tool-button" id="next-page" aria-label="Trang sau" ${page+1===total?'disabled':''}>${icon('right')}</button>
    </div>
    <div class="jump-grid">${cells}</div></div>
    <div class="group-status">${status}
      ${firstNew>=0 && firstNew!==current && !review ? `<a class="first-new" href="${link(firstNew)}">Câu chưa làm ${icon('right')}</a>` : ''}
    </div>
    ${review?'':`<div class="list-stats">
      <span><b>${count.correct}</b> Đúng</span><span><b>${count.wrong}</b> Sai</span><span><b>${count.new}</b> Chưa làm</span>
    </div>`}
    <div class="list-tools">
      <a class="list-summary" href="${set.summary}">${endLabel} ${icon('right')}</a>
      ${scope?resetButton(scope,scope.exam?'Làm lại phần này':'Làm lại '+scope.title.toLowerCase()):''}
      ${set.examScope ? `<a href="${examHome(set.examScope)}">${icon('flag')} Giới hạn thi</a>
        <a href="#chu-de">${icon('book')} Bộ ${bank.all.rows.length} câu</a>` :
        `<a href="#tu-khoa/${topic.id}">${icon('book')} Sổ từ khóa</a>
        ${review?'':`<a href="#cau-sai">${icon('retry')} Sổ câu sai</a>`}`}
    </div>
    ${canSave?'':'<p class="session-only">Tiến độ chỉ được giữ trong phiên này.</p>'}`;
}
function fillList(el) {
  const {topic}=practice;
  el.innerHTML=listContents();
  const section=el.querySelector('#section');
  if(section) section.onchange=e=>{location.hash=quizLink(topic,Number(e.target.value));};
  function turnPage(n,id){
    page=n;
    fillList(el);
    const focus=el.querySelector(id+':enabled')||el.querySelector('#jump-page');
    focus.focus({preventScroll:true});
  }
  el.querySelector('#prev-page').onclick=()=>turnPage(page-1,'#prev-page');
  el.querySelector('#next-page').onclick=()=>turnPage(page+1,'#next-page');
  el.querySelector('#jump-page').onchange=e=>turnPage(Number(e.target.value),'#jump-page');
  const same=el.querySelector('.jump.current');
  if(same) same.onclick=e=>{
    if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
      e.preventDefault();
      if(sheet.open) sheet.close();
      document.getElementById('reader').scrollTop=0;
    }
  };
}
function mountIndex() {
  if(!practice) return;
  const aside=main.querySelector('.practice-index');
  if(sheet.open && sheet.classList.contains('study-list')) sheet.close();
  aside.replaceChildren();
  if(wideRoom.matches){
    const {position,total}=practice.set;
    aside.innerHTML=`<header><h2>Danh sách câu</h2><span>${position+1} / ${total}</span></header><div class="index-body"></div>`;
    fillList(aside.querySelector('.index-body'));
  }
}
wideRoom.addEventListener('change',mountIndex);

// Đo phần chữ thực tế sau khi phông tải xong hoặc khi xoay màn hình.
// Thử thu khoảng cách trước. Cỡ do người dùng chọn luôn được giữ nguyên.
function fitReadingArea() {
  if (!practice) return;
  const {reader, block}=practice;
  const height=reader.clientHeight;
  if(!height) return;
  const levels=preferences.size==='auto'?['roomy','normal','snug','dense','fit','slim','short','micro']:['roomy','normal','snug','dense'];
  for(const level of levels) {
    block.dataset.space=level;
    if(block.offsetHeight<=height) break;
  }
  const overflow=reader.scrollHeight>height+1;
  reader.tabIndex=overflow?0:-1;
  updatePaging();
}
function updatePaging() {
  const {reader}=practice;
  const more=main.querySelector('#read-more');
  const up=reader.scrollTop>1;
  const down=reader.scrollHeight-reader.clientHeight-reader.scrollTop>1;
  more.hidden=!up&&!down;
  more.dataset.direction=down?'down':'up';
  more.setAttribute('aria-label',down?'Xem tiếp phần câu hỏi':'Trở về đầu câu hỏi');
  more.title=more.getAttribute('aria-label');
}
function recordAnswer() {
  const state=practice;
  if(state.locked || state.picked===null) return;
  const {topic,index,review,picked,set}=state;
  const key=rowAt(topic,index).key;
  undoReset=null;
  main.querySelector('.undo-banner')?.remove();
  progress.answers[key]=picked;
  if (set.answers!==progress.answers) set.answers[key]=picked;
  saveProgress();
  refreshNav(review);
  state.locked=true;
  fillAnswerArea();
  main.querySelector('#continue').focus({preventScroll:true});
}
function fillAnswerArea() {
  const state=practice;
  const {q,locked,picked}=state;
  const field=main.querySelector('.choices');
  field.innerHTML=drawChoices(q,picked,locked);
  const actions=main.querySelector('.action-slot');
  actions.innerHTML=footerControls(state);
  if(!locked){
    const grade=actions.querySelector('#grade');
    const quick=actions.querySelector('#quick');
    const syncButton=()=>{
      grade.disabled=state.picked===null;
      grade.innerHTML=preferences.instant&&grade.disabled?'Chọn đáp án':icon('checkCircle')+' Kiểm tra';
    };
    syncButton();
    quick.onclick=()=>{
      preferences.instant=!preferences.instant;
      rememberPreferences();
      quick.setAttribute('aria-checked',String(preferences.instant));
      syncButton();
    };
    field.onchange=e=>{
      if (state.locked) return;
      state.picked=Number(e.target.value);
      if(preferences.instant) recordAnswer();
      else syncButton();
    };
    grade.onclick=recordAnswer;
  } else {
    field.onchange=null;
    actions.querySelector('#redo').onclick=()=>{
      // Khi ôn lỗi, giữ câu trong sổ cho tới khi thực sự trả lời đúng.
      if (!state.review) {
        const previous=bank.restore(progress);
        undoReset={state:previous,hash:location.hash,name:'câu '+state.q.number};
        delete state.set.answers[rowAt(state.topic,state.index).key];
        saveProgress();
        refreshNav(false);
        main.querySelector('.undo-banner')?.remove();
        main.querySelector('.study-header').insertAdjacentHTML('beforeend',undoBanner());
      }
      state.picked=null; state.locked=false;
      fillAnswerArea();
      state.reader.scrollTop=0;
      field.querySelector('input').focus({preventScroll:true});
    };
  }
  main.querySelector('#read-more').onclick=e=>{
    const goDown=e.currentTarget.dataset.direction==='down';
    state.reader.scrollTop=goDown?state.reader.scrollTop+Math.max(48,state.reader.clientHeight-48):0;
    updatePaging();
  };
  actions.querySelector('#open-help').onclick=helpPanel;
  mountIndex();
  updatePaging();
}
function showQuestion(route,remember) {
  const {topic,index,review,offset}=route;
  const {q,repeated:repeat}=rowAt(topic,index);
  const set=questionSet(route);
  page=Math.floor(set.current/pageSize);
  if (remember && route.examScope) {
    const id=route.examScope.id, key=rowAt(topic,index).key;
    if (progress.last[id]!==key) {
      progress.last[id]=key;
      saveProgress();
    }
  } else if (remember && offset!==undefined) {
    if (progress.round.last!==offset) {
      progress.round.last=offset;
      saveProgress();
    }
  } else if (remember && !review) {
    const lessonKey='lesson-'+q.lesson;
    if (progress.last[topic.id]!==index || (q.lesson && progress.last[lessonKey]!==index)) {
      progress.last[topic.id]=index;
      if(q.lesson) progress.last[lessonKey]=index;
      saveProgress();
    }
  }
  document.body.classList.add('in-practice');
  document.body.dataset.readsize=preferences.size;
  const picked=review?null:bank.answer(rowAt(topic,index),set.answers);
  const groupLabel=set.examScope ? examLessonLabel(rowAt(topic,index)) : set.numbered ? (q.lesson?'Bài '+q.lesson:topicNames[topic.id]) : q.lesson?lessonYears[q.lesson]:q.section;
  main.innerHTML=`${practiceHeader(topic,index,set,repeat)}
    <div class="practice-layout">
      <article class="practice-card" aria-labelledby="prompt">
        <div class="reading-area" id="reader" role="region" aria-label="Đề và các lựa chọn">
          <div class="question-block">
            <div class="question-top">
              <span class="serial">${questionName(rowAt(topic,index))}</span>
              <span class="group-label">${repeat&&!set.examScope?'Lần 2 trong nhóm':esc(groupLabel)}</span>
              ${q.passage?`<button id="read-source" aria-haspopup="dialog">${icon('book')} Đọc tư liệu</button>`:''}
            </div>
            <h2 class="prompt" id="prompt">${markedPrompt(q)}</h2>
            <fieldset class="choices${q.options.every(a=>a.length<=24)?' brief':''}" aria-labelledby="prompt"></fieldset>
          </div>
        </div>
        <div class="action-slot"></div>
      </article>
      <aside class="practice-index" aria-label="Danh sách câu"></aside>
    </div>`;
  const reader=document.getElementById('reader');
  practice={topic,index,review,set,q,picked,locked:picked!==null,reader,block:reader.firstElementChild};
  main.querySelector('#open-index').onclick=()=>{
    panel('study-list','Danh sách câu','');
    fillList(sheet.querySelector('.sheet-content'));
  };
  main.querySelector('#open-size').onclick=sizePanel;
  main.querySelectorAll('#read-source,.compact-source').forEach(b=>b.onclick=sourcePanel);
  reader.onscroll=()=>{if(practice?.reader===reader) updatePaging();};
  fillAnswerArea();
  fitReadingArea();
  if ('ResizeObserver' in window) {
    let width=reader.clientWidth, height=reader.clientHeight;
    readerObserver=new ResizeObserver(()=>{
      if (practice?.reader!==reader || (width===reader.clientWidth && height===reader.clientHeight)) return;
      width=reader.clientWidth;
      height=reader.clientHeight;
      fitReadingArea();
    });
    readerObserver.observe(reader);
  }
}
document.fonts?.addEventListener('loadingdone',fitReadingArea);
if (!('ResizeObserver' in window)) window.addEventListener('resize',fitReadingArea);
document.addEventListener('keydown',event=>{
  if(!practice||sheet.open||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||event.isComposing||event.defaultPrevented) return;
  if(event.target.closest('select,textarea,[contenteditable]')) return;
  const key=event.key.toUpperCase();
  if(/^[A-D1-4]$/.test(key)&&!practice.locked){
    const i=Number(key)?Number(key)-1:letters.indexOf(key);
    const input=main.querySelectorAll('.choice input')[i];
    if(!event.repeat&&input){ input.focus({preventScroll:true}); input.closest('label').scrollIntoView({block:'nearest'}); input.click(); }
    event.preventDefault();
  } else if (event.key==='Enter'&&!event.target.closest('a,button,summary')) {
    event.preventDefault();
    if(!event.repeat) main.querySelector(practice.locked?'#continue':'#grade')?.click();
  } else if(event.key==='Enter'&&event.repeat) event.preventDefault();
});

function render(remember=true) {
  if (!ready) {
    main.innerHTML='<div class="empty"><h2>Chưa tải đủ câu hỏi</h2><p>Tiến độ của bạn vẫn được giữ nguyên. Hãy kiểm tra kết nối rồi thử lại.</p><button class="btn" id="reload">Tải lại trang</button></div>';
    main.querySelector('#reload').onclick=()=>location.reload();
    return;
  }
  window.SU_MOCK_EXAMS?.stopTimer();
  const rawParts = location.hash.slice(1).split('?')[0].split('/');
  const route = getRoute();
  const {topic,index,view,review} = route;
  if (sheet.open) sheet.close();
  const examDlg = document.getElementById('exam-dialog');
  if (examDlg?.open) examDlg.close();
  readerObserver?.disconnect();
  practice=null;
  document.body.classList.remove('in-practice');
  document.body.removeAttribute('data-readsize');
  const isMockRetry = view === 'on-lai-de';
  refreshNav(view==='cau-sai'||review||isMockRetry);
  if (view==='de-thi' && window.SU_MOCK_EXAMS) window.SU_MOCK_EXAMS.showHub(main, () => refreshNav(false));
  else if (view==='de' && window.SU_MOCK_EXAMS) window.SU_MOCK_EXAMS.showExam(main, rawParts[1], rawParts[2], () => refreshNav(false));
  else if (view==='on-lai-de' && window.SU_MOCK_EXAMS) window.SU_MOCK_EXAMS.showRetry(main, rawParts[1], rawParts[2], rawParts[3], () => refreshNav(true));
  else if (view==='chum-ds' && window.SU_CHUM_DS) window.SU_CHUM_DS.showPractice(main, rawParts[1]);
  else if (view==='trong-tam' && window.SU_CORE_GUIDE) window.SU_CORE_GUIDE.showGuide(main);
  else if (view==='tu-khoa') showKeywords(topic);
  else if (view==='gioi-han') showExam(route.scope,route.removed);
  else if (view==='doi-chieu') showAnswerSheet();
  else if (view==='cau-sai') showReview();
  else if (view==='ket-qua' && topic) showResult(topic);
  else if (view==='tong-ket') showRoundResult();
  else if ((view==='luyen'||view==='luot'||view==='thi'||review) && topic?.questions[index]) showQuestion(route,remember);
  else {
    showHome();
    if (view==='expired') main.insertAdjacentHTML('afterbegin','<p class="expired" role="status">Lượt luyện này đã được thay thế hoặc không có trên trình duyệt này. Bạn có thể bắt đầu lượt mới.</p>');
  }
  document.title = (practice ? 'Câu '+practice.q.number+' · '+(practice.q.lesson?practice.q.section:practice.topic.title) : main.querySelector('h1,.de-t-title')?.textContent || 'Ôn tập Lịch sử 12')+' · Sử ký';
  window.scrollTo(0,0);
}

// Không để một thẻ cũ ghi đè tiến độ sau khi đặt lại ở thẻ khác.
// Chỉ đổi vị trí đọc thì không cần dựng lại màn hình hoặc mất lựa chọn nháp.
function syncStorage() {
  if (!ready || !canSave) return;
  const latest=readProgress();
  const previous=progress;
  if (JSON.stringify(previous.answers)===JSON.stringify(latest.answers) &&
      previous.round?.id===latest.round?.id &&
      JSON.stringify(previous.round?.answers)===JSON.stringify(latest.round?.answers)) {
    progress.last=latest.last;
    if (progress.round) progress.round.last=latest.round.last;
    return;
  }
  const draft=practice && !practice.locked ? practice.picked : null;
  const inRound=practice?.set.answers===previous.round?.answers && !!previous.round;
  const sameContext=!inRound || previous.round.id===latest.round?.id;
  undoReset=null;
  progress=latest;
  if ((getRoute().view==='tu-khoa' || getRoute().view==='trong-tam' || getRoute().view==='chum-ds') && !sheet.open) {
    refreshNav(false);
    return;
  }
  render(false);
  if (draft!==null && sameContext && practice && !practice.locked) {
    practice.picked=draft;
    fillAnswerArea();
  }
}
window.addEventListener('storage',event=>{
  if (event.key==='su-ky-12-chum-ds-v1') {
    window.SU_CHUM_DS?.syncFromStorage();
    const h = location.hash.split(/[/?]/)[0];
    if (h==='#chum-ds' || !h || h==='#chu-de') render(false);
    return;
  }
  if (event.key==='su-ky-12-de-cki-v1') {
    window.SU_MOCK_EXAMS?.syncFromStorage();
    const h = location.hash.split(/[/?]/)[0];
    if (h==='#de-thi' || h==='#de' || h==='#on-lai-de' || h==='#cau-sai' || !h || h==='#chu-de') render(false);
    else refreshNav(false);
    return;
  }
  if (event.key===storageKey || event.key===null) syncStorage();
});
window.addEventListener('pageshow',event=>{ if (event.persisted) syncStorage(); });
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange',()=>{ render(); main.focus({preventScroll:true}); });
render();
