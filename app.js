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
  function listenButton(speechText, caption, spokenReading) {
    return '<button class="listen" type="button" data-speak="' + esc(speechText) + '" aria-label="设备日语朗读：' + esc(spokenReading || speechText) + '" title="设备合成语音，仅辅助听音；词的高低音以本课图示和词典为准">' + speaker + '<span>' + esc(caption || '设备朗读') + '</span></button>';
  }
  // A kana is usually one mora. Small vowel/y kana belong to the preceding
  // mora, but っ、ん and ー each occupy a separate mora.
  function splitMora(kana) {
    var result = [];
    Array.from(kana).forEach(function(k) {
      if (result.length && /[ゃゅょぁぃぅぇぉャュョァィゥェォゎヮ]/.test(k)) result[result.length - 1] += k;
      else result.push(k);
    });
    return result;
  }
  function accentKind(n, count) {
    if (n === 0) return '平板';
    if (n === 1) return '头高';
    return n === count ? '尾高' : '中高';
  }
  function pitchGraph(kana, accent, following, label) {
    var mora = splitMora(kana), count = mora.length;
    if (!Number.isInteger(accent) || accent < 0 || accent > count || !count) return '';
    var levels = mora.map(function(_, i) {
      return accent === 1 ? i === 0 : i > 0 && (accent === 0 || i < accent);
    });
    var spoken = mora.slice();
    if (following) {
      spoken.push('が');
      levels.push(accent === 0);
    }
    var step = 24, width = spoken.length * step + 8;
    var xy = levels.map(function(high, i) { return [16 + i * step, high ? 10 : 27]; });
    var accessible = kana + '，' + accent + '型：' + mora.map(function(k,i){return k + (levels[i] ? '高' : '低');}).join('、') +
      (following ? '；接助词が时' + (levels[count] ? '高' : '低') : '');
    var graph = '<svg class="pitch-graph" viewBox="0 0 ' + width + ' 48" width="' + width + '" height="48" role="img" aria-label="' + esc(accessible) + '">' +
      '<path d="M4 10H' + (width-4) + ' M4 27H' + (width-4) + '" fill="none" class="pitch-guide" />';
    if (following) graph += '<path d="M' + (xy[count][0]-12) + ' 3V45" class="pitch-separator"/>';
    for (var i=1;i<xy.length;i++) {
      graph += '<path d="M' + xy[i-1][0] + ' ' + xy[i-1][1] + 'L' + xy[i][0] + ' ' + xy[i][1] + '" class="' + (i === count ? 'pitch-tail-line' : 'pitch-line') + '"/>';
    }
    xy.forEach(function(pt,i){
      graph+='<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="3.2" class="' + (i === count ? 'pitch-tail-dot' : 'pitch-dot') + '"/>' +
        '<text x="' + pt[0] + '" y="43" text-anchor="middle" lang="ja" class="' + (i === count ? 'pitch-tail-text' : 'pitch-text') + '">' + esc(spoken[i]) + '</text>';
    });
    var kind = accentKind(accent,count);
    return '<div class="pitch-item"><span class="accent-tag"><b>' + accent + '</b> ' + esc(kind + (label ? ' · ' + label : '')) + '</span>' + graph + '</svg></div>';
  }
  function shReading(reading, compact) {
    if (!reading) return '';
    return '<span class="sh-reading' + (compact ? ' compact' : '') + '">' +
      '<span class="sh-pron"><span class="pron-label">沪语</span> <strong>' + esc(reading.spelling) + '</strong><span class="ipa"> /' + esc(reading.ipa) + '/</span></span>' +
      '<span class="sh-tone"><span class="pron-label">' + esc(reading.toneLabel) + '</span> <b class="tone-value">' + esc(reading.tone) + '</b><span class="tone-desc">' + esc(reading.toneDetail) + '</span></span>' +
      (!compact && reading.note ? '<span class="reading-note">' + esc(reading.note) + '</span>' : '') + '</span>';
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

    var items = [{id:'intro', name:current === '01' ? '认识假名' : '本课导读'}, {id:'tones',name:'沪语声调与日语高低音'}, {id:'chart', name:'本课假名'}];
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
      '</p><div class="hero-meta"><span class="meta-chip">' + soundCount + ' 个新假名</span><span class="meta-chip">初学者</span><span class="meta-chip">沪语近音 · 日语发音</span><span class="meta-chip reviewed">发音与音调校订版</span></div></section>';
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
  function renderToneGuide() {
    var g = book.toneGuide;
    if (!g) return '';
    return '<section class="lesson-section tone-section" id="tones"><h2>沪语的声调，日语的高低音</h2><p class="section-lead">念一个上海话汉字时，本来就有声调；几个字连起来，调子也会变。日语的假名本身不带固定词调，高低音要放到词里记。两套系统分开，不要把数字混在一起。</p>' +
      '<div class="tone-grid"><div class="tone-panel"><h3>上海闲话 · 单字和连读</h3><p>本教材以市区中派的记录为参照，同时注明常见异读。数字 1、5、6、7、8 是沪语拼音调类。调值中 5 最高、1 最低；53 就是从较高往下念。它们是相对值，不是普通话拼音的声调号。</p>' +
      '<details class="tone-key"' + (current === '01' ? ' open' : '') + '><summary>沪语单字参考调表</summary><div class="tone-key-table">' +
      g.shanghaiTones.map(function(t){return '<div><span class="tone-code">' + esc(t.code) + '</span><span>' + esc(t.name) + '</span><b>' + esc(t.value) + '</b><small>' + esc(t.cue) + '</small></div>';}).join('') +
      '</div></details><p class="tone-foot"><b>例如哥哥：</b>哥单读参考 53；作为整词，词典记作 ku ku，55 · 21。卡片分别写单字调或连读参考调。连读调会随词组、语气和口音变，不等于每个字挨个念本调。</p></div>' +
      '<div class="tone-panel"><h3>日语 · 东京式高低音</h3><p>0 表示词没有下降点；1 表示第一拍之后下降；2 表示第二拍之后下降，以此类推。这里的高、低是相对音高，不要靠加重、拖长来代替。</p>' +
      '<div class="tone-examples">' + g.examples.map(function(w){return '<div class="tone-example"><strong lang="ja">' + esc(w.kanji) + '</strong><span>' + esc(w.meaning) + '</span>' + pitchGraph(w.kana,w.accent,true,'') + '</div>';}).join('') +
      '</div><p class="tone-foot"><b>看淡色的が：</b>它只是用来展示接助词后的高度，并不是词的一部分。顔⓪、家②单念都可以是低高；只有接助词时才容易区别。句子语气和个别词的调型也会变化。</p></div></div></section>';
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
      '</strong><span class="example-phrase">' + esc(s.phrase) + '</span></div>' + listenButton(s.listenText || s.hira, s.listenCaption, s.hira === 'ん' ? 'ほん（词中的ん）' : s.hira) + '</div>' +
      '<div class="sound-check"><div class="jp-sound"><span class="pron-label">日语参考音值</span> <span class="ipa">' + esc(s.ipaJa) + '</span></div>' +
      shReading(s.shReading,false) + '</div><p class="lesson-paragraph">' +
      esc(s.description) + '</p><div class="tip"><strong>留个心：</strong>' + esc(s.tip) + '</div></article>';
  }
  function renderNasal(r) {
    if (!r.nasalExamples) return '';
    return '<div class="nasal-section"><h3>同一个ん，换五种词境听</h3><p class="section-lead">看嘴巴动作，不要机械背成一个固定的 n、ng 或「嗯」。方括号是参考音值，不要求初学者背音标。</p>' +
      '<div class="nasal-examples">' + r.nasalExamples.map(function(n){
        return '<div class="nasal-example"><div class="nasal-top"><div><span class="nasal-word" lang="ja">' + esc(n.word) + '</span><span class="nasal-kanji" lang="ja">' + esc(n.kanji) + '</span><p class="nasal-beats" lang="ja">' + esc(n.beats) + '</p></div>' + listenButton(n.speak,'听整词',n.word) +
          '</div><span class="nasal-label">' + esc(n.context) + ' · ' + esc(n.sound) + '</span><p>' + esc(n.tip) + '</p></div>';
      }).join('') + '</div><div class="nasal-compare"><h3>' + esc(r.compareTitle) + '</h3><div class="compare-grid">' +
      r.compareNotes.map(function(n){return '<div class="note-card"><strong>' + esc(n.word) + '</strong>' + shReading(n.reading,true) + '<p>' + esc(n.body) + '</p></div>';}).join('') + '</div></div></div>';
  }
  function renderRow(r) {
    return '<section class="lesson-section" id="' + esc(r.id) + '"><div class="row-title"><h2><span lang="ja">' + esc(r.name) +
      '</span> · ' + esc(r.heading) + '</h2><span class="row-roman">' + esc(r.latin) + '</span></div><p class="section-lead">' +
      esc(r.intro) + '</p><div class="sound-list">' + r.sounds.filter(Boolean).map(renderSound).join('') + '</div>' + renderNasal(r) + '<div class="drill"><div><h3>连起来念一遍</h3><p class="drill-kana" lang="ja">' +
      esc(r.drill.sequence.join('　')) + '</p><p class="drill-cue">' + esc(r.drill.cue) + '</p><p class="drill-desc">' + esc(r.drill.description) +
      '</p></div>' + listenButton(r.nasalExamples ? r.nasalExamples.map(function(n){return n.speak;}).join('、') : r.drill.sequence.join('、'), '设备朗读', r.drill.sequence.join('、')) + '</div></section>';
  }
  function renderShanghai() {
    return '<section class="lesson-section" id="shanghai"><h2>试试看：用假名拼上海话</h2><p class="section-lead">片假名旁的「≈」表示借音，不是标准沪语转写。每张卡列出已经查证的沪语原音和声调；看单字调时按一个字念，看连读调时要连成一个词。不同口音、语气仍有变化。</p>' +
      '<div class="play-top"><span class="eyebrow" style="margin:0">沪语拼读卡</span><button type="button" id="flash-toggle" class="outline-button" aria-pressed="false">遮住注音，练一遍</button></div><div class="flash-grid" id="flash-grid"></div></section>';
  }
  function renderFlash() {
    document.getElementById('flash-grid').innerHTML = chapter.shanghai.map(function (item, i) {
      var show = !hideFlash || flashVisible.has(i);
      return '<button type="button" data-flash="' + i + '" class="flash-card' + (show ? '' : ' concealed') +
        '" aria-expanded="' + show + '" aria-label="' + esc(item.word + (show ? '，近音：' + item.kana : '，点击揭晓近音')) + '">' +
        '<span class="flash-word">' + esc(item.word) + '</span>' + (show
          ? '<span class="flash-kana" lang="ja"><span class="approx" aria-hidden="true">≈</span> ' + esc(item.kana) + '</span>' + shReading(item.shReading,true) + '<span class="flash-note">' + esc(item.note) + '</span>'
          : '<span class="flash-reveal">点一下揭晓注音</span><span class="flash-note">' + esc(item.meaning) + '</span>') + '</button>';
    }).join('');
    var toggle = document.getElementById('flash-toggle');
    toggle.textContent = hideFlash ? '显示全部注音' : '遮住注音，练一遍';
    toggle.setAttribute('aria-pressed', String(hideFlash));
  }
  function renderJapanese() {
    return '<section class="lesson-section" id="japanese"><h2>反过来念真的日语</h2><p class="section-lead">每个词的假名、词义以及东京式高低音分别列出。点「查证」看出处。图中的淡色が是示意接助词时的音高；沪语提示只借单个音，不是整词翻译，更不能照搬沪语声调。带 * 的沪语例字要改用日语う的口型。</p>' +
      '<div class="word-pron-note"><strong>听上去少了一个音？</strong> 日语的い、う在清音之间、某些词尾会轻到几乎听不见，例如くつ、あした、ひと。这不是另加促音，也不是少了一拍。高低音图表示基本词调，不是实际声波。</div>' +
      '<div class="table-wrap"><table class="word-table"><thead><tr><th scope="col">日语／东京式高低音</th><th scope="col">意思</th><th scope="col">沪语近音提示</th><th scope="col">设备朗读</th></tr></thead><tbody>' +
      chapter.japanese.map(function (w) {
        return '<tr><td class="word-reading"><span class="reading" lang="ja">' + esc(w.kana) + '</span><span class="kanji" lang="ja">' + esc(w.kanji) + '</span><div class="word-accents">' +
          (w.accent || []).map(function(n,i){return pitchGraph(w.kana,n,!(w.accentLabels && w.accentLabels[i] === '时间副词'),w.accentLabels && w.accentLabels[i]);}).join('') +
          '</div>' + (w.accentNote ? '<span class="accent-note">' + esc(w.accentNote) + '</span>' : '') + '<a class="pron-source" href="' + esc(w.accentSource) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(w.kanji + '的读音与调型参考') + '">查证</a></td><td class="word-meaning">' +
          esc(w.meaning) + '</td><td class="mnemonic">' + esc(w.mnemonic) + '</td><td class="word-listen">' + listenButton(w.speakText || w.kana, '听', w.kana) + '</td></tr>';
      }).join('') + '</tbody></table></div><p class="section-lead" style="margin:12px 0 0;font-size:14px">朗读使用设备自带日语合成语音（并非真人词典录音），同音词、多音字有时会被引擎读成其他读法或音调。表中假名与已核对的高低音是学习依据；需要标准语音时请使用参考资料中的日语发音练习、官方音频。</p></section>';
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
    var entries = new Map();
    function addReading(r) { if (r && r.source) entries.set(r.term,r.source); }
    chapter.rows.forEach(function(r){r.sounds.filter(Boolean).forEach(function(s){addReading(s.shReading);});});
    chapter.shanghai.forEach(function(f){addReading(f.shReading);});
    if (extra && extra.compareNotes) extra.compareNotes.forEach(function(n){addReading(n.reading);});
    (chapter.extraLookups || []).forEach(function(pair){entries.set(pair[0],pair[1]);});
    return '<details class="sources"><summary>注音说明与参考资料 · 发音查证</summary><p>' + esc(book.edition || '') + '。沪语的拼音、音值、参考调取自所列市区词条及音系资料，未将片假名当作精确沪语注音。拼音只取指定词义和异读；调值是参考，非本教材实测录音。东京式词调在词表逐个提供出处。</p><ul>' +
      chapter.sources.map(function (s) {
        return '<li><a target="_blank" rel="noopener noreferrer" href="' + esc(s.url) + '">' + esc(s.title) + '</a> — ' + esc(s.note) + '</li>';
      }).join('') + '</ul><h3 class="source-subhead">沪语例字与例词逐条查音</h3><div class="lookup-links">' +
      Array.from(entries.entries()).map(function(pair){return '<a target="_blank" rel="noopener noreferrer" href="' + esc(pair[1]) + '">' + esc(pair[0]) + '</a>';}).join('') +
      '</div><p>词条为字音、参考调的查证入口，并不限于上海一种读音；请选择 Shanghai / 吴语·上海部分。教材与练习不依赖这些网站在线加载。</p></details>';
  }

  document.title = chapter.title + ' · 阿拉の日本語';
  renderNavigation();
  content.innerHTML = renderHero() + renderIntro() + renderToneGuide() + renderChart() + chapter.rows.map(renderRow).join('') + (extra ? renderRow(extra) : '') +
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
    u.lang = 'ja-JP'; u.voice = voice; u.rate = 0.92;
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
