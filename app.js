'use strict';

const topics = window.QUIZ_TOPICS || [];
const main = document.getElementById('main');
const storageKey = 'su-ky-12-hki-v1';
const letters = 'ABCD';
let progress = readProgress();
let selection = null;
let tryingAgain = false;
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

function topicCard(topic) {
  const count = topic.questions.length;
  const done = count - stats(topic).new;
  const doneAll = done === count;
  const art = topic.id === 1 ? 'world.webp' : 'asean.webp';
  return `<article class="topic-card topic-${topic.id}">
    <div class="card-main"><div class="card-map" style="background-image:url('./${art}')" aria-hidden="true"></div>
      <div class="card-text"><p class="kicker">Chủ đề ${String(topic.id).padStart(2,'0')}</p>
      <h3>${esc(topic.title)}</h3><p class="card-meta">${icon('stack')} ${count} câu hỏi</p></div></div>
    <div class="card-base"><div class="card-progress"><span>${done ? `${done}/${count} câu đã làm` : 'Chưa bắt đầu'}</span><progress value="${done}" max="${count}" aria-label="Tiến độ chủ đề ${topic.id}"></progress></div>
    <a class="btn topic-btn" href="${doneAll ? '#ket-qua/'+topic.id : quizLink(topic,lastIndex(topic))}">${doneAll ? 'Xem kết quả' : done ? 'Tiếp tục ôn' : 'Vào ôn tập'}</a></div></article>`;
}

function showHome() {
  const total = topics.reduce((s,t) => s+t.questions.length,0);
  main.innerHTML = `<section class="hero"><div class="hero-map" aria-hidden="true"></div><div class="hero-text">
    <p class="kicker light"><span></span> Ôn tập học kì I</p>
    <h1>Trắc nghiệm <em>Lịch sử 12</em></h1>
    <p class="intro">Từ trật tự hai cực I-an-ta đến những chặng đường lịch sử của ASEAN.</p>
    <div class="hero-meta"><span>${icon('book')} 2 chủ đề</span><i></i><span>${icon('stack')} ${total} câu hỏi</span></div></div></section>
    <section class="library"><div class="section-title"><div><p class="kicker">Thư viện ôn tập</p><h2>Chọn chủ đề</h2></div><a class="cue-link" href="#tu-khoa">${icon('book')} Sổ từ khóa</a></div>
    <div class="cards">${topics.map(topicCard).join('')}</div></section>`;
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
  main.innerHTML = `<a class="back" href="#chu-de">${icon('left')} Chủ đề</a><section class="result"><p class="kicker">Kết quả · Chủ đề ${topic.id}</p><h1>${esc(topic.title)}</h1>
    <p>Đã làm ${done} trên ${count} câu.</p><progress max="${count}" value="${done}" aria-label="Tiến độ"></progress>
    <div class="scoreboard"><div><strong>${st.correct}</strong>Đúng</div><div><strong>${st.wrong}</strong>Sai</div><div><strong>${st.new}</strong>Chưa làm</div></div>
    <div class="actions"><a class="btn" href="${quizLink(topic,next===-1 ? 0 : next)}">${next===-1 ? 'Xem lại bài' : 'Làm tiếp câu chưa trả lời'}</a>${st.wrong ? '<a class="btn ghost" href="#cau-sai">Mở sổ câu sai</a>' : ''}</div></section>`;
}

function getRoute() {
  const [view,id,pos] = location.hash.slice(1).split('?')[0].split('/');
  const topic = topics.find(t => String(t.id)===id);
  const index = Number(pos)-1;
  return {view,topic,index,review:view==='on-lai'};
}

function renderChoices(q, picked, locked) {
  const accepted = correctOptions(q);
  return q.options.map((option,i)=>{
    const isCorrect = locked && !q.ungraded && accepted.includes(i);
    const isWrong = locked && !q.ungraded && picked===i && !isCorrect;
    return `<label class="choice ${isCorrect ? 'is-correct' : isWrong ? 'is-wrong' : ''}"><input type="radio" name="choice" value="${i}" ${picked===i ? 'checked' : ''} ${locked ? 'disabled' : ''}>
      <span class="letter">${letters[i]}</span><span class="answer-text">${esc(option)}</span>${isCorrect || isWrong ? icon(isCorrect ? 'check' : 'cross') : ''}</label>`;
  }).join('');
}

