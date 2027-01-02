'use strict';

/* Bộ 30 đề ôn tập kiểm tra cuối học kì I · Lịch sử 12 (Đề số 1 – Đề số 30)
   Module độc lập, lưu trữ riêng tại localStorage['su-ky-12-de-cki-v1'],
   không xung đột với tiến độ hay CSS của ngân hàng 769 câu chuyên đề. */
(function (global) {
  const STORAGE_KEY = 'su-ky-12-de-cki-v1';
  const PART2_SCALE = [0, 0.1, 0.25, 0.5, 1.0];
  const LETTERS = 'ABCD';
  const scoreFmt = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function getExams() {
    return (global.EXAM_SETS || []).slice().sort((a, b) => a.number - b.number);
  }
  function getExamByCode(code) {
    const key = String(code ?? '');
    return getExams().find(e => String(e.number) === key || String(e.code) === key) || null;
  }
  function examLabel(exam) {
    return `Đề số ${exam.number}`;
  }

  function defaultStore() {
    return { attempts: {}, history: {}, wrongExams: {}, lastExamCode: null };
  }
  function readStore() {
    try {
      const s = JSON.parse(global.localStorage?.getItem(STORAGE_KEY) || '{}');
      return {
        attempts: s?.attempts && typeof s.attempts === 'object' ? s.attempts : {},
        history: s?.history && typeof s.history === 'object' ? s.history : {},
        wrongExams: s?.wrongExams && typeof s.wrongExams === 'object' ? s.wrongExams : {},
        lastExamCode: s?.lastExamCode ? String(s.lastExamCode) : null
      };
    } catch {
      return defaultStore();
    }
  }

  let store = readStore();
  let timerId = null;
  let activeRefreshNav = null;

  const ui = {
    hubFilter: 'all',
    hubSearch: '',
    resultFilter: 'all',
    showKeyPanel: false,
    navOpen: false,
    retryP1Pick: null,
    retryP2Pick: {},
    retryLocked: false
  };

  function saveStore() {
    try {
      global.localStorage?.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {}
  }

  function syncFromStorage() {
    store = readStore();
  }

  function esc(v) {
    return String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function fmtScore(val) {
    return scoreFmt.format(Math.round((Number(val) || 0) * 100) / 100);
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function ico(name) {
    const p = {
      file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
      pause: '<path d="M9 6v12M15 6v12"/>',
      play: '<path d="M8 5l11 7-11 7z"/>',
      check: '<path d="m5 12 4 4L19 6"/>',
      cross: '<path d="m6 6 12 12M18 6 6 18"/>',
      retry: '<path d="M3 10a8.5 8.5 0 1 1 1 7M3 4v6h6"/>',
      left: '<path d="m14.5 5-7 7 7 7"/>',
      right: '<path d="m9.5 5 7 7-7 7"/>',
      flag: '<path d="M5 21V4c4-3 8 3 14 0v10c-6 3-10-3-14 0"/>',
      list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
      search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
      table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>'
    };
    return '<svg class="de-ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + p[name] + '</svg>';
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function blankAttempt(exam, mode) {
    return {
      mode: mode === 'practice' ? 'practice' : 'exam',
      view: 'all',
      activeIdx: 0,
      p1: {},
      p2: {},
      flags: {},
      checked: {},
      submitted: false,
      remainingSec: (exam.duration || 45) * 60,
      elapsedSec: 0,
      paused: false
    };
  }

  function getAttempt(code, create = true) {
    const exam = getExamByCode(code);
    if (!exam) return null;
    let a = store.attempts[exam.code];
    if (!a) {
      if (!create) return null;
      a = blankAttempt(exam, 'exam');
      store.attempts[exam.code] = a;
    }
    a.mode = a.mode === 'practice' ? 'practice' : 'exam';
    a.view = a.view === 'focus' ? 'focus' : 'all';
    a.activeIdx = Number.isInteger(a.activeIdx) && a.activeIdx >= 0 && a.activeIdx < 28 ? a.activeIdx : 0;
    a.p1 = a.p1 && typeof a.p1 === 'object' ? a.p1 : {};
    a.p2 = a.p2 && typeof a.p2 === 'object' ? a.p2 : {};
    a.flags = a.flags && typeof a.flags === 'object' ? a.flags : {};
    a.checked = a.checked && typeof a.checked === 'object' ? a.checked : {};
    a.submitted = Boolean(a.submitted);
    a.remainingSec = Number.isFinite(a.remainingSec) ? Math.max(0, a.remainingSec) : (exam.duration || 45) * 60;
    a.elapsedSec = Number.isFinite(a.elapsedSec) ? Math.max(0, a.elapsedSec) : 0;
    a.paused = Boolean(a.paused);
    return a;
  }

  function isP1Done(a, num) {
    const v = a?.p1?.[num];
    return Number.isInteger(v) && v >= 0 && v <= 3;
  }
  function countP2Done(a, num) {
    const o = a?.p2?.[num];
    if (!o) return 0;
    return ['a', 'b', 'c', 'd'].filter(k => typeof o[k] === 'boolean').length;
  }
  function examProg(exam, a) {
    if (!a) return { answered: 0, partial: 0, total: 28, p1Done: 0, p2Done: 0 };
    let p1Done = 0, p2Done = 0, partial = 0;
    for (const q of exam.part1) if (isP1Done(a, q.num)) p1Done++;
    for (const q of exam.part2) {
      const c = countP2Done(a, q.num);
      if (c === 4) p2Done++;
      else if (c > 0) partial++;
    }
    return { answered: p1Done + p2Done, partial, total: 28, p1Done, p2Done };
  }
  function examStatus(exam) {
    const a = store.attempts[exam.code];
    const h = store.history[exam.code];
    if (a?.submitted) return 'done';
    if (a) {
      const p = examProg(exam, a);
      if (p.answered > 0 || p.partial > 0 || a.elapsedSec > 0) return 'doing';
    }
    if (h?.count > 0) return 'done';
    return 'new';
  }

  function scoreExam(exam, attempt) {
    let p1Correct = 0;
    for (const q of exam.part1) {
      if (attempt?.p1?.[q.num] === q.answer) p1Correct++;
    }
    const p1Score = Math.round(p1Correct * 25) / 100;
    let p2Score = 0;
    let p2StatementsCorrect = 0;
    const p2Details = {};
    for (const q of exam.part2) {
      const pick = attempt?.p2?.[q.num] || {};
      let hits = 0;
      for (const s of q.statements) {
        if (typeof pick[s.key] === 'boolean' && pick[s.key] === s.answer) hits++;
      }
      p2StatementsCorrect += hits;
      const pts = PART2_SCALE[hits] || 0;
      p2Score += pts;
      p2Details[q.num] = { hits, pts };
    }
    p2Score = Math.round(p2Score * 100) / 100;
    return {
      p1Correct,
      p1Score,
      p2StatementsCorrect,
      p2Score,
      p2Details,
      total: Math.round((p1Score + p2Score) * 100) / 100
    };
  }

  function summaryStats() {
    const exams = getExams();
    let doneCount = 0, doingCount = 0;
    const bests = [];
    for (const e of exams) {
      const st = examStatus(e);
      if (st === 'done') doneCount++;
      else if (st === 'doing') doingCount++;
      const best = store.history[e.code]?.bestScore;
      if (typeof best === 'number' && Number.isFinite(best)) bests.push(best);
    }
    return {
      total: exams.length,
      doneCount,
      doingCount,
      highest: bests.length ? Math.max(...bests) : null,
      avg: bests.length ? bests.reduce((s, n) => s + n, 0) / bests.length : null
    };
  }

  function resumeExam() {
    if (store.lastExamCode) {
      const last = getExamByCode(store.lastExamCode);
      if (last && examStatus(last) === 'doing') return last;
    }
    return getExams().find(e => examStatus(e) === 'doing') || null;
  }

  function wrongItemsList() {
    const items = [];
    for (const [wKey, meta] of Object.entries(store.wrongExams)) {
      const exam = getExamByCode(meta?.code);
      if (!exam) continue;
      if (meta.part === 'p1') {
        const q = exam.part1.find(x => x.num === Number(meta.num));
        if (q) items.push({ key: wKey, exam, part: 'p1', num: q.num, prompt: q.prompt });
      } else if (meta.part === 'p2') {
        const q = exam.part2.find(x => x.num === Number(meta.num));
        if (q) items.push({ key: wKey, exam, part: 'p2', num: q.num, prompt: q.passage.slice(0, 140) + (q.passage.length > 140 ? '…' : '') });
      }
    }
    return items.sort((a, b) => a.exam.number - b.exam.number || (a.part === b.part ? a.num - b.num : a.part === 'p1' ? -1 : 1));
  }

  function wrongCount() {
    return wrongItemsList().length;
  }

  function wrongItemsHtml() {
    const items = wrongItemsList();
    if (!items.length) return '';
    const byCode = new Map();
    for (const it of items) {
      if (!byCode.has(it.exam.code)) byCode.set(it.exam.code, { exam: it.exam, rows: [] });
      byCode.get(it.exam.code).rows.push(it);
    }
    return [...byCode.values()].map(({ exam, rows }) => `
      <section class="de-review-group">
        <h2>Đề cuối kì · ${examLabel(exam)} <span class="de-group-count">${rows.length} câu</span></h2>
        ${rows.map(it => `<a class="de-review-row" href="#on-lai-de/${exam.number}/${it.part}/${it.num}"><span><small>${it.part === 'p1' ? 'Phần I · Nhiều lựa chọn' : 'Phần II · Đúng / Sai'} · Câu ${it.num}</small><strong>${esc(it.prompt)}</strong></span><b>Làm lại</b></a>`).join('')}
      </section>`).join('');
  }

  function entryCard() {
    const sum = summaryStats();
    const res = resumeExam();
    const href = res ? `#de/${res.number}` : '#de-thi';
    const sub = res
      ? `Đang làm ${examLabel(res)} · Đã nộp ${sum.doneCount}/${sum.total} đề`
      : `Đề số 1 – 30 · 45 phút · 24 câu Phần I + 4 câu Đúng/Sai` + (sum.doneCount ? ` · Đã nộp ${sum.doneCount}/${sum.total}` : '');
    const cta = res ? `Tiếp tục Đề ${res.number}` : `${sum.total} đề`;
    return `<a class="de-entry" href="${href}">
      <span class="de-emblem">${ico('file')}</span>
      <span><strong>Bộ 30 đề kiểm tra cuối kì I</strong><small>${sub}</small></span>
      <b>${cta} ${ico('right')}</b>
    </a>`;
  }

  function openModal({ title, body, confirmLabel, cancelLabel = 'Hủy', danger = false, onConfirm }) {
    const dlg = global.document?.getElementById('exam-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') {
      if (global.confirm(`${title}\n\n${body}`)) onConfirm();
      return;
    }
    dlg.innerHTML = `
      <div class="de-modal-body">
        <h2 id="de-modal-title">${esc(title)}</h2>
        <p>${esc(body)}</p>
        <div class="de-modal-actions">
          <button type="button" class="de-btn de-ghost" id="de-modal-cancel">${esc(cancelLabel)}</button>
          <button type="button" class="de-btn ${danger ? 'de-danger' : ''}" id="de-modal-confirm">${esc(confirmLabel)}</button>
        </div>
      </div>`;
    const close = () => { if (dlg.open) dlg.close(); };
    dlg.querySelector('#de-modal-cancel').onclick = close;
    dlg.querySelector('#de-modal-confirm').onclick = () => { close(); onConfirm(); };
    dlg.showModal();
    dlg.querySelector('#de-modal-confirm').focus();
  }

  function cardHtml(exam) {
    const st = examStatus(exam);
    const a = store.attempts[exam.code];
    const h = store.history[exam.code];
    const p = examProg(exam, a);
    const stars = exam.part1.filter(q => q.starred).length;
    let label = 'Chưa làm', cls = 'is-new', meta = '45 phút · 28 câu', cta = 'Làm đề';
    if (st === 'doing') {
      label = 'Đang làm'; cls = 'is-doing';
      meta = `${p.answered}/28 câu · Còn ${fmtTime(a.remainingSec)}`;
      cta = 'Tiếp tục';
    } else if (st === 'done') {
      label = 'Đã nộp'; cls = 'is-done';
      const best = h?.bestScore ?? (a?.submitted ? scoreExam(exam, a).total : 0);
      meta = `Cao nhất: ${fmtScore(best)} đ` + (h?.count > 1 ? ` (${h.count} lượt)` : '');
      cta = 'Xem lại';
    }
    return `<article class="de-card ${cls}">
      <div class="de-card-top">
        <h3>${examLabel(exam)}</h3>
        <span class="de-status ${cls}">${label}</span>
      </div>
      <p class="de-card-meta">${meta}</p>
      <div class="de-card-foot">
        <span class="de-card-sub">${stars ? `${stars} lưu ý *` : '24 câu I · 4 Đ/S'}</span>
        <a class="de-card-link" href="#de/${exam.number}">${cta} ${ico('right')}</a>
      </div>
    </article>`;
  }

  function showHub(mainEl, onNavRefresh) {
    stopTimer();
    activeRefreshNav = onNavRefresh || null;
    const exams = getExams();
    const sum = summaryStats();
    const normQ = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
    const q = normQ(ui.hubSearch);
    const list = exams.filter(e => {
      if (ui.hubFilter !== 'all' && examStatus(e) !== ui.hubFilter) return false;
      if (q) {
        const hay = `de so ${e.number} de ${e.number} so ${e.number} ${String(e.number).padStart(2, '0')}`;
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const tabs = [
      ['all', 'Tất cả', sum.total],
      ['new', 'Chưa làm', sum.total - sum.doneCount - sum.doingCount],
      ['doing', 'Đang làm', sum.doingCount],
      ['done', 'Đã nộp', sum.doneCount]
    ];

    mainEl.innerHTML = `
      <div class="de-head">
        <a class="de-back" href="#chu-de">${ico('left')} Tổng quan</a>
        <h1>30 đề kiểm tra cuối kì I</h1>
        <p class="de-lead">Trọn bộ 30 đề ôn tập cuối kì I môn Lịch sử 12 (Đề số 1 đến Đề số 30). Mỗi đề gồm 24 câu nhiều lựa chọn (6,00 điểm) và 4 câu Đúng/Sai theo tư liệu (4,00 điểm), thời gian 45 phút.</p>
      </div>
      <a class="cd-hub-banner" href="#chum-ds">
        <div><strong>Luyện riêng Câu hỏi chùm &amp; Đúng/Sai theo 4 bài (4, 6, 8, 9)</strong><br><span>4 chùm + 35 câu Đúng/Sai đã lọc trùng từ 30 đề và ngân hàng Chủ đề 2</span></div>
        <b>Mở luyện riêng ${ico('right')}</b>
      </a>
      <section class="de-browser">
        <div class="de-browser-head">
          <h2>Danh sách đề thi</h2>
          <div class="de-metrics">
            <span><b>${sum.doneCount}/${sum.total}</b> đề đã nộp</span>
            <span><b>${sum.highest !== null ? fmtScore(sum.highest) : '—'}</b> điểm cao nhất</span>
            <span><b>${sum.avg !== null ? fmtScore(sum.avg) : '—'}</b> điểm trung bình</span>
          </div>
        </div>
        <div class="de-toolbar-filter">
          <div class="de-filters" role="tablist" aria-label="Lọc trạng thái đề">
            ${tabs.map(([id, lbl, cnt]) => `<button type="button" role="tab" aria-selected="${ui.hubFilter === id}" class="de-pill ${ui.hubFilter === id ? 'is-active' : ''}" data-de-filter="${id}">${lbl} <span>${cnt}</span></button>`).join('')}
          </div>
          <label class="de-search">
            ${ico('search')}
            <input type="search" id="de-hub-search" value="${esc(ui.hubSearch)}" placeholder="Tìm số đề (1–30)…" aria-label="Tìm số đề">
          </label>
        </div>
        ${list.length
          ? `<div class="de-grid">${list.map(cardHtml).join('')}</div>`
          : `<div class="de-empty"><p>Không tìm thấy đề phù hợp với bộ lọc hiện tại.</p><button type="button" class="de-btn de-ghost" id="de-hub-clear">Xem tất cả 30 đề</button></div>`}
      </section>`;

    mainEl.querySelectorAll('[data-de-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.hubFilter = btn.dataset.deFilter;
        showHub(mainEl, onNavRefresh);
      });
    });
    const inp = mainEl.querySelector('#de-hub-search');
    if (inp) {
      inp.addEventListener('input', () => {
        ui.hubSearch = inp.value;
        const pos = inp.selectionStart;
        showHub(mainEl, onNavRefresh);
        const nxt = mainEl.querySelector('#de-hub-search');
        if (nxt) {
          nxt.focus();
          try { nxt.setSelectionRange(pos, pos); } catch {}
        }
      });
    }
    mainEl.querySelector('#de-hub-clear')?.addEventListener('click', () => {
      ui.hubFilter = 'all';
      ui.hubSearch = '';
      showHub(mainEl, onNavRefresh);
    });
  }

  function buildOrder(exam) {
    return [
      ...exam.part1.map(q => ({ part: 'p1', num: q.num, q })),
      ...exam.part2.map(q => ({ part: 'p2', num: q.num, q }))
    ];
  }
  function isGraded(a, part, num) {
    return Boolean(a.submitted || (a.mode === 'practice' && a.checked[`${part}-${num}`]));
  }
  function isWrong(exam, a, part, num) {
    if (part === 'p1') {
      const q = exam.part1.find(x => x.num === num);
      return a.p1[num] !== q.answer;
    }
    const q = exam.part2.find(x => x.num === num);
    const pick = a.p2[num] || {};
    return q.statements.some(s => pick[s.key] !== s.answer);
  }
  function cellState(exam, a, part, num) {
    const graded = isGraded(a, part, num);
    const flag = Boolean(a.flags[`${part}-${num}`]);
    let cls = 'is-new';
    if (part === 'p1') {
      const q = exam.part1.find(x => x.num === num);
      if (graded) cls = a.p1[num] === q.answer ? 'is-ok' : 'is-miss';
      else if (isP1Done(a, num)) cls = 'is-done';
    } else {
      const q = exam.part2.find(x => x.num === num);
      const cnt = countP2Done(a, num);
      if (graded) {
        const pick = a.p2[num] || {};
        const hits = q.statements.filter(s => typeof pick[s.key] === 'boolean' && pick[s.key] === s.answer).length;
        cls = hits === 4 ? 'is-ok' : hits === 0 ? 'is-miss' : 'is-part';
      } else if (cnt === 4) cls = 'is-done';
      else if (cnt > 0) cls = 'is-draft';
    }
    return { cls, flag };
  }

  function passageBox(label, text, source) {
    return `<section class="de-passage">
      ${label ? `<div class="de-passage-label">${esc(label)}</div>` : ''}
      <p>${esc(text)}</p>
      ${source ? `<cite class="de-passage-src">(${esc(source)})</cite>` : ''}
    </section>`;
  }

  function renderP1(exam, a, q, includePassage) {
    const qKey = `p1-${q.num}`;
    const picked = isP1Done(a, q.num) ? a.p1[q.num] : null;
    const graded = isGraded(a, 'p1', q.num);
    const flagged = Boolean(a.flags[qKey]);
    const showCheck = a.mode === 'practice' && !a.submitted && !graded;
    const passage = q.passageId ? exam.passages.find(p => p.id === q.passageId) : null;

    const optsHtml = q.options.map((text, i) => {
      const ok = graded && i === q.answer;
      const bad = graded && picked === i && i !== q.answer;
      return `<label class="de-choice ${ok ? 'is-ok' : bad ? 'is-miss' : ''}">
        <input type="radio" name="de-p1-${exam.code}-${q.num}" value="${i}" ${picked === i ? 'checked' : ''} ${graded ? 'disabled' : ''}>
        <span class="de-letter">${LETTERS[i]}</span>
        <span class="de-ans">${esc(text)}</span>
        ${ok ? ico('check') : bad ? ico('cross') : ''}
      </label>`;
    }).join('');

    let fb = '';
    if (graded) {
      const ok = picked === q.answer;
      const verdict = picked === null ? 'Chưa chọn' : ok ? 'Chính xác (+0,25 đ)' : 'Chưa đúng';
      fb = `<div class="de-feedback ${ok ? 'is-ok' : 'is-miss'}" role="status">
        <strong>${ico(ok ? 'check' : 'cross')} ${verdict} · Đáp án đúng: ${LETTERS[q.answer]}. ${esc(q.options[q.answer])}</strong>
        ${q.explanation ? `<p>${esc(q.explanation)}</p>` : ''}
        ${q.note ? `<p class="de-note"><b>Ghi chú đề gốc${q.starred ? ' (*)' : ''}:</b> ${esc(q.note)}</p>` : ''}
      </div>`;
    }

    return `<article class="de-q" id="de-q-p1-${q.num}" data-part="p1" data-num="${q.num}">
      ${includePassage && passage ? passageBox(`Tư liệu dùng cho Câu ${passage.from} – Câu ${passage.to}`, passage.text, passage.source) : ''}
      <div class="de-q-head">
        <div class="de-q-id">
          <span class="de-qnum">Câu ${q.num}</span>
          <span class="de-qtag">Phần I · 0,25 đ</span>
          ${q.starred ? '<span class="de-star" title="Câu có lưu ý ở Phần III bảng đáp án">*</span>' : ''}
        </div>
        <button type="button" class="de-flag-btn ${flagged ? 'is-on' : ''}" data-de-flag="${qKey}" aria-pressed="${flagged}">
          ${ico('flag')} <span>${flagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
        </button>
      </div>
      ${q.missingContext && !graded ? '<p class="de-missing">Lưu ý: đề gốc thiếu phần ngữ liệu trích dẫn; xem ghi chú chi tiết sau khi kiểm tra hoặc nộp bài.</p>' : ''}
      <h3 class="de-prompt">${esc(q.prompt)}</h3>
      <fieldset class="de-choices" aria-label="Phương án Câu ${q.num}">${optsHtml}</fieldset>
      ${showCheck ? `<div class="de-check-bar"><button type="button" class="de-btn de-small" data-de-check="${qKey}" ${picked === null ? 'disabled' : ''}>Kiểm tra câu này</button></div>` : ''}
      ${fb}
    </article>`;
  }

  function renderP2(exam, a, q) {
    const qKey = `p2-${q.num}`;
    const pick = a.p2[q.num] || {};
    const graded = isGraded(a, 'p2', q.num);
    const flagged = Boolean(a.flags[qKey]);
    const cnt = countP2Done(a, q.num);
    const showCheck = a.mode === 'practice' && !a.submitted && !graded;

    let hits = 0, pts = 0;
    if (graded) {
      hits = q.statements.filter(s => typeof pick[s.key] === 'boolean' && pick[s.key] === s.answer).length;
      pts = PART2_SCALE[hits] || 0;
    }

    const rows = q.statements.map(s => {
      const val = typeof pick[s.key] === 'boolean' ? pick[s.key] : null;
      const ok = graded && val === s.answer;
      const bad = graded && val !== s.answer;
      return `<div class="de-tf-row ${ok ? 'is-ok' : bad ? 'is-miss' : ''}">
        <div class="de-tf-text"><span class="de-tf-key">${s.key})</span><span>${esc(s.text)}</span></div>
        <div class="de-tf-ctrl" role="group" aria-label="Câu ${q.num} ý ${s.key}">
          <button type="button" class="de-tf-btn ${val === true ? 'is-picked' : ''} ${graded && s.answer === true ? 'is-ans' : ''}" data-de-tf="${q.num}:${s.key}:true" aria-pressed="${val === true}" ${graded ? 'disabled' : ''}>Đúng</button>
          <button type="button" class="de-tf-btn ${val === false ? 'is-picked' : ''} ${graded && s.answer === false ? 'is-ans' : ''}" data-de-tf="${q.num}:${s.key}:false" aria-pressed="${val === false}" ${graded ? 'disabled' : ''}>Sai</button>
        </div>
        ${graded ? `<span class="de-tf-verdict ${ok ? 'is-ok' : 'is-miss'}">${ok ? 'Đúng' : 'Sai'} · Đ/A: ${s.answer ? 'Đúng' : 'Sai'}</span>` : ''}
      </div>`;
    }).join('');

    return `<article class="de-q" id="de-q-p2-${q.num}" data-part="p2" data-num="${q.num}">
      <div class="de-q-head">
        <div class="de-q-id">
          <span class="de-qnum">Câu ${q.num}</span>
          <span class="de-qtag">Phần II · Đúng/Sai${graded ? ` · ${hits}/4 ý (+${fmtScore(pts)} đ)` : ' · tối đa 1,00 đ'}</span>
        </div>
        <button type="button" class="de-flag-btn ${flagged ? 'is-on' : ''}" data-de-flag="${qKey}" aria-pressed="${flagged}">
          ${ico('flag')} <span>${flagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
        </button>
      </div>
      ${passageBox('Tư liệu lịch sử', q.passage, q.source)}
      <div class="de-tf-list">${rows}</div>
      ${showCheck ? `<div class="de-check-bar"><button type="button" class="de-btn de-small" data-de-check="${qKey}" ${cnt < 4 ? 'disabled' : ''}>Kiểm tra câu này</button><span class="de-hint">${cnt}/4 ý đã chọn</span></div>` : ''}
    </article>`;
  }

  function renderKeyPanel(exam) {
    const notes = exam.part1.filter(q => q.note);
    const row = list => `<div class="de-key-grid">${list.map(q => `<div class="de-key-cell"><span>${q.num}</span><b>${LETTERS[q.answer]}${q.starred ? '*' : ''}</b></div>`).join('')}</div>`;
    return `<section class="de-key-panel">
      <div class="de-key-head">
        <h3>Bảng đáp án chính thức · ${examLabel(exam)}</h3>
        <button type="button" class="de-btn de-ghost de-small" id="de-close-key">Đóng bảng</button>
      </div>
      <p class="de-key-sub">Phần I · Trắc nghiệm nhiều phương án lựa chọn</p>
      ${row(exam.part1.slice(0, 12))}
      ${row(exam.part1.slice(12, 24))}
      <p class="de-key-sub">Phần II · Trắc nghiệm Đúng/Sai (a – b – c – d)</p>
      <div class="de-key-p2-grid">
        ${exam.part2.map(q => `<div class="de-key-p2-cell"><span>Câu ${q.num}</span><b>${q.statements.map(s => s.answer ? 'Đ' : 'S').join(' – ')}</b></div>`).join('')}
      </div>
      ${notes.length ? `<div class="de-key-notes"><h4>Lưu ý đề gốc (Phần III đáp án)</h4><ul>${notes.map(q => `<li><b>Câu ${q.num}${q.starred ? ' (*)' : ''}:</b> ${esc(q.note)}</li>`).join('')}</ul></div>` : ''}
    </section>`;
  }

  function renderSummary(exam, a) {
    const sc = scoreExam(exam, a);
    const h = store.history[exam.code];
    const filters = [
      ['all', 'Tất cả (28)'],
      ['wrong', 'Câu sai / thiếu'],
      ['flagged', 'Đã đánh dấu']
    ];
    return `<section class="de-result">
      <div class="de-res-main">
        <div class="de-score-box">
          <strong>${fmtScore(sc.total)}</strong>
          <span>/ 10,00 điểm</span>
        </div>
        <div class="de-breakdown">
          <div><b>${sc.p1Correct}/24 câu</b><span>Phần I · ${fmtScore(sc.p1Score)} / 6,00 đ</span></div>
          <div><b>${sc.p2StatementsCorrect}/16 ý</b><span>Phần II · ${fmtScore(sc.p2Score)} / 4,00 đ</span></div>
          <div><b>${fmtTime(a.elapsedSec)}</b><span>Thời gian làm bài</span></div>
          <div><b>${h?.bestScore !== undefined ? fmtScore(h.bestScore) + ' đ' : fmtScore(sc.total) + ' đ'}</b><span>Cao nhất (${h?.count || 1} lượt)</span></div>
        </div>
      </div>
      <div class="de-res-actions">
        <div class="de-filters" role="tablist" aria-label="Lọc câu sau khi nộp">
          ${filters.map(([id, lbl]) => `<button type="button" role="tab" aria-selected="${ui.resultFilter === id}" class="de-pill ${ui.resultFilter === id ? 'is-active' : ''}" data-de-res="${id}">${lbl}</button>`).join('')}
        </div>
        <div class="de-res-btns">
          <button type="button" class="de-btn de-ghost de-small" id="de-toggle-key">${ico('table')} ${ui.showKeyPanel ? 'Ẩn bảng đáp án' : 'Xem bảng đáp án'}</button>
          <button type="button" class="de-btn de-small" id="de-reset-btn">${ico('retry')} Làm lại đề này</button>
        </div>
      </div>
      ${ui.showKeyPanel ? renderKeyPanel(exam) : ''}
    </section>`;
  }

  function submit(exam, mainEl) {
    const a = getAttempt(exam.code);
    if (!a || a.submitted) return;
    stopTimer();
    a.submitted = true;
    a.paused = false;

    const sc = scoreExam(exam, a);
    const prev = store.history[exam.code];
    const bestScore = prev ? Math.max(prev.bestScore, sc.total) : sc.total;
    const bestTimeSec = prev && prev.bestScore > sc.total
      ? prev.bestTimeSec
      : (prev && prev.bestScore === sc.total ? Math.min(prev.bestTimeSec, a.elapsedSec) : a.elapsedSec);
    store.history[exam.code] = {
      bestScore,
      lastScore: sc.total,
      count: (prev?.count || 0) + 1,
      lastSubmittedAt: Date.now(),
      bestTimeSec
    };

    for (const q of exam.part1) {
      const k = `${exam.code}-p1-${q.num}`;
      if (a.p1[q.num] !== q.answer) store.wrongExams[k] = { code: exam.code, part: 'p1', num: q.num, updatedAt: Date.now() };
      else delete store.wrongExams[k];
    }
    for (const q of exam.part2) {
      const k = `${exam.code}-p2-${q.num}`;
      if (sc.p2Details[q.num].hits < 4) store.wrongExams[k] = { code: exam.code, part: 'p2', num: q.num, updatedAt: Date.now() };
      else delete store.wrongExams[k];
    }
    saveStore();
    ui.resultFilter = 'all';
    if (activeRefreshNav) activeRefreshNav();
    renderExam(exam, mainEl);
    global.scrollTo?.({ top: 0, behavior: 'smooth' });
  }

  function reset(exam, mainEl) {
    stopTimer();
    const prev = getAttempt(exam.code);
    const fresh = blankAttempt(exam, prev?.mode || 'exam');
    fresh.view = prev?.view || 'all';
    store.attempts[exam.code] = fresh;
    store.lastExamCode = exam.code;
    ui.showKeyPanel = false;
    ui.resultFilter = 'all';
    saveStore();
    renderExam(exam, mainEl);
    global.scrollTo?.(0, 0);
  }

  function startTimer(exam, mainEl) {
    stopTimer();
    const a = getAttempt(exam.code);
    if (!a || a.submitted || a.mode !== 'exam' || a.paused) return;
    timerId = setInterval(() => {
      const cur = store.attempts[exam.code];
      if (!cur || cur.submitted || cur.mode !== 'exam' || cur.paused) { stopTimer(); return; }
      cur.remainingSec = Math.max(0, cur.remainingSec - 1);
      cur.elapsedSec += 1;
      const tEl = mainEl.querySelector('#de-timer-val');
      if (tEl) {
        tEl.textContent = fmtTime(cur.remainingSec);
        tEl.closest('.de-timer')?.classList.toggle('is-warn', cur.remainingSec <= 300);
      }
      if (cur.remainingSec % 5 === 0) saveStore();
      if (cur.remainingSec === 0) submit(exam, mainEl);
    }, 1000);
  }

  function renderNav(exam, a) {
    const prog = examProg(exam, a);
    const order = buildOrder(exam);
    const cells = (list, part) => list.map(q => {
      const { cls, flag } = cellState(exam, a, part, q.num);
      const flat = order.findIndex(x => x.part === part && x.num === q.num);
      const cur = a.view === 'focus' && a.activeIdx === flat;
      return `<button type="button" class="de-jump ${cls} ${flag ? 'is-flag' : ''} ${cur ? 'is-cur' : ''}" data-de-jump="${flat}" data-de-target="de-q-${part}-${q.num}" aria-label="${part === 'p1' ? 'Phần I' : 'Phần II'} câu ${q.num}${flag ? ', đã đánh dấu' : ''}">${q.num}${flag ? '<i class="de-dot"></i>' : ''}</button>`;
    }).join('');
    return `<aside class="de-nav ${ui.navOpen ? 'is-open' : ''}" id="de-nav-panel">
      <div class="de-nav-head"><h2>Danh sách câu hỏi</h2><span class="de-tab">${prog.answered}/28</span></div>
      <p class="de-nav-label">Phần I · Nhiều lựa chọn (1–24)</p>
      <div class="de-jump-grid">${cells(exam.part1, 'p1')}</div>
      <p class="de-nav-label">Phần II · Đúng / Sai (1–4)</p>
      <div class="de-jump-grid is-4">${cells(exam.part2, 'p2')}</div>
      <div class="de-legend">
        <span><i></i>Chưa làm</span><span><i class="is-done"></i>Đã làm</span><span><i class="is-ok"></i>Đúng</span><span><i class="is-part"></i>1–3/4</span><span><i class="is-miss"></i>Sai</span>
      </div>
      ${!a.submitted ? `<button type="button" class="de-btn de-full" data-de-submit>Nộp bài (${prog.answered}/28)</button>` : ''}
    </aside>`;
  }

  function updateLiveUI(exam, a, mainEl) {
    const p = examProg(exam, a);
    const c = mainEl.querySelector('#de-count');
    if (c) c.textContent = `${p.answered}/28`;
    const dr = mainEl.querySelector('#de-drawer-btn');
    if (dr) dr.innerHTML = `${ico('list')} Danh sách câu (${p.answered}/28)`;
    const nc = mainEl.querySelector('#de-nav-panel .de-nav-head .de-tab');
    if (nc) nc.textContent = `${p.answered}/28`;
    mainEl.querySelectorAll('[data-de-submit].de-full').forEach(b => { b.textContent = `Nộp bài (${p.answered}/28)`; });
    mainEl.querySelectorAll('#de-nav-panel [data-de-target]').forEach(btn => {
      const m = btn.dataset.deTarget.match(/^de-q-(p[12])-(\d+)$/);
      if (!m) return;
      const { cls, flag } = cellState(exam, a, m[1], Number(m[2]));
      const isCur = a.view === 'focus' && a.activeIdx === Number(btn.dataset.deJump);
      btn.className = `de-jump ${cls} ${flag ? 'is-flag' : ''} ${isCur ? 'is-cur' : ''}`;
      btn.innerHTML = `${m[2]}${flag ? '<i class="de-dot"></i>' : ''}`;
    });
  }

  function renderExam(exam, mainEl) {
    const a = getAttempt(exam.code);
    store.lastExamCode = exam.code;
    saveStore();

    const prog = examProg(exam, a);
    const order = buildOrder(exam);

    let body = '';
    if (a.view === 'focus') {
      const item = order[a.activeIdx] || order[0];
      body = `<div class="de-focus">
        ${item.part === 'p1' ? renderP1(exam, a, item.q, true) : renderP2(exam, a, item.q)}
        <div class="de-focus-pager">
          <button type="button" class="de-btn de-ghost" id="de-prev" ${a.activeIdx <= 0 ? 'disabled' : ''}>${ico('left')} Câu trước</button>
          <span class="de-tab">${a.activeIdx + 1} / 28</span>
          <button type="button" class="de-btn" id="de-next" ${a.activeIdx >= 27 ? 'disabled' : ''}>Câu tiếp theo ${ico('right')}</button>
        </div>
      </div>`;
    } else {
      const keep = (part, num) => {
        if (!a.submitted || ui.resultFilter === 'all') return true;
        if (ui.resultFilter === 'wrong') return isWrong(exam, a, part, num);
        if (ui.resultFilter === 'flagged') return Boolean(a.flags[`${part}-${num}`]);
        return true;
      };
      const p1Html = [];
      for (const q of exam.part1) {
        if (!keep('p1', q.num)) continue;
        const startP = exam.passages.find(p => p.from === q.num);
        if (startP) p1Html.push(passageBox(`Tư liệu dùng cho Câu ${startP.from} – Câu ${startP.to}`, startP.text, startP.source));
        p1Html.push(renderP1(exam, a, q, !startP && ui.resultFilter !== 'all'));
      }
      const p2Html = exam.part2.filter(q => keep('p2', q.num)).map(q => renderP2(exam, a, q));
      body = `
        ${p1Html.length ? `<section class="de-section"><div class="de-sec-head"><h2>Phần I. Trắc nghiệm nhiều phương án lựa chọn</h2><span>24 câu · 6,00 điểm</span></div>${p1Html.join('')}</section>` : ''}
        ${p2Html.length ? `<section class="de-section"><div class="de-sec-head"><h2>Phần II. Câu trắc nghiệm đúng / sai</h2><span>4 câu · 4,00 điểm</span></div>${p2Html.join('')}</section>` : ''}
        ${!p1Html.length && !p2Html.length ? `<div class="de-empty"><p>Không có câu nào thuộc nhóm lọc này.</p><button type="button" class="de-btn de-ghost" data-de-res="all">Hiện toàn bộ 28 câu</button></div>` : ''}`;
    }

    mainEl.innerHTML = `
      <div class="de-topbar" role="region" aria-label="Thanh điều khiển làm bài">
        <div class="de-t-group">
          <a class="de-t-back" href="#de-thi">${ico('left')} <span>Đề thi</span></a>
          <strong class="de-t-title">${examLabel(exam)}</strong>
        </div>
        <div class="de-t-group">
          ${!a.submitted ? `<div class="de-seg" role="group" aria-label="Chế độ">
            <button type="button" class="${a.mode === 'exam' ? 'is-active' : ''}" data-de-mode="exam">Thi 45p</button>
            <button type="button" class="${a.mode === 'practice' ? 'is-active' : ''}" data-de-mode="practice">Luyện</button>
          </div>` : ''}
          <div class="de-seg" role="group" aria-label="Hiển thị">
            <button type="button" class="${a.view === 'all' ? 'is-active' : ''}" data-de-view="all">Toàn đề</button>
            <button type="button" class="${a.view === 'focus' ? 'is-active' : ''}" data-de-view="focus">Từng câu</button>
          </div>
        </div>
        <div class="de-t-group">
          ${!a.submitted && a.mode === 'exam' ? `<div class="de-timer ${a.remainingSec <= 300 ? 'is-warn' : ''}">${ico('clock')}<span id="de-timer-val" class="de-tab">${fmtTime(a.remainingSec)}</span><button type="button" class="de-t-pause" id="de-pause" aria-label="${a.paused ? 'Tiếp tục tính giờ' : 'Tạm dừng'}">${ico(a.paused ? 'play' : 'pause')}</button></div>` : ''}
          <span class="de-count de-tab" id="de-count">${prog.answered}/28</span>
          ${a.submitted
            ? `<button type="button" class="de-btn de-small" id="de-top-reset">${ico('retry')} Làm lại</button>`
            : `<button type="button" class="de-btn de-small" data-de-submit>Nộp bài</button>`}
        </div>
      </div>
      ${a.submitted ? renderSummary(exam, a) : ''}
      <div class="de-mob-bar"><button type="button" class="de-btn de-ghost de-full" id="de-drawer-btn">${ico('list')} Danh sách câu (${prog.answered}/28)</button></div>
      <div class="de-layout">
        <div class="de-content">${body}</div>
        ${renderNav(exam, a)}
      </div>`;

    bindExamEvents(exam, a, mainEl);
    startTimer(exam, mainEl);
  }

  function bindExamEvents(exam, a, mainEl) {
    mainEl.querySelectorAll('[data-de-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.deMode;
        if (a.mode === next) return;
        a.mode = next;
        a.paused = next === 'practice';
        saveStore();
        renderExam(exam, mainEl);
      });
    });
    mainEl.querySelectorAll('[data-de-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.deView;
        if (a.view === next) return;
        a.view = next;
        saveStore();
        renderExam(exam, mainEl);
      });
    });
    mainEl.querySelector('#de-pause')?.addEventListener('click', e => {
      a.paused = !a.paused;
      saveStore();
      if (a.paused) stopTimer();
      else startTimer(exam, mainEl);
      e.currentTarget.innerHTML = ico(a.paused ? 'play' : 'pause');
      e.currentTarget.setAttribute('aria-label', a.paused ? 'Tiếp tục tính giờ' : 'Tạm dừng');
    });
    mainEl.querySelector('#de-drawer-btn')?.addEventListener('click', () => {
      ui.navOpen = !ui.navOpen;
      mainEl.querySelector('#de-nav-panel')?.classList.toggle('is-open', ui.navOpen);
    });
    mainEl.querySelectorAll('[data-de-submit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const missing = 28 - examProg(exam, a).answered;
        if (missing > 0) {
          openModal({
            title: `Nộp bài ${examLabel(exam)}?`,
            body: `Bạn còn ${missing} câu chưa hoàn thành (hoặc chưa chọn đủ 4 ý Đúng/Sai). Các câu bỏ trống sẽ tính 0 điểm.`,
            confirmLabel: 'Nộp bài ngay',
            cancelLabel: 'Làm tiếp',
            onConfirm: () => submit(exam, mainEl)
          });
        } else submit(exam, mainEl);
      });
    });
    const doReset = () => openModal({
      title: `Làm lại ${examLabel(exam)}?`,
      body: 'Toàn bộ lựa chọn hiện tại sẽ được xóa để làm lượt mới. Điểm cao nhất trong lịch sử vẫn được giữ nguyên.',
      confirmLabel: 'Xóa và làm lại',
      danger: true,
      onConfirm: () => reset(exam, mainEl)
    });
    mainEl.querySelector('#de-reset-btn')?.addEventListener('click', doReset);
    mainEl.querySelector('#de-top-reset')?.addEventListener('click', doReset);

    mainEl.querySelector('#de-toggle-key')?.addEventListener('click', () => { ui.showKeyPanel = !ui.showKeyPanel; renderExam(exam, mainEl); });
    mainEl.querySelector('#de-close-key')?.addEventListener('click', () => { ui.showKeyPanel = false; renderExam(exam, mainEl); });
    mainEl.querySelectorAll('[data-de-res]').forEach(btn => {
      btn.addEventListener('click', () => { ui.resultFilter = btn.dataset.deRes; renderExam(exam, mainEl); });
    });

    mainEl.querySelectorAll('article[data-part="p1"] input[type="radio"]').forEach(inp => {
      inp.addEventListener('change', () => {
        const card = inp.closest('article[data-part="p1"]');
        const num = Number(card.dataset.num);
        a.p1[num] = Number(inp.value);
        saveStore();
        const chk = card.querySelector(`[data-de-check="p1-${num}"]`);
        if (chk) chk.disabled = false;
        updateLiveUI(exam, a, mainEl);
      });
    });
    mainEl.querySelectorAll('[data-de-tf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [ns, k, vs] = btn.dataset.deTf.split(':');
        const num = Number(ns);
        a.p2[num] = a.p2[num] || {};
        a.p2[num][k] = vs === 'true';
        saveStore();
        const grp = btn.closest('.de-tf-ctrl');
        grp.querySelectorAll('.de-tf-btn').forEach(b => {
          const on = b === btn;
          b.classList.toggle('is-picked', on);
          b.setAttribute('aria-pressed', String(on));
        });
        const card = btn.closest('article[data-part="p2"]');
        const cnt = countP2Done(a, num);
        const chk = card.querySelector(`[data-de-check="p2-${num}"]`);
        if (chk) chk.disabled = cnt < 4;
        const hint = card.querySelector('.de-hint');
        if (hint) hint.textContent = `${cnt}/4 ý đã chọn`;
        updateLiveUI(exam, a, mainEl);
      });
    });
    mainEl.querySelectorAll('[data-de-flag]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.deFlag;
        if (a.flags[k]) delete a.flags[k];
        else a.flags[k] = true;
        const on = Boolean(a.flags[k]);
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-pressed', String(on));
        btn.querySelector('span').textContent = on ? 'Đã đánh dấu' : 'Đánh dấu';
        saveStore();
        updateLiveUI(exam, a, mainEl);
      });
    });
    mainEl.querySelectorAll('[data-de-check]').forEach(btn => {
      btn.addEventListener('click', () => {
        a.checked[btn.dataset.deCheck] = true;
        saveStore();
        renderExam(exam, mainEl);
      });
    });
    mainEl.querySelectorAll('[data-de-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.deJump);
        const target = btn.dataset.deTarget;
        ui.navOpen = false;
        if (a.view === 'focus') {
          a.activeIdx = idx;
          saveStore();
          renderExam(exam, mainEl);
          global.scrollTo?.(0, 0);
        } else {
          mainEl.querySelector('#de-nav-panel')?.classList.remove('is-open');
          mainEl.querySelector('#' + target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
    mainEl.querySelector('#de-prev')?.addEventListener('click', () => {
      if (a.activeIdx > 0) { a.activeIdx--; saveStore(); renderExam(exam, mainEl); global.scrollTo?.(0, 0); }
    });
    mainEl.querySelector('#de-next')?.addEventListener('click', () => {
      if (a.activeIdx < 27) { a.activeIdx++; saveStore(); renderExam(exam, mainEl); global.scrollTo?.(0, 0); }
    });
  }

  function showExam(mainEl, code, qPos, onNavRefresh) {
    stopTimer();
    activeRefreshNav = onNavRefresh || null;
    ui.showKeyPanel = false;
    ui.navOpen = false;
    const exam = getExamByCode(code);
    if (!exam) { showHub(mainEl, onNavRefresh); return; }
    if (qPos !== undefined && qPos !== null && qPos !== '') {
      const idx = Number(qPos) - 1;
      if (Number.isInteger(idx) && idx >= 0 && idx < 28) {
        const a = getAttempt(exam.code);
        a.activeIdx = idx;
        a.view = 'focus';
        saveStore();
      }
    }
    renderExam(exam, mainEl);
  }

  function renderRetry(exam, part, num, mainEl) {
    const wKey = `${exam.code}-${part}-${num}`;
    const q = part === 'p1' ? exam.part1.find(x => x.num === num) : exam.part2.find(x => x.num === num);
    if (!q) { global.location.hash = '#cau-sai'; return; }
    const locked = ui.retryLocked;
    let body = '';
    if (part === 'p1') {
      const passage = q.passageId ? exam.passages.find(p => p.id === q.passageId) : null;
      const picked = ui.retryP1Pick;
      const ok = locked && picked === q.answer;
      body = `
        ${passage ? passageBox(`Tư liệu dùng cho Câu ${passage.from} – Câu ${passage.to}`, passage.text, passage.source) : ''}
        ${q.missingContext && !locked ? '<p class="de-missing">Lưu ý: đề gốc thiếu phần ngữ liệu trích dẫn; xem ghi chú chi tiết sau khi kiểm tra.</p>' : ''}
        <h3 class="de-prompt">${esc(q.prompt)}</h3>
        <fieldset class="de-choices">${q.options.map((opt, i) => {
          const good = locked && i === q.answer;
          const bad = locked && picked === i && i !== q.answer;
          return `<label class="de-choice ${good ? 'is-ok' : bad ? 'is-miss' : ''}"><input type="radio" name="de-retry" value="${i}" ${picked === i ? 'checked' : ''} ${locked ? 'disabled' : ''}><span class="de-letter">${LETTERS[i]}</span><span class="de-ans">${esc(opt)}</span>${good ? ico('check') : bad ? ico('cross') : ''}</label>`;
        }).join('')}</fieldset>
        ${locked ? `<div class="de-feedback ${ok ? 'is-ok' : 'is-miss'}" role="status"><strong>${ico(ok ? 'check' : 'cross')} ${ok ? 'Chính xác · Đã gỡ khỏi sổ câu sai' : 'Chưa đúng · Đáp án ' + LETTERS[q.answer] + '. ' + esc(q.options[q.answer])}</strong>${q.explanation ? `<p>${esc(q.explanation)}</p>` : ''}${q.note ? `<p class="de-note"><b>Ghi chú đề gốc${q.starred ? ' (*)' : ''}:</b> ${esc(q.note)}</p>` : ''}</div>` : ''}
        <div class="de-retry-actions">${locked ? `<a class="de-btn" href="#cau-sai">Về sổ câu sai</a><button type="button" class="de-btn de-ghost" id="de-retry-redo">Làm lại</button>` : `<button type="button" class="de-btn" id="de-retry-grade" ${picked === null ? 'disabled' : ''}>Kiểm tra đáp án</button><a class="de-btn de-ghost" href="#cau-sai">Bỏ qua</a>`}</div>`;
    } else {
      const pick = ui.retryP2Pick || {};
      const ready = ['a', 'b', 'c', 'd'].every(k => typeof pick[k] === 'boolean');
      const hits = locked ? q.statements.filter(s => pick[s.key] === s.answer).length : 0;
      const okAll = locked && hits === 4;
      body = `
        ${passageBox('Tư liệu lịch sử', q.passage, q.source)}
        <div class="de-tf-list">${q.statements.map(s => {
          const val = typeof pick[s.key] === 'boolean' ? pick[s.key] : null;
          const ok = locked && val === s.answer;
          const bad = locked && val !== s.answer;
          return `<div class="de-tf-row ${ok ? 'is-ok' : bad ? 'is-miss' : ''}">
            <div class="de-tf-text"><span class="de-tf-key">${s.key})</span><span>${esc(s.text)}</span></div>
            <div class="de-tf-ctrl">
              <button type="button" class="de-tf-btn ${val === true ? 'is-picked' : ''} ${locked && s.answer === true ? 'is-ans' : ''}" data-de-rtf="${s.key}:true" ${locked ? 'disabled' : ''}>Đúng</button>
              <button type="button" class="de-tf-btn ${val === false ? 'is-picked' : ''} ${locked && s.answer === false ? 'is-ans' : ''}" data-de-rtf="${s.key}:false" ${locked ? 'disabled' : ''}>Sai</button>
            </div>
            ${locked ? `<span class="de-tf-verdict ${ok ? 'is-ok' : 'is-miss'}">${ok ? 'Đúng' : 'Sai'} · Đ/A: ${s.answer ? 'Đúng' : 'Sai'}</span>` : ''}
          </div>`;
        }).join('')}</div>
        ${locked ? `<div class="de-feedback ${okAll ? 'is-ok' : 'is-miss'}" role="status"><strong>${ico(okAll ? 'check' : 'cross')} ${okAll ? 'Chính xác 4/4 ý · Đã gỡ khỏi sổ câu sai' : `Đúng ${hits}/4 ý · Cần đạt 4/4 ý để gỡ khỏi sổ`}</strong></div>` : ''}
        <div class="de-retry-actions">${locked ? `<a class="de-btn" href="#cau-sai">Về sổ câu sai</a><button type="button" class="de-btn de-ghost" id="de-retry-redo">Làm lại</button>` : `<button type="button" class="de-btn" id="de-retry-grade" ${!ready ? 'disabled' : ''}>Kiểm tra đáp án</button><a class="de-btn de-ghost" href="#cau-sai">Bỏ qua</a>`}</div>`;
    }

    mainEl.innerHTML = `
      <div class="de-head">
        <a class="de-back" href="#cau-sai">${ico('left')} Sổ câu sai</a>
        <h1>Ôn lại · ${examLabel(exam)}</h1>
      </div>
      <div class="de-retry-wrap">
        <article class="de-q">
          <div class="de-q-head"><span class="de-qnum">${part === 'p1' ? 'Phần I · Nhiều lựa chọn' : 'Phần II · Đúng / Sai'} · Câu ${num}</span></div>
          ${body}
        </article>
      </div>`;

    if (part === 'p1') {
      mainEl.querySelectorAll('input[name="de-retry"]').forEach(inp => {
        inp.addEventListener('change', () => {
          ui.retryP1Pick = Number(inp.value);
          mainEl.querySelector('#de-retry-grade').disabled = false;
        });
      });
    } else {
      mainEl.querySelectorAll('[data-de-rtf]').forEach(btn => {
        btn.addEventListener('click', () => {
          const [k, v] = btn.dataset.deRtf.split(':');
          ui.retryP2Pick[k] = v === 'true';
          renderRetry(exam, part, num, mainEl);
        });
      });
    }
    mainEl.querySelector('#de-retry-grade')?.addEventListener('click', () => {
      ui.retryLocked = true;
      const right = part === 'p1'
        ? ui.retryP1Pick === q.answer
        : q.statements.every(s => ui.retryP2Pick[s.key] === s.answer);
      if (right) {
        delete store.wrongExams[wKey];
        saveStore();
        if (activeRefreshNav) activeRefreshNav();
      }
      renderRetry(exam, part, num, mainEl);
    });
    mainEl.querySelector('#de-retry-redo')?.addEventListener('click', () => {
      ui.retryP1Pick = null;
      ui.retryP2Pick = {};
      ui.retryLocked = false;
      renderRetry(exam, part, num, mainEl);
    });
  }

  function showRetry(mainEl, code, part, num, onNavRefresh) {
    stopTimer();
    activeRefreshNav = onNavRefresh || null;
    ui.retryP1Pick = null;
    ui.retryP2Pick = {};
    ui.retryLocked = false;
    const exam = getExamByCode(code);
    if (!exam) { global.location.hash = '#cau-sai'; return; }
    renderRetry(exam, part, Number(num), mainEl);
  }

  const api = {
    STORAGE_KEY,
    PART2_SCALE,
    entryCard,
    showHub,
    showExam,
    showRetry,
    stopTimer,
    wrongCount,
    wrongItemsHtml,
    syncFromStorage,
    scoreExam,
    getExamByCode
  };

  global.SU_MOCK_EXAMS = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
