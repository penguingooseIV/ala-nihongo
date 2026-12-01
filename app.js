(function () {
  'use strict';
  var book = window.ALA_TEXTBOOK;
  if (!book) return;
  var available = book.coursePlan.filter(function (p) { return p.available && book.lessons[p.id]; });
  var requested = new URLSearchParams(window.location.search).get('lesson');
  var current = available.some(function (p) { return p.id === requested; }) ? requested : available[0].id;
  var chapter = book.lessons[current];
  var extra = chapter.extra || null;
  var soundCount = chapter.rows.reduce(function (n, r) { return n + r.sounds.filter(Boolean).length; }, 0) + (extra ? extra.sounds.filter(Boolean).length : 0);
  var content = document.getElementById('lesson-content');
  var mode = 'both';
  var quizIndex = 0, quizScore = 0, chosen = null, quizFinished = false;
  var hideFlash = false, flashVisible = new Set();
  var speaker = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5"/><path d="M15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/></svg>';

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c];
    });
  }
  function load(key, fallback) {
    try { var x = window.localStorage.getItem('ala-nihongo:' + key); return x ? JSON.parse(x) : fallback; }
    catch (_) { return fallback; }
  }
  function save(key, value) {
    try { window.localStorage.setItem('ala-nihongo:' + key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  }
  var completed = load('completed', {});
  if (!completed || typeof completed !== 'object') completed = {};
  function listenButton(kana, caption) {
    return '<button class="listen" type="button" data-speak="' + esc(kana) + '" aria-label="听日语发音：' + esc(kana) + '">' + speaker + '<span>' + esc(caption || '听发音') + '</span></button>';
  }
  function renderNavigation() {
    document.getElementById('lesson-list').innerHTML =
      '<div class="lesson-nav">' + book.coursePlan.map(function (p) {
        var ready = p.available && book.lessons[p.id];
        var body = '<span class="num">' + esc(p.id) + '</span><span><span class="name">' + esc(p.title) +
          (completed[p.id] ? '<span class="plan-badge" aria-label="已学完">✓</span>' : (!ready ? '<span class="plan-badge">待更新</span>' : '')) +
          '</span><span class="sub">' + esc(p.subtitle) + '</span></span>';
        return ready
          ? '<a class="lesson-link available' + (p.id === current ? ' active" aria-current="page' : '') + '" href="?lesson=' + esc(p.id) + '">' + body + '</a>'
          : '<div class="lesson-link planned">' + body + '</div>';
      }).join('') + '</div>';

    var items = [{id:'intro', name:current === '01' ? '认识假名' : '本课导读'}, {id:'chart', name:'本课假名'}];
    chapter.rows.forEach(function (r) { items.push({id:r.id, name:r.name + '：' + r.heading}); });
    if (extra) items.push({id:extra.id, name:extra.name + '：' + extra.heading});
    items = items.concat([{id:'shanghai',name:'拼读上海话'},{id:'japanese',name:'拼读日语词'},{id:'practice',name:'来试试'}]);
    document.getElementById('section-nav').innerHTML = items.map(function (i) {
      return '<a href="#' + esc(i.id) + '">' + esc(i.name) + '</a>';
    }).join('');
  }
  function renderHero() {
    return '<section class="hero" id="intro"><div class="lesson-chip">第 ' + esc(Number(current)) + ' 课</div>' +
      '<h1>' + esc(chapter.title) + '</h1><p class="hero-subtitle" lang="ja">' + esc(chapter.subtitle) + '</p>' +
      '<p class="hero-headline">' + esc(chapter.headline) + '</p><p class="hero-lead">' + esc(chapter.lead) +
      '</p><div class="hero-meta"><span class="meta-chip">' + soundCount + ' 个新假名</span><span class="meta-chip">初学者</span><span class="meta-chip">沪语近音 · 日语发音</span></div></section>';
  }
  function renderIntro() {
    if (chapter.introNotes) {
      return '<section class="lesson-section" aria-labelledby="intro-title"><h2 id="intro-title">' + esc(chapter.introTitle || '侬先留意三件事') + '</h2><div class="intro-notes">' +
        chapter.introNotes.map(function (n) { return '<div class="note-card' + (n.wide ? ' wide' : '') + '"><div class="mini-title">' + esc(n.title) + '</div><p>' + esc(n.body) + '</p></div>'; }).join('') + '</div></section>';
    }
    return '<section class="lesson-section" aria-labelledby="intro-title"><h2 id="intro-title">侬先晓得三件事</h2><div class="intro-notes">' +
      '<div class="note-card"><div class="mini-title">一、平假名和片假名</div><p>日语的 <span lang="ja">あ</span> 和 <span lang="ja">ア</span> 看起来不一样，读音却相同。平假名常用来书写日语，片假名常用于外来语等。本教材用片假名来给上海话做近音标记。</p></div>' +
      '<div class="note-card"><div class="mini-title">二、一个基本假名，一拍</div><p>今天的十个假名都各占一拍。念 <span lang="ja">あ・い・う・え・お</span> 时，可以一边轻拍桌面一边念。以后再慢慢学习小「っ」、长音和其他特殊读音。</p></div>' +
      '<div class="note-card wide"><div class="mini-title">三、沪语是助记，不是标准答案</div><p>教材里的汉字请念上海话，千万不要念成普通话。上海话也分新老派、地区和家庭口音；近音不一定完全相同。学习日语时，不要将沪语的声调一并照搬过去。</p></div>' +
      '</div></section>';
  }
  function renderChart() {
    return '<section class="lesson-section" id="chart"><h2>今天的五十音图</h2><p class="section-lead">' + esc(chapter.chartLead || (chapter.rows.length + ' 行，' + soundCount + ' 个声音。点击表里的假名，可以跳到对应的发音讲解。')) + '</p>' +
      '<div class="chart-wrap"><div class="chart-top"><span class="chart-heading">假名 / 罗马音 / 沪语例字</span><div class="mode-switch" role="group" aria-label="选择假名显示方式">' +
      '<button type="button" data-mode="both" class="active" aria-pressed="true">两种都看</button><button type="button" data-mode="hira" aria-pressed="false">平假名</button><button type="button" data-mode="kata" aria-pressed="false">片假名</button></div></div>' +
      '<div id="chart-grid" class="chart-grid"></div><div class="chart-caption"><span class="bullet" aria-hidden="true"></span><span>' + esc(chapter.chartHint || '近音仅作参考，请仔细区别沪语和日语发音。') + '</span></div></div></section>';
  }
  function renderChartCells() {
    var chartGrid = document.getElementById('chart-grid');
    function chartCell(s, classes) {
      if (!s) return '<div class="chart-cell chart-empty' + classes + '" aria-hidden="true"></div>';
      var kana = mode === 'both' ? '<span class="hira">' + esc(s.hira) + '</span><span class="kata">' + esc(s.kata) + '</span>'
        : '<span class="only">' + esc(mode === 'hira' ? s.hira : s.kata) + '</span>';
      return '<button type="button" class="chart-cell' + classes + (s.kind === 'focus' ? ' focus' : '') +
        '" data-jump="sound-' + esc(s.romaji) + '" aria-label="学习 ' + esc(s.hira + '、' + s.kata + '，' + s.romaji) +
        '"><span class="pair" lang="ja">' + kana + '</span><span class="roman">' + esc(s.romaji) +
        '</span><span class="example">' + esc(s.chartExample || (s.kind === 'focus' ? '重点练习' : s.example)) + '</span></button>';
    }
    var out = '<div class="chart-corner"></div>' + ['あ','い','う','え','お'].map(function (v) {
      return '<div class="chart-label vowel" lang="ja">' + v + '</div>';
    }).join('');
    chapter.rows.forEach(function (r, i) {
      var last = !extra && i === chapter.rows.length - 1 ? ' last' : '';
      out += '<div class="chart-label' + last + '" lang="ja">' + esc(r.name) + '</div>';
      out += r.sounds.map(function (s) { return chartCell(s, last); }).join('');
    });
    if (extra) {
      out += '<div class="chart-label last chart-extra-label">' + esc(extra.chartLabel || extra.name) + '</div>';
      out += chartCell(extra.sounds[0], ' last standalone');
    }
    chartGrid.innerHTML = out;
  }
  function renderSound(s) {
    return '<article class="sound-card ' + esc(s.kind) + '" id="sound-' + esc(s.romaji) + '">' +
      '<div class="sound-head"><div class="sound-pair"><span class="hira" lang="ja">' + esc(s.hira) + '</span><span class="kata" lang="ja">' +
      esc(s.kata) + '</span><span class="roman">' + esc(s.romaji) + '</span></div><span class="status ' + esc(s.kind) + '">' +
      esc(s.status) + '</span></div><div class="example-line"><div class="example-text"><strong>' + esc(s.example) +
      '</strong><span class="example-phrase">' + esc(s.phrase) + '</span></div>' + listenButton(s.listenText || s.hira, s.listenCaption) + '</div><p class="lesson-paragraph">' +
      esc(s.description) + '</p><div class="tip"><strong>留个心：</strong>' + esc(s.tip) + '</div></article>';
  }
  function renderRow(r) {
    return '<section class="lesson-section" id="' + esc(r.id) + '"><div class="row-title"><h2><span lang="ja">' + esc(r.name) +
      '</span> · ' + esc(r.heading) + '</h2><span class="row-roman">' + esc(r.latin) + '</span></div><p class="section-lead">' +
      esc(r.intro) + '</p><div class="sound-list">' + r.sounds.filter(Boolean).map(renderSound).join('') + '</div><div class="drill"><div><h3>连起来念一遍</h3><p class="drill-kana" lang="ja">' +
      esc(r.drill.sequence.join('　')) + '</p><p class="drill-cue">' + esc(r.drill.cue) + '</p><p class="drill-desc">' + esc(r.drill.description) +
      '</p></div>' + listenButton(r.drill.sequence.join('、'), '听一遍') + '</div></section>';
  }
  function renderShanghai() {
    return '<section class="lesson-section" id="shanghai"><h2>试试看：用假名拼上海话</h2><p class="section-lead">不光能认字，还能把刚刚学的假名拿来拼熟悉的上海闲话。下面的片假名只是记音，并不把沪语变成了日语。</p>' +
      '<div class="play-top"><span class="eyebrow" style="margin:0">沪语拼读卡</span><button type="button" id="flash-toggle" class="outline-button" aria-pressed="false">遮住注音，练一遍</button></div><div class="flash-grid" id="flash-grid"></div></section>';
  }
  function renderFlash() {
    document.getElementById('flash-grid').innerHTML = chapter.shanghai.map(function (item, i) {
      var show = !hideFlash || flashVisible.has(i);
      return '<button type="button" data-flash="' + i + '" class="flash-card' + (show ? '' : ' concealed') +
        '" aria-expanded="' + show + '" aria-label="' + esc(item.word + (show ? '，近音：' + item.kana : '，点击揭晓近音')) + '">' +
        '<span class="flash-word">' + esc(item.word) + '</span>' + (show
          ? '<span class="flash-kana" lang="ja">' + esc(item.kana) + '</span><span class="flash-note">' + esc(item.note) + '</span>'
          : '<span class="flash-reveal">点一下揭晓注音</span><span class="flash-note">' + esc(item.meaning) + '</span>') + '</button>';
    }).join('');
    var toggle = document.getElementById('flash-toggle');
    toggle.textContent = hideFlash ? '显示全部注音' : '遮住注音，练一遍';
    toggle.setAttribute('aria-pressed', String(hideFlash));
  }
  function renderJapanese() {
    return '<section class="lesson-section" id="japanese"><h2>反过来念真的日语</h2><p class="section-lead">只用目前已经学过的假名，便能读这些日语单词。最右边的沪语汉字有时只是记音的小组合（不一定是一个有意思的沪语词）。</p>' +
      '<div class="table-wrap"><table class="word-table"><thead><tr><th scope="col">日语</th><th scope="col">意思</th><th scope="col">沪语近音提示</th><th scope="col">朗读</th></tr></thead><tbody>' +
      chapter.japanese.map(function (w) {
        return '<tr><td><span class="reading" lang="ja">' + esc(w.kana) + '</span><span class="kanji" lang="ja">' + esc(w.kanji) + '</span></td><td>' +
          esc(w.meaning) + '</td><td class="mnemonic">' + esc(w.mnemonic) + '</td><td>' + listenButton(w.kana, '听') + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="section-lead" style="margin:12px 0 0;font-size:14px">朗读为设备自带的日语语音，需要设备支持；沪语请按自己的市区口音读，不是机器翻译。</p></section>';
  }
  function renderPractice() {
    return '<section class="lesson-section" id="practice"><h2>侬记得多少？</h2><p class="section-lead">' + chapter.quiz.length + ' 道小题，试试今天的新假名。做错也不要紧，答案会说明为什么。</p><div class="quiz-panel" id="quiz-panel" aria-live="polite"></div></section>';
  }
  function renderQuiz() {
    var panel = document.getElementById('quiz-panel');
    var total = chapter.quiz.length;
    if (quizFinished) {
      var best = load('quiz-best-' + current, 0);
      if (quizScore > best) save('quiz-best-' + current, quizScore);
      panel.innerHTML = '<div class="quiz-result"><p class="eyebrow">练习完成</p><div class="quiz-score">' + quizScore + ' / ' + total +
        '</div><h3>' + (quizScore === total ? '结棍！全对啦。' : '一课一小步，已经很不错。') +
        '</h3><p>' + (quizScore === total ? '今天的假名又记牢了一点。' : '回到上面的发音卡片，再复习一下容易混淆的几个音。') +
        '</p><button type="button" class="outline-button" id="quiz-restart">重新练习</button></div>';
      return;
    }
    var q = chapter.quiz[quizIndex], result = chosen !== null, correct = chosen === q.answer;
    var out = '<div class="quiz-top"><span class="quiz-count">第 ' + (quizIndex + 1) + ' / ' + total +
      ' 题</span><div class="quiz-track" role="progressbar" aria-label="练习进度" aria-valuemin="0" aria-valuemax="' + total +
      '" aria-valuenow="' + (quizIndex + (result ? 1 : 0)) + '"><div class="quiz-bar" style="width:' + (100 * (quizIndex + (result ? 1 : 0)) / total) + '%"></div></div></div><h3>' +
      esc(q.prompt) + '</h3><div class="quiz-options" role="group" aria-label="选择答案">' +
      q.options.map(function (v, i) {
        return '<button type="button" data-choice="' + i + '" class="quiz-option' +
          (result && v === q.answer ? ' correct' : result && v === chosen ? ' incorrect' : '') +
          '"' + (result ? ' disabled' : '') + '>' + esc(v) + '</button>';
      }).join('') + '</div>';
    if (result) {
      out += '<div class="quiz-feedback' + (correct ? '' : ' error') + '"><strong>' + (correct ? '答对啦！' : '没关系，记住：') +
        '</strong> ' + esc(q.explanation) + '</div><div class="quiz-actions"><button type="button" class="primary-button" id="quiz-next">' +
        (quizIndex === total - 1 ? '查看成绩' : '下一题') + '</button></div>';
    }
    panel.innerHTML = out;
  }
  function renderFinish() {
    var next = book.coursePlan.find(function (p) { return Number(p.id) > Number(current); });
    return '<section class="lesson-section" aria-labelledby="finish-title"><div class="finish-panel"><div><h2 id="finish-title">这一课，学到这里就好。</h2><p>念清楚今天学的声音，便又向前走了一步。勿要急，慢慢来。</p></div>' +
      '<button type="button" class="primary-button" id="complete-lesson"></button></div>' +
      (next ? '<div class="next-note">下一课：' + esc(next.title) + ' · <span lang="ja">' + esc(next.subtitle) + '</span>　' + (next.available ? '<a href="?lesson=' + esc(next.id) + '">开始学习</a>' : '待更新') + '</div>' : '') + '</section>';
  }
  function renderCompleteButton() {
    var btn = document.getElementById('complete-lesson');
    var done = !!completed[current];
    btn.textContent = done ? '✓ 本课已学完' : '标记本课已学完';
    btn.setAttribute('aria-pressed', String(done));
    btn.classList.toggle('done', done);
  }
  function renderSources() {
    return '<details class="sources"><summary>注音说明与参考资料</summary><p>沪语例字为市区常见近音，非严谨音标体系；不同年龄和地区有差异。未来各课会逐步增补校对。</p><ul>' +
      chapter.sources.map(function (s) {
        return '<li><a target="_blank" rel="noopener noreferrer" href="' + esc(s.url) + '">' + esc(s.title) + '</a> — ' + esc(s.note) + '</li>';
      }).join('') + '</ul><p>网站的教材与练习不需要外部服务；点参考资料链接才会打开相应网站。</p></details>';
  }

  document.title = chapter.title + ' · 阿拉の日本語';
  renderNavigation();
  content.innerHTML = renderHero() + renderIntro() + renderChart() + chapter.rows.map(renderRow).join('') + (extra ? renderRow(extra) : '') +
    renderShanghai() + renderJapanese() + renderPractice() + renderFinish() + renderSources();
  renderChartCells(); renderFlash(); renderQuiz(); renderCompleteButton();

  var toastTimer;
  function toast(message) {
    var node = document.querySelector('.toast');
    if (!node) {
      node = document.createElement('div');
      node.className = 'toast'; node.setAttribute('role', 'status');
      document.body.appendChild(node);
    }
    node.textContent = message; node.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { node.hidden = true; }, 4000);
  }
  var availableVoices = [];
  if ('speechSynthesis' in window) {
    function updateVoices() { availableVoices = window.speechSynthesis.getVoices(); }
    updateVoices();
    window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
  }
  function speakJapanese(text) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      toast('此浏览器暂不支持日语朗读，可以继续看沪语注音练习。'); return;
    }
    var voices = availableVoices.length ? availableVoices : window.speechSynthesis.getVoices();
    var japanese = voices.filter(function (v) { return /^ja(?:[-_]|$)/i.test(v.lang); });
    var voice = japanese.find(function (v) { return v.localService; }) || japanese[0];
    if (!voice) {
      toast('设备暂未提供日语语音。可以在系统语音设置中添加日语，或者直接看沪语提示。'); return;
    }
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP'; u.voice = voice; u.rate = 0.83;
    u.onerror = function () { toast('这次朗读没有成功，请再试一次。'); };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
  var sidebar = document.getElementById('sidebar');
  var toc = document.getElementById('toc-toggle');
  function closeToc() {
    sidebar.classList.remove('open');
    toc.setAttribute('aria-expanded', 'false');
  }
  toc.addEventListener('click', function () {
    var open = sidebar.classList.toggle('open');
    toc.setAttribute('aria-expanded', String(open));
  });
  sidebar.addEventListener('click', function (e) {
    if (e.target.closest('a')) closeToc();
  });
  document.body.addEventListener('click', function (event) {
    var button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.mode) {
      mode = button.dataset.mode;
      document.querySelectorAll('[data-mode]').forEach(function (b) {
        var selected = b.dataset.mode === mode;
        b.classList.toggle('active', selected);
        b.setAttribute('aria-pressed', String(selected));
      });
      renderChartCells();
    } else if (button.dataset.jump) {
      document.getElementById(button.dataset.jump).scrollIntoView({behavior:'smooth', block:'start'});
    } else if (button.dataset.speak) {
      speakJapanese(button.dataset.speak);
    } else if (button.id === 'flash-toggle') {
      hideFlash = !hideFlash; flashVisible.clear(); renderFlash();
    } else if (button.dataset.flash != null) {
      var n = Number(button.dataset.flash);
      if (!hideFlash) {
        hideFlash = true; flashVisible = new Set(chapter.shanghai.map(function (_, i) { return i; }).filter(function (i) { return i !== n; }));
      } else if (flashVisible.has(n)) {
        flashVisible.delete(n);
      } else {
        flashVisible.add(n);
      }
      renderFlash();
      var focusCard = document.querySelector('[data-flash="' + n + '"]');
      if (focusCard) focusCard.focus({preventScroll:true});
    } else if (button.dataset.choice != null && chosen === null && !quizFinished) {
      var q = chapter.quiz[quizIndex];
      chosen = q.options[Number(button.dataset.choice)];
      if (chosen === q.answer) quizScore++;
      renderQuiz();
    } else if (button.id === 'quiz-next' && chosen !== null) {
      if (quizIndex === chapter.quiz.length - 1) {
        quizFinished = true;
      } else {
        quizIndex++; chosen = null;
      }
      renderQuiz();
    } else if (button.id === 'quiz-restart') {
      quizIndex = 0; quizScore = 0; chosen = null; quizFinished = false;
      renderQuiz();
    } else if (button.id === 'complete-lesson') {
      completed[current] = !completed[current];
      var persisted = save('completed', completed);
      renderCompleteButton(); renderNavigation();
      if (completed[current]) toast(persisted ? '本课完成！学习记录已保存在此浏览器。' : '本课完成！当前浏览器未允许保存记录。');
    }
  });
})();
