/**
 * EOS - Multiple Choices (Practice Mode Simulator)
 * Mô phỏng giao diện chuẩn NEW EOS Ver.2 (chế độ ôn tập chấm ngay)
 */
(function () {
  'use strict';

  const FONT_MAP = {
    default: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    arial: "Arial, Helvetica, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    mono: "'Cascadia Mono', Consolas, 'Courier New', monospace"
  };

  function arraysEqualSorted(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const sa = [...a].sort();
    const sb = [...b].sort();
    return sa.every((v, idx) => v === sb[idx]);
  }

  function shuffleArray(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatClockHMS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return [hrs, mins, secs].map(n => String(n).padStart(2, '0')).join(':');
  }

  function formatTimeOfDay(date = new Date()) {
    return [date.getHours(), date.getMinutes(), date.getSeconds()]
      .map(n => String(n).padStart(2, '0'))
      .join(':');
  }

  function appendFormattedInline(parent, text) {
    const tokenRe = /(\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`)/g;
    let lastIdx = 0;
    let match;
    while ((match = tokenRe.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      if (match[2] && match[3]) {
        const a = document.createElement('a');
        a.href = match[3];
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'eos-exp-link';
        appendFormattedInline(a, match[2]);
        parent.appendChild(a);
      } else if (match[4]) {
        const strong = document.createElement('strong');
        strong.textContent = match[4];
        parent.appendChild(strong);
      } else if (match[5]) {
        const em = document.createElement('em');
        em.textContent = match[5];
        parent.appendChild(em);
      } else if (match[6]) {
        const code = document.createElement('code');
        code.className = 'eos-exp-code';
        code.textContent = match[6];
        parent.appendChild(code);
      }
      lastIdx = tokenRe.lastIndex;
    }
    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function renderRichExplanation(container, rawText, headingText = 'Giải thích & Chứng minh:') {
    if (!container) return;
    container.innerHTML = '';
    if (!rawText) {
      container.style.display = 'none';
      return;
    }

    const heading = document.createElement('div');
    heading.className = 'eos-exp-heading';
    heading.textContent = headingText;
    container.appendChild(heading);

    const lines = String(rawText).split('\n').map(l => l.trim()).filter(Boolean);
    lines.forEach((line) => {
      const p = document.createElement('p');
      p.className = 'eos-exp-para';
      appendFormattedInline(p, line);
      container.appendChild(p);
    });
    container.style.display = 'block';
  }

  function setupLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }

  const store = {
    subKey(subId, name) {
      return `eos_${subId}_${name}`;
    },
    getJSON(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    setJSON(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) {}
    },
    getPracticeAnswers(subId) {
      return this.getJSON(this.subKey(subId, 'practice_answers'), {});
    },
    savePracticeAnswer(subId, qId, selected, isCorrect) {
      const answers = this.getPracticeAnswers(subId);
      answers[qId] = { selected: [...selected], isCorrect, timestamp: Date.now() };
      this.setJSON(this.subKey(subId, 'practice_answers'), answers);
      if (isCorrect) this.removeMistake(subId, qId);
      else this.addMistake(subId, qId);
    },
    removePracticeAnswer(subId, qId) {
      const answers = this.getPracticeAnswers(subId);
      delete answers[qId];
      this.setJSON(this.subKey(subId, 'practice_answers'), answers);
    },
    clearPracticeAnswers(subId) {
      localStorage.removeItem(this.subKey(subId, 'practice_answers'));
      localStorage.removeItem(this.subKey(subId, 'last_state'));
    },
    getBookmarks(subId) {
      return this.getJSON(this.subKey(subId, 'bookmarks'), []);
    },
    toggleBookmark(subId, qId) {
      let list = this.getBookmarks(subId);
      const exists = list.includes(qId);
      list = exists ? list.filter(x => x !== qId) : [...list, qId];
      this.setJSON(this.subKey(subId, 'bookmarks'), list);
      return !exists;
    },
    clearBookmarks(subId) {
      localStorage.removeItem(this.subKey(subId, 'bookmarks'));
    },
    getMistakes(subId) {
      return this.getJSON(this.subKey(subId, 'mistakes'), []);
    },
    addMistake(subId, qId) {
      const list = this.getMistakes(subId);
      if (!list.includes(qId)) {
        list.push(qId);
        this.setJSON(this.subKey(subId, 'mistakes'), list);
      }
    },
    removeMistake(subId, qId) {
      const list = this.getMistakes(subId).filter(x => x !== qId);
      this.setJSON(this.subKey(subId, 'mistakes'), list);
    },
    clearMistakes(subId) {
      localStorage.removeItem(this.subKey(subId, 'mistakes'));
    },
    getLastState(subId) {
      return this.getJSON(this.subKey(subId, 'last_state'), null);
    },
    saveLastState(subId, filter, questionId, order = null) {
      this.setJSON(this.subKey(subId, 'last_state'), {
        filter: filter || 'all',
        questionId: questionId ?? null,
        order: Array.isArray(order) ? order : null
      });
    },
    getDisplayPrefs() {
      return this.getJSON('eos_display_prefs', {
        docSize: 16,
        uiSize: 14,
        font: 'default',
        zoom: 1,
        autoNext: true,
        shuffleQuestions: false,
        shuffleOptions: false
      });
    },
    saveDisplayPrefs(prefs) {
      this.setJSON('eos_display_prefs', prefs);
    }
  };

  const eosApp = {
    subjects: [],
    currentSubject: null,
    currentSubjectId: 'ite302c',
    rawQuestions: [],

    filter: 'all',
    questions: [],
    index: 0,
    pending: [],
    elapsedSec: 0,
    autoNextTimer: null,
    resultFilter: 'all',
    optionOrderCache: {},

    displayPrefs: {
      docSize: 16,
      uiSize: 14,
      font: 'default',
      zoom: 1,
      autoNext: true,
      shuffleQuestions: false,
      shuffleOptions: false
    },

    timerHandle: null,

    init() {
      setupLightDismissFallback();
      this.subjects = window.SUBJECTS_REGISTRY ? window.SUBJECTS_REGISTRY.getAll() : [];
      if (!this.subjects.length) return;

      this.displayPrefs = store.getDisplayPrefs();
      this.applyDisplayPrefs();

      const savedSubId = localStorage.getItem('eos_current_subject');
      const initialSub = this.subjects.find(s => s.id === savedSubId) ||
        this.subjects.find(s => s.id === 'ite302c') ||
        this.subjects[0];

      this.populateSubjectSelect(initialSub.id);
      this.bindEvents();
      this.selectSubject(initialSub.id);
      this.startTicker();
    },

    populateSubjectSelect(selectedId) {
      const sel = document.getElementById('subjectSelect');
      if (!sel) return;
      sel.innerHTML = '';
      this.subjects.forEach((sub) => {
        const opt = document.createElement('option');
        opt.value = sub.id;
        opt.textContent = `${sub.name} (${sub.questions.length} câu)`;
        opt.selected = sub.id === selectedId;
        sel.appendChild(opt);
      });
    },

    selectSubject(subId) {
      const sub = this.subjects.find(s => s.id === subId) || this.subjects[0];
      if (!sub) return;

      this.cancelAutoNext();
      this.currentSubject = sub;
      this.currentSubjectId = sub.id;
      this.rawQuestions = sub.questions || [];
      localStorage.setItem('eos_current_subject', sub.id);

      const totalEl = document.getElementById('headerTotalQuestions');
      if (totalEl) totalEl.textContent = String(this.rawQuestions.length);

      const jumpInput = document.getElementById('jumpQuestionInput');
      if (jumpInput) {
        jumpInput.value = '';
        jumpInput.max = String(this.rawQuestions.length);
      }

      document.title = `EOS - ${sub.shortName}`;

      this.elapsedSec = 0;
      this.pending = [];
      this.optionOrderCache = {};
      this.hideResultView();
      this.setSaveStatus('No changes yet');

      const lastState = store.getLastState(sub.id);
      const restoredFilter = (lastState && ['all', 'unanswered', 'mistakes', 'saved'].includes(lastState.filter))
        ? lastState.filter
        : 'all';
      const filterSelect = document.getElementById('practiceFilterSelect');
      if (filterSelect) filterSelect.value = restoredFilter;

      this.applyFilter(
        restoredFilter,
        lastState ? lastState.questionId : null,
        lastState ? lastState.order : null
      );
      this.updateTimerDisplay();
    },

    // =========================================================================
    // DISPLAY PREFERENCES (SIZE / UI / FONT / ZOOM)
    // =========================================================================
    applyDisplayPrefs() {
      const root = document.documentElement;
      root.style.setProperty('--eos-doc-size', `${this.displayPrefs.docSize}px`);
      root.style.setProperty('--eos-ui-size', `${this.displayPrefs.uiSize}px`);
      root.style.setProperty('--eos-font-family', FONT_MAP[this.displayPrefs.font] || FONT_MAP.default);
      root.style.setProperty('--eos-doc-zoom', String(this.displayPrefs.zoom));

      const sizeVal = document.getElementById('sizeValue');
      const uiVal = document.getElementById('uiValue');
      const fontSel = document.getElementById('fontSelect');
      const zoomPct = document.getElementById('zoomPctLabel');
      const autoNextChk = document.getElementById('autoNextToggle');
      const shuffleQChk = document.getElementById('shuffleQuestionsToggle');
      const shuffleOptChk = document.getElementById('shuffleOptionsToggle');

      if (sizeVal) sizeVal.textContent = String(this.displayPrefs.docSize);
      if (uiVal) uiVal.textContent = String(this.displayPrefs.uiSize);
      if (fontSel) fontSel.value = this.displayPrefs.font;
      if (zoomPct) zoomPct.textContent = `${Math.round(this.displayPrefs.zoom * 100)}%`;
      if (autoNextChk) autoNextChk.checked = Boolean(this.displayPrefs.autoNext);
      if (shuffleQChk) shuffleQChk.checked = Boolean(this.displayPrefs.shuffleQuestions);
      if (shuffleOptChk) shuffleOptChk.checked = Boolean(this.displayPrefs.shuffleOptions);
    },

    updateDisplayPref(key, value) {
      this.displayPrefs[key] = value;
      store.saveDisplayPrefs(this.displayPrefs);
      this.applyDisplayPrefs();
    },

    // =========================================================================
    // TIMER & SAVE STATUS
    // =========================================================================
    startTicker() {
      if (this.timerHandle) clearInterval(this.timerHandle);
      this.timerHandle = setInterval(() => {
        const resView = document.getElementById('eosResultView');
        if (resView && resView.style.display !== 'none') return;
        this.elapsedSec++;
        this.updateTimerDisplay();
      }, 1000);
      this.updateTimerDisplay();
    },

    updateTimerDisplay() {
      const digits = document.getElementById('timerDigits');
      if (digits) digits.textContent = formatClockHMS(this.elapsedSec);
    },

    setSaveStatus(label) {
      const hEl = document.getElementById('headerSaveStatus');
      const fEl = document.getElementById('footerSaveStatus');
      [hEl, fEl].forEach((el) => {
        if (!el) return;
        el.textContent = label;
        el.classList.toggle('is-saved', label.startsWith('Saved') || label === 'Submitted.');
      });
    },

    markSavedNow() {
      this.setSaveStatus(`Saved ${formatTimeOfDay()}`);
    },

    // =========================================================================
    // FILTERING & AUTO-ADVANCE
    // =========================================================================
    applyFilter(filterName, restoreQId = null, savedOrder = null) {
      this.cancelAutoNext();
      this.filter = filterName;

      const answers = store.getPracticeAnswers(this.currentSubjectId);
      const mistakes = store.getMistakes(this.currentSubjectId);
      const bookmarks = store.getBookmarks(this.currentSubjectId);

      let list = [...this.rawQuestions];
      if (filterName === 'unanswered') {
        list = list.filter(q => !answers[q.id]);
      } else if (filterName === 'mistakes') {
        list = list.filter(q => mistakes.includes(q.id));
      } else if (filterName === 'saved') {
        list = list.filter(q => bookmarks.includes(q.id));
      }

      if (restoreQId !== null && list.length === 0 && filterName !== 'all') {
        const sel = document.getElementById('practiceFilterSelect');
        if (sel) sel.value = 'all';
        this.applyFilter('all', restoreQId, savedOrder);
        return;
      }

      if (this.displayPrefs.shuffleQuestions && list.length > 1) {
        if (Array.isArray(savedOrder) && savedOrder.length > 0) {
          const rankMap = new Map(savedOrder.map((id, i) => [id, i]));
          const inOrder = [];
          const extras = [];
          list.forEach((q) => {
            if (rankMap.has(q.id)) inOrder.push(q);
            else extras.push(q);
          });
          inOrder.sort((a, b) => rankMap.get(a.id) - rankMap.get(b.id));
          list = [...inOrder, ...(extras.length > 1 ? shuffleArray(extras) : extras)];
        } else {
          list = shuffleArray(list);
        }
      }

      this.questions = list;
      if (restoreQId !== null) {
        const foundIdx = list.findIndex(q => q.id === restoreQId);
        this.index = foundIdx >= 0 ? foundIdx : 0;
      } else {
        this.index = 0;
      }

      this.renderCurrentQuestion();
      this.updateTopStats();
    },

    getDisplayOptions(q) {
      if (!q || !q.options) return [];
      if (!this.displayPrefs.shuffleOptions) {
        return q.options.map((opt) => ({
          displayLetter: opt.letter,
          rawLetter: opt.letter,
          text: opt.text
        }));
      }

      let order = this.optionOrderCache[q.id];
      if (!Array.isArray(order) || order.length !== q.options.length) {
        order = shuffleArray(q.options.map(o => o.letter));
        this.optionOrderCache[q.id] = order;
      }
      const byLetter = new Map(q.options.map(o => [o.letter, o]));
      return order.map((rawLetter, idx) => {
        const orig = byLetter.get(rawLetter);
        return {
          displayLetter: String.fromCharCode(65 + idx),
          rawLetter,
          text: orig ? orig.text : ''
        };
      });
    },

    cancelAutoNext() {
      if (this.autoNextTimer) {
        clearTimeout(this.autoNextTimer);
        this.autoNextTimer = null;
      }
    },

    scheduleAutoNext(answeredQId, isCorrect) {
      this.cancelAutoNext();
      if (!this.displayPrefs.autoNext) return;
      if (this.index >= this.questions.length - 1) return;

      const delay = isCorrect ? 1500 : 3000;
      this.autoNextTimer = setTimeout(() => {
        this.autoNextTimer = null;
        if (document.querySelector('dialog[open]')) return;
        const resultView = document.getElementById('eosResultView');
        if (resultView && resultView.style.display !== 'none') return;
        const curQ = this.questions[this.index];
        if (!curQ || curQ.id !== answeredQId) return;
        if (this.index < this.questions.length - 1) {
          this.index++;
          this.renderCurrentQuestion();
        }
      }, delay);
    },

    // =========================================================================
    // QUESTION RENDERING (FLAT EOS LEFT CHECKBOXES + RIGHT DOCUMENT SHEET)
    // =========================================================================
    renderCurrentQuestion() {
      this.cancelAutoNext();
      const q = this.questions[this.index];

      const counterEl = document.getElementById('questionCounter');
      const starBtn = document.getElementById('bookmarkBtn');
      const checkboxesEl = document.getElementById('answerCheckboxes');
      const qTextEl = document.getElementById('sheetQuestionText');
      const optsEl = document.getElementById('sheetOptionsList');
      const prevBtn = document.getElementById('prevQuestionBtn');
      const nextBtn = document.getElementById('nextQuestionBtn');
      const checkBtn = document.getElementById('checkMultiBtn');
      const feedbackBox = document.getElementById('practiceFeedbackBox');
      const expBox = document.getElementById('sheetExplanationBox');
      const miniActions = document.getElementById('practiceMiniActions');

      if (!q) {
        if (counterEl) counterEl.textContent = 'Question 0/0';
        if (qTextEl) qTextEl.textContent = 'Không có câu hỏi nào trong bộ lọc hiện tại. Hãy chọn Lọc: Tất cả.';
        if (optsEl) optsEl.innerHTML = '';
        if (checkboxesEl) checkboxesEl.innerHTML = '';
        if (feedbackBox) feedbackBox.style.display = 'none';
        if (expBox) expBox.style.display = 'none';
        if (checkBtn) checkBtn.style.display = 'none';
        if (miniActions) miniActions.style.display = 'none';
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
        return;
      }

      if (miniActions) miniActions.style.display = 'flex';
      const persistedOrder = this.displayPrefs.shuffleQuestions ? this.questions.map(item => item.id) : null;
      store.saveLastState(this.currentSubjectId, this.filter, q.id, persistedOrder);

      const isMulti = q.correct.length > 1;
      if (counterEl) counterEl.textContent = `Question ${this.index + 1}/${this.questions.length}`;
      if (qTextEl) qTextEl.textContent = `${q.id}. ${q.question}`;

      if (prevBtn) prevBtn.disabled = this.index <= 0;
      if (nextBtn) nextBtn.disabled = this.index >= this.questions.length - 1;

      const isStarred = store.getBookmarks(this.currentSubjectId).includes(q.id);
      if (starBtn) starBtn.classList.toggle('is-starred', isStarred);

      const allAns = store.getPracticeAnswers(this.currentSubjectId);
      const graded = allAns[q.id] || null;
      const selectedLetters = graded ? (graded.selected || []) : [...this.pending];
      if (graded) this.pending = [];

      const displayOptions = this.getDisplayOptions(q);

      if (checkboxesEl) checkboxesEl.innerHTML = '';
      if (optsEl) optsEl.innerHTML = '';

      displayOptions.forEach((slot) => {
        const isSelected = selectedLetters.includes(slot.rawLetter);
        const isCorrectOpt = q.correct.includes(slot.rawLetter);

        let statusClass = '';
        let badgeText = '';
        if (graded) {
          if (isCorrectOpt) {
            statusClass = 'is-correct';
            badgeText = '✓';
          } else if (isSelected) {
            statusClass = 'is-wrong';
            badgeText = '✕';
          }
        } else if (isSelected) {
          statusClass = 'is-selected';
        }

        // Plain left checkbox row: [ ] A
        if (checkboxesEl) {
          const row = document.createElement('label');
          row.className = `eos-answer-row ${statusClass}`.trim();

          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.value = slot.rawLetter;
          cb.checked = isSelected;
          cb.disabled = Boolean(graded);
          cb.addEventListener('change', () => this.handleOptionToggle(slot.rawLetter));

          const letSpan = document.createElement('span');
          letSpan.className = 'eos-answer-letter';
          letSpan.textContent = slot.displayLetter;

          row.appendChild(cb);
          row.appendChild(letSpan);

          if (badgeText) {
            const b = document.createElement('span');
            b.className = 'eos-answer-badge';
            b.textContent = badgeText;
            row.appendChild(b);
          }

          checkboxesEl.appendChild(row);
        }

        // Clean plain option row in right document pane
        if (optsEl) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `eos-sheet-opt ${statusClass}`.trim();
          btn.disabled = Boolean(graded);
          btn.addEventListener('click', () => this.handleOptionToggle(slot.rawLetter));

          const lSpan = document.createElement('span');
          lSpan.className = 'eos-sheet-opt-letter';
          lSpan.textContent = `${slot.displayLetter}.`;

          const tSpan = document.createElement('span');
          tSpan.className = 'eos-sheet-opt-text';
          tSpan.textContent = slot.text;

          btn.appendChild(lSpan);
          btn.appendChild(tSpan);
          optsEl.appendChild(btn);
        }
      });

      if (checkBtn) {
        const showCheck = isMulti && !graded;
        checkBtn.style.display = showCheck ? 'inline-flex' : 'none';
        checkBtn.disabled = selectedLetters.length === 0;
      }

      if (feedbackBox) {
        if (graded) {
          feedbackBox.style.display = 'block';
          feedbackBox.className = `eos-feedback-line ${graded.isCorrect ? 'is-correct' : 'is-wrong'}`;
          const correctDisplayStr = displayOptions
            .filter(s => q.correct.includes(s.rawLetter))
            .map(s => s.displayLetter)
            .join(', ');
          feedbackBox.textContent = graded.isCorrect
            ? `✓ Chính xác (${correctDisplayStr})`
            : `✕ Sai — Đáp án đúng: ${correctDisplayStr}`;
        } else {
          feedbackBox.style.display = 'none';
        }
      }

      if (expBox) {
        if (graded && q.explanation) {
          renderRichExplanation(expBox, q.explanation);
        } else {
          expBox.style.display = 'none';
          expBox.innerHTML = '';
        }
      }

      this.updateTopStats();
    },

    handleOptionToggle(letter) {
      const q = this.questions[this.index];
      if (!q) return;

      const existing = store.getPracticeAnswers(this.currentSubjectId)[q.id];
      if (existing) return;

      const isMulti = q.correct.length > 1;
      if (!isMulti) {
        const isExact = arraysEqualSorted([letter], q.correct);
        store.savePracticeAnswer(this.currentSubjectId, q.id, [letter], isExact);
        this.pending = [];
        this.markSavedNow();
        this.renderCurrentQuestion();
        this.scheduleAutoNext(q.id, isExact);
      } else {
        const idx = this.pending.indexOf(letter);
        if (idx >= 0) this.pending.splice(idx, 1);
        else this.pending.push(letter);
        this.renderCurrentQuestion();
      }
    },

    confirmMultiAnswer() {
      const q = this.questions[this.index];
      if (!q || !this.pending.length) return;

      const selected = [...this.pending];
      const isExact = arraysEqualSorted(selected, q.correct);
      store.savePracticeAnswer(this.currentSubjectId, q.id, selected, isExact);
      this.pending = [];
      this.markSavedNow();
      this.renderCurrentQuestion();
      this.scheduleAutoNext(q.id, isExact);
    },

    retryCurrentQuestion() {
      const q = this.questions[this.index];
      if (!q) return;
      this.cancelAutoNext();
      store.removePracticeAnswer(this.currentSubjectId, q.id);
      this.pending = [];
      this.renderCurrentQuestion();
    },

    peekAnswer() {
      const q = this.questions[this.index];
      if (!q) return;
      this.cancelAutoNext();
      const existing = store.getPracticeAnswers(this.currentSubjectId)[q.id];
      if (!existing) {
        const displayOptions = this.getDisplayOptions(q);
        const correctDisplayStr = displayOptions
          .filter(s => q.correct.includes(s.rawLetter))
          .map(s => s.displayLetter)
          .join(', ');
        const feedbackBox = document.getElementById('practiceFeedbackBox');
        if (feedbackBox) {
          feedbackBox.style.display = 'block';
          feedbackBox.className = 'eos-feedback-line is-correct';
          feedbackBox.textContent = `Đáp án đúng: ${correctDisplayStr}`;
        }
        const optsEl = document.getElementById('sheetOptionsList');
        if (optsEl) {
          Array.from(optsEl.children).forEach((btn, idx) => {
            const slot = displayOptions[idx];
            if (slot && q.correct.includes(slot.rawLetter)) {
              btn.classList.add('is-correct');
            }
          });
        }
        const expBox = document.getElementById('sheetExplanationBox');
        if (expBox && q.explanation) {
          renderRichExplanation(expBox, q.explanation);
        }
      }
    },

    updateTopStats() {
      const answers = store.getPracticeAnswers(this.currentSubjectId);
      const total = this.rawQuestions.length;
      let answered = 0;
      let correct = 0;
      let wrong = 0;

      this.rawQuestions.forEach((q) => {
        const rec = answers[q.id];
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
          else wrong++;
        }
      });

      const answeredEl = document.getElementById('statAnswered');
      const correctEl = document.getElementById('statCorrect');
      const wrongEl = document.getElementById('statWrong');
      const gridBadge = document.getElementById('gridProgressBadge');

      if (answeredEl) answeredEl.textContent = `${answered}/${total}`;
      if (correctEl) correctEl.textContent = String(correct);
      if (wrongEl) wrongEl.textContent = String(wrong);
      if (gridBadge) gridBadge.textContent = `${answered}/${total}`;
    },

    // =========================================================================
    // FINISH / SUMMARY REVIEW FLOW
    // =========================================================================
    openFinishDialog() {
      const dlg = document.getElementById('finishExamDialog');
      const blankMsg = document.getElementById('finishBlankMessage');
      const confirmChk = document.getElementById('finishConfirmCheckbox');
      const confirmBtn = document.getElementById('finishConfirmBtn');
      if (!dlg) return;

      const answers = store.getPracticeAnswers(this.currentSubjectId);
      const total = this.rawQuestions.length;
      const answered = this.rawQuestions.filter(q => Boolean(answers[q.id])).length;
      const blank = Math.max(0, total - answered);

      if (blankMsg) {
        blankMsg.textContent = blank === 0
          ? `All ${total} questions have been answered.`
          : `${blank} question(s) are still blank.`;
        blankMsg.classList.toggle('is-complete', blank === 0);
      }

      if (confirmChk) confirmChk.checked = false;
      if (confirmBtn) confirmBtn.disabled = true;
      dlg.showModal();
    },

    showResultView() {
      this.cancelAutoNext();
      const dlg = document.getElementById('finishExamDialog');
      if (dlg && dlg.open) dlg.close();

      const ws = document.getElementById('eosWorkspace');
      const resView = document.getElementById('eosResultView');
      const finishBtn = document.getElementById('finishSubmitBtn');
      if (!resView) return;

      if (ws) ws.style.display = 'none';
      resView.style.display = 'flex';
      if (finishBtn) finishBtn.disabled = true;
      this.setSaveStatus('Submitted.');

      const items = this.buildReviewItems();
      const total = items.length;
      const correctCount = items.filter(x => x.status === 'correct').length;
      const wrongCount = items.filter(x => x.status === 'wrong').length;
      const blankCount = items.filter(x => x.status === 'blank').length;
      const accPct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
      const score10 = total > 0 ? ((correctCount / total) * 10).toFixed(1) : '0.0';

      const s10El = document.getElementById('resultScore10');
      const fracEl = document.getElementById('resultCorrectFrac');
      const pctEl = document.getElementById('resultAccuracyPct');
      const durEl = document.getElementById('resultDuration');
      if (s10El) s10El.textContent = score10;
      if (fracEl) fracEl.textContent = `${correctCount} / ${total}`;
      if (pctEl) pctEl.textContent = `${accPct}%`;
      if (durEl) durEl.textContent = formatClockHMS(this.elapsedSec);

      const cAll = document.getElementById('resCountAll');
      const cWrong = document.getElementById('resCountWrong');
      const cCorrect = document.getElementById('resCountCorrect');
      const cBlank = document.getElementById('resCountBlank');
      if (cAll) cAll.textContent = String(total);
      if (cWrong) cWrong.textContent = String(wrongCount);
      if (cCorrect) cCorrect.textContent = String(correctCount);
      if (cBlank) cBlank.textContent = String(blankCount);

      this.resultFilter = 'all';
      document.querySelectorAll('.eos-filter-chip').forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.resFilter === 'all');
      });
      this.renderResultReviewList(items);
    },

    hideResultView() {
      const ws = document.getElementById('eosWorkspace');
      const resView = document.getElementById('eosResultView');
      const finishBtn = document.getElementById('finishSubmitBtn');
      if (resView) resView.style.display = 'none';
      if (ws) ws.style.display = 'grid';
      if (finishBtn) finishBtn.disabled = false;
    },

    buildReviewItems() {
      const answers = store.getPracticeAnswers(this.currentSubjectId);
      return this.rawQuestions.map((q) => {
        const rec = answers[q.id];
        const selected = rec ? (rec.selected || []) : [];
        let status = 'blank';
        if (rec) status = rec.isCorrect ? 'correct' : 'wrong';
        return { q, selected, status };
      });
    },

    renderResultReviewList(items) {
      const listEl = document.getElementById('resultReviewList');
      if (!listEl) return;

      const filtered = this.resultFilter === 'all'
        ? items
        : items.filter(it => it.status === this.resultFilter);

      listEl.innerHTML = '';
      if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'eos-review-card';
        empty.textContent = 'Không có câu hỏi nào trong nhóm lọc này.';
        listEl.appendChild(empty);
        return;
      }

      const frag = document.createDocumentFragment();
      filtered.forEach((it) => {
        const card = document.createElement('div');
        card.className = `eos-review-card is-${it.status}`;

        const head = document.createElement('div');
        head.className = 'eos-review-card-head';

        const leftTitle = document.createElement('strong');
        leftTitle.textContent = `Question ${it.q.id}`;

        const badge = document.createElement('span');
        badge.className = `eos-review-badge is-${it.status}`;
        badge.textContent = it.status === 'correct'
          ? 'Đúng ✓'
          : (it.status === 'wrong' ? `Sai ✕ (Bạn chọn: ${it.selected.join(', ')})` : 'Chưa làm');

        head.appendChild(leftTitle);
        head.appendChild(badge);

        const qDiv = document.createElement('div');
        qDiv.className = 'eos-review-q';
        qDiv.textContent = it.q.question;

        const optsDiv = document.createElement('div');
        optsDiv.className = 'eos-review-opts';
        it.q.options.forEach((opt) => {
          const isCorr = it.q.correct.includes(opt.letter);
          const isUser = it.selected.includes(opt.letter);
          const row = document.createElement('div');
          row.className = 'eos-review-opt';
          if (isCorr) row.classList.add('is-correct');
          else if (isUser) row.classList.add('is-user-wrong');

          const suffix = isCorr && isUser
            ? '  [✓ Bạn chọn đúng]'
            : (isCorr ? '  [✓ Đáp án đúng]' : (isUser ? '  [✕ Bạn đã chọn]' : ''));
          row.textContent = `${opt.letter}. ${opt.text}${suffix}`;
          optsDiv.appendChild(row);
        });

        card.appendChild(head);
        card.appendChild(qDiv);
        card.appendChild(optsDiv);
        if (it.q.explanation) {
          const revExp = document.createElement('div');
          revExp.className = 'eos-review-explanation';
          renderRichExplanation(revExp, it.q.explanation, 'Giải thích:');
          card.appendChild(revExp);
        }
        frag.appendChild(card);
      });
      listEl.appendChild(frag);
    },

    // =========================================================================
    // QUESTION GRID MODAL
    // =========================================================================
    openQuestionGrid() {
      const dlg = document.getElementById('questionGridDialog');
      const titleEl = document.getElementById('gridDialogTitle');
      const container = document.getElementById('questionGridContainer');
      if (!dlg || !container) return;

      if (titleEl) titleEl.textContent = `Bảng câu hỏi (${this.questions.length} câu)`;

      container.innerHTML = '';
      const frag = document.createDocumentFragment();
      const answers = store.getPracticeAnswers(this.currentSubjectId);
      const bookmarks = store.getBookmarks(this.currentSubjectId);

      this.questions.forEach((q, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'eos-grid-btn';
        btn.textContent = String(q.id);

        if (idx === this.index) btn.classList.add('is-current');
        const rec = answers[q.id];
        if (rec) btn.classList.add(rec.isCorrect ? 'is-correct' : 'is-wrong');
        if (bookmarks.includes(q.id)) btn.classList.add('is-flagged');

        btn.addEventListener('click', () => {
          this.index = idx;
          this.hideResultView();
          this.renderCurrentQuestion();
          dlg.close();
        });
        frag.appendChild(btn);
      });

      container.appendChild(frag);
      dlg.showModal();
    },

    jumpToFirstUnanswered() {
      const ans = store.getPracticeAnswers(this.currentSubjectId);
      const targetIdx = this.questions.findIndex(q => !ans[q.id]);
      if (targetIdx >= 0) {
        this.index = targetIdx;
        this.hideResultView();
        this.renderCurrentQuestion();
        document.getElementById('questionGridDialog')?.close();
      } else {
        alert('Tất cả câu hỏi trong danh sách hiện tại đều đã được trả lời.');
      }
    },

    // =========================================================================
    // EVENT BINDINGS
    // =========================================================================
    bindEvents() {
      document.getElementById('subjectSelect')?.addEventListener('change', (e) => {
        this.selectSubject(e.target.value);
      });

      document.getElementById('practiceFilterSelect')?.addEventListener('change', (e) => {
        this.applyFilter(e.target.value);
      });

      const performJump = () => {
        const input = document.getElementById('jumpQuestionInput');
        if (!input) return;
        const targetNum = parseInt(input.value, 10);
        if (!targetNum || targetNum < 1) return;

        this.hideResultView();
        if (this.filter !== 'all') {
          const sel = document.getElementById('practiceFilterSelect');
          if (sel) sel.value = 'all';
          this.applyFilter('all', targetNum);
        } else {
          const idx = this.questions.findIndex(q => q.id === targetNum);
          if (idx >= 0) {
            this.index = idx;
            this.renderCurrentQuestion();
          } else {
            alert(`Không tìm thấy câu số ${targetNum}.`);
          }
        }
      };

      document.getElementById('jumpQuestionBtn')?.addEventListener('click', performJump);
      document.getElementById('jumpQuestionInput')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          performJump();
        }
      });

      // Size / UI / Font / Zoom controls
      document.getElementById('sizeDecBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('docSize', Math.max(12, this.displayPrefs.docSize - 1));
      });
      document.getElementById('sizeIncBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('docSize', Math.min(28, this.displayPrefs.docSize + 1));
      });
      document.getElementById('sizeResetBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('docSize', 16);
      });

      document.getElementById('uiDecBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('uiSize', Math.max(11, this.displayPrefs.uiSize - 1));
      });
      document.getElementById('uiIncBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('uiSize', Math.min(20, this.displayPrefs.uiSize + 1));
      });
      document.getElementById('uiResetBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('uiSize', 14);
      });

      document.getElementById('fontSelect')?.addEventListener('change', (e) => {
        this.updateDisplayPref('font', e.target.value);
      });

      document.getElementById('zoomOutBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('zoom', Math.max(0.75, Math.round((this.displayPrefs.zoom - 0.1) * 100) / 100));
      });
      document.getElementById('zoomInBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('zoom', Math.min(1.5, Math.round((this.displayPrefs.zoom + 0.1) * 100) / 100));
      });
      document.getElementById('zoomRealBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('zoom', 1);
      });
      document.getElementById('zoomFitBtn')?.addEventListener('click', () => {
        this.updateDisplayPref('zoom', 1);
        const scrollPane = document.getElementById('eosDocumentScroll');
        if (scrollPane) scrollPane.scrollTop = 0;
      });

      // Question controls
      document.getElementById('prevQuestionBtn')?.addEventListener('click', () => {
        if (this.index > 0) {
          this.index--;
          this.renderCurrentQuestion();
        }
      });

      document.getElementById('nextQuestionBtn')?.addEventListener('click', () => {
        if (this.index < this.questions.length - 1) {
          this.index++;
          this.renderCurrentQuestion();
        }
      });

      document.getElementById('checkMultiBtn')?.addEventListener('click', () => {
        this.confirmMultiAnswer();
      });
      document.getElementById('retryQuestionBtn')?.addEventListener('click', () => {
        this.retryCurrentQuestion();
      });
      document.getElementById('peekAnswerBtn')?.addEventListener('click', () => {
        this.peekAnswer();
      });
      document.getElementById('sheetExplanationBox')?.addEventListener('pointerdown', () => {
        this.cancelAutoNext();
      });
      document.getElementById('autoNextToggle')?.addEventListener('change', (e) => {
        this.updateDisplayPref('autoNext', e.target.checked);
      });
      document.getElementById('shuffleQuestionsToggle')?.addEventListener('change', (e) => {
        const enabled = e.target.checked;
        this.updateDisplayPref('shuffleQuestions', enabled);
        const curQ = this.questions[this.index];
        this.applyFilter(this.filter, enabled ? null : (curQ ? curQ.id : null));
      });
      document.getElementById('shuffleOptionsToggle')?.addEventListener('change', (e) => {
        this.optionOrderCache = {};
        this.updateDisplayPref('shuffleOptions', e.target.checked);
        this.renderCurrentQuestion();
      });
      document.getElementById('bookmarkBtn')?.addEventListener('click', () => {
        const q = this.questions[this.index];
        if (!q) return;
        store.toggleBookmark(this.currentSubjectId, q.id);
        this.renderCurrentQuestion();
      });

      // Finish / Summary flow
      document.getElementById('finishSubmitBtn')?.addEventListener('click', () => {
        this.openFinishDialog();
      });
      document.getElementById('closeFinishDialogBtn')?.addEventListener('click', () => {
        document.getElementById('finishExamDialog')?.close();
      });
      document.getElementById('finishBackBtn')?.addEventListener('click', () => {
        document.getElementById('finishExamDialog')?.close();
      });
      document.getElementById('finishConfirmCheckbox')?.addEventListener('change', (e) => {
        const btn = document.getElementById('finishConfirmBtn');
        if (btn) btn.disabled = !e.target.checked;
      });
      document.getElementById('finishConfirmBtn')?.addEventListener('click', () => {
        this.showResultView();
      });

      document.getElementById('resultBackBtn')?.addEventListener('click', () => {
        this.hideResultView();
        this.setSaveStatus('No changes yet');
        this.renderCurrentQuestion();
      });

      document.getElementById('resultRestartBtn')?.addEventListener('click', () => {
        store.clearPracticeAnswers(this.currentSubjectId);
        this.pending = [];
        this.optionOrderCache = {};
        this.elapsedSec = 0;
        this.hideResultView();
        this.setSaveStatus('No changes yet');
        const sel = document.getElementById('practiceFilterSelect');
        if (sel) sel.value = 'all';
        this.applyFilter('all');
      });

      document.querySelectorAll('.eos-filter-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          this.resultFilter = chip.dataset.resFilter || 'all';
          document.querySelectorAll('.eos-filter-chip').forEach((c) => {
            c.classList.toggle('active', c === chip);
          });
          this.renderResultReviewList(this.buildReviewItems());
        });
      });

      // Question Grid Dialog
      document.getElementById('openGridBtn')?.addEventListener('click', () => this.openQuestionGrid());
      document.getElementById('closeGridDialogBtn')?.addEventListener('click', () => {
        document.getElementById('questionGridDialog')?.close();
      });
      document.getElementById('closeGridFooterBtn')?.addEventListener('click', () => {
        document.getElementById('questionGridDialog')?.close();
      });
      document.getElementById('jumpFirstUnansweredBtn')?.addEventListener('click', () => {
        this.jumpToFirstUnanswered();
      });

      // Reset Dialog
      document.getElementById('openResetDialogBtn')?.addEventListener('click', () => {
        document.getElementById('resetDataDialog')?.showModal();
      });
      document.getElementById('closeResetDialogBtn')?.addEventListener('click', () => {
        document.getElementById('resetDataDialog')?.close();
      });
      document.getElementById('closeResetFooterBtn')?.addEventListener('click', () => {
        document.getElementById('resetDataDialog')?.close();
      });

      document.getElementById('resetPracticeBtn')?.addEventListener('click', () => {
        store.clearPracticeAnswers(this.currentSubjectId);
        this.pending = [];
        this.optionOrderCache = {};
        this.elapsedSec = 0;
        this.hideResultView();
        this.setSaveStatus('No changes yet');
        const sel = document.getElementById('practiceFilterSelect');
        if (sel) sel.value = 'all';
        this.applyFilter('all');
        document.getElementById('resetDataDialog')?.close();
      });

      document.getElementById('resetMistakesBtn')?.addEventListener('click', () => {
        store.clearMistakes(this.currentSubjectId);
        if (this.filter === 'mistakes') {
          const sel = document.getElementById('practiceFilterSelect');
          if (sel) sel.value = 'all';
          this.applyFilter('all');
        } else {
          this.updateTopStats();
        }
        document.getElementById('resetDataDialog')?.close();
      });

      document.getElementById('resetBookmarksBtn')?.addEventListener('click', () => {
        store.clearBookmarks(this.currentSubjectId);
        if (this.filter === 'saved') {
          const sel = document.getElementById('practiceFilterSelect');
          if (sel) sel.value = 'all';
          this.applyFilter('all');
        } else {
          this.renderCurrentQuestion();
        }
        document.getElementById('resetDataDialog')?.close();
      });

      // Fullscreen toggle
      const fsBtn = document.getElementById('fullscreenBtn');
      if (fsBtn) {
        const updateFs = () => {
          const isFs = Boolean(document.fullscreenElement);
          const enter = fsBtn.querySelector('.icon-fs-enter');
          const exit = fsBtn.querySelector('.icon-fs-exit');
          if (enter) enter.style.display = isFs ? 'none' : 'block';
          if (exit) exit.style.display = isFs ? 'block' : 'none';
        };
        fsBtn.addEventListener('click', () => {
          if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
          else document.exitFullscreen?.().catch(() => {});
        });
        document.addEventListener('fullscreenchange', updateFs);
      }

      window.addEventListener('keydown', (e) => this.handleKeydown(e));
    },

    handleKeydown(e) {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (document.querySelector('dialog[open]')) return;

      const resView = document.getElementById('eosResultView');
      if (resView && resView.style.display !== 'none') return;

      const key = e.key.toUpperCase();
      if (key === 'G') {
        e.preventDefault();
        this.openQuestionGrid();
        return;
      }

      const q = this.questions[this.index];
      if (!q) return;

      const displayOptions = this.getDisplayOptions(q);
      if (/^[1-5]$/.test(key)) {
        const slot = displayOptions[parseInt(key, 10) - 1];
        if (slot) {
          e.preventDefault();
          this.handleOptionToggle(slot.rawLetter);
        }
      } else if (/^[A-E]$/.test(key)) {
        const slot = displayOptions.find(s => s.displayLetter === key);
        if (slot) {
          e.preventDefault();
          this.handleOptionToggle(slot.rawLetter);
        }
      } else if (key === 'S') {
        e.preventDefault();
        document.getElementById('bookmarkBtn')?.click();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (q.correct.length > 1 && this.pending.length > 0 && !store.getPracticeAnswers(this.currentSubjectId)[q.id]) {
          this.confirmMultiAnswer();
        } else {
          document.getElementById('nextQuestionBtn')?.click();
        }
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        document.getElementById('nextQuestionBtn')?.click();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        document.getElementById('prevQuestionBtn')?.click();
      }
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => eosApp.init());
  } else {
    eosApp.init();
  }
})();
