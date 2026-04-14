/* ========================================
   30天日语旅行会话突击 - 应用逻辑
   ======================================== */

(function () {
  'use strict';

  // ---------- State ----------
  const state = {
    lang: 'ja', // Default
    currentDay: 1,
    completedDays: new Set(), // Now stores 'ja-1', 'en-2' perhaps? Let's just track globally or clear on switch
    isPlayingAll: false,
    listeningSpeed: 0.7,
    currentAudio: null, // Track currently playing cloud audio
  };

  // ---------- i18n Data Mapping ----------
  const LANG_MAP = {
    ja: {
      tl: 'ja',
      lessons: typeof LESSONS_JA !== 'undefined' ? LESSONS_JA : [],
      listening: typeof LISTENING_DATA_JA !== 'undefined' ? LISTENING_DATA_JA : {},
      labels: {
        'ui-loading-icon': '日', 'ui-loading-text': '30日間トラベル日本語',
        'ui-logo-icon': '旅', 'ui-logo-title': '日本語', 'ui-logo-subtitle': 'Travel Japanese',
        'lbl-vocab': '単語', 'lbl-grammar': '文法', 'lbl-dialogue': '会話',
        'lbl-breakdown': '解説', 'lbl-practice': '練習', 'lbl-listening': '聴解',
        'lbl-culture': '豆知識', 'lbl-drama': 'ドラマ',
        'ttl-drama': '推荐日剧片段', 'icon-drama': '🎬',
        'lbl-quiz': '听力测验', 'lbl-speed': '语速：',
        'btn-speed-slow': '慢速', 'btn-speed-normal': '正常', 'btn-speed-fast': '快速',
        'lbl-play-all': '播放全部对话'
      }
    },
    en: {
      tl: 'en',
      lessons: typeof LESSONS_EN !== 'undefined' ? LESSONS_EN : [],
      listening: typeof LISTENING_DATA_EN !== 'undefined' ? LISTENING_DATA_EN : {},
      labels: {
        'ui-loading-icon': 'Eng', 'ui-loading-text': '30-Day Travel English',
        'ui-logo-icon': 'Fly', 'ui-logo-title': 'English', 'ui-logo-subtitle': 'Travel English',
        'lbl-vocab': 'Vocab', 'lbl-grammar': 'Grammar', 'lbl-dialogue': 'Dialogue',
        'lbl-breakdown': 'Breakdown', 'lbl-practice': 'Practice', 'lbl-listening': 'Listening',
        'lbl-culture': 'Culture', 'lbl-drama': 'Drama',
        'ttl-drama': '推荐美剧片段', 'icon-drama': '🍿',
        'lbl-quiz': 'Listening Quiz', 'lbl-speed': 'Speed:',
        'btn-speed-slow': 'Slow', 'btn-speed-normal': 'Normal', 'btn-speed-fast': 'Fast',
        'lbl-play-all': 'Play All'
      }
    }
  };

  const getLessons = () => LANG_MAP[state.lang].lessons;
  const getListeningData = () => LANG_MAP[state.lang].listening;
  const getTargetLang = () => LANG_MAP[state.lang].tl;

  // ---------- DOM Cache ----------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  // ---------- Init ----------
  function init() {
    loadProgress();
    initTTS();
    applyLabels();
    buildSidebar();
    bindEvents();
    navigateToDay(state.currentDay);

    // Hide loading screen
    setTimeout(() => {
      $('#loading-screen').classList.add('fade-out');
      setTimeout(() => {
        $('#loading-screen').style.display = 'none';
        $('#app').classList.remove('hidden');
      }, 600);
    }, 1600);
  }

  // ---------- TTS (Cloud) ----------
  function initTTS() {
    // 移除本地语音加载，改为使用云端API
  }

  function stopSpeaking() {
    if (state.currentAudio) {
      state.currentAudio.pause();
      state.currentAudio.currentTime = 0;
      state.currentAudio = null;
    }
  }

  function speak(text, lang = 'ja-JP', speed = null) {
    stopSpeaking();
    
    if (!text) return Promise.resolve();

    return new Promise((resolve) => {
      const tl = getTargetLang();
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${tl}&q=${encodeURIComponent(text)}`;
      const audio = new Audio(url);
      
      // 控制语速：使用 HTML5 Audio 的 playbackRate
      if (speed) {
        audio.playbackRate = speed;
      }
      
      state.currentAudio = audio;
      
      audio.onended = () => {
        state.currentAudio = null;
        resolve();
      };
      
      audio.onerror = () => {
        // 如果出错直接跳过，防止阻塞
        state.currentAudio = null;
        resolve();
      };
      
      audio.play().catch(e => {
        console.warn('Audio play prevented', e);
        state.currentAudio = null;
        resolve();
      });
    });
  }

  // ---------- Sidebar ----------
  function buildSidebar() {
    const weekNav = $('#week-nav');
    weekNav.innerHTML = '';

    const weeks = [
      { title: 'WEEK 1 · 到达基础', days: [1, 2, 3, 4, 5, 6, 7] },
      { title: 'WEEK 2 · 餐饮住宿', days: [8, 9, 10, 11, 12, 13, 14] },
      { title: 'WEEK 3 · 观光购物', days: [15, 16, 17, 18, 19, 20, 21] },
      { title: 'WEEK 4 · 进阶沟通', days: [22, 23, 24, 25, 26, 27, 28, 29, 30] },
    ];

    weeks.forEach(week => {
      const group = document.createElement('div');
      group.className = 'week-group';

      const title = document.createElement('div');
      title.className = 'week-title';
      title.textContent = week.title;
      group.appendChild(title);

      week.days.forEach(day => {
        const lesson = getLessons().find(l => l.day === day);
        if (!lesson) return;

        const item = document.createElement('div');
        item.className = 'day-item';
        item.dataset.day = day;

        const progressKey = `${state.lang}-${day}`;
        if (state.completedDays.has(progressKey)) item.classList.add('completed');
        if (day === state.currentDay) item.classList.add('active');

        item.innerHTML = `
          <span class="day-dot"></span>
          <span class="day-label">D${day} ${lesson.titleShort || lesson.title}</span>
          <span class="day-check">✓</span>
        `;

        item.addEventListener('click', () => navigateToDay(day));
        group.appendChild(item);
      });

      weekNav.appendChild(group);
    });
  }

  // ---------- Render Lesson ----------
  function navigateToDay(day) {
    const lesson = getLessons().find(l => l.day === day);
    if (!lesson) return;

    state.currentDay = day;
    state.isPlayingAll = false;
    stopSpeaking();

    // Update sidebar
    $$('.day-item').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.day) === day);
    });

    // Update nav buttons
    $('#btn-prev').disabled = day <= 1;
    $('#btn-next').disabled = day >= 30;

    // Update topbar
    $('#topbar-title').textContent = `Day ${day} · ${lesson.titleShort || lesson.title}`;

    // Scroll to top
    $('.lesson-container').scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Render sections
    renderHero(lesson);
    renderVocab(lesson);
    renderGrammar(lesson);
    renderDialogue(lesson);
    renderBreakdown(lesson);
    renderPractice(lesson);
    renderListening(lesson);
    renderCulture(lesson);
    renderDrama(lesson);
    renderCompleteButton(lesson);

    // Close sidebar on mobile
    closeSidebar();

    // Update progress display
    updateProgress();
  }

  function renderHero(lesson) {
    $('#hero-day-badge').textContent = `DAY ${lesson.day}`;
    $('#hero-title').textContent = lesson.title;
    $('#hero-subtitle').textContent = lesson.subtitle || '';

    const tags = $('#hero-tags');
    tags.innerHTML = '';

    if (lesson.vocabulary && lesson.vocabulary.length) {
      tags.innerHTML += `<span class="hero-tag tag-vocab">${lesson.vocabulary.length} 词汇</span>`;
    }
    if (lesson.grammar && lesson.grammar.length) {
      tags.innerHTML += `<span class="hero-tag tag-grammar">${lesson.grammar.length} 语法</span>`;
    }
    if (lesson.scene) {
      tags.innerHTML += `<span class="hero-tag tag-scene">${lesson.scene}</span>`;
    }
  }

  function renderVocab(lesson) {
    const section = $('#section-vocab');
    const grid = $('#vocab-grid');

    if (!lesson.vocabulary || !lesson.vocabulary.length) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';
    grid.innerHTML = '';

    lesson.vocabulary.forEach((v, i) => {
      const card = document.createElement('div');
      card.className = 'vocab-card';
      card.innerHTML = `
        <button class="vocab-tts" data-text="${escapeAttr(v.japanese)}" aria-label="播放发音">🔊</button>
        <div class="vocab-jp">${v.japanese}</div>
        <div class="vocab-reading">${v.reading}</div>
        <div class="vocab-cn">${v.chinese}</div>
        ${v.example ? `<div class="vocab-example">${v.example}</div>` : ''}
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('.vocab-tts')) return;
        card.classList.toggle('expanded');
      });

      grid.appendChild(card);
    });

    // TTS buttons
    grid.querySelectorAll('.vocab-tts').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = btn.dataset.text;
        btn.classList.add('speaking');
        speak(text).then(() => btn.classList.remove('speaking'));
      });
    });
  }

  function renderGrammar(lesson) {
    const section = $('#section-grammar');
    const list = $('#grammar-list');

    if (!lesson.grammar || !lesson.grammar.length) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';
    list.innerHTML = '';

    lesson.grammar.forEach((g, i) => {
      const card = document.createElement('div');
      card.className = 'grammar-card';
      if (i === 0) card.classList.add('expanded');

      let examplesHTML = '';
      if (g.examples) {
        examplesHTML = g.examples.map(ex => `
          <div class="grammar-example">
            <button class="grammar-example-tts" data-text="${escapeAttr(ex.jp)}" aria-label="播放">🔊</button>
            <span class="grammar-example-jp">${ex.jp}</span>
            <span class="grammar-example-cn">${ex.cn}</span>
          </div>
        `).join('');
      }

      card.innerHTML = `
        <div class="grammar-header">
          <div>
            <div class="grammar-pattern">${g.pattern}</div>
            <div class="grammar-meaning">${g.meaning}</div>
          </div>
          <span class="grammar-toggle">▼</span>
        </div>
        <div class="grammar-body">
          <div class="grammar-explanation">${g.explanation}</div>
          <div class="grammar-examples">${examplesHTML}</div>
        </div>
      `;

      card.querySelector('.grammar-header').addEventListener('click', () => {
        card.classList.toggle('expanded');
      });

      list.appendChild(card);
    });

    // TTS for grammar examples
    list.querySelectorAll('.grammar-example-tts').forEach(btn => {
      btn.addEventListener('click', () => {
        speak(btn.dataset.text);
      });
    });
  }

  function renderDialogue(lesson) {
    const section = $('#section-dialogue');
    const container = $('#dialogue-container');
    const sceneEl = $('#dialogue-scene');

    if (!lesson.dialogue || !lesson.dialogue.length) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';

    if (lesson.dialogueScene) {
      sceneEl.textContent = `📍 场景：${lesson.dialogueScene}`;
      sceneEl.style.display = '';
    } else {
      sceneEl.style.display = 'none';
    }

    container.innerHTML = '';

    lesson.dialogue.forEach((line, i) => {
      const isA = line.speaker === 'A';
      const div = document.createElement('div');
      div.className = 'dialogue-line';
      div.style.animationDelay = `${i * 0.05}s`;

      div.innerHTML = `
        <div class="dialogue-avatar ${isA ? 'avatar-a' : 'avatar-b'}">${line.speaker}</div>
        <div class="dialogue-bubble">
          <div class="dialogue-jp">${line.jp}</div>
          <div class="dialogue-cn">${line.cn}</div>
          <button class="dialogue-tts" data-text="${escapeAttr(line.jp)}" aria-label="播放">🔊</button>
        </div>
      `;

      container.appendChild(div);
    });

    // TTS for dialogue lines
    container.querySelectorAll('.dialogue-tts').forEach(btn => {
      btn.addEventListener('click', () => {
        speak(btn.dataset.text);
      });
    });

    // Play all button
    const playBtn = $('#btn-play-all');
    playBtn.classList.remove('playing');
    playBtn.onclick = async () => {
      if (state.isPlayingAll) {
        state.isPlayingAll = false;
        stopSpeaking();
        playBtn.classList.remove('playing');
        playBtn.innerHTML = '<span class="play-icon">▶</span> 播放全部对话';
        return;
      }

      state.isPlayingAll = true;
      playBtn.classList.add('playing');
      playBtn.innerHTML = '<span class="play-icon">⏸</span> 停止播放';

      for (const line of lesson.dialogue) {
        if (!state.isPlayingAll) break;
        await speak(line.jp);
        await delay(300);
      }

      state.isPlayingAll = false;
      playBtn.classList.remove('playing');
      playBtn.innerHTML = '<span class="play-icon">▶</span> 播放全部对话';
    };
  }

  function renderBreakdown(lesson) {
    const section = $('#section-breakdown');
    const list = $('#breakdown-list');

    if (!lesson.breakdown || !lesson.breakdown.length) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';
    list.innerHTML = '';

    lesson.breakdown.forEach(b => {
      const item = document.createElement('div');
      item.className = 'breakdown-item';

      let partsHTML = b.parts.map(p => `
        <div class="breakdown-part">
          <span class="breakdown-jp-part">${p.word}</span>
          <span class="breakdown-explain">${p.explain}</span>
        </div>
      `).join('');

      item.innerHTML = `
        <div class="breakdown-sentence">
          <span class="breakdown-sentence-text">${b.sentence}</span>
          <button class="breakdown-tts" data-text="${escapeAttr(b.sentence)}" aria-label="播放">🔊</button>
        </div>
        <div class="breakdown-parts">${partsHTML}</div>
      `;

      list.appendChild(item);
    });

    list.querySelectorAll('.breakdown-tts').forEach(btn => {
      btn.addEventListener('click', () => {
        speak(btn.dataset.text);
      });
    });
  }

  function renderPractice(lesson) {
    const section = $('#section-practice');
    const list = $('#practice-list');

    if (!lesson.practice || !lesson.practice.length) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';
    list.innerHTML = '';

    lesson.practice.forEach((p, idx) => {
      const item = document.createElement('div');
      item.className = 'practice-item';

      let typeLabel = '';
      let typeClass = '';
      let interactionHTML = '';

      switch (p.type) {
        case 'translate':
          typeLabel = '翻译';
          typeClass = 'type-translate';
          const placeholderText = state.lang === 'en' ? '请输入英语翻译...' : '请输入日语翻译...';
          interactionHTML = `
            <div class="practice-input-group">
              <input class="practice-input" type="text" placeholder="${placeholderText}" data-answer="${escapeAttr(p.answer)}" id="practice-input-${idx}">
              <button class="practice-check-btn" data-idx="${idx}">检查</button>
            </div>
            <div class="practice-feedback" id="practice-fb-${idx}"></div>
          `;
          break;

        case 'fill':
          typeLabel = '填空';
          typeClass = 'type-fill';
          interactionHTML = `
            <div class="practice-input-group">
              <input class="practice-input" type="text" placeholder="请填入正确的词..." data-answer="${escapeAttr(p.answer)}" id="practice-input-${idx}">
              <button class="practice-check-btn" data-idx="${idx}">检查</button>
            </div>
            <div class="practice-feedback" id="practice-fb-${idx}"></div>
          `;
          break;

        case 'choose':
          typeLabel = '选择';
          typeClass = 'type-choose';
          interactionHTML = `
            <div class="practice-options" id="practice-options-${idx}">
              ${p.options.map((opt, oi) => `
                <button class="practice-option" data-correct="${opt === p.answer}" data-idx="${idx}">${opt}</button>
              `).join('')}
            </div>
            <div class="practice-feedback" id="practice-fb-${idx}"></div>
          `;
          break;

        case 'speak':
          typeLabel = '口语';
          typeClass = 'type-speak';
          interactionHTML = `
            <div class="practice-input-group">
              <button class="practice-check-btn" data-idx="${idx}" onclick="void(0)">🔊 听示范</button>
            </div>
            <div class="practice-feedback show correct" id="practice-fb-${idx}">
              参考答案: ${p.answer}
            </div>
          `;
          break;
      }

      item.innerHTML = `
        <span class="practice-type ${typeClass}">${typeLabel}</span>
        <div class="practice-question">${p.question}</div>
        ${interactionHTML}
      `;

      list.appendChild(item);
    });

    // Bind check buttons
    list.querySelectorAll('.practice-check-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.idx;
        const p = lesson.practice[idx];

        if (p.type === 'speak') {
          speak(p.answer);
          return;
        }

        const input = $(`#practice-input-${idx}`);
        const fb = $(`#practice-fb-${idx}`);

        if (!input) return;

        const userAnswer = input.value.trim();
        const correct = userAnswer === p.answer ||
          userAnswer.replace(/\s/g, '') === p.answer.replace(/\s/g, '');

        fb.classList.add('show');
        if (correct) {
          fb.className = 'practice-feedback show correct';
          fb.textContent = '✓ 正确！';
        } else {
          fb.className = 'practice-feedback show wrong';
          fb.textContent = `✗ 正确答案: ${p.answer}`;
        }
      });
    });

    // Bind option buttons
    list.querySelectorAll('.practice-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.idx;
        const fb = $(`#practice-fb-${idx}`);
        const options = $$(`#practice-options-${idx} .practice-option`);

        // Disable all options
        options.forEach(o => o.style.pointerEvents = 'none');

        if (btn.dataset.correct === 'true') {
          btn.classList.add('correct');
          fb.className = 'practice-feedback show correct';
          fb.textContent = '✓ 正确！';
        } else {
          btn.classList.add('wrong');
          // Show correct answer
          options.forEach(o => {
            if (o.dataset.correct === 'true') o.classList.add('correct');
          });
          fb.className = 'practice-feedback show wrong';
          fb.textContent = '✗ 再想想！正确答案已标绿';
        }
      });
    });

    // Enter key to check
    list.querySelectorAll('.practice-input').forEach(input => {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const btn = input.parentElement.querySelector('.practice-check-btn');
          if (btn) btn.click();
        }
      });
    });
  }

  // ---------- Listening Training ----------
  function renderListening(lesson) {
    const section = $('#section-listening');
    const phrasesEl = $('#listening-phrases');
    const quizEl = $('#listening-quiz');

    const listeningData = getListeningData()[lesson.day] || null;

    if (!listeningData) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';

    // Speed controls
    section.querySelectorAll('.speed-btn').forEach(btn => {
      btn.classList.toggle('active', parseFloat(btn.dataset.speed) === state.listeningSpeed);
      btn.onclick = () => {
        state.listeningSpeed = parseFloat(btn.dataset.speed);
        section.querySelectorAll('.speed-btn').forEach(b => {
          b.classList.toggle('active', parseFloat(b.dataset.speed) === state.listeningSpeed);
        });
      };
    });

    // Render phrases
    phrasesEl.innerHTML = '';
    if (listeningData.phrases && listeningData.phrases.length) {
      listeningData.phrases.forEach((phrase, i) => {
        // Handle both string and object formats
        const text = typeof phrase === 'string' ? phrase : (phrase.jp || phrase.en || '');
        const cn = typeof phrase === 'object' ? (phrase.cn || '') : '';
        const context = typeof phrase === 'object' ? (phrase.context || '') : '';
        const tip = typeof phrase === 'object' ? (phrase.tip || '') : '';

        const card = document.createElement('div');
        card.className = 'listening-phrase-card';
        card.innerHTML = `
          <button class="listening-play-btn" data-text="${escapeAttr(text)}" aria-label="播放">▶</button>
          <div class="listening-phrase-content">
            <div class="listening-phrase-jp">${text}</div>
            ${cn ? `<div class="listening-phrase-cn">${cn}</div>` : ''}
            <div class="listening-phrase-meta">
              ${context ? `<span class="listening-context">📍 ${context}</span>` : ''}
              ${tip ? `<span class="listening-tip">💡 ${tip}</span>` : ''}
            </div>
          </div>
        `;

        const playBtn = card.querySelector('.listening-play-btn');
        playBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          playBtn.classList.add('playing');
          // 传入听力模块独立控制的语速，语言由 speak 函数内部根据 state.lang 自动判断
          speak(phrase.jp, null, state.listeningSpeed).then(() => {
            playBtn.classList.remove('playing');
          });
        });

        phrasesEl.appendChild(card);
      });
    }

    // Render quiz
    quizEl.innerHTML = '';
    if (listeningData.quiz && listeningData.quiz.length) {
      listeningData.quiz.forEach((q, idx) => {
        const item = document.createElement('div');
        item.className = 'lq-item';

        let typeBadge = '';
        let typeClass = '';
        let contentHTML = '';

        const targetLangName = state.lang === 'en' ? '英语' : '日语';
        const speakerName = state.lang === 'en' ? '老外' : '日本人';

        switch (q.type) {
          case 'listen-choose':
            typeBadge = '🎧 听力选择';
            typeClass = 'lq-type-listen';
            contentHTML = `
              <div class="lq-audio-row">
                <button class="lq-play" data-text="${escapeAttr(q.audio)}" aria-label="播放音频">▶</button>
                <span class="lq-prompt">点击播放，听完后选择正确答案</span>
              </div>
              <div class="lq-question">${q.question}</div>
              <div class="lq-options" id="lq-opts-${idx}">
                ${q.options.map(opt => `<button class="lq-option" data-answer="${escapeAttr(q.answer)}" data-value="${escapeAttr(opt)}">${opt}</button>`).join('')}
              </div>
              <div class="lq-feedback" id="lq-fb-${idx}"></div>
            `;
            break;

          case 'situational':
            typeBadge = '💬 场景应答';
            typeClass = 'lq-type-situational';
            contentHTML = `
              <div class="lq-audio-row">
                <button class="lq-play" data-text="${escapeAttr(q.audio)}" aria-label="播放音频">▶</button>
                <span class="lq-prompt">听${speakerName}说的话，然后选择你的回应</span>
              </div>
              <div class="lq-question">${q.question}</div>
              <div class="lq-options" id="lq-opts-${idx}">
                ${q.options.map(opt => `<button class="lq-option" data-answer="${escapeAttr(q.answer)}" data-value="${escapeAttr(opt)}">${opt}</button>`).join('')}
              </div>
              <div class="lq-feedback" id="lq-fb-${idx}"></div>
            `;
            break;

          case 'dictation':
            typeBadge = '✍️ 听写训练';
            typeClass = 'lq-type-dictation';
            contentHTML = `
              <div class="lq-audio-row">
                <button class="lq-play" data-text="${escapeAttr(q.audio)}" aria-label="播放音频">▶</button>
                <span class="lq-prompt">听音频，写出你听到的${targetLangName}</span>
              </div>
              ${q.hint ? `<div class="lq-hint">💡 提示：${q.hint}</div>` : ''}
              <div class="lq-dictation-group">
                <input class="lq-dictation-input" type="text" placeholder="输入听到的${targetLangName}..." id="lq-dict-${idx}">
                <button class="lq-check-btn" data-idx="${idx}" data-answer="${escapeAttr(q.answer)}">检查</button>
              </div>
              <div class="lq-feedback" id="lq-fb-${idx}"></div>
            `;
            break;
        }

        item.innerHTML = `
          <span class="lq-type-badge ${typeClass}">${typeBadge}</span>
          ${contentHTML}
        `;

        quizEl.appendChild(item);
      });

      // Bind play buttons
      quizEl.querySelectorAll('.lq-play').forEach(btn => {
        btn.addEventListener('click', () => {
          btn.classList.add('playing');
          speak(btn.dataset.text, null, state.listeningSpeed).then(() => {
            btn.classList.remove('playing');
          });
        });
      });

      // Bind option buttons
      quizEl.querySelectorAll('.lq-option').forEach(btn => {
        btn.addEventListener('click', () => {
          const parent = btn.closest('.lq-options');
          const allOpts = parent.querySelectorAll('.lq-option');
          const fb = btn.closest('.lq-item').querySelector('.lq-feedback');
          const isCorrect = btn.dataset.value === btn.dataset.answer;

          allOpts.forEach(o => o.disabled = true);

          if (isCorrect) {
            btn.classList.add('correct');
            fb.className = 'lq-feedback show correct';
            fb.textContent = '✓ 正确！太棒了！';
          } else {
            btn.classList.add('wrong');
            allOpts.forEach(o => {
              if (o.dataset.value === o.dataset.answer) o.classList.add('correct');
            });
            fb.className = 'lq-feedback show wrong';
            fb.textContent = `✗ 正确答案是：${btn.dataset.answer}`;
          }
        });
      });

      // Bind dictation check buttons
      quizEl.querySelectorAll('.lq-check-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = btn.dataset.idx;
          const answer = btn.dataset.answer;
          const input = $(`#lq-dict-${idx}`);
          const fb = $(`#lq-fb-${idx}`);
          if (!input) return;

          const userVal = input.value.trim();
          // Normalize: remove punctuation for comparison
          const normalize = s => s.replace(/[。、！？\s]/g, '');
          const isCorrect = normalize(userVal) === normalize(answer);

          fb.classList.add('show');
          if (isCorrect) {
            fb.className = 'lq-feedback show correct';
            fb.textContent = '✓ 完全正确！';
          } else {
            fb.className = 'lq-feedback show wrong';
            fb.innerHTML = `✗ 正确答案：<strong>${answer}</strong>`;
          }
        });
      });

      // Enter key for dictation
      quizEl.querySelectorAll('.lq-dictation-input').forEach(input => {
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const btn = input.parentElement.querySelector('.lq-check-btn');
            if (btn) btn.click();
          }
        });
      });
    }
  }

  function renderCulture(lesson) {
    const section = $('#section-culture');
    const content = $('#culture-content');

    if (!lesson.culture) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';
    content.innerHTML = lesson.culture;
  }

  function renderDrama(lesson) {
    const section = $('#section-drama');
    const content = $('#drama-content');

    if (!lesson.drama) {
      section.style.display = 'none';
      return;
    }
    section.style.display = '';

    const d = lesson.drama;
    // Build YouTube search URL from title + scene keyword
    const suffix = state.lang === 'en' ? 'English' : '日本語';
    const searchQuery = encodeURIComponent(`${d.title} ${d.searchKeyword || ''} ${suffix}`);
    const ytSearchUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
    // Direct clip if provided
    const clipUrl = d.clipUrl || null;

    content.innerHTML = `
      <div class="drama-title">${d.title}</div>
      <div class="drama-info">${d.info}</div>
      <div class="drama-note">${d.note}</div>
      <div class="drama-actions">
        ${clipUrl ? `
          <a href="${clipUrl}" target="_blank" rel="noopener" class="drama-btn drama-btn-primary">
            ▶ 观看相关片段
          </a>
        ` : ''}
        ${ytSearchUrl ? `
        <a href="${ytSearchUrl}" target="_blank" rel="noopener" class="drama-btn drama-btn-search">
          🔍 在 YouTube 搜索
        </a>
        ` : ''}
      </div>
      <div class="drama-tip">💡 搜索建议：找带字幕的版本效果最佳</div>
    `;
  }

  function renderCompleteButton(lesson) {
    const btn = $('#btn-complete');
    const progressKey = `${state.lang}-${lesson.day}`;
    const isCompleted = state.completedDays.has(progressKey);

    btn.classList.toggle('completed', isCompleted);
    btn.querySelector('.complete-text').textContent =
      isCompleted ? '已完成 ✓' : '标记为已完成';

    btn.onclick = () => {
      if (state.completedDays.has(progressKey)) {
        state.completedDays.delete(progressKey);
      } else {
        state.completedDays.add(progressKey);
      }
      renderCompleteButton(lesson);
      updateSidebarDay(lesson.day);
      saveProgress();
      updateProgress();
    };

    // Next day button
    const nextBtn = $('#btn-next-day');
    nextBtn.style.display = lesson.day >= 30 ? 'none' : '';
    nextBtn.onclick = () => navigateToDay(lesson.day + 1);
  }

  // ---------- Progress ----------
  function updateProgress() {
    let count = 0;
    for (let i = 1; i <= 30; i++) {
        if (state.completedDays.has(`${state.lang}-${i}`)) count++;
    }
    $('#progress-count').textContent = count;

    const circumference = 2 * Math.PI * 34;
    const offset = circumference - (count / 30) * circumference;
    $('#progress-ring-fill').style.strokeDashoffset = offset;
  }

  function updateSidebarDay(day) {
    const item = $(`.day-item[data-day="${day}"]`);
    if (!item) return;
    const progressKey = `${state.lang}-${day}`;
    item.classList.toggle('completed', state.completedDays.has(progressKey));
  }

  // ---------- Persistence ----------
  function saveProgress() {
    const data = {
      lang: state.lang,
      currentDay: state.currentDay,
      completedDays: Array.from(state.completedDays),
    };
    localStorage.setItem('polyglot-travel-progress', JSON.stringify(data));
  }

  function loadProgress() {
    try {
      // Migrate old data if exists
      const oldRaw = localStorage.getItem('nihongo-travel-progress');
      if (oldRaw) {
        const oldData = JSON.parse(oldRaw);
        if (oldData.completedDays) {
           oldData.completedDays.forEach(d => state.completedDays.add(`ja-${d}`));
        }
        localStorage.removeItem('nihongo-travel-progress');
      }

      const raw = localStorage.getItem('polyglot-travel-progress');
      if (!raw) return;
      const data = JSON.parse(raw);
      if (data.lang && LANG_MAP[data.lang]) state.lang = data.lang;
      if (data.currentDay) state.currentDay = data.currentDay;
      if (data.completedDays) {
        data.completedDays.forEach(d => state.completedDays.add(d));
      }
      
      const selector = $('#lang-select');
      if (selector) selector.value = state.lang;
    } catch (e) {
      console.error(e);
    }
  }

  // ---------- i18n Utils ----------
  function applyLabels() {
    const labels = LANG_MAP[state.lang].labels;
    for (const [id, text] of Object.entries(labels)) {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    }
  }

  function switchLanguage(targetLang) {
    if (state.lang === targetLang) return;
    state.lang = targetLang;
    state.currentDay = 1;
    stopSpeaking();
    saveProgress();
    applyLabels();
    buildSidebar();
    navigateToDay(1);
  }

  // ---------- Sidebar Mobile ----------
  function openSidebar() {
    $('#sidebar').classList.add('open');
    $('#sidebar-overlay').classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    $('#sidebar').classList.remove('open');
    $('#sidebar-overlay').classList.remove('show');
    document.body.style.overflow = '';
  }

  // ---------- Events ----------
  function bindEvents() {
    $('#menu-toggle').addEventListener('click', openSidebar);
    $('#sidebar-close').addEventListener('click', closeSidebar);
    $('#sidebar-overlay').addEventListener('click', closeSidebar);

    $('#lang-select').addEventListener('change', (e) => {
      switchLanguage(e.target.value);
    });

    $('#btn-prev').addEventListener('click', () => {
      if (state.currentDay > 1) navigateToDay(state.currentDay - 1);
    });

    $('#btn-next').addEventListener('click', () => {
      if (state.currentDay < 30) navigateToDay(state.currentDay + 1);
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'ArrowLeft' && state.currentDay > 1) navigateToDay(state.currentDay - 1);
      if (e.key === 'ArrowRight' && state.currentDay < 30) navigateToDay(state.currentDay + 1);
    });

    // Listen for resize and reset overlay
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) {
        closeSidebar();
      }
    });
  }

  // ---------- Utils ----------
  function escapeAttr(str) {
    if (!str) return '';
    return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // ---------- Start ----------
  document.addEventListener('DOMContentLoaded', init);
})();
