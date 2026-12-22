'use strict';

const topics = window.QUIZ_TOPICS || [];
const main = document.getElementById('main');
const storageKey = 'su-ky-12-hki-v1';
const letters = 'ABCD';
let progress = readProgress();
let page = 0;
const pageSize = 20;
let canSave = true;

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return { answers: stored?.answers || {}, last: stored?.last || {} };
  } catch {
    return { answers: {}, last: {} };
  }
}

function saveProgress() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
  catch {
    canSave = false;
    document.getElementById('storage-note').textContent = 'Tiến độ chỉ được giữ trong phiên này.';
  }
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

function key(topic, index) { return topic.id + '-' + index; }
function answerAt(topic, index) {
  const value = progress.answers[key(topic,index)];
  return Number.isInteger(value) && value >= 0 && value < topic.questions[index].options.length ? value : null;
}
function correctOptions(q) { return q.accepted || [q.answer]; }
function statusAt(topic, index) {
  const answer = answerAt(topic,index);
  if (answer === null) return 'new';
  const q = topic.questions[index];
  if (q.ungraded) return 'read';
  return correctOptions(q).includes(answer) ? 'correct' : 'wrong';
}
function stats(topic) {
  const totals = {new:0,correct:0,wrong:0,read:0};
  topic.questions.forEach((_,index) => totals[statusAt(topic,index)]++);
  return totals;
}
function quizLink(topic,index,retry=false) { return '#' + (retry ? 'on-lai' : 'luyen') + '/' + topic.id + '/' + (index+1); }
function lastIndex(topic) {
  const idx = progress.last[topic.id];
  return Number.isInteger(idx) && topic.questions[idx] ? idx : 0;
}

function refreshNav(isReview) {
  const inCues=location.hash.split(/[/?]/)[0]==='#tu-khoa';
  document.getElementById('keywords-nav').toggleAttribute('data-active',inCues);
  document.getElementById('topics-nav').toggleAttribute('data-active',!isReview && !inCues);
  document.getElementById('review-nav').toggleAttribute('data-active',isReview);
  const wrong = topics.reduce((n,t) => n + stats(t).wrong,0);
  document.getElementById('wrong-count').textContent = wrong ? String(wrong) : '';
}

const topicNames = {1:'Thế giới', 2:'ASEAN', 3:'Việt Nam'};
const lessonTitles = {
  6:'Cách mạng tháng Tám', 7:'Kháng chiến chống Pháp',
  8:'Kháng chiến chống Mỹ', 9:'Bảo vệ Tổ quốc'
};
const lessonYears = {6:'1945', 7:'1945–1954', 8:'1954–1975', 9:'Sau tháng 4-1975'};