// Dùng cùng dữ liệu ở màn làm bài và trang tra cứu. Giữ vị trí gốc vì sách có số câu lặp.
function cueTags(q) {
  return `<ul class="cue-tags" aria-label="Từ khóa chính">${q.keywords.map(word=>`<li>${esc(word)}</li>`).join('')}</ul>`;
}

function memoryBox(q) {
  return `<div class="memory-box">${cueTags(q)}<p><b>Cần nhớ</b> ${esc(q.recap)}</p></div>`;
}

function questionGuide(q) {
  return `<details class="question-guide"><summary>${icon('book')} Từ khóa &amp; kiến thức cần nhớ</summary>
    ${memoryBox(q)}</details>`;
}

function markedPrompt(q) {
  return esc(q.prompt).replace(/không (?:phải|đúng|phản ánh|thuộc|tham gia|bao gồm|gặp trở ngại|thông qua)|ngoại trừ/giu,
    piece=>`<mark class="qualifier">${piece}</mark>`);
}

function feedback(q,picked) {
  const accepted = correctOptions(q);
  const correct = accepted.includes(picked);
  const verdict = q.ungraded ? 'Câu tham khảo' : correct ? 'Chính xác' : 'Chưa chính xác';
  const label = accepted.map(i=>letters[i]).join(' hoặc ');
  return `<div class="feedback ${correct || q.ungraded ? 'ok' : 'miss'}" tabindex="-1">
    <strong role="status">${icon(q.ungraded ? 'book' : correct ? 'check' : 'cross')} ${verdict}${q.ungraded ? '' : ' · Đáp án ' + label}</strong>
    ${memoryBox(q)}
    <details class="solution"><summary>${accepted.length>1?'Vì sao có hai đáp án?':'Xem lời giải chi tiết'}${q.note && accepted.length===1?' và ghi chú đề gốc':''}</summary>
      <p>${esc(q.explanation)}</p>${q.note ? `<p class="note"><b>Đề gốc</b> ${esc(q.note)}</p>` : ''}</details>
    </div>`;
}

// Bỏ dấu, chuẩn hóa cách viết Ba-li/Bali và I-an-ta/Ianta khi tra cứu.
function foldText(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')
    .replace(/([a-z])[-‐‑](?=[a-z])/g,'$1').replace(/[^a-z0-9]+/g,' ').trim();
}

