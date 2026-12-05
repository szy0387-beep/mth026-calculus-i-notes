/* Mock exam: timer, palette, autosave to sessionStorage, grading and self-marking. */
(function () {
  'use strict';
  const { Store, $, el, LETTERS } = window.MTH;
  const EXAM = window.EXAM;
  const SS_KEY = 'mth026.exam.session.v1';

  const state = {
    answers: EXAM.mcq.map(() => null),
    longs: EXAM.long.map(() => []),
    end: 0,
    submitted: false,
    tick: null,
    saved: false
  };

  const setup = $('#exam-setup');
  const run = $('#exam-run');
  const result = $('#exam-result');

  function persist() {
    if (state.submitted) return;
    try {
      sessionStorage.setItem(SS_KEY, JSON.stringify({
        answers: state.answers, longs: state.longs, end: state.end
      }));
    } catch (e) { /* private mode: timer still works in memory */ }
  }

  function restore() {
    let raw = null;
    try { raw = sessionStorage.getItem(SS_KEY); } catch (e) { return false; }
    if (!raw) return false;
    try {
      const s = JSON.parse(raw);
      if (!s || !s.end || s.end < Date.now()) return false;
      state.answers = s.answers || state.answers;
      state.longs = s.longs || state.longs;
      state.end = s.end;
      return true;
    } catch (e) { return false; }
  }

  function fmt(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startTimer() {
    const tick = () => {
      const left = state.end - Date.now();
      const t = $('#timer');
      if (t) {
        t.textContent = fmt(left);
        t.classList.toggle('low', left < 10 * 60 * 1000);
      }
      if (left <= 0) {
        clearInterval(state.tick);
        submit(true);
      }
    };
    clearInterval(state.tick);
    state.tick = setInterval(tick, 1000);
    tick();
  }

  function answeredCount() {
    let n = 0;
    state.answers.forEach(a => { if (a !== null) n += 1; });
    state.longs.forEach(arr => { if (arr.some(x => x && x.trim())) n += 1; });
    return n;
  }

  function refreshPalette() {
    document.querySelectorAll('#palette-grid button').forEach((b, i) => {
      if (i < EXAM.mcq.length) b.classList.toggle('done', state.answers[i] !== null);
      else {
        const arr = state.longs[i - EXAM.mcq.length] || [];
        b.classList.toggle('done', arr.some(x => x && x.trim()));
      }
    });
  }

  function buildExam() {
    const box = $('#exam-questions');
    box.innerHTML = '';
    const letters = LETTERS;

    EXAM.mcq.forEach((q, qi) => {
      const art = el('article', 'exam-q');
      art.id = 'eq-' + q.id;
      art.innerHTML = `
        <div class="qno">Q${qi + 1} <span class="mono small muted">· ${EXAM.meta.mcqMarks} marks</span></div>
        <div class="prompt">${q.prompt}</div>
        <div class="options" id="opts-${q.id}"></div>`;
      const opts = art.querySelector('.options');
      q.options.forEach((text, oi) => {
        const b = el('button', 'option' + (state.answers[qi] === oi ? ' sel' : ''));
        b.type = 'button';
        b.innerHTML = `<span class="letter">${letters[oi]}</span><span>${text}</span>`;
        b.addEventListener('click', () => {
          state.answers[qi] = oi;
          Array.from(opts.children).forEach((x, xi) => x.classList.toggle('sel', xi === oi));
          persist();
          refreshPalette();
        });
        opts.appendChild(b);
      });
      box.appendChild(art);
    });

    EXAM.long.forEach((q, qi) => {
      const art = el('article', 'exam-q long-q');
      art.id = 'eq-' + q.id;
      art.innerHTML = `
        <div class="qno">Q${EXAM.mcq.length + qi + 1} <span class="mono small muted">· ${q.marks} marks</span></div>
        <h3 style="margin:6px 0 10px">${q.title}</h3>
        <p>${q.intro}</p>
        ${q.figure ? `<div class="exam-figure">${q.figure}</div>` : ''}
        <div class="parts"></div>`;
      const parts = art.querySelector('.parts');
      q.parts.forEach((p, pi) => {
        const d = el('div', 'part');
        d.innerHTML = `
          <div class="mark-points">${p.no} · ${p.marks} 分</div>
          <div class="prompt" style="margin:6px 0 8px">${p.prompt}</div>
          <textarea rows="4" placeholder="用英文写关键步骤…"></textarea>`;
        const ta = d.querySelector('textarea');
        ta.value = (state.longs[qi] && state.longs[qi][pi]) || '';
        ta.addEventListener('input', () => {
          if (!state.longs[qi]) state.longs[qi] = [];
          state.longs[qi][pi] = ta.value;
          persist();
          refreshPalette();
        });
        parts.appendChild(d);
      });
      box.appendChild(art);
    });

    const pal = $('#palette-grid');
    pal.innerHTML = '';
    const total = EXAM.mcq.length + EXAM.long.length;
    for (let i = 0; i < total; i++) {
      const b = el('button', '', i < EXAM.mcq.length ? String(i + 1) : 'Q' + (i + 1));
      b.type = 'button';
      b.title = i < EXAM.mcq.length ? `第 ${i + 1} 题` : EXAM.long[i - EXAM.mcq.length].title;
      b.addEventListener('click', () => {
        const target = document.getElementById(i < EXAM.mcq.length ? 'eq-' + EXAM.mcq[i].id : 'eq-' + EXAM.long[i - EXAM.mcq.length].id);
        if (target) {
          const bar = document.querySelector('.exam-bar');
          const gap = (bar ? bar.getBoundingClientRect().bottom : 62) + 12;
          const y = target.getBoundingClientRect().top + window.scrollY - gap;
          window.scrollTo({ top: y, behavior: 'instant' });
        }
      });
      pal.appendChild(b);
    }
    refreshPalette();
  }

  function begin(fresh) {
    if (fresh) {
      state.answers = EXAM.mcq.map(() => null);
      state.longs = EXAM.long.map(() => []);
      state.end = Date.now() + EXAM.meta.minutes * 60 * 1000;
      state.submitted = false;
      state.saved = false;
    }
    setup.classList.add('hide');
    result.classList.add('hide');
    run.classList.remove('hide');
    buildExam();
    startTimer();
    persist();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function submit(auto) {
    if (state.submitted) return;
    if (!auto) {
      const left = EXAM.mcq.length + EXAM.long.length - answeredCount();
      if (left > 0 && !confirm(`还有 ${left} 题未作答，确定交卷？`)) return;
    }
    state.submitted = true;
    clearInterval(state.tick);
    try { sessionStorage.removeItem(SS_KEY); } catch (e) { /* ignore */ }
    renderResult(auto);
  }

  function renderResult(auto) {
    run.classList.add('hide');
    result.classList.remove('hide');

    let mcqRight = 0;
    const rows = EXAM.mcq.map((q, i) => {
      const pick = state.answers[i];
      const ok = pick === q.answer;
      if (ok) mcqRight += 1;
      return `<details class="qcard review-q">
        <summary>
          <span class="mono">Q${i + 1}</span>
          <span class="stamp ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✗'}</span>
          <span class="small muted">你选 ${pick === null ? '—' : LETTERS[pick]} · 正确 ${LETTERS[q.answer]}</span>
        </summary>
        <div class="prompt" style="margin-top:10px">${q.prompt}</div>
        <div class="options">
          ${q.options.map((o, oi) => `<div class="option${oi === q.answer ? ' correct' : (oi === pick ? ' wrong' : '')}"><span class="letter">${LETTERS[oi]}</span><span>${o}</span></div>`).join('')}
        </div>
        <ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        ${q.tip ? `<div class="tip-box"><b>Trap</b>${q.tip}</div>` : ''}
      </details>`;
    }).join('');

    const longCards = EXAM.long.map((q, qi) => `
      <div class="qcard" style="margin-bottom:18px">
        <div class="qmeta"><b>Q${EXAM.mcq.length + qi + 1}</b><span class="mono small muted">${q.marks} marks</span></div>
        <h3 style="margin:4px 0 8px">${q.title}</h3>
        ${q.parts.map((p, pi) => `
          <div class="part" style="border-top:1px dashed var(--line);padding-top:12px;margin-top:12px">
            <div class="mark-points">${p.no} · ${p.marks} 分</div>
            <div class="prompt" style="margin:6px 0 8px">${p.prompt}</div>
            <div class="model-ans">${p.model}</div>
            <label class="self-check">
              <input type="checkbox" class="self-mark" data-marks="${p.marks}" data-q="${qi}" data-p="${pi}">
              这部分我拿到了 ${p.marks} 分
            </label>
          </div>`).join('')}
        <details style="margin-top:12px">
          <summary class="small muted" style="cursor:pointer">评分细则（中文）</summary>
          <ul class="small" style="margin:8px 0 0;padding-left:20px">${q.rubric.map(r => `<li>${r}</li>`).join('')}</ul>
        </details>
      </div>`).join('');

    const used = EXAM.meta.minutes * 60 - Math.max(0, Math.round((state.end - Date.now()) / 1000));

    result.innerHTML = `
      <div class="wrap">
        <section class="result-hero">
          <div class="eyebrow">${auto ? 'Time is up · auto-submitted' : 'Mock exam submitted'}</div>
          <h1>${mcqRight * EXAM.meta.mcqMarks >= 45 ? '选择题底子稳，接下来抠大题。' : '先保证选择题，再补大题。'}</h1>
          <div class="big-score"><span id="total-score">${mcqRight * EXAM.meta.mcqMarks}</span><small> / 100</small></div>
          <div class="stats">
            <div><b id="mcq-score">${mcqRight * EXAM.meta.mcqMarks}</b>/60 选择题</div>
            <div><b id="long-score">0</b>/40 大题自评</div>
            <div><b>${fmt(used * 1000)}</b>用时</div>
          </div>
          <p class="small muted" id="grade-hint" style="margin-top:12px">勾选下方“这部分我拿到了 X 分”，总分实时更新。</p>
          <div class="hero-actions" style="justify-content:center;margin-top:18px">
            <button class="btn btn-primary" type="button" id="save-score">保存本次成绩</button>
            <button class="btn" type="button" id="restart-exam">再做一次</button>
            <a class="btn btn-ghost" href="practice.html">去刷错题</a>
            <a class="btn btn-ghost" href="index.html">回首页</a>
          </div>
        </section>

        <section style="margin:36px 0 18px">
          <div class="section-head">
            <div><h2>选择题回顾</h2><p>先看错的，再看蒙对的。</p></div>
            <span class="mono small muted">${mcqRight} / ${EXAM.mcq.length} correct</span>
          </div>
          ${rows}
        </section>

        <section style="margin:36px 0 18px">
          <div class="section-head">
            <div><h2>大题自评</h2><p>对照范文和评分点，只勾真正拿到的分。</p></div>
          </div>
          ${longCards}
        </section>
      </div>`;

    const recompute = () => {
      let long = 0;
      result.querySelectorAll('.self-mark').forEach(cb => {
        if (cb.checked) long += Number(cb.dataset.marks);
      });
      $('#long-score').textContent = long;
      $('#total-score').textContent = mcqRight * EXAM.meta.mcqMarks + long;
      return long;
    };
    result.querySelectorAll('.self-mark').forEach(cb => cb.addEventListener('change', recompute));

    $('#save-score').addEventListener('click', () => {
      if (state.saved) return;
      const total = mcqRight * EXAM.meta.mcqMarks + recompute();
      Store.addExam(total, EXAM.meta.total);
      state.saved = true;
      $('#save-score').disabled = true;
      $('#save-score').textContent = '已保存 ✓';
      $('#grade-hint').textContent = `已记录：${total} / 100（保存在本机浏览器）。`;
    });

    $('#restart-exam').addEventListener('click', () => {
      if (!confirm('清空本次作答，重新开始 120 分钟？')) return;
      state.saved = false;
      begin(true);
    });

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  $('#exam-start').addEventListener('click', () => begin(true));
  ['#submit-top', '#submit-side'].forEach(sel => {
    const b = $(sel);
    if (b) b.addEventListener('click', () => submit(false));
  });

  if (restore()) {
    begin(false);
  }
})();