// Giữ nguyên khóa theo vị trí trong chủ đề. Số in trên đề có thể lặp hoặc nhảy.
function groupIndexes(topic,section) {
  return topic.questions.flatMap((q,i)=>q.section===section?[i]:[]);
}
function studyGroup(topic,section) {
  const ids=groupIndexes(topic,section);
  const done=ids.filter(i=>answerAt(topic,i)!==null).length;
  const last=progress.last['lesson-'+topic.questions[ids[0]].lesson];
  const start=ids.includes(last) ? ids.indexOf(last) : 0;
  const next=[...ids.slice(start),...ids.slice(0,start)].find(i=>answerAt(topic,i)===null);
  return {ids,done,next:next??ids[0]};
}
function lessonCard(topic) {
  const {questions}=topic;
  const done=questions.length-stats(topic).new;
  const groups=[...new Set(questions.map(q=>q.section))];
  const links=groups.map(section=>{
    const {ids,done,next}=studyGroup(topic,section);
    const {lesson}=questions[next];
    const total=ids.length;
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
  const resume=done && done<questions.length ? studyGroup(topic,questions[last].section) : null;
  return `<article class="topic-card topic-3">
    <div class="lesson-heading"><div><p class="kicker">Chủ đề 03 <span>${done?done+'/':''}${questions.length} câu</span></p>
      <h3>${esc(topic.title)}</h3></div>
      <div class="lesson-actions">
        <a class="topic-results" href="#ket-qua/3">Tiến độ ${icon('right')}</a>
        ${resume && resume.done<resume.ids.length ? `<a class="btn topic-btn" href="${quizLink(topic,resume.next)}">Tiếp bài ${questions[last].lesson} · Câu ${questions[resume.next].number} ${icon('right')}</a>` : ''}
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
  const added=topic.questions.findIndex(q=>q.number===(topic.id===1?200:193));
  const bonus=added<0?'':`<a class="bonus" href="${quizLink(topic,added)}"><span>Bổ sung</span> Câu ${topic.questions[added].number}–${topic.questions[count-1].number} ${icon('right')}</a>`;
  const art = topic.id === 1 ? 'world.webp' : 'asean.webp';
  return `<article class="topic-card topic-${topic.id}">
    <div class="card-main"><div class="card-map" style="background-image:url('./${art}')" aria-hidden="true"></div>
      <div class="card-text"><p class="kicker">Chủ đề ${String(topic.id).padStart(2,'0')}</p>
      <h3>${esc(topic.title)}</h3><p class="card-meta">${icon('stack')} ${count} câu hỏi</p></div></div>
    <div class="card-base"><div class="card-progress"><span>${done ? `${done}/${count} câu đã làm` : 'Chưa bắt đầu'}</span><progress value="${done}" max="${count}" aria-label="Tiến độ chủ đề ${topic.id}"></progress></div>
    <a class="btn topic-btn" href="${doneAll ? '#ket-qua/'+topic.id : quizLink(topic,lastIndex(topic))}">${doneAll ? 'Xem kết quả' : done ? 'Tiếp tục ôn' : 'Vào ôn tập'}</a></div>${bonus}</article>`;
}

function showHome() {
  const total = topics.reduce((s,t) => s+t.questions.length,0);
  main.innerHTML = `<section class="hero"><div class="hero-map" aria-hidden="true"></div><div class="hero-text">
    <p class="kicker light"><span></span> Ôn tập học kì I</p>
    <h1>Trắc nghiệm <em>Lịch sử 12</em></h1>
    <div class="hero-meta"><span>${icon('book')} ${topics.length} chủ đề</span><i></i><span>${icon('stack')} ${total} câu hỏi</span></div></div></section>
    <section class="library"><div class="section-title"><h2>Chọn chủ đề</h2><div class="library-links">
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
  let total = 0, flagged = 0;
  for (const topic of topics) {
    topic.questions.forEach((q,index)=>{
      const range = limits[q.lesson || topic.id];
      if (!range || q.number<range[0] || q.number>range[1]) return;
      const label=q.lesson ? 'Bài '+q.lesson : 'Chủ đề '+topic.id;
      if (!groups.has(label)) groups.set(label,{title:lessonTitles[q.lesson]||topicNames[topic.id],items:[]});
      const row={q,label,url:quizLink(topic,index)};
      groups.get(label).items.push(row);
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
    </div>
    <div class="key-columns">
      <section><h2>${changed.length} câu đổi đáp án</h2>
        <p>Mở từng câu để xem lý do. Riêng câu 40 Bài 7 tạm chọn B vì các nguồn còn khác nhau.</p>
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
  filter.onchange=()=>{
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
  main.innerHTML = `<section class="page-title"><p class="kicker">Ôn tập cá nhân</p><h1>Sổ câu sai</h1><p>${count ? count + ' câu cần ôn lại. Trả lời đúng để đưa câu ra khỏi sổ.' : 'Những câu bạn trả lời sai sẽ xuất hiện ở đây để bạn làm lại.'}</p></section>${blocks || `<div class="empty">${icon('book')}<h2>Chưa có câu sai</h2><a class="btn" href="#chu-de">Chọn chủ đề ôn tập</a></div>`}`;
}

function showResult(topic) {
  const st = stats(topic);
  const count = topic.questions.length;
  const done = count - st.new;
  const next = topic.questions.findIndex((_,i)=>answerAt(topic,i)===null);
  const breakdown = topic.id===3 ? `<div class="breakdown">${[...new Set(topic.questions.map(q=>q.section))].map(section=>{
    const {ids,done,next}=studyGroup(topic,section);
    const correct=ids.filter(i=>statusAt(topic,i)==='correct').length;
    return `<a href="${quizLink(topic,next)}"><strong>${esc(section)}</strong><span>${correct} đúng · ${done-correct} sai · ${ids.length-done} chưa làm ${icon('right')}</span></a>`;
  }).join('')}</div>` : '';
  main.innerHTML = `<a class="back" href="#chu-de">${icon('left')} Chủ đề</a><section class="result"><p class="kicker">Kết quả · Chủ đề ${topic.id}</p><h1>${esc(topic.title)}</h1>
    <p>Đã làm ${done} trên ${count} câu.</p><progress max="${count}" value="${done}" aria-label="Tiến độ"></progress>
    <div class="scoreboard"><div><strong>${st.correct}</strong>Đúng</div><div><strong>${st.wrong}</strong>Sai</div><div><strong>${st.new}</strong>Chưa làm</div></div>
    ${breakdown}<div class="actions"><a class="btn" href="${quizLink(topic,next===-1 ? 0 : next)}">${next===-1 ? 'Xem lại bài' : 'Làm tiếp câu chưa trả lời'}</a>${st.wrong ? '<a class="btn ghost" href="#cau-sai">Mở sổ câu sai</a>' : ''}</div></section>`;
}

function getRoute() {
  const [view,id,pos] = location.hash.slice(1).split('?')[0].split('/');
  const topic = topics.find(t => String(t.id)===id);
  const index = Number(pos)-1;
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

function showKeywords(chosenTopic) {
  const rows=topics.flatMap(t=>t.questions.map((q,index)=>({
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
      <div class="cue-status"><span id="cue-count" role="status"></span><div id="cue-pages"></div></div>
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
  sheet.showModal();
}
sheet.addEventListener('click',e=>{if(e.target===sheet) sheet.close();});
sheet.addEventListener('close',()=>{if(!sheet.open) sheet.replaceChildren();});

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
// Vị trí trong bài và số in trên đề có thể lệch khi tài liệu nhảy số.
function questionPosition(topic,index) {
  const q=topic.questions[index];
  if(!q.lesson) return {position:index+1,total:topic.questions.length};
  const ids=groupIndexes(topic,q.section);
  return {position:ids.indexOf(index)+1,total:ids.length};
}
function positionButton(position,total) {
  return `<button id="open-index" class="position-button" aria-haspopup="dialog" aria-label="Danh sách câu hỏi, vị trí ${position} trên ${total}">${icon('grid')} <span>${position} / ${total}</span></button>`;
}
function practiceHeader(topic,index,review,repeat) {
  const q=topic.questions[index];
  const title=review?'Sổ câu sai':q.lesson?'Bài '+q.lesson:topicNames[topic.id];
  const {position,total}=questionPosition(topic,index);
  return `<header class="study-header"><div class="study-toolbar">
      <a class="study-return" href="${review?'#cau-sai':'#chu-de'}" aria-label="${review?'Về sổ câu sai':'Về trang chủ đề'}">${icon('left')}<span class="mark" aria-hidden="true">✦</span><span class="practice-brand">Sử ký</span></a>
      <h1><span class="short-title">${title}</span><span class="full-title">${review?'Ôn câu sai · ':''}${esc(q.lesson?q.section:topic.title)}</span><span class="compact-title">Câu ${q.number}${repeat?'*':''}</span></h1>
      ${q.passage?`<button class="compact-source" aria-haspopup="dialog" aria-label="Đọc tư liệu">${icon('book')} Tư liệu</button>`:''}
      <a class="study-nav" href="#tu-khoa/${topic.id}">Sổ từ khóa</a>
      <a class="study-nav" href="#cau-sai">Sổ câu sai</a>
      <button class="type-control" id="open-size" aria-haspopup="dialog" aria-label="Cỡ chữ và hiển thị"><span aria-hidden="true">Aa</span><span class="type-caption">Cỡ chữ</span></button>
      ${positionButton(position,total)}
    </div><div class="location-track" aria-hidden="true"><span style="width:${100*position/total}%"></span></div></header>`;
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
// Đi tiếp trong sổ theo đúng thứ tự các câu sai, kể cả khi vừa sửa đúng.
function reviewNeighbors(topic,index) {
  let prev=null, next=null, passed=false;
  for(const t of topics) {
    for(const [i] of t.questions.entries()) {
      if(topic.id===t.id && i===index) { passed=true; continue; }
      if(statusAt(t,i)!=='wrong') continue;
      if(passed) { next=quizLink(t,i,true); return {prev,next}; }
      prev=quizLink(t,i,true);
    }
  }
  return {prev,next};
}
function footerControls(state) {
  const {topic,index,review,locked,picked,q}=state;
  const last=index+1===topic.questions.length;
  const nextLesson=!last && q.lesson && topic.questions[index+1].lesson!==q.lesson ? topic.questions[index+1].lesson : null;
  const neighbors=review?reviewNeighbors(topic,index):null;
  const dest=review?(neighbors.next||'#cau-sai'):last?'#ket-qua/'+topic.id:quizLink(topic,index+1);
  const action=review?(neighbors.next?'Câu tiếp':'Về sổ sai'):last?'Kết quả':nextLesson?'Bài '+nextLesson:'Câu tiếp';
  const prev=review?neighbors.prev:index>0?quizLink(topic,index-1):null;
  const left=prev?`<a class="step-link" id="prev-question" href="${prev}" aria-label="Câu trước">${icon('left')}<span>Trước</span></a>`:
    `<button class="step-link" disabled aria-label="Câu trước">${icon('left')}<span>Trước</span></button>`;
  const go=`<a class="study-primary" id="continue" href="${dest}">${action} ${icon('right')}</a>`;
  const check=`<button class="study-primary" id="grade" aria-label="Kiểm tra đáp án" ${picked===null?'disabled':''}>${icon('checkCircle')} Kiểm tra</button>`;
  const skip=`<a class="step-link" id="skip-question" href="${dest}">${review&&!neighbors.next?'Về sổ':!review&&last?'Kết quả':'Bỏ qua'} ${icon('right')}</a>`;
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
  const {topic,index}=practice;
  const current=topic.questions[index].section;
  const groups=[...new Set(topic.questions.map(q=>q.section))];
  const group=groupIndexes(topic,current);
  const total=Math.ceil(group.length/pageSize);
  const visible=group.slice(page*pageSize,(page+1)*pageSize);
  const statuses={new:'Chưa làm',correct:'Đúng',wrong:'Sai',read:'Đã xem'};
  const cells=visible.map(i=>{
    const num=topic.questions[i].number, status=statusAt(topic,i);
    const rank=topic.questions[i].lesson?group.indexOf(i)+1:i+1;
    const repeated=group.some(j=>j<i&&topic.questions[j].number===num);
    return `<a class="jump ${status} ${i===index?'current':''}" ${i===index?'aria-current="step"':''} href="${quizLink(topic,i)}" aria-label="Câu gốc ${num}, vị trí ${rank}, ${statuses[status]}" title="Câu ${num} · Vị trí ${rank}">${num}${repeated?'*':''}</a>`;
  }).join('');
  const options=groups.map(s=>`<option value="${topic.questions.findIndex(q=>q.section===s)}" ${s===current?'selected':''}>${esc(s)}</option>`).join('');
  const lesson=topic.questions[index].lesson;
  const count=lesson ? {correct:0,wrong:0,new:0} : stats(topic);
  if(lesson) group.forEach(i=>count[statusAt(topic,i)]++);
  const rangeLabel=n=>{
    const slice=group.slice(n*pageSize,(n+1)*pageSize);
    const first=topic.questions[slice[0]].number, last=topic.questions[slice[slice.length-1]].number;
    return first===last?'Câu '+first:`Câu ${first}–${last}`;
  };
  const firstNew=group.find(i=>statusAt(topic,i)==='new');
  return `<div class="list-controls">
    <select id="section" aria-label="Nhóm câu">${options}</select>
    <div class="list-paging">
      <button class="tool-button" id="prev-page" aria-label="Trang trước" ${page===0?'disabled':''}>${icon('left')}</button>
      <select aria-label="Trang câu hỏi" id="jump-page">${Array.from({length:total},(_,n)=>`<option value="${n}" ${page===n?'selected':''}>${rangeLabel(n)}</option>`).join('')}</select>
      <button class="tool-button" id="next-page" aria-label="Trang sau" ${page+1===total?'disabled':''}>${icon('right')}</button>
    </div>
    <div class="jump-grid">${cells}</div></div>
    <div class="group-status">${lesson?'Bài '+lesson:'Chủ đề '+topic.id} · ${count.correct+count.wrong}/${count.correct+count.wrong+count.new} đã làm
      ${firstNew!=null && firstNew!==index ? `<a class="first-new" href="${quizLink(topic,firstNew)}">Câu chưa làm ${icon('right')}</a>` : ''}
    </div>
    <div class="list-stats">
      <span><b>${count.correct}</b> Đúng</span><span><b>${count.wrong}</b> Sai</span><span><b>${count.new}</b> Chưa làm</span>
    </div>
    <div class="list-tools">
      <a href="#tu-khoa/${topic.id}">${icon('book')} Sổ từ khóa</a>
      <a href="#cau-sai">${icon('retry')} Sổ câu sai</a>
      <a class="list-summary" href="#ket-qua/${topic.id}">Kết quả chủ đề ${icon('right')}</a>
    </div>`;
}
function fillList(el) {
  const {topic}=practice;
  el.innerHTML=listContents();
  el.querySelector('#section').onchange=e=>{location.hash=quizLink(topic,Number(e.target.value));};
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
  if(same && !practice.review) same.onclick=e=>{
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
    const {position,total}=questionPosition(practice.topic,practice.index);
    aside.innerHTML=`<header><h2>Danh sách câu</h2><span>${position} / ${total}</span></header><div class="index-body"></div>`;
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
  const {topic,index,review,picked}=state;
  progress.answers[key(topic,index)]=picked;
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
function showQuestion(route) {
  const {topic,index,review}=route;
  const q=topic.questions[index];
  const earlier=topic.questions.slice(0,index).filter(item=>item.section===q.section);
  page=Math.floor(earlier.length/pageSize);
  const repeat=earlier.some(x=>x.number===q.number);
  if(!review){
    progress.last[topic.id]=index;
    if(q.lesson) progress.last['lesson-'+q.lesson]=index;
    saveProgress();
  }
  document.body.classList.add('in-practice');
  document.body.dataset.readsize=preferences.size;
  const picked=review?null:answerAt(topic,index);
  main.innerHTML=`${practiceHeader(topic,index,review,repeat)}
    <div class="practice-layout">
      <article class="practice-card" aria-labelledby="prompt">
        <div class="reading-area" id="reader" role="region" aria-label="Đề và các lựa chọn">
          <div class="question-block">
            <div class="question-top">
              <span class="serial">Câu ${q.number}${repeat?'*':''}</span>
              <span class="group-label">${repeat?'Lần 2 trong nhóm':q.lesson?lessonYears[q.lesson]:esc(q.section)}</span>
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
  practice={topic,index,review,q,picked,locked:picked!==null,reader,block:reader.firstElementChild};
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
    readerObserver=new ResizeObserver(fitReadingArea);
    readerObserver.observe(reader);
  }
}
document.fonts?.addEventListener('loadingdone',fitReadingArea);
window.addEventListener('resize',fitReadingArea);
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

function render() {
  progress = readProgressSafely();
  const route = getRoute();
  const {topic,index,view,review} = route;
  if (sheet.open) sheet.close();
  readerObserver?.disconnect();
  practice=null;
  document.body.classList.remove('in-practice');
  document.body.removeAttribute('data-readsize');
  refreshNav(view==='cau-sai'||review);
  if (view==='tu-khoa') showKeywords(topic);
  else if (view==='doi-chieu') showAnswerSheet();
  else if (view==='cau-sai') showReview();
  else if (view==='ket-qua' && topic) showResult(topic);
  else if ((view==='luyen'||review) && topic?.questions[index]) showQuestion(route);
  else showHome();
  document.title = (practice ? 'Câu '+practice.q.number+' · '+(practice.q.lesson?practice.q.section:practice.topic.title) : main.querySelector('h1')?.textContent || 'Ôn tập Lịch sử 12')+' · Sử ký';
  window.scrollTo(0,0);
}

function readProgressSafely() {
  try { if (canSave && localStorage.getItem(storageKey)) return readProgress(); } catch {}
  return progress;
}
document.querySelector('.skip').addEventListener('click',event=>{
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange',()=>{ render(); main.focus({preventScroll:true}); });
render();