function showKeywords(chosenTopic) {
  const rows=topics.flatMap(t=>t.questions.map((q,index)=>({
    t,q,index, text:foldText([t.title,q.section,q.prompt,q.keywords.join(' '),q.recap,q.passage||''].join(' '))
  })));
  const scope=Array.from(new Set(rows.map(({t,q})=>t.id+'-'+q.section)));
  const query=new URLSearchParams(location.hash.split('?')[1] || '');
  const division=scope[Number(query.get('s'))-1];
  let statePage=Math.max(1,parseInt(query.get('p'),10)||1);
  const limit=12;
  const allChoices=[['','Tất cả câu hỏi'],['1','Thế giới · Tất cả'],['2','ASEAN · Tất cả'],
    ...scope.map((id,i)=>['s'+(i+1), (id.startsWith('1-')?'Thế giới · ':'ASEAN · ')+id.slice(2)])];
  main.innerHTML=`<section class="page-title keywords-head">
      <p class="kicker">Ôn nhanh theo câu</p><h1>Sổ từ khóa</h1>
      <p>Tra theo từ khóa, số câu hoặc khoảng số trên đề. Chọn “Mở câu” để luyện ngay.</p>
    </section>
    <div class="finder" role="search">
      <label>Từ khóa hoặc số câu<input type="search" id="terms" maxlength="100" autocomplete="off" placeholder="Thử “ASEAN 78–127”, “I-an-ta”…"></label>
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
    const match=normalized.match(/^(?:(asean|the gioi) )?(?:cau )?(\d{1,3})(?: den (\d{1,3}))?$/);
    const tokens=normalized.split(' ').filter(Boolean);
    const result=rows.filter(({t,q,text})=>{
      if (selected ? selected!==t.id+'-'+q.section : group && group!==String(t.id)) return false;
      if(match) return (!match[1] || t.id===(match[1]==='asean'?2:1)) && q.number>=Number(match[2]) && q.number<=Number(match[3]||match[2]);
      return tokens.every(term=>text.includes(term));
    });
    const nPages=Math.max(1,Math.ceil(result.length/limit));
    statePage=reset?1:Math.min(nPages,statePage);
    const start=(statePage-1)*limit;
    const visible=result.slice(start,start+limit);
    status.textContent=result.length===1?'Tìm thấy 1 câu':result.length?`${start+1}–${start+visible.length} trong ${result.length} câu`:'Không tìm thấy câu phù hợp';
    buttons.innerHTML=nPages===1?'':`<button aria-label="Trang trước" data-step="-1" class="iconbtn" ${statePage===1?'disabled':''}>${icon('left')}</button><span>${statePage} / ${nPages}</span><button aria-label="Trang sau" data-step="1" class="iconbtn" ${statePage===nPages?'disabled':''}>${icon('right')}</button>`;
    grid.innerHTML=visible.length ? visible.map(({t,q,index})=>
      `<article class="cue-card"><header><small>${t.id===1?'Thế giới':'ASEAN'} · ${esc(q.section)} · Vị trí ${index+1}</small>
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


function indexPanel(topic,index) {
  const section = topic.questions[index].section;
  const group = topic.questions.map((q,i)=>q.section===section ? i : -1).filter(i=>i>=0);
  const sections = [...new Set(topic.questions.map(q=>q.section))];
  const maxPage = Math.ceil(group.length/pageSize);
  const start = page*pageSize;
  const visible = group.slice(start,start+pageSize);
  const options = sections.map(s => `<option value="${topic.questions.findIndex(q=>q.section===s)}" ${s===section ? 'selected' : ''}>${esc(s)}</option>`).join('');
  const names = {new:'Chưa làm',correct:'Đúng',wrong:'Sai',read:'Đã xem'};
  const jumps = visible.map(i=>{
    const status = statusAt(topic,i);
    const num = topic.questions[i].number;
    const repeated = group.some(j=>j<i && topic.questions[j].number===num);
    return `<a class="jump ${status} ${i===index ? 'current' : ''}" ${i===index ? 'aria-current="step"' : ''} href="${quizLink(topic,i)}" aria-label="Câu gốc ${num}, vị trí ${i+1}, ${names[status]}" title="Câu ${num} · Vị trí ${i+1}">${num}${repeated?'*':''}</a>`;
  }).join('');
  return `<aside class="index-panel"><h2>Danh sách câu hỏi</h2><label class="select-label" for="section">Nhóm câu</label><select id="section">${options}</select>
    <div class="pager"><span>Trang ${page+1} / ${maxPage}</span><div><button id="prev-page" class="iconbtn" aria-label="Trang câu trước" ${page===0?'disabled':''}>${icon('left')}</button>
    <button id="next-page" class="iconbtn" aria-label="Trang câu sau" ${page+1===maxPage?'disabled':''}>${icon('right')}</button></div></div>
    <div class="jump-grid">${jumps}</div><div class="legend"><span><i></i>Chưa làm</span><span><i class="correct"></i>Đúng</span><span><i class="wrong"></i>Sai</span></div>
    <a class="cue-link" href="#tu-khoa/${topic.id}">${icon('book')} Tra từ khóa chủ đề này</a>\n    <a class="progress-link" href="#ket-qua/${topic.id}">Xem kết quả chủ đề</a></aside>`;
}

function showQuestion(route,resetPage) {
  const {topic,index,review} = route;
  const q = topic.questions[index];
  if (resetPage) {
    const preceding = topic.questions.slice(0,index).filter(item => item.section===q.section).length;
    page = Math.floor(preceding/pageSize);
    if (!review) { progress.last[topic.id] = index; saveProgress(); }
  }
  const stored = answerAt(topic,index);
  const locked = !tryingAgain && stored!==null;
  const picked = locked ? stored : selection;
  const next = index+1<topic.questions.length ? quizLink(topic,index+1) : '#ket-qua/'+topic.id;
  const nextLabel = review ? 'Về sổ câu sai' : index+1===topic.questions.length ? 'Xem kết quả' : locked ? 'Câu tiếp theo' : 'Bỏ qua';
  main.innerHTML = `<a class="back" href="${review?'#cau-sai':'#chu-de'}">${icon('left')} ${review?'Sổ câu sai':'Tất cả chủ đề'}</a>
    <header class="quiz-header"><p class="kicker">Chủ đề ${String(topic.id).padStart(2,'0')} · ${review?'Ôn câu sai':'Luyện tập'}</p><h1>${esc(topic.title)}</h1></header>
    <div class="quiz-layout"><article class="question">
    <div class="q-meta"><span>${esc(q.section)}</span><span>${index+1} / ${topic.questions.length}</span></div>
    <p class="qnum">Câu ${q.number}${topic.questions.slice(0,index).some(x=>x.section===q.section && x.number===q.number) ? " · Lần 2 trong nhóm" : ""}</p>
    ${q.passage ? `<section class="passage"><h2>Tư liệu</h2><p>${esc(q.passage)}</p></section>` : ''}
    <h2 class="prompt" id="prompt">${markedPrompt(q)}</h2>
    ${locked ? '' : questionGuide(q)}
    <fieldset class="choices" aria-labelledby="prompt">${renderChoices(q,picked,locked)}</fieldset>
    ${locked ? feedback(q,picked) : ''}
    <div class="actions">${locked ? `<a class="btn" href="${review?'#cau-sai':next}">${nextLabel}</a><button id="redo" class="text-btn">Trả lời lại</button>` : `<button class="btn" id="grade" ${picked===null?'disabled':''}>Kiểm tra đáp án</button><a class="text-btn" href="${review?'#cau-sai':next}">${nextLabel}</a>`}</div>
    </article>${review ? '' : indexPanel(topic,index)}</div>`;
  main.querySelector('.choices').addEventListener('change',event=>{
    selection = Number(event.target.value);
    document.getElementById('grade').disabled = false;
  });
  document.getElementById('grade')?.addEventListener('click',()=>{
    if (selection===null) return;
    progress.answers[key(topic,index)] = selection;
    saveProgress(); tryingAgain = false;
    refreshNav(review);
    showQuestion(route,false);
    const output=main.querySelector('.feedback');
    output.focus({preventScroll:true});
    if(output.getBoundingClientRect().bottom>innerHeight-12 || output.getBoundingClientRect().top<0)
      output.scrollIntoView({block:'center'});
  });
  document.getElementById('redo')?.addEventListener('click',()=>{
    selection = null; tryingAgain = true; showQuestion(route,false);
    main.querySelector('input[name="choice"]').focus({preventScroll:true});
  });
  document.getElementById('section')?.addEventListener('change',e=>{location.hash=quizLink(topic,Number(e.target.value));});
  function turnPage(delta) {
    page+=delta; showQuestion(route,false);
    main.querySelector('.jump').focus({preventScroll:true});
  }
  document.getElementById('prev-page')?.addEventListener('click',()=>turnPage(-1));
  document.getElementById('next-page')?.addEventListener('click',()=>turnPage(1));
}

function render() {
  progress = readProgressSafely();
  const route = getRoute();
  const {topic,index,view,review} = route;
  selection=null;
  tryingAgain=review;
  refreshNav(view==='cau-sai'||review);
  if (view==='tu-khoa') showKeywords(topic);
  else if (view==='cau-sai') showReview();
  else if (view==='ket-qua' && topic) showResult(topic);
  else if ((view==='luyen'||review) && topic?.questions[index]) showQuestion(route,true);
  else showHome();
  document.title = (main.querySelector('h1')?.textContent || 'Ôn tập Lịch sử 12')+' · Sử ký';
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
