/* Practice runner: filters, question flow, feedback, wrong book. */
(function () {
  'use strict';
  const { Store, $, el, LETTERS } = window.MTH;

  const ALL = [].concat(
    window.QUESTION_BANK || [],
    window.QB_CH3 || [],
    window.QB_CH4 || [],
    window.QB_CH5 || [],
    window.QB_CH7 || []
  );

  const TOPIC_CN = {
    Functions: '函数', Limits: '极限', 'Inverse trig': '反三角', Infinity: '无穷远',
    'Trig limits': '三角极限', Asymptotes: '渐近线', Derivative: '导数', Tangent: '切线',
    Implicit: '隐函数', 'Related rates': '相关变化率', Extrema: '极值',
    Monotonicity: '单调性', Concavity: '凹凸性', Optimization: '最优化', MVT: '中值定理',
    Limit: '极限计算', Integral: '定积分', FTC: '微积分基本定理', Substitution: '换元',
    Average: '平均值', Integration: '积分技巧'
  };

  const state = {
    chapter: 'all', topic: 'all', mode: '10',
    pool: [], idx: 0, answered: false, picked: null,
    right: 0, wrong: 0, wrongList: []
  };

  const setup = $('#setup');
  const runner = $('#runner');
  const summary = $('#summary');

  function chapterName(id) {
    const ch = (window.CURRICULUM || []).find(c => c.id === id);
    return ch ? ch.num + ' ' + ch.short : id;
  }

  function poolFor(chapter, topic) {
    return ALL.filter(q =>
      (chapter === 'all' || q.chapter === chapter) &&
      (topic === 'all' || q.topic === topic)
    );
  }

  function renderChapters() {
    const box = $('#chapter-chips');
    box.innerHTML = '';
    const present = new Set(ALL.map(q => q.chapter));
    const items = [{ id: 'all', label: '全部' }].concat(
      (window.CURRICULUM || []).filter(ch => present.has(ch.id)).map(ch => ({ id: ch.id, label: ch.num + ' ' + ch.short }))
    );
    items.forEach(it => {
      const b = el('button', 'chip' + (state.chapter === it.id ? ' sel' : ''), it.label);
      b.type = 'button';
      b.addEventListener('click', () => {
        state.chapter = it.id;
        state.topic = 'all';
        renderChapters();
        renderTopics();
        updateCount();
      });
      box.appendChild(b);
    });
  }

  function renderTopics() {
    const box = $('#topic-chips');
    box.innerHTML = '';
    const topics = Array.from(new Set(poolFor(state.chapter, 'all').map(q => q.topic)));
    const items = [{ id: 'all', label: '全部' }].concat(
      topics.map(t => ({ id: t, label: TOPIC_CN[t] || t }))
    );
    items.forEach(it => {
      const b = el('button', 'chip' + (state.topic === it.id ? ' sel' : ''), it.label);
      b.type = 'button';
      b.addEventListener('click', () => {
        state.topic = it.id;
        renderTopics();
        updateCount();
      });
      box.appendChild(b);
    });
  }

  function renderModes() {
    document.querySelectorAll('#mode-grid .mode').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        document.querySelectorAll('#mode-grid .mode').forEach(x => x.classList.toggle('sel', x === btn));
        updateCount();
      });
    });
  }

  function currentPool() {
    if (state.mode === 'wrong') {
      return ALL.filter(q => {
        const a = Store.attempt(q.id);
        return a && a.last === 'wrong';
      });
    }
    if (state.mode === 'bookmark') {
      return ALL.filter(q => Store.isBookmarked(q.id));
    }
    return poolFor(state.chapter, state.topic);
  }

  function updateCount() {
    const p = currentPool();
    const n = state.mode === '10' || state.mode === '20' || state.mode === '30'
      ? Math.min(Number(state.mode), p.length)
      : p.length;
    $('#pool-count').textContent =
      state.mode === 'wrong' ? `错题本共 ${p.length} 题` :
      state.mode === 'bookmark' ? `收藏夹共 ${p.length} 题` :
      `可选 ${p.length} 题 · 本次抽取 ${n} 题`;
    const btn = $('#start');
    btn.disabled = p.length === 0;
    btn.textContent = p.length === 0 ? '暂无题目' : '开始 →';
  }

  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function startSession() {
    let pool = currentPool();
    if (!pool.length) return;
    if (state.mode === '10' || state.mode === '20' || state.mode === '30') {
      pool = shuffle(pool).slice(0, Number(state.mode));
    } else {
      pool = shuffle(pool);
    }
    state.pool = pool;
    state.idx = 0;
    state.right = 0;
    state.wrong = 0;
    state.wrongList = [];
    setup.classList.add('hide');
    summary.classList.add('hide');
    runner.classList.remove('hide');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.pool[state.idx];
    state.answered = false;
    state.picked = null;
    $('#run-count').textContent = `${state.idx + 1} / ${state.pool.length}`;
    $('#run-bar').style.width = `${(state.idx / state.pool.length) * 100}%`;

    const ch = (window.CURRICULUM || []).find(c => c.id === q.chapter);
    const topicCn = TOPIC_CN[q.topic] || q.topic;
    const slot = $('#q-slot');
    slot.innerHTML = `
      <article class="qcard reveal">
        <div class="qmeta">
          <div class="left">
            <span class="pill">${chapterName(q.chapter)}</span>
            ${topicCn && (!ch || topicCn !== ch.short) ? `<span class="pill">${topicCn}</span>` : ''}
          </div>
          <span class="mono">§${q.section || q.skill || ''}</span>
        </div>
        <div class="prompt">${q.prompt}</div>
        <div class="options" id="options"></div>
        <div id="fb"></div>
        <div class="qfoot">
          <button class="btn btn-sm btn-ghost" type="button" id="bookmark">☆ 收藏</button>
          <div style="display:flex;gap:8px">
            <button class="btn btn-sm" type="button" id="prev" ${state.idx === 0 ? 'disabled' : ''}>← 上一题</button>
            <button class="btn btn-sm btn-primary" type="button" id="next" disabled>下一题 →</button>
          </div>
        </div>
      </article>`;

    const opts = $('#options');
    q.options.forEach((text, i) => {
      const b = el('button', 'option');
      b.type = 'button';
      b.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${text}</span>`;
      b.addEventListener('click', () => answer(i));
      opts.appendChild(b);
    });

    const bm = $('#bookmark');
    const syncBm = () => { bm.textContent = Store.isBookmarked(q.id) ? '★ 已收藏' : '☆ 收藏'; };
    syncBm();
    bm.addEventListener('click', () => { Store.toggleBookmark(q.id); syncBm(); });

    $('#next').addEventListener('click', goNext);
    $('#prev').addEventListener('click', () => {
      if (state.idx > 0) { state.idx -= 1; renderQuestion(); }
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function answer(pick) {
    if (state.answered) return;
    state.answered = true;
    state.picked = pick;
    const q = state.pool[state.idx];
    const correct = pick === q.answer;
    if (correct) state.right += 1;
    else { state.wrong += 1; state.wrongList.push(q); }
    Store.record(q.id, correct);

    const opts = Array.from(document.querySelectorAll('#options .option'));
    opts.forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add('correct');
      if (i === pick && !correct) b.classList.add('wrong');
    });

    $('#fb').innerHTML = `
      <div class="feedback">
        <div class="verdict">
          <span class="stamp ${correct ? 'ok' : 'no'}">${correct ? 'CORRECT' : 'NOT QUITE'}</span>
          <span class="small muted">正确答案 ${LETTERS[q.answer]}</span>
        </div>
        <ol class="steps">${q.steps.map(s => `<li>${s}</li>`).join('')}</ol>
        ${q.tip ? `<div class="tip-box"><b>Trap</b>${q.tip}</div>` : ''}
      </div>`;

    const next = $('#next');
    next.disabled = false;
    next.textContent = state.idx === state.pool.length - 1 ? '看本组结果 →' : '下一题 →';
    next.focus({ preventScroll: true });
  }

  function goNext() {
    if (!state.answered) return;
    if (state.idx === state.pool.length - 1) {
      showSummary();
      return;
    }
    state.idx += 1;
    renderQuestion();
  }

  function showSummary() {
    runner.classList.add('hide');
    summary.classList.remove('hide');
    const total = state.pool.length;
    const pct = total ? Math.round(state.right / total * 100) : 0;
    summary.innerHTML = `
      <section class="summary reveal">
        <div class="eyebrow" style="justify-content:center">Session complete</div>
        <h2>${pct >= 80 ? '这组很稳。' : pct >= 60 ? '及格线之上，继续。' : '先回知识点。'}</h2>
        <div class="big-score">${state.right}<small> / ${total}</small></div>
        <div class="stats">
          <div><b>${pct}%</b>正确率</div>
          <div><b>${state.wrong}</b>答错</div>
          <div><b>${Store.stats().bookmarks}</b>累计收藏</div>
        </div>
        ${state.wrongList.length ? `
          <div class="wrong-list">
            <div class="mono small muted" style="margin-bottom:6px">本组错题</div>
            <ul style="margin:0;padding:0;list-style:none">
              ${state.wrongList.map(q => `<li><b>第 ${state.pool.indexOf(q) + 1} 题</b> · ${q.prompt.replace(/<[^>]+>/g, '').slice(0, 80)}…</li>`).join('')}
            </ul>
          </div>` : '<p class="muted small">全对。换一个章节或加题量。</p>'}
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
          <button class="btn btn-primary" type="button" id="again">再来一组</button>
          ${state.wrongList.length ? '<button class="btn btn-accent" type="button" id="retry-wrong">只重做本组错题</button>' : ''}
          <button class="btn btn-ghost" type="button" id="back-setup">改筛选</button>
          <a class="btn btn-ghost" href="index.html">回首页</a>
        </div>
      </section>`;

    $('#again').addEventListener('click', startSession);
    $('#back-setup').addEventListener('click', () => {
      summary.classList.add('hide');
      setup.classList.remove('hide');
      updateCount();
    });
    const rw = $('#retry-wrong');
    if (rw) rw.addEventListener('click', () => {
      state.pool = shuffle(state.wrongList);
      state.idx = 0; state.right = 0; state.wrong = 0; state.wrongList = [];
      summary.classList.add('hide');
      runner.classList.remove('hide');
      renderQuestion();
    });
  }

  /* keyboard: A–E / 1–5 to answer, Enter for next */
  document.addEventListener('keydown', (e) => {
    if (runner.classList.contains('hide') || !state.pool.length) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;
    if (!state.answered) {
      const k = e.key.toUpperCase();
      let i = LETTERS.indexOf(k);
      if (i < 0 && /^[1-5]$/.test(e.key)) i = Number(e.key) - 1;
      if (i >= 0 && i < state.pool[state.idx].options.length) {
        e.preventDefault();
        answer(i);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      goNext();
    }
  });

  /* init */
  renderChapters();
  renderTopics();
  renderModes();
  updateCount();
  $('#start').addEventListener('click', startSession);

  const pMode = new URLSearchParams(location.search).get('mode');
  if (pMode === 'wrong' || pMode === 'bookmark') {
    state.mode = pMode;
    document.querySelectorAll('#mode-grid .mode').forEach(x => x.classList.toggle('sel', x.dataset.mode === pMode));
    updateCount();
  }
  const pChapter = new URLSearchParams(location.search).get('chapter');
  if (pChapter) {
    state.chapter = pChapter;
    renderChapters();
    renderTopics();
    updateCount();
  }
})();
