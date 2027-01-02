'use strict';

/* Mô-đun luyện riêng Câu hỏi chùm & Câu hỏi Đúng/Sai theo 4 bài trọng tâm (Bài 4, 6, 8, 9)
   Trích lọc & khử trùng trực tiếp từ window.EXAM_SETS (30 đề) và window.QUIZ_TOPICS (Chủ đề 2 · Câu hỏi chùm).
   Lưu tiến độ riêng tại localStorage['su-ky-12-chum-ds-v1'], 100% offline / file://. */
(function (global) {
  const STORAGE_KEY = 'su-ky-12-chum-ds-v1';
  const PART2_SCALE = [0, 0.1, 0.25, 0.5, 1.0];
  const LETTERS = 'ABCD';
  const FOCUS_LESSONS = [4, 6, 8, 9];
  const LESSON_NAMES = {
    1: 'Liên hợp quốc',
    2: 'Trật tự hai cực I-an-ta',
    3: 'Trật tự sau Chiến tranh lạnh',
    4: 'Sự ra đời & phát triển ASEAN',
    5: 'Cộng đồng ASEAN',
    6: 'Cách mạng tháng Tám (1945)',
    7: 'Kháng chiến chống Pháp (1945–1954)',
    8: 'Kháng chiến chống Mỹ (1954–1975)',
    9: 'Bảo vệ Tổ quốc sau 4-1975'
  };
  const scoreFmt = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function hashKey(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
  }
  function fmtScore(n) { return scoreFmt.format(Number(n) || 0); }

  function ico(name) {
    const p = {
      left: '<path d="M15 18l-6-6 6-6"/>',
      right: '<path d="M9 18l6-6-6-6"/>',
      check: '<path d="M20 6L9 17l-5-5"/>',
      cross: '<path d="M18 6L6 18M6 6l12 12"/>',
      shuffle: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
      retry: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>'
    };
    return `<svg class="cd-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || ''}</svg>`;
  }

  function classifyCluster(text) {
    const t = norm(text);
    if (t.includes('bao ve to quoc') || t.includes('sau thang 4 1975')) return 9;
    if (t.includes('nghi quyet hoi nghi lan thu 12') || t.includes('de quoc my o mien nam')) return 8;
    if (t.includes('thoi ki 1945 1954') || t.includes('thang 9 1945 den cuoi nam 1950')) return 7;
    if (t.includes('quan quan dong') || t.includes('tong khoi nghia thang tam')) return 6;
    if (t.includes('cong dong asean duoc hinh thanh tren co so ba tru cot')) return 5;
    if (t.includes('hien chuong lien hop quoc')) return 1;
    return 4;
  }

  function classifyTF(passage, stmts) {
    const p = norm(passage);
    const s = norm(stmts.map(x => x.text).join(' '));
    const all = p + ' ' + s;

    // Bài 8: Kháng chiến chống Mỹ (1954–1975)
    if (
      p.includes('chong my') || p.includes('1954 1975') || p.includes('dong khoi') ||
      p.includes('hoi nghi lan thu 15') || p.includes('hoi nghi trung uong 15') ||
      p.includes('truc thang van') || p.includes('mot ngay bang hai muoi nam') ||
      p.includes('5 doi tong thong my') || p.includes('ngo dinh diem') ||
      p.includes('nam 1963 yeu cau danh bai') || p.includes('tong tien cong va noi day xuan 1975') ||
      p.includes('quyet tam cua ta la dong vien')
    ) return 8;

    // Bài 7: Kháng chiến chống Pháp (1945–1954)
    if (
      p.includes('dien bien phu') || p.includes('chien dich bien gioi') ||
      p.includes('viet bac') || p.includes('chung ta muon hoa binh chung ta phai nhan nhuong') ||
      p.includes('60 ngay dau khang chien') || p.includes('chin nam truong ky') ||
      p.includes('muon quay lai ap buc dan toc ta') || p.includes('mot nuoc thuoc dia nho yeu da danh thang') ||
      p.includes('danh chac thang')
    ) return 7;

    // Bài 6: Cách mạng tháng Tám năm 1945
    if (
      p.includes('cach mang thang tam') || p.includes('tong khoi nghia') ||
      p.includes('su dau hang cua chinh phu nhat') || p.includes('nhat dao chinh phap') ||
      p.includes('bao dai doc xong') || p.includes('ha noi khoi nghia som hon') ||
      p.includes('thang 8 1945') || p.includes('80 nam nuoc ta bi phap chiem') ||
      p.includes('chang nhung giai cap lao dong') || p.includes('cach mang o dau thanh cong')
    ) return 6;

    // Bài 5: Cộng đồng ASEAN (phân biệt riêng với Bài 4)
    if (
      p.includes('ba tru cot la chinh tri an ninh') ||
      p.includes('noi co mot cong dong asean dang phat trien manh me')
    ) return 5;

    // Bài 4: Sự ra đời và phát triển ASEAN
    if (all.includes('asean') || p.includes('dong nam a la mot khu vuc hoa binh tu do va trung lap')) return 4;

    // Bài 1: Liên hợp quốc
    if (p.includes('lien hop quoc') || p.includes('vu khi hat nhan')) return 1;

    // Bài 2: Trật tự hai cực I-an-ta / Chiến tranh lạnh
    if (
      p.includes('cuoc chien tranh lanh 1947') ||
      p.includes('lien xo da dat duoc 3 muc tieu') ||
      p.includes('cach mang trung quoc nam 1949') ||
      p.includes('su sup do cua lien xo va su tan ra')
    ) return 2;

    // Bài 3: Trật tự thế giới sau Chiến tranh lạnh
    return 3;
  }

  let cachedBank = null;
  function buildBank(force = false) {
    if (cachedBank && !force) return cachedBank;
    const items = [];

    // 1. Cụm Câu hỏi chùm từ ngân hàng Chủ đề 2
    const t2 = (global.QUIZ_TOPICS || []).find(t => t.id === 2);
    if (t2) {
      const chumQs = t2.questions.filter(q => q.section === 'Câu hỏi chùm');
      if (chumQs.length) {
        const passage = chumQs[0].passage || '';
        const source = chumQs[0].source ? (Array.isArray(chumQs[0].source) ? chumQs[0].source[0] : String(chumQs[0].source)) : 'Tuyên bố ASEAN (8-8-1967)';
        const id = 'cl-4-' + hashKey(norm(passage).slice(0, 80));
        items.push({
          id,
          type: 'cluster',
          lesson: 4,
          passage,
          source,
          sourceExams: [],
          sourceLabel: 'Ngân hàng Chủ đề 2 · Câu hỏi chùm',
          questions: chumQs.map((q, idx) => ({
            num: idx + 1,
            prompt: q.prompt,
            options: q.options.slice(),
            answer: q.answer,
            explanation: q.explanation || ''
          }))
        });
      }
    }

    // 2. Khử trùng Câu hỏi chùm & Đúng/Sai từ 30 đề trong EXAM_SETS
    const exams = (global.EXAM_SETS || []).slice().sort((a, b) => a.number - b.number);
    const clMap = new Map();
    const tfMap = new Map();

    for (const ex of exams) {
      for (const p of (ex.passages || [])) {
        const qs = ex.part1.filter(q => q.passageId === p.id);
        if (!qs.length) continue;
        const key = norm(p.text).slice(0, 120) + '|' + qs.map(q => norm(q.prompt).slice(0, 40)).sort().join(';');
        if (!clMap.has(key)) {
          const lesson = classifyCluster(p.text);
          clMap.set(key, {
            id: `cl-${lesson}-${hashKey(key)}`,
            type: 'cluster',
            lesson,
            passage: p.text,
            source: p.source || '',
            sourceExams: [],
            sourceLabel: '',
            questions: qs.map((q, idx) => ({
              num: idx + 1,
              prompt: q.prompt,
              options: q.options.slice(),
              answer: q.answer,
              explanation: q.explanation || ''
            }))
          });
        }
        clMap.get(key).sourceExams.push(ex.number);
      }

      for (const q of (ex.part2 || [])) {
        const key = norm(q.passage).slice(0, 120) + '|' + q.statements.map(s => norm(s.text).slice(0, 40)).sort().join(';');
        if (!tfMap.has(key)) {
          const lesson = classifyTF(q.passage, q.statements);
          tfMap.set(key, {
            id: `tf-${lesson}-${hashKey(key)}`,
            type: 'tf',
            lesson,
            passage: q.passage,
            source: q.source || '',
            sourceExams: [],
            sourceLabel: '',
            statements: q.statements.map(s => ({ key: s.key, text: s.text, answer: s.answer }))
          });
        }
        tfMap.get(key).sourceExams.push(ex.number);
      }
    }

    const fmtExamSrc = nums => {
      if (!nums.length) return '';
      if (nums.length <= 4) return 'Đề số ' + nums.join(', ');
      return `Đề số ${nums.slice(0, 3).join(', ')}… (${nums.length} đề)`;
    };

    for (const cl of clMap.values()) {
      cl.sourceLabel = fmtExamSrc(cl.sourceExams);
      items.push(cl);
    }
    for (const tf of tfMap.values()) {
      tf.sourceLabel = fmtExamSrc(tf.sourceExams);
      items.push(tf);
    }

    // Sắp xếp ổn định: theo thứ tự bài (4, 6, 8, 9 trước, rồi 1, 2, 3, 5, 7), chùm trước Đ/S
    const orderIdx = l => {
      const i = FOCUS_LESSONS.indexOf(l);
      return i >= 0 ? i : 10 + l;
    };
    items.sort((a, b) => {
      if (a.lesson !== b.lesson) return orderIdx(a.lesson) - orderIdx(b.lesson);
      if (a.type !== b.type) return a.type === 'cluster' ? -1 : 1;
      return a.id.localeCompare(b.id);
    });

    cachedBank = items;
    return items;
  }

  function defaultStore() {
    return { answers: {}, lastTab: 'focus' };
  }
  function readStore() {
    try {
      const s = JSON.parse(global.localStorage?.getItem(STORAGE_KEY) || '{}');
      return {
        answers: s?.answers && typeof s.answers === 'object' ? s.answers : {},
        lastTab: typeof s?.lastTab === 'string' ? s.lastTab : 'focus'
      };
    } catch (_) {
      return defaultStore();
    }
  }
  let store = readStore();
  function saveStore() {
    try { global.localStorage?.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {}
  }
  function syncFromStorage() {
    store = readStore();
  }

  function scoreCluster(item, picks) {
    const map = picks || {};
    let hits = 0;
    const total = item.questions.length;
    item.questions.forEach(q => {
      if (map[q.num] === q.answer) hits++;
    });
    return { hits, total, perfect: hits === total };
  }

  function scoreTF(item, picks) {
    const map = picks || {};
    let hits = 0;
    item.statements.forEach(s => {
      if (map[s.key] === s.answer) hits++;
    });
    return { hits, total: 4, pts: PART2_SCALE[hits] || 0, perfect: hits === 4 };
  }

  function itemState(item) {
    const rec = store.answers[item.id];
    if (!rec || !rec.submitted) return 'new';
    const sc = item.type === 'cluster' ? scoreCluster(item, rec.picks) : scoreTF(item, rec.picks);
    return sc.perfect ? 'perfect' : 'partial';
  }

  function filterItems(tab, kind, status) {
    return buildBank().filter(it => {
      if (tab === 'focus' && !FOCUS_LESSONS.includes(it.lesson)) return false;
      if (tab === 'khac' && FOCUS_LESSONS.includes(it.lesson)) return false;
      if (/^[4689]$/.test(tab) && it.lesson !== Number(tab)) return false;
      if (kind !== 'all' && it.type !== kind) return false;
      if (status !== 'all' && itemState(it) !== status) return false;
      return true;
    });
  }

  function summaryFor(list) {
    let done = 0, perfect = 0, tfDone = 0, tfPtsSum = 0;
    for (const it of list) {
      const rec = store.answers[it.id];
      if (!rec?.submitted) continue;
      done++;
      const sc = it.type === 'cluster' ? scoreCluster(it, rec.picks) : scoreTF(it, rec.picks);
      if (sc.perfect) perfect++;
      if (it.type === 'tf') {
        tfDone++;
        tfPtsSum += sc.pts;
      }
    }
    return {
      total: list.length,
      done,
      perfect,
      tfAvg: tfDone ? tfPtsSum / tfDone : null
    };
  }

  function entryCard() {
    const focusList = filterItems('focus', 'all', 'all');
    const clCount = focusList.filter(x => x.type === 'cluster').length;
    const tfCount = focusList.filter(x => x.type === 'tf').length;
    const sum = summaryFor(focusList);
    const sub = sum.done
      ? `Bài 4, 6, 8, 9 · Đã luyện ${sum.done}/${sum.total} mục (${sum.perfect} đạt trọn điểm)`
      : `Sắp xếp riêng theo Bài 4, 6, 8, 9 · ${clCount} chùm + ${tfCount} câu Đúng/Sai đã lọc trùng`;
    const cta = sum.done && sum.done < sum.total ? 'Tiếp tục' : `${sum.total} mục`;
    return `<a class="cd-entry" href="#chum-ds">
      <span class="cd-emblem">${ico('layers')}</span>
      <span><strong>Luyện Câu hỏi chùm &amp; Đúng/Sai</strong><small>${sub}</small></span>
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

  const ui = {
    tab: 'focus',
    kind: 'all',
    status: 'all',
    view: 'single',
    idx: 0,
    shuffledIds: null
  };

  function getOrderedList() {
    const list = filterItems(ui.tab, ui.kind, ui.status);
    if (!ui.shuffledIds) return list;
    const rank = new Map(ui.shuffledIds.map((id, i) => [id, i]));
    return list.slice().sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
  }

  function renderItemCard(item, posLabel) {
    const rec = store.answers[item.id] || { picks: {}, submitted: false };
    const picks = rec.picks || {};
    const graded = !!rec.submitted;
    const typeLabel = item.type === 'cluster'
      ? `Câu hỏi chùm · ${item.questions.length} câu`
      : 'Đúng / Sai · 4 ý (a–d)';
    let body = '';

    if (item.type === 'cluster') {
      const answered = item.questions.filter(q => Number.isInteger(picks[q.num])).length;
      const sc = graded ? scoreCluster(item, picks) : null;
      body = `
        <div class="cd-passage">
          <p class="cd-passage-text">${esc(item.passage)}</p>
          ${item.source ? `<p class="cd-passage-src">Nguồn: ${esc(item.source)}</p>` : ''}
        </div>
        <div class="cd-cl-list">
          ${item.questions.map(q => {
            const pk = Number.isInteger(picks[q.num]) ? picks[q.num] : null;
            const ok = graded && pk === q.answer;
            return `<div class="cd-cl-q">
              <p class="cd-cl-prompt"><b>Câu ${q.num}.</b> ${esc(q.prompt)}</p>
              <div class="cd-choices">
                ${q.options.map((opt, oi) => {
                  const isGood = graded && oi === q.answer;
                  const isBad = graded && pk === oi && oi !== q.answer;
                  const isPicked = !graded && pk === oi;
                  return `<button type="button" class="cd-choice ${isPicked ? 'is-picked' : ''} ${isGood ? 'is-ok' : ''} ${isBad ? 'is-miss' : ''}" data-cd-cl="${esc(item.id)}:${q.num}:${oi}" ${graded ? 'disabled' : ''}>
                    <span class="cd-letter">${LETTERS[oi]}</span>
                    <span>${esc(opt)}</span>
                    ${isGood ? ico('check') : isBad ? ico('cross') : ''}
                  </button>`;
                }).join('')}
              </div>
              ${graded ? `<p class="cd-cl-exp ${ok ? 'is-ok' : 'is-miss'}"><strong>${ok ? 'Đúng' : 'Sai · Đáp án ' + LETTERS[q.answer]}</strong>${q.explanation ? ' — ' + esc(q.explanation) : ''}</p>` : ''}
            </div>`;
          }).join('')}
        </div>
        ${graded
          ? `<div class="cd-result ${sc.perfect ? 'is-ok' : 'is-miss'}" role="status">
              <span>${ico(sc.perfect ? 'check' : 'cross')} <strong>Đúng ${sc.hits}/${sc.total} câu</strong>${sc.perfect ? ' · Trọn điểm chùm' : ''}</span>
              <button type="button" class="cd-btn cd-ghost cd-small" data-cd-redo="${esc(item.id)}">${ico('retry')} Làm lại chùm này</button>
            </div>`
          : `<div class="cd-action-bar">
              <button type="button" class="cd-btn" data-cd-grade="${esc(item.id)}" ${answered < item.questions.length ? 'disabled' : ''}>Kiểm tra chùm (${item.questions.length} câu)</button>
              <span class="cd-hint cd-tab">${answered}/${item.questions.length} câu đã chọn</span>
            </div>`}`;
    } else {
      const answered = ['a', 'b', 'c', 'd'].filter(k => typeof picks[k] === 'boolean').length;
      const sc = graded ? scoreTF(item, picks) : null;
      body = `
        <div class="cd-passage">
          <p class="cd-passage-text">${esc(item.passage)}</p>
          ${item.source ? `<p class="cd-passage-src">Nguồn: ${esc(item.source)}</p>` : ''}
        </div>
        <div class="cd-tf-list">
          ${item.statements.map(s => {
            const val = typeof picks[s.key] === 'boolean' ? picks[s.key] : null;
            const ok = graded && val === s.answer;
            const bad = graded && val !== s.answer;
            return `<div class="cd-tf-row ${ok ? 'is-ok' : bad ? 'is-miss' : ''}">
              <div class="cd-tf-text"><b>${s.key})</b> <span>${esc(s.text)}</span></div>
              <div class="cd-tf-ctrl">
                <button type="button" class="cd-tf-btn ${val === true ? 'is-picked' : ''} ${graded && s.answer === true ? 'is-ans' : ''}" data-cd-tf="${esc(item.id)}:${s.key}:true" ${graded ? 'disabled' : ''}>Đúng</button>
                <button type="button" class="cd-tf-btn ${val === false ? 'is-picked' : ''} ${graded && s.answer === false ? 'is-ans' : ''}" data-cd-tf="${esc(item.id)}:${s.key}:false" ${graded ? 'disabled' : ''}>Sai</button>
              </div>
              ${graded ? `<span class="cd-tf-verdict ${ok ? 'is-ok' : 'is-miss'}">${ok ? 'Đúng' : 'Sai'} · Đ/A: ${s.answer ? 'Đúng' : 'Sai'}</span>` : ''}
            </div>`;
          }).join('')}
        </div>
        ${graded
          ? `<div class="cd-result ${sc.perfect ? 'is-ok' : 'is-miss'}" role="status">
              <span>${ico(sc.perfect ? 'check' : 'cross')} <strong>Đúng ${sc.hits}/4 ý · ${fmtScore(sc.pts)} / 1,00 đ</strong> (thang GDPT 2018)</span>
              <button type="button" class="cd-btn cd-ghost cd-small" data-cd-redo="${esc(item.id)}">${ico('retry')} Làm lại câu này</button>
            </div>`
          : `<div class="cd-action-bar">
              <button type="button" class="cd-btn" data-cd-grade="${esc(item.id)}" ${answered < 4 ? 'disabled' : ''}>Kiểm tra (a–d)</button>
              <span class="cd-hint cd-tab">${answered}/4 ý đã chọn</span>
            </div>`}`;
    }

    return `<article class="cd-card" id="cd-item-${esc(item.id)}">
      <div class="cd-card-head">
        <div class="cd-tags">
          <span class="cd-tag-pos cd-tab">${esc(posLabel)}</span>
          <span class="cd-tag-lesson">Bài ${item.lesson} · ${esc(LESSON_NAMES[item.lesson] || '')}</span>
          <span class="cd-tag-type">${typeLabel}</span>
        </div>
        ${item.sourceLabel ? `<span class="cd-source-badge">${esc(item.sourceLabel)}</span>` : ''}
      </div>
      ${body}
    </article>`;
  }

  function renderPractice(mainEl) {
    const bankAll = buildBank();
    const countOf = fn => bankAll.filter(fn).length;
    const tabs = [
      ['focus', '4 bài trọng tâm', countOf(x => FOCUS_LESSONS.includes(x.lesson))],
      ['4', 'Bài 4 · ASEAN', countOf(x => x.lesson === 4)],
      ['6', 'Bài 6 · CM tháng Tám', countOf(x => x.lesson === 6)],
      ['8', 'Bài 8 · Chống Mỹ', countOf(x => x.lesson === 8)],
      ['9', 'Bài 9 · Bảo vệ Tổ quốc', countOf(x => x.lesson === 9)],
      ['khac', 'Bài khác (1,2,3,5,7)', countOf(x => !FOCUS_LESSONS.includes(x.lesson))]
    ];

    const list = getOrderedList();
    if (ui.idx >= list.length) ui.idx = Math.max(0, list.length - 1);
    const sum = summaryFor(list);
    const hasDoneInList = sum.done > 0;

    const showB9Note = ui.tab === '9';
    const b9Banner = showB9Note
      ? `<div class="cd-notice">${ico('info')} <div><strong>Lưu ý về Bài 9:</strong> Bộ 30 đề gốc hiện chưa có câu <em>Đúng / Sai</em> riêng cho Bài 9 — đã lọc đủ <strong>1 câu hỏi chùm (3 câu)</strong> của Bài 9. Bạn có thể ôn thêm <a href="#gioi-han/9">63 câu trắc nghiệm Bài 9 →</a></div></div>`
      : '';

    let contentHtml = '';
    if (!list.length) {
      contentHtml = `<div class="cd-empty">
        <p>${ui.tab === '9' && ui.kind === 'tf'
          ? 'Bộ 30 đề gốc hiện chưa có câu Đúng/Sai cho Bài 9.'
          : 'Không có mục nào khớp với bộ lọc hiện tại.'}</p>
        <div class="cd-empty-actions">
          <button type="button" class="cd-btn cd-ghost" id="cd-clear-filter">Đặt lại bộ lọc</button>
          ${ui.tab === '9' ? `<a class="cd-btn" href="#gioi-han/9">Ôn 63 câu Bài 9 ${ico('right')}</a>` : ''}
        </div>
      </div>`;
    } else if (ui.view === 'single') {
      const cur = list[ui.idx];
      const jumpHtml = list.length > 1
        ? `<div class="cd-jump" aria-label="Chọn nhanh câu">
            ${list.map((it, i) => {
              const st = itemState(it);
              const cls = i === ui.idx ? 'is-active' : st === 'perfect' ? 'is-ok' : st === 'partial' ? 'is-miss' : '';
              return `<button type="button" class="cd-jump-btn cd-tab ${cls}" data-cd-jump="${i}" title="Bài ${it.lesson} · ${it.type === 'cluster' ? 'Chùm' : 'Đ/S'}">${i + 1}${it.type === 'cluster' ? 'C' : ''}</button>`;
            }).join('')}
          </div>`
        : '';
      contentHtml = `
        ${jumpHtml}
        ${renderItemCard(cur, `${ui.idx + 1}/${list.length}`)}
        ${list.length > 1 ? `<div class="cd-pager">
          <button type="button" class="cd-btn cd-ghost" id="cd-prev" ${ui.idx === 0 ? 'disabled' : ''}>${ico('left')} Mục trước</button>
          <span class="cd-tab cd-pager-pos">${ui.idx + 1} / ${list.length}</span>
          <button type="button" class="cd-btn" id="cd-next" ${ui.idx >= list.length - 1 ? 'disabled' : ''}>Mục tiếp ${ico('right')}</button>
        </div>` : ''}`;
    } else {
      contentHtml = `<div class="cd-list-view">${list.map((it, i) => renderItemCard(it, `${i + 1}/${list.length}`)).join('')}</div>`;
    }

    mainEl.innerHTML = `
      <div class="cd-head">
        <a class="cd-back" href="#chu-de">${ico('left')} Tổng quan</a>
        <h1>Câu hỏi chùm &amp; Đúng/Sai theo bài</h1>
        <p class="cd-lead">Đã lọc và khử trùng toàn bộ câu hỏi đọc tư liệu từ 30 đề cuối kì và ngân hàng Chủ đề 2, gom riêng theo 4 bài trọng tâm (<strong>Bài 4, 6, 8, 9</strong>) cùng phần bài mở rộng (Bài 1, 2, 3, 5, 7).</p>
      </div>

      <section class="cd-controls" aria-label="Chọn bài và lọc câu hỏi">
        <div class="cd-tabs" role="tablist" aria-label="Chọn bài ôn tập">
          ${tabs.map(([id, lbl, cnt]) => `<button type="button" role="tab" aria-selected="${ui.tab === id}" class="cd-tab-btn ${ui.tab === id ? 'is-active' : ''}" data-cd-tab="${id}">${lbl} <span>${cnt}</span></button>`).join('')}
        </div>

        <div class="cd-subbar">
          <div class="cd-seg" role="group" aria-label="Dạng câu hỏi">
            ${[['all', 'Cả hai'], ['cluster', 'Câu hỏi chùm'], ['tf', 'Đúng / Sai']].map(([id, lbl]) =>
              `<button type="button" class="${ui.kind === id ? 'is-active' : ''}" data-cd-kind="${id}">${lbl}</button>`).join('')}
          </div>
          <div class="cd-seg" role="group" aria-label="Kiểu xem">
            <button type="button" class="${ui.view === 'single' ? 'is-active' : ''}" data-cd-view="single">Từng bài</button>
            <button type="button" class="${ui.view === 'list' ? 'is-active' : ''}" data-cd-view="list">Danh sách</button>
          </div>
          <select class="cd-select" id="cd-status" aria-label="Lọc trạng thái">
            <option value="all" ${ui.status === 'all' ? 'selected' : ''}>Tất cả trạng thái</option>
            <option value="new" ${ui.status === 'new' ? 'selected' : ''}>Chưa làm</option>
            <option value="partial" ${ui.status === 'partial' ? 'selected' : ''}>Chưa trọn điểm</option>
            <option value="perfect" ${ui.status === 'perfect' ? 'selected' : ''}>Đạt trọn điểm</option>
          </select>
          <div class="cd-tool-btns">
            <button type="button" class="cd-btn cd-ghost cd-small" id="cd-shuffle">${ico('shuffle')} ${ui.shuffledIds ? 'Đã trộn' : 'Trộn'}</button>
            <button type="button" class="cd-btn cd-ghost cd-small" id="cd-reset-scope" ${!hasDoneInList ? 'disabled' : ''}>${ico('retry')} Làm lại phần này</button>
          </div>
        </div>

        <div class="cd-metrics">
          <span><b class="cd-tab">${sum.done}/${sum.total}</b> mục đã làm</span>
          <span><b class="cd-tab">${sum.perfect}</b> đạt trọn điểm</span>
          <span><b class="cd-tab">${sum.tfAvg !== null ? fmtScore(sum.tfAvg) + ' đ' : '—'}</b> TB Đúng/Sai (thang 1,00)</span>
        </div>
      </section>

      ${b9Banner}
      <div class="cd-content">${contentHtml}</div>`;

    bindEvents(mainEl, list);
  }

  function bindEvents(mainEl, list) {
    mainEl.querySelectorAll('[data-cd-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.tab = btn.dataset.cdTab;
        ui.idx = 0;
        ui.shuffledIds = null;
        store.lastTab = ui.tab;
        saveStore();
        renderPractice(mainEl);
      });
    });
    mainEl.querySelectorAll('[data-cd-kind]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.kind = btn.dataset.cdKind;
        ui.idx = 0;
        renderPractice(mainEl);
      });
    });
    mainEl.querySelectorAll('[data-cd-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.view = btn.dataset.cdView;
        renderPractice(mainEl);
      });
    });
    mainEl.querySelector('#cd-status')?.addEventListener('change', e => {
      ui.status = e.target.value;
      ui.idx = 0;
      renderPractice(mainEl);
    });
    mainEl.querySelector('#cd-shuffle')?.addEventListener('click', () => {
      if (ui.shuffledIds) {
        ui.shuffledIds = null;
      } else {
        const ids = list.map(x => x.id);
        for (let i = ids.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [ids[i], ids[j]] = [ids[j], ids[i]];
        }
        ui.shuffledIds = ids;
      }
      ui.idx = 0;
      renderPractice(mainEl);
    });
    mainEl.querySelector('#cd-reset-scope')?.addEventListener('click', () => {
      const doneIds = list.filter(x => store.answers[x.id]?.submitted).map(x => x.id);
      if (!doneIds.length) return;
      openModal({
        title: 'Làm lại phần đang xem?',
        body: `Xóa kết quả đã làm của ${doneIds.length} mục trong bộ lọc hiện tại. Tiến độ các bài khác vẫn được giữ nguyên.`,
        confirmLabel: 'Xóa và làm lại',
        danger: true,
        onConfirm: () => {
          for (const id of doneIds) delete store.answers[id];
          saveStore();
          renderPractice(mainEl);
        }
      });
    });
    mainEl.querySelector('#cd-clear-filter')?.addEventListener('click', () => {
      ui.kind = 'all';
      ui.status = 'all';
      ui.idx = 0;
      renderPractice(mainEl);
    });
    mainEl.querySelectorAll('[data-cd-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        ui.idx = Number(btn.dataset.cdJump);
        renderPractice(mainEl);
      });
    });
    mainEl.querySelector('#cd-prev')?.addEventListener('click', () => {
      if (ui.idx > 0) { ui.idx--; renderPractice(mainEl); }
    });
    mainEl.querySelector('#cd-next')?.addEventListener('click', () => {
      if (ui.idx < list.length - 1) { ui.idx++; renderPractice(mainEl); }
    });

    // Chọn đáp án câu hỏi chùm
    mainEl.querySelectorAll('[data-cd-cl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [id, numStr, oiStr] = btn.dataset.cdCl.split(':');
        if (!store.answers[id]) store.answers[id] = { picks: {}, submitted: false };
        if (store.answers[id].submitted) return;
        store.answers[id].picks[Number(numStr)] = Number(oiStr);
        saveStore();
        renderPractice(mainEl);
      });
    });

    // Chọn Đúng/Sai
    mainEl.querySelectorAll('[data-cd-tf]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [id, key, valStr] = btn.dataset.cdTf.split(':');
        if (!store.answers[id]) store.answers[id] = { picks: {}, submitted: false };
        if (store.answers[id].submitted) return;
        store.answers[id].picks[key] = valStr === 'true';
        saveStore();
        renderPractice(mainEl);
      });
    });

    // Kiểm tra chấm điểm
    mainEl.querySelectorAll('[data-cd-grade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cdGrade;
        if (!store.answers[id]) return;
        store.answers[id].submitted = true;
        saveStore();
        renderPractice(mainEl);
      });
    });

    // Làm lại từng mục
    mainEl.querySelectorAll('[data-cd-redo]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cdRedo;
        delete store.answers[id];
        saveStore();
        renderPractice(mainEl);
      });
    });
  }

  function showPractice(mainEl, initialFilter) {
    if (initialFilter && ['focus', '4', '6', '8', '9', 'khac'].includes(initialFilter)) {
      ui.tab = initialFilter;
      ui.idx = 0;
    } else if (['focus', '4', '6', '8', '9', 'khac'].includes(store.lastTab)) {
      ui.tab = store.lastTab;
    } else {
      ui.tab = 'focus';
    }
    renderPractice(mainEl);
  }

  const api = {
    STORAGE_KEY,
    PART2_SCALE,
    FOCUS_LESSONS,
    buildBank,
    filterItems,
    scoreCluster,
    scoreTF,
    entryCard,
    showPractice,
    syncFromStorage
  };

  global.SU_CHUM_DS = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
