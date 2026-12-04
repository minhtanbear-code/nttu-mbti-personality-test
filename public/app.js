// Frontend Logic: NTTU Personality Test (MBTI) – Seamless 4-Screen Flow
(function () {
  'use strict';

  const STORAGE_KEY = 'nttu_mbti_session_v1';
  const ADMIN_SESSION_KEY = 'nttu_admin_code';
  const API_BASE =
    window.location.hostname.endsWith('.web.app') || window.location.hostname.endsWith('.firebaseapp.com')
      ? 'https://nttu-mbti.vercel.app'
      : '';
  const apiUrl = (path) => `${API_BASE}${path}`;

  const state = {
    questions: [],
    majors: [],
    faculties: [],
    academicYears: [],
    sessionCode: null,
    currentScreen: 'home', // 'home' | 'quiz' | 'info' | 'result'
    currentIndex: 0,
    answers: {}, // { [questionId]: 1..5 }
    completedData: null,
    autoAdvanceTimer: null,
    isSubmitting: false
  };

  // DOM Elements
  const screens = {
    home: document.getElementById('screen-home'),
    quiz: document.getElementById('screen-quiz'),
    info: document.getElementById('screen-info'),
    result: document.getElementById('screen-result')
  };

  const dom = {
    homeQuestionCount: document.getElementById('home-question-count'),
    btnStartQuiz: document.getElementById('btn-start-quiz'),
    resumeBanner: document.getElementById('resume-banner'),
    resumeText: document.getElementById('resume-text'),
    btnResumeSession: document.getElementById('btn-resume-session'),

    btnQuizLogo: document.getElementById('btn-quiz-logo'),
    btnQuickFillQuiz: document.getElementById('btn-quick-fill-quiz'),
    quizSessionBadge: document.getElementById('quiz-session-code-badge'),
    quizCounter: document.getElementById('quiz-question-counter'),
    quizPercent: document.getElementById('quiz-progress-percent'),
    quizProgressbar: document.getElementById('quiz-progressbar'),
    quizProgressFill: document.getElementById('quiz-progress-fill'),
    questionCard: document.getElementById('question-card'),
    questionStepPill: document.getElementById('question-step-pill'),
    quizSavedIndicator: document.getElementById('quiz-saved-indicator'),
    questionText: document.getElementById('question-text'),
    likertOptionsWrap: document.getElementById('likert-options'),
    quizValidationMsg: document.getElementById('quiz-validation-msg'),
    btnPrevQuestion: document.getElementById('btn-prev-question'),
    btnNextQuestion: document.getElementById('btn-next-question'),
    btnNextLabel: document.getElementById('btn-next-label'),

    infoSessionBadge: document.getElementById('info-session-code-badge'),
    btnQuickFillInfo: document.getElementById('btn-quick-fill-info'),
    participantForm: document.getElementById('participant-form'),
    inputFullname: document.getElementById('input-fullname'),
    inputEmail: document.getElementById('input-email'),
    inputSchool: document.getElementById('input-school'),
    inputPhone: document.getElementById('input-phone'),
    selectBirthYear: document.getElementById('select-birth-year'),
    inputGuardianConsent: document.getElementById('input-guardian-consent'),
    guardianConsentBox: document.getElementById('guardian-consent-box'),
    errSchool: document.getElementById('err-school'),
    errPhone: document.getElementById('err-phone'),
    errBirthYear: document.getElementById('err-birth-year'),
    errMajor: document.getElementById('err-major'),
    errOtherMajor: document.getElementById('err-other-major'),
    errGuardianConsent: document.getElementById('err-guardian-consent'),
    selectMajor: document.getElementById('select-major'),
    otherMajorWrap: document.getElementById('other-major-wrap'),
    inputOtherMajor: document.getElementById('input-other-major'),
    inputConsent: document.getElementById('input-consent'),
    errFullname: document.getElementById('err-fullname'),
    errEmail: document.getElementById('err-email'),
    errConsent: document.getElementById('err-consent'),
    formGeneralError: document.getElementById('form-general-error'),
    btnSubmitInfo: document.getElementById('btn-submit-info'),
    btnSubmitText: document.getElementById('btn-submit-text'),
    btnBackToQuiz: document.getElementById('btn-back-to-quiz'),

    resultSessionBadge: document.getElementById('result-session-badge'),
    btnResultHomeLogo: document.getElementById('btn-result-home-logo'),
    pdfReportRoot: document.getElementById('pdf-report-root'),
    reportMetaLine: document.getElementById('report-meta-line'),
    resultGroupPill: document.getElementById('result-group-pill'),
    resultGreeting: document.getElementById('result-greeting'),
    resultCodeInline: document.getElementById('result-code-inline'),
    resultNameInline: document.getElementById('result-name-inline'),
    resultTagline: document.getElementById('result-tagline'),
    resultParticipantTags: document.getElementById('result-participant-tags'),
    resultIllustration: document.getElementById('result-illustration'),
    resultCodeBig: document.getElementById('result-code-big'),
    resultNameBig: document.getElementById('result-name-big'),
    resultOverview: document.getElementById('result-overview'),
    resultDimensionsChart: document.getElementById('result-dimensions-chart'),
    resultStrengths: document.getElementById('result-strengths'),
    resultImprovements: document.getElementById('result-improvements'),
    resultCommunication: document.getElementById('result-communication'),
    resultLearning: document.getElementById('result-learning'),
    resultWork: document.getElementById('result-work'),
    resultCareerFields: document.getElementById('result-career-fields'),
    resultNttuMajors: document.getElementById('result-nttu-majors'),
    resultHollandCode: document.getElementById('result-holland-code'),
    winningTableBanner: document.getElementById('winning-table-banner'),
    resultRiasecTableWrap: document.getElementById('result-riasec-table-wrap'),
    resultCareerRanking: document.getElementById('result-career-ranking'),

    btnDownloadPdf: document.getElementById('btn-download-pdf'),
    btnPdfLabel: document.getElementById('btn-pdf-label'),
    btnShareResult: document.getElementById('btn-share-result'),
    btnRetakeQuiz: document.getElementById('btn-retake-quiz'),

    privacyModal: document.getElementById('privacy-modal'),
    btnOpenPrivacy: document.getElementById('btn-open-privacy'),
    btnClosePrivacy: document.getElementById('btn-close-privacy'),
    btnAgreePrivacyModal: document.getElementById('btn-agree-privacy-modal'),

    shareModal: document.getElementById('share-modal'),
    btnCloseShare: document.getElementById('btn-close-share'),
    shareSummaryPreview: document.getElementById('share-summary-preview'),
    shareUrlInput: document.getElementById('share-url-input'),
    btnCopyLink: document.getElementById('btn-copy-link'),
    btnCopySummary: document.getElementById('btn-copy-summary'),

    adminModal: document.getElementById('admin-code-modal'),
    adminForm: document.getElementById('admin-code-form'),
    inputAdminCode: document.getElementById('input-admin-code'),
    errAdminCode: document.getElementById('err-admin-code'),
    btnCloseAdminModal: document.getElementById('btn-close-admin-modal'),
    btnCancelAdminModal: document.getElementById('btn-cancel-admin-modal'),

    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, 3200);
  }

  function saveLocalState() {
    try {
      const snapshot = {
        sessionCode: state.sessionCode,
        currentScreen: state.currentScreen,
        currentIndex: state.currentIndex,
        answers: state.answers,
        draftInfo: {
          fullName: dom.inputFullname.value || '',
          email: dom.inputEmail.value || '',
          school: dom.inputSchool.value || '',
          birthYear: dom.selectBirthYear.value || '',
          major: dom.selectMajor.value || '',
          otherMajor: dom.inputOtherMajor ? dom.inputOtherMajor.value || '' : '',
          consent: dom.inputConsent.checked
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadLocalState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  function clearLocalState() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }

  function switchScreen(screenName) {
    clearTimeout(state.autoAdvanceTimer);
    Object.entries(screens).forEach(([key, el]) => {
      if (key === screenName) {
        el.classList.add('active');
      } else {
        el.classList.remove('active');
      }
    });
    state.currentScreen = screenName;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    saveLocalState();
    updateHomeResumeBanner();
  }

  function getAnsweredCount() {
    let count = 0;
    for (const q of state.questions) {
      const v = Number(state.answers[q.id]);
      if (v >= 1 && v <= 5) count++;
    }
    return count;
  }

  function findFirstUnansweredIndex() {
    for (let i = 0; i < state.questions.length; i++) {
      const v = Number(state.answers[state.questions[i].id]);
      if (!(v >= 1 && v <= 5)) return i;
    }
    return -1;
  }

  function updateHomeResumeBanner() {
    const answered = getAnsweredCount();
    const total = state.questions.length;
    if (
      state.sessionCode &&
      !state.completedData &&
      answered > 0 &&
      total > 0
    ) {
      dom.resumeText.textContent = `Bạn có phiên làm bài (${state.sessionCode}) đã trả lời ${answered}/${total} câu hỏi.`;
      dom.resumeBanner.classList.remove('hidden');
    } else {
      dom.resumeBanner.classList.add('hidden');
    }
  }

  // ==================== DROPDOWN KHOA / NGÀNH / NĂM HỌC ====================
  function populateFormDropdowns() {
    // Năm sinh (học sinh THPT & thí sinh tự do)
    const currentYear = new Date().getFullYear();
    dom.selectBirthYear.innerHTML = '<option value="">-- Chọn năm sinh --</option>';
    for (let y = currentYear - 13; y >= currentYear - 30; y--) {
      const opt = document.createElement('option');
      opt.value = String(y);
      opt.textContent = String(y);
      dom.selectBirthYear.appendChild(opt);
    }

    renderMajorOptions('');
  }

  function renderMajorOptions(_selectedFacultyName, preferredMajor = '') {
    const currentVal = preferredMajor || dom.selectMajor.value || '';
    dom.selectMajor.innerHTML = '<option value="">-- Chọn ngành học mong muốn --</option>';

    const extraOptions = ['Khác', 'Chưa rõ định hướng'];
    const allOptions = [...state.majors, ...extraOptions];

    allOptions.forEach((m) => {
      const opt = document.createElement('option');
      opt.value = m;
      opt.textContent = m;
      dom.selectMajor.appendChild(opt);
    });

    if (currentVal && allOptions.includes(currentVal)) {
      dom.selectMajor.value = currentVal;
    }
    updateOtherMajorVisibility();
  }

  function updateOtherMajorVisibility() {
    if (!dom.otherMajorWrap) return;
    const isOther = dom.selectMajor.value === 'Khác';
    dom.otherMajorWrap.classList.toggle('hidden', !isOther);
    if (!isOther && dom.inputOtherMajor) {
      dom.errOtherMajor.textContent = '';
      dom.inputOtherMajor.classList.remove('input-invalid');
    }
  }

  // ==================== MÀN HÌNH 2: RENDER CÂU HỎI ====================
  function renderCurrentQuestion(withAnimation = false) {
    const total = state.questions.length;
    if (total === 0) return;

    if (state.currentIndex < 0) state.currentIndex = 0;
    if (state.currentIndex >= total) state.currentIndex = total - 1;

    const q = state.questions[state.currentIndex];
    const answeredCount = getAnsweredCount();
    const pct = Math.round((answeredCount / total) * 100);
    const currentSelected = Number(state.answers[q.id]) || 0;

    const applyUpdate = () => {
      dom.quizSessionBadge.textContent = state.sessionCode ? `Phiên: ${state.sessionCode}` : 'Phiên mới';
      dom.quizCounter.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
      dom.quizPercent.textContent = `${pct}% hoàn thành`;
      dom.quizProgressbar.setAttribute('aria-valuenow', String(pct));
      dom.quizProgressFill.style.width = `${pct}%`;

      const stepNum = String(state.currentIndex + 1).padStart(2, '0');
      dom.questionStepPill.textContent = q.questionGroup
        ? `Câu hỏi ${stepNum} • ${q.questionGroup}`
        : `Câu hỏi ${stepNum}`;
      dom.questionText.textContent = q.content;
      dom.quizValidationMsg.classList.add('hidden');

      const buttons = dom.likertOptionsWrap.querySelectorAll('.likert-option');
      buttons.forEach((btn) => {
        const val = Number(btn.getAttribute('data-value'));
        const isSel = val === currentSelected;
        btn.classList.toggle('selected', isSel);
        btn.setAttribute('aria-checked', isSel ? 'true' : 'false');
      });

      dom.btnPrevQuestion.disabled = state.currentIndex === 0;
      const isLast = state.currentIndex === total - 1;
      dom.btnNextLabel.textContent = isLast ? 'Hoàn thành bài trắc nghiệm' : 'Câu tiếp theo';
    };

    if (withAnimation) {
      dom.questionCard.classList.add('transitioning-out');
      setTimeout(() => {
        applyUpdate();
        dom.questionCard.classList.remove('transitioning-out');
        dom.questionCard.classList.add('transitioning-in');
        setTimeout(() => {
          dom.questionCard.classList.remove('transitioning-in');
        }, 250);
      }, 150);
    } else {
      applyUpdate();
    }

    saveLocalState();
  }

  async function syncProgressToServer(changedQuestionId, likertValue) {
    if (!state.sessionCode) return;
    dom.quizSavedIndicator.textContent = 'Đang lưu...';
    try {
      const payload = {
        currentQuestionIndex: state.currentIndex,
        answers: changedQuestionId
          ? [{ questionId: changedQuestionId, likertValue }]
          : Object.entries(state.answers).map(([qid, val]) => ({
              questionId: Number(qid),
              likertValue: Number(val)
            }))
      };
      const res = await fetch(apiUrl(`/api/sessions/${encodeURIComponent(state.sessionCode)}/progress`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        dom.quizSavedIndicator.textContent = 'Đã lưu tự động ✓';
      } else {
        dom.quizSavedIndicator.textContent = 'Đã lưu trên trình duyệt';
      }
    } catch {
      dom.quizSavedIndicator.textContent = 'Đã lưu trên trình duyệt';
    }
  }

  function handleSelectLikert(value) {
    const q = state.questions[state.currentIndex];
    if (!q) return;

    clearTimeout(state.autoAdvanceTimer);
    state.answers[q.id] = value;
    dom.quizValidationMsg.classList.add('hidden');

    // Cập nhật ngay trạng thái nút đã chọn & thanh tiến trình
    renderCurrentQuestion(false);
    syncProgressToServer(q.id, value);

    const total = state.questions.length;
    if (state.currentIndex < total - 1) {
      state.autoAdvanceTimer = setTimeout(() => {
        state.currentIndex += 1;
        renderCurrentQuestion(true);
        syncProgressToServer(null, null);
      }, 260);
    } else {
      // Câu cuối cùng: kiểm tra toàn bộ câu hỏi đã được trả lời chưa
      state.autoAdvanceTimer = setTimeout(() => {
        attemptFinishQuizQuestions();
      }, 300);
    }
  }

  function attemptFinishQuizQuestions() {
    const missingIdx = findFirstUnansweredIndex();
    if (missingIdx !== -1) {
      state.currentIndex = missingIdx;
      renderCurrentQuestion(true);
      dom.quizValidationMsg.textContent = `Bạn còn câu hỏi số ${missingIdx + 1} chưa chọn đáp án. Vui lòng hoàn thành trước khi tiếp tục.`;
      dom.quizValidationMsg.classList.remove('hidden');
      return;
    }

    dom.infoSessionBadge.textContent = `${state.questions.length}/${state.questions.length} câu đã hoàn thành`;
    switchScreen('info');
    setTimeout(() => {
      if (!dom.inputFullname.value) {
        dom.inputFullname.focus();
      }
    }, 150);
  }

  // ==================== BẮT ĐẦU PHIÊN LÀM BÀI MỚI ====================
  async function startNewQuizSession() {
    dom.btnStartQuiz.disabled = true;
    try {
      const res = await fetch(apiUrl('/api/sessions'), { method: 'POST' });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Không thể khởi tạo phiên làm bài.');
      }

      state.sessionCode = data.session.sessionCode;
      state.currentIndex = 0;
      state.answers = {};
      state.completedData = null;

      // Xóa query ?session cũ trên thanh địa chỉ nếu có
      if (window.location.search.includes('session=')) {
        window.history.replaceState({}, '', '/');
      }

      renderCurrentQuestion(false);
      switchScreen('quiz');
    } catch (err) {
      showToast(err.message || 'Có lỗi kết nối máy chủ, vui lòng thử lại.');
    } finally {
      dom.btnStartQuiz.disabled = false;
    }
  }

  // ==================== MÀN HÌNH 3: KIỂM TRA & GỬI THÔNG TIN ====================
  // Các trường thông tin của học sinh THPT
  const FORM_FIELDS = [
    { key: 'fullName', el: () => dom.inputFullname, err: () => dom.errFullname },
    { key: 'school', el: () => dom.inputSchool, err: () => dom.errSchool },
    { key: 'email', el: () => dom.inputEmail, err: () => dom.errEmail },
    { key: 'phone', el: () => dom.inputPhone, err: () => dom.errPhone },
    { key: 'birthYear', el: () => dom.selectBirthYear, err: () => dom.errBirthYear },
    { key: 'major', el: () => dom.selectMajor, err: () => dom.errMajor },
    { key: 'otherMajor', el: () => dom.inputOtherMajor, err: () => dom.errOtherMajor },
    { key: 'privacyConsent', el: () => dom.inputConsent, err: () => dom.errConsent },
    { key: 'guardianConsent', el: () => dom.inputGuardianConsent, err: () => dom.errGuardianConsent }
  ];

  const PHONE_REGEX = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function normalizePhone(v) {
    return String(v || '').replace(/[\s.-]/g, '');
  }

  function isUnder16() {
    const y = Number(dom.selectBirthYear.value);
    if (!y) return false;
    return new Date().getFullYear() - y < 16;
  }

  function updateGuardianConsentVisibility() {
    const show = isUnder16();
    dom.guardianConsentBox.classList.toggle('hidden', !show);
    if (!show) {
      dom.inputGuardianConsent.checked = false;
      dom.errGuardianConsent.textContent = '';
    }
  }

  function clearFormErrors() {
    FORM_FIELDS.forEach((f) => {
      f.err().textContent = '';
      f.el().classList.remove('input-invalid');
    });
    dom.formGeneralError.classList.add('hidden');
  }

  function validateParticipantForm() {
    clearFormErrors();
    const errors = {};
    const fullName = dom.inputFullname.value.trim();
    const school = dom.inputSchool.value.trim();
    const email = dom.inputEmail.value.trim();
    const phone = normalizePhone(dom.inputPhone.value);

    if (fullName.length < 2) errors.fullName = 'Vui lòng nhập đầy đủ họ và tên.';
    if (school.length < 3) errors.school = 'Vui lòng nhập tên trường THPT bạn đang học.';
    if (!email) errors.email = 'Vui lòng nhập email để nhận kết quả.';
    else if (!EMAIL_REGEX.test(email)) errors.email = 'Email chưa đúng định dạng (VD: nguyenvana@gmail.com).';
    if (!phone) errors.phone = 'Vui lòng nhập số điện thoại.';
    else if (!PHONE_REGEX.test(phone)) errors.phone = 'Số điện thoại chưa hợp lệ (10 số, VD: 0912345678).';
    if (!dom.selectBirthYear.value) errors.birthYear = 'Vui lòng chọn năm sinh.';
    if (!dom.selectMajor.value) {
      errors.major = 'Vui lòng chọn ngành học mong muốn.';
    } else if (dom.selectMajor.value === 'Khác') {
      const otherText = dom.inputOtherMajor ? dom.inputOtherMajor.value.trim() : '';
      if (otherText.length < 2) {
        errors.otherMajor = 'Vui lòng nhập tên ngành học mong muốn khác.';
      }
    }
    if (!dom.inputConsent.checked) errors.privacyConsent = 'Vui lòng đồng ý với chính sách bảo mật để tiếp tục.';
    if (isUnder16() && !dom.inputGuardianConsent.checked) {
      errors.guardianConsent = 'Bạn dưới 16 tuổi nên cần xác nhận cha/mẹ hoặc người giám hộ đã đồng ý.';
    }

    return showFieldErrors(errors);
  }

  function showFieldErrors(errors) {
    let firstInvalidEl = null;
    FORM_FIELDS.forEach((f) => {
      if (errors[f.key]) {
        f.err().textContent = errors[f.key];
        f.el().classList.add('input-invalid');
        firstInvalidEl = firstInvalidEl || f.el();
      }
    });
    if (firstInvalidEl) firstInvalidEl.focus();
    return !firstInvalidEl;
  }

  async function handleSubmitParticipantForm(e) {
    e.preventDefault();
    if (state.isSubmitting) return;

    const missingIdx = findFirstUnansweredIndex();
    if (missingIdx !== -1) {
      switchScreen('quiz');
      state.currentIndex = missingIdx;
      renderCurrentQuestion(false);
      dom.quizValidationMsg.textContent = `Vui lòng trả lời câu hỏi số ${missingIdx + 1} trước khi xem kết quả.`;
      dom.quizValidationMsg.classList.remove('hidden');
      return;
    }

    if (!validateParticipantForm()) {
      return;
    }

    state.isSubmitting = true;
    dom.btnSubmitInfo.disabled = true;
    dom.btnSubmitText.textContent = 'ĐANG PHÂN TÍCH HỒ SƠ...';

    try {
      if (!state.sessionCode) {
        const sRes = await fetch(apiUrl('/api/sessions'), { method: 'POST' });
        const sData = await sRes.json();
        state.sessionCode = sData.session.sessionCode;
      }

      const participantPayload = {
        fullName: dom.inputFullname.value.trim(),
        email: dom.inputEmail.value.trim(),
        school: dom.inputSchool.value.trim(),
        phone: normalizePhone(dom.inputPhone.value),
        birthYear: Number(dom.selectBirthYear.value),
        major: dom.selectMajor.value,
        otherMajor: dom.selectMajor.value === 'Khác' && dom.inputOtherMajor ? dom.inputOtherMajor.value.trim() : '',
        privacyConsent: dom.inputConsent.checked,
        guardianConsent: dom.inputGuardianConsent.checked
      };

      const res = await fetch(apiUrl(`/api/sessions/${encodeURIComponent(state.sessionCode)}/complete`), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          participant: participantPayload,
          answers: state.answers
        })
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          showFieldErrors(data.fieldErrors);
          if (data.fieldErrors.answers) {
            dom.formGeneralError.textContent = data.fieldErrors.answers;
            dom.formGeneralError.classList.remove('hidden');
          }
        } else {
          dom.formGeneralError.textContent = data.error || 'Không thể lưu kết quả. Vui lòng thử lại.';
          dom.formGeneralError.classList.remove('hidden');
        }
        return;
      }

      state.completedData = data.completedData;
      // Bảo mật: xóa bản nháp thông tin cá nhân khỏi trình duyệt sau khi gửi thành công (máy dùng chung)
      dom.participantForm.reset();
      updateGuardianConsentVisibility();
      updateOtherMajorVisibility();
      const shareUrl = `/?session=${encodeURIComponent(state.sessionCode)}`;
      window.history.replaceState({}, '', shareUrl);

      renderResultScreen(state.completedData);
      switchScreen('result');
    } catch (err) {
      dom.formGeneralError.textContent = err.message || 'Lỗi kết nối máy chủ, vui lòng thử lại.';
      dom.formGeneralError.classList.remove('hidden');
    } finally {
      state.isSubmitting = false;
      dom.btnSubmitInfo.disabled = false;
      dom.btnSubmitText.textContent = 'XEM KẾT QUẢ CỦA TÔI';
    }
  }

  // ==================== HÌNH MINH HỌA VECTOR CHO 16 NHÓM MBTI ====================
  function buildPersonalitySvg(code, symbol, accentColor) {
    const primary = accentColor || '#00529C';
    const glyphs = {
      chess: `<path d="M56 88h36M60 80h28l-4-22 8-8-6-12-8 4-4-8-4 8-8-4-6 12 8 8-4 22z" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      atom: `<ellipse cx="74" cy="64" rx="28" ry="11" transform="rotate(30 74 64)" stroke="#FFFFFF" stroke-width="3.2" fill="none"/><ellipse cx="74" cy="64" rx="28" ry="11" transform="rotate(-30 74 64)" stroke="#FFFFFF" stroke-width="3.2" fill="none"/><circle cx="74" cy="64" r="5" fill="#FFFFFF"/>`,
      crown: `<path d="M48 80l6-28 20 14 20-14 6 28H48zm4 8h44" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      spark: `<path d="M78 38L54 68h18l-4 22 24-30H74l4-22z" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round" fill="none"/>`,
      compass: `<circle cx="74" cy="64" r="24" stroke="#FFFFFF" stroke-width="3.2" fill="none"/><polygon points="84,54 78,70 64,74 70,58" stroke="#FFFFFF" stroke-width="3" fill="none"/>`,
      feather: `<path d="M92 44c-14 0-30 14-34 36l30-10c6-8 8-18 4-26zM54 84l24-24" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      torch: `<path d="M68 66h12l-3 24h-6l-3-24zm6-28c10 8 12 18 0 24-12-6-10-16 0-24z" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      sunburst: `<circle cx="74" cy="64" r="13" stroke="#FFFFFF" stroke-width="3.5" fill="none"/><path d="M74 38v7M74 83v7M48 64h7M93 64h7M55.6 45.6l5 5M87.4 77.4l5 5M92.4 45.6l-5 5M60.6 77.4l-5 5" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>`,
      shield: `<path d="M74 38l24 9v15c0 16-10 26-24 31-14-5-24-15-24-31V47l24-9zm-8 26l6 6 12-12" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      'heart-shield': `<path d="M74 84s-20-12-20-26a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 26-20 26z" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      pillar: `<path d="M52 46h44M56 54v26M74 54v26M92 54v26M48 86h52M74 36l26 10H48l26-10z" stroke="#FFFFFF" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
      hands: `<circle cx="64" cy="54" r="7" stroke="#FFFFFF" stroke-width="3.2" fill="none"/><circle cx="84" cy="54" r="7" stroke="#FFFFFF" stroke-width="3.2" fill="none"/><path d="M50 82c2-9 9-14 18-14h12c9 0 16 5 18 14" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" fill="none"/>`,
      gear: `<circle cx="74" cy="64" r="10" stroke="#FFFFFF" stroke-width="3.4" fill="none"/><path d="M74 40v6M74 82v6M50 64h6M92 64h6M57 47l4 4M87 77l4 4M91 47l-4 4M61 77l-4 4" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>`,
      palette: `<path d="M74 40a24 24 0 1 0 0 48c4 0 6-2 6-5 0-3-2-4-2-7 0-3 3-5 6-5h6a16 16 0 0 0-16-31z" stroke="#FFFFFF" stroke-width="3.3" fill="none"/><circle cx="63" cy="55" r="2.5" fill="#FFFFFF"/><circle cx="74" cy="50" r="2.5" fill="#FFFFFF"/><circle cx="84" cy="56" r="2.5" fill="#FFFFFF"/>`,
      bolt: `<polygon points="78,38 54,66 72,66 68,90 94,60 76,60" stroke="#FFFFFF" stroke-width="3.4" stroke-linejoin="round" fill="none"/>`,
      star: `<polygon points="74,38 81,55 99,57 85,69 89,87 74,78 59,87 63,69 49,57 67,55" stroke="#FFFFFF" stroke-width="3.3" stroke-linejoin="round" fill="none"/>`
    };

    const glyph = glyphs[symbol] || glyphs.sunburst;

    return `
      <svg viewBox="0 0 148 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Biểu tượng ${code}">
        <defs>
          <linearGradient id="grad-${code}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00529C" />
            <stop offset="100%" stop-color="${primary}" />
          </linearGradient>
        </defs>
        <circle cx="74" cy="68" r="56" fill="#EBF4FC" />
        <circle cx="74" cy="68" r="46" fill="url(#grad-${code})" />
        <circle cx="114" cy="28" r="6" fill="#ED1C24" opacity="0.88" />
        <circle cx="30" cy="106" r="4.5" fill="#B39741" opacity="0.85" />
        <g transform="translate(0, 4)">
          ${glyph}
        </g>
      </svg>
    `;
  }

  // ==================== MÀN HÌNH 4: RENDER HỒ SƠ KẾT QUẢ ====================
  function renderResultScreen(data) {
    if (!data || !data.result || !data.profile) return;

    const { session, participant, result, profile } = data;
    const fullName = participant && participant.fullName ? participant.fullName : 'Bạn';
    const hollandCode = result.hollandCode || (result.careerAnalysis && result.careerAnalysis.hollandTopCode) || profile.code;

    dom.resultSessionBadge.textContent = `Phiên: ${session.sessionCode}`;
    dom.reportMetaLine.textContent = `Mã phiên: ${session.sessionCode} • Ngày thực hiện: ${session.completedAt || ''}`;

    dom.resultGroupPill.textContent = `Trắc nghiệm John Holland (${profile.table || 'RIASEC'})`;
    dom.resultGreeting.textContent = `Xin chào ${fullName}!`;
    dom.resultCodeInline.textContent = hollandCode;
    dom.resultNameInline.textContent = profile.name;
    dom.resultTagline.textContent = profile.tagline;

    dom.resultCodeBig.textContent = hollandCode;
    dom.resultNameBig.textContent = profile.name;
    dom.resultIllustration.innerHTML = buildPersonalitySvg(hollandCode, profile.iconSymbol, profile.accent);

    // Thẻ thông tin người tham gia
    dom.resultParticipantTags.innerHTML = '';
    const metaItems = [];
    if (participant) {
      if (participant.school) metaItems.push(participant.school);
      if (participant.major) metaItems.push(`Ngành mong muốn: ${participant.major}`);
    }
    metaItems.push(`Mã phiên: ${session.sessionCode}`);
    metaItems.forEach((txt) => {
      const span = document.createElement('span');
      span.className = 'meta-chip';
      span.textContent = txt;
      dom.resultParticipantTags.appendChild(span);
    });

    // Mô tả tổng quan
    dom.resultOverview.textContent = profile.overview;

    // Biểu đồ 4 cặp xu hướng
    const pairs = [
      { leftCode: 'E', leftName: 'Hướng ngoại (E)', rightCode: 'I', rightName: 'Hướng nội (I)', leftPct: result.percentages.E, rightPct: result.percentages.I },
      { leftCode: 'S', leftName: 'Giác quan (S)', rightCode: 'N', rightName: 'Trực giác (N)', leftPct: result.percentages.S, rightPct: result.percentages.N },
      { leftCode: 'T', leftName: 'Lý trí (T)', rightCode: 'F', rightName: 'Cảm xúc (F)', leftPct: result.percentages.T, rightPct: result.percentages.F },
      { leftCode: 'J', leftName: 'Nguyên tắc (J)', rightCode: 'P', rightName: 'Linh hoạt (P)', leftPct: result.percentages.J, rightPct: result.percentages.P }
    ];

    dom.resultDimensionsChart.innerHTML = '';
    pairs.forEach((p) => {
      const leftWins = p.leftPct > p.rightPct;
      const row = document.createElement('div');
      row.className = 'dim-row';
      row.innerHTML = `
        <div class="dim-row-labels">
          <span class="${leftWins ? 'dim-pole-win' : ''}">${p.leftName}: ${p.leftPct}%</span>
          <span class="${!leftWins ? 'dim-pole-win' : ''}">${p.rightPct}% :${p.rightName}</span>
        </div>
        <div class="dim-bar-dual">
          <div class="dim-seg-left ${leftWins ? '' : 'is-muted'}" style="width: ${p.leftPct}%"></div>
          <div class="dim-seg-right ${!leftWins ? 'is-dominant' : ''}" style="width: ${p.rightPct}%"></div>
        </div>
      `;
      dom.resultDimensionsChart.appendChild(row);
    });

    // Điểm mạnh & Điểm cần cải thiện
    dom.resultStrengths.innerHTML = '';
    profile.strengths.forEach((s) => {
      const li = document.createElement('li');
      li.textContent = s;
      dom.resultStrengths.appendChild(li);
    });

    dom.resultImprovements.innerHTML = '';
    profile.improvements.forEach((imp) => {
      const li = document.createElement('li');
      li.textContent = imp;
      dom.resultImprovements.appendChild(li);
    });

    // 3 phong cách
    dom.resultCommunication.textContent = profile.communicationStyle;
    dom.resultLearning.textContent = profile.learningStyle;
    dom.resultWork.textContent = profile.workStyle;

    // Ngành nghề & lĩnh vực tại NTTU (Theo chuẩn John Holland & Top ngành điểm cao nhất)
    dom.resultCareerFields.innerHTML = '';
    const fieldList = (profile.fields || (profile.careers && profile.careers.fields) || []);
    fieldList.forEach((f) => {
      const chip = document.createElement('span');
      chip.className = 'career-chip';
      chip.textContent = f;
      dom.resultCareerFields.appendChild(chip);
    });

    dom.resultNttuMajors.innerHTML = '';
    const topMajors = (result.careerAnalysis && result.careerAnalysis.careerRanking)
      ? result.careerAnalysis.careerRanking.slice(0, 4).map((m) => `${m.name} (${m.matchScore}/100 đ)`)
      : (profile.careers && profile.careers.nttuMajors) || [];
    topMajors.forEach((m) => {
      const chip = document.createElement('span');
      chip.className = 'career-chip';
      chip.textContent = m;
      dom.resultNttuMajors.appendChild(chip);
    });

    // Bảng tổng số 6 bảng (Bảng A -> Bảng F) thể hiện tính cách từng chữ RIASEC & Bảng xếp hạng 8 ngành
    const careerAnalysis = result.careerAnalysis;
    if (careerAnalysis && dom.resultRiasecTableWrap && dom.resultCareerRanking) {
      if (dom.resultHollandCode) {
        const winLetter = (careerAnalysis.winningTable && careerAnalysis.winningTable.code) || hollandCode;
        const winTbl = (careerAnalysis.winningTable && careerAnalysis.winningTable.table) || profile.table || '';
        dom.resultHollandCode.textContent = `Kiểu người nổi trội: ${winLetter}${winTbl ? ` (${winTbl})` : ''}`;
      }

      if (dom.winningTableBanner && careerAnalysis.winningTable) {
        const w = careerAnalysis.winningTable;
        dom.winningTableBanner.innerHTML = `
          <span class="winning-label">Bảng đạt điểm cao nhất:</span>
          <strong>${w.table} – ${w.name}</strong>
          <span class="winning-score-pill">${w.score}/${w.maxScore} điểm</span>
        `;
        dom.winningTableBanner.classList.remove('hidden');
      }

      const rowsHtml = (careerAnalysis.riasecProfile || [])
        .map((item) => {
          const winnerClass = item.isWinner ? 'is-winner-row' : '';
          const rankBadge = item.isWinner
            ? `<span class="riasec-rank-pill is-top">#1 Cao nhất</span>`
            : `<span class="riasec-rank-pill">#${item.rank}</span>`;
          return `
            <tr class="${winnerClass}">
              <td data-label="Bảng">
                <strong>${item.table}</strong>
              </td>
              <td data-label="Chữ cái RIASEC">
                <div class="riasec-cell-letter">
                  <span class="riasec-code-dot" style="background:${item.color}">${item.code}</span>
                  <span>${item.name}</span>
                </div>
              </td>
              <td data-label="Tổng điểm">
                <div class="riasec-cell-score">
                  <div class="riasec-score-line">
                    <strong>${item.score}/${item.maxScore} điểm</strong>
                    ${rankBadge}
                  </div>
                  <div class="riasec-track">
                    <div class="riasec-fill" style="width:${item.percent}%;background:${item.color}"></div>
                  </div>
                </div>
              </td>
              <td data-label="Tính cách thể hiện" class="riasec-cell-trait">
                ${item.traitSummary || ''}
              </td>
            </tr>
          `;
        })
        .join('');

      dom.resultRiasecTableWrap.innerHTML = `
        <table class="riasec-summary-table">
          <thead>
            <tr>
              <th>Bảng</th>
              <th>Chữ cái RIASEC</th>
              <th>Tổng điểm</th>
              <th>Tính cách thể hiện của từng chữ RIASEC</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      `;

      dom.resultCareerRanking.innerHTML = '';
      (careerAnalysis.careerRanking || []).forEach((m) => {
        const isTop3 = m.rank <= 3;
        const row = document.createElement('div');
        row.className = `ranking-card ${isTop3 ? 'is-top3' : ''} rank-${m.rank}`;
        row.innerHTML = `
          <div class="ranking-left">
            <div class="rank-badge ${isTop3 ? 'top-badge' : ''}">#${m.rank}</div>
            <div class="ranking-info">
              <div class="ranking-title-row">
                <h4 class="ranking-major-name">${m.name}</h4>
                <span class="fit-pill tier-${m.fitTier}">${m.fitLabel}</span>
              </div>
              <p class="ranking-reason">${m.highlight}</p>
            </div>
          </div>
          <div class="ranking-score-box">
            <div class="score-number-row">
              <strong class="score-big">${m.matchScore}</strong><span class="score-unit">/100 điểm</span>
            </div>
            <div class="score-bar-track">
              <div class="score-bar-fill tier-${m.fitTier}" style="width:${m.matchScore}%"></div>
            </div>
            <span class="score-submeta">Tương đồng Holland: ${m.riasecMatchPct}% • Tố chất lõi: ${m.coreScorePct ?? m.mbtiMatchPct}%</span>
          </div>
        `;
        dom.resultCareerRanking.appendChild(row);
      });
    }
  }

  // ==================== XUẤT KẾT QUẢ PDF & CHIA SẺ ====================
  async function handleDownloadPdf() {
    if (!state.completedData) return;
    const code = state.completedData.result.hollandCode || state.completedData.result.mbtiCode;
    const rawName = (state.completedData.participant?.fullName || 'Hoc-sinh-NTTU')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .replace(/[^a-zA-Z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const filename = `Ket-qua-John-Holland-NTTU-${code}-${rawName}.pdf`;

    if (typeof window.html2pdf === 'function') {
      dom.btnDownloadPdf.disabled = true;
      dom.btnPdfLabel.textContent = 'Đang tạo PDF...';
      dom.pdfReportRoot.classList.add('pdf-exporting');

      try {
        const opt = {
          margin: [10, 10, 10, 10],
          filename,
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };
        await window.html2pdf().set(opt).from(dom.pdfReportRoot).save();
        showToast('Đã tải xuống hồ sơ kết quả PDF thành công!');
      } catch {
        window.print();
      } finally {
        dom.pdfReportRoot.classList.remove('pdf-exporting');
        dom.btnDownloadPdf.disabled = false;
        dom.btnPdfLabel.textContent = 'Tải kết quả PDF';
      }
    } else {
      window.print();
    }
  }

  function openShareModal() {
    if (!state.completedData) return;
    const { participant, result, profile, session } = state.completedData;
    const url = `${window.location.origin}/?session=${encodeURIComponent(session.sessionCode)}`;
    const code = result.hollandCode || result.mbtiCode;
    const summary = `${participant?.fullName || 'Mình'} vừa hoàn thành Trắc nghiệm Tính cách – Nghề nghiệp John Holland (NTTU) — Kết quả: ${code} (${profile.name})! Xem tại: ${url}`;

    dom.shareSummaryPreview.textContent = `${code} – ${profile.name}: "${profile.tagline}"`;
    dom.shareUrlInput.value = url;
    dom.shareModal.dataset.summary = summary;

    if (navigator.share) {
      navigator
        .share({
          title: `Kết quả John Holland NTTU: ${code} – ${profile.name}`,
          text: summary,
          url
        })
        .catch(() => {
          dom.shareModal.classList.remove('hidden');
        });
    } else {
      dom.shareModal.classList.remove('hidden');
    }
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      dom.shareUrlInput.select();
      document.execCommand('copy');
      showToast(successMsg);
    }
  }

  // ==================== KHÔI PHỤC PHIÊN KHI TẢI LẠI TRANG ====================
  async function restoreSessionFromCode(sessionCode, preferredScreen, localSaved) {
    try {
      const res = await fetch(apiUrl(`/api/sessions/${encodeURIComponent(sessionCode)}`));
      if (!res.ok) return false;
      const data = await res.json();
      if (!data.ok) return false;

      state.sessionCode = sessionCode;

      if (data.status === 'completed' && data.completedData) {
        state.completedData = data.completedData;
        state.answers = data.answers || {};
        renderResultScreen(state.completedData);
        switchScreen('result');
        return true;
      }

      // Phiên đang thực hiện dở: gộp đáp án server + đáp án localStorage
      state.answers = { ...(data.answers || {}), ...((localSaved && localSaved.answers) || {}) };
      const savedIdx =
        localSaved && typeof localSaved.currentIndex === 'number'
          ? localSaved.currentIndex
          : data.session.currentQuestionIndex || 0;
      state.currentIndex = Math.min(Math.max(0, savedIdx), Math.max(0, state.questions.length - 1));

      // Khôi phục bản nháp thông tin cá nhân nếu có
      if (localSaved && localSaved.draftInfo) {
        const d = localSaved.draftInfo;
        dom.inputFullname.value = d.fullName || '';
        dom.inputEmail.value = d.email || '';
        dom.inputSchool.value = d.school || '';
        dom.selectBirthYear.value = d.birthYear || '';
        renderMajorOptions('', d.major || '');
        if (dom.inputOtherMajor) dom.inputOtherMajor.value = d.otherMajor || '';
        updateOtherMajorVisibility();
        dom.inputConsent.checked = Boolean(d.consent);
        updateGuardianConsentVisibility();
      }

      if (preferredScreen === 'info' && findFirstUnansweredIndex() === -1) {
        dom.infoSessionBadge.textContent = `${state.questions.length}/${state.questions.length} câu đã hoàn thành`;
        switchScreen('info');
      } else if (preferredScreen === 'quiz') {
        renderCurrentQuestion(false);
        switchScreen('quiz');
      } else {
        updateHomeResumeBanner();
      }
      return true;
    } catch {
      return false;
    }
  }

  // ==================== CHẾ ĐỘ QUẢN TRỊ VIÊN ẨN (BẢO MẬT MÃ CODE) ====================
  function applyAdminVisibility(adminCode) {
    const isUnlocked = Boolean(adminCode);
    document.querySelectorAll('.admin-only-panel').forEach((el) => {
      el.classList.toggle('hidden', !isUnlocked);
    });
    document.querySelectorAll('.admin-only-item').forEach((el) => {
      el.classList.toggle('hidden', !isUnlocked);
    });
    document.querySelectorAll('.btn-admin-export-excel').forEach((link) => {
      link.href = isUnlocked ? `${API_BASE}/api/export-excel?code=${encodeURIComponent(adminCode)}` : '#';
    });
  }

  async function verifyAndUnlockAdmin(rawCode, silentFail = false) {
    const code = (rawCode || '').trim();
    if (!code) return false;
    try {
      const res = await fetch(apiUrl('/api/admin/verify'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, code);
        applyAdminVisibility(code);
        if (dom.adminModal) dom.adminModal.classList.add('hidden');
        if (dom.inputAdminCode) dom.inputAdminCode.value = '';
        if (dom.errAdminCode) dom.errAdminCode.textContent = '';
        showToast('🔓 Đã mở khóa công cụ Xuất Sheet Excel & Bảng dữ liệu Local!');
        return true;
      }
      if (!silentFail && dom.errAdminCode) {
        dom.errAdminCode.textContent = data.error || 'Mã quản trị không chính xác.';
      }
      return false;
    } catch {
      if (!silentFail && dom.errAdminCode) {
        dom.errAdminCode.textContent = 'Không thể kết nối máy chủ để xác thực.';
      }
      return false;
    }
  }

  function lockAdminMode() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    applyAdminVisibility('');
    showToast('🔒 Đã ẩn công cụ quản trị khỏi giao diện.');
  }

  function openAdminModal() {
    if (!dom.adminModal) return;
    dom.errAdminCode.textContent = '';
    dom.inputAdminCode.value = '';
    dom.adminModal.classList.remove('hidden');
    setTimeout(() => dom.inputAdminCode.focus(), 80);
  }

  // ==================== GẮN SỰ KIỆN TƯƠNG TÁC ====================
  function bindEvents() {
    // Màn hình 1: Bắt đầu ngay câu hỏi đầu tiên
    dom.btnStartQuiz.addEventListener('click', () => {
      startNewQuizSession();
    });

    // Khôi phục phiên làm dở từ Trang chủ
    dom.btnResumeSession.addEventListener('click', () => {
      if (findFirstUnansweredIndex() === -1) {
        dom.infoSessionBadge.textContent = `${state.questions.length}/${state.questions.length} câu đã hoàn thành`;
        switchScreen('info');
      } else {
        const nextUnanswered = findFirstUnansweredIndex();
        if (nextUnanswered !== -1) state.currentIndex = nextUnanswered;
        renderCurrentQuestion(false);
        switchScreen('quiz');
      }
    });

    // Logo ở màn hình Quiz -> quay về Trang chủ (tiến trình vẫn được giữ)
    dom.btnQuizLogo.addEventListener('click', () => {
      switchScreen('home');
    });

    // Nút Test nhanh 1 chạm: tự động điền toàn bộ 54 câu và chuyển sang Màn hình 3
    if (dom.btnQuickFillQuiz) {
      dom.btnQuickFillQuiz.addEventListener('click', async () => {
        clearTimeout(state.autoAdvanceTimer);
        for (const q of state.questions) {
          // Sinh điểm đa dạng (1..5) tạo kết quả MBTI rõ nét mỗi lần test
          state.answers[q.id] = Math.floor(Math.random() * 5) + 1;
        }
        state.currentIndex = Math.max(0, state.questions.length - 1);
        renderCurrentQuestion(false);
        await syncProgressToServer(null, null);
        showToast(`Đã điền nhanh ${state.questions.length}/${state.questions.length} câu hỏi! Chuyển sang bước thông tin cá nhân.`);
        attemptFinishQuizQuestions();
      });
    }

    // Nút Test nhanh 1 chạm: tự động điền mẫu thông tin sinh viên + 1 trong 8 ngành
    if (dom.btnQuickFillInfo) {
      dom.btnQuickFillInfo.addEventListener('click', () => {
        const sampleNames = [
          'Trần Hoàng Nam',
          'Nguyễn Lê Khánh Vy',
          'Lê Minh Khôi',
          'Phạm Ngọc Bảo Trân',
          'Võ Quốc Huy'
        ];
        const idx = Math.floor(Math.random() * sampleNames.length);
        const pickedMajor =
          state.majors.length > 0
            ? state.majors[Math.floor(Math.random() * state.majors.length)]
            : 'Quản trị kinh doanh';

        dom.inputFullname.value = sampleNames[idx];
        dom.inputEmail.value = `hocsinh${Math.floor(100 + Math.random() * 900)}@gmail.com`;
        dom.inputSchool.value = 'THPT Nguyễn Thị Minh Khai';
        dom.inputPhone.value = `09${Math.floor(10000000 + Math.random() * 89999999)}`;
        dom.selectBirthYear.value = String(new Date().getFullYear() - 17);
        renderMajorOptions('', pickedMajor);
        dom.inputConsent.checked = true;
        updateGuardianConsentVisibility();
        clearFormErrors();
        saveLocalState();
        showToast(`Đã điền mẫu thông tin (${pickedMajor})! Nhấn "XEM KẾT QUẢ CỦA TÔI" để xem ngay.`);
      });
    }

    // Chọn đáp án thang 5 mức
    dom.likertOptionsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.likert-option');
      if (!btn) return;
      const val = Number(btn.getAttribute('data-value'));
      if (val >= 1 && val <= 5) {
        handleSelectLikert(val);
      }
    });

    // Phím tắt 1..5 và mũi tên khi đang ở màn hình trắc nghiệm
    document.addEventListener('keydown', (e) => {
      if (state.currentScreen !== 'quiz') return;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      if (e.key >= '1' && e.key <= '5') {
        handleSelectLikert(Number(e.key));
      } else if (e.key === 'ArrowLeft' && state.currentIndex > 0) {
        clearTimeout(state.autoAdvanceTimer);
        state.currentIndex -= 1;
        renderCurrentQuestion(true);
      } else if (e.key === 'ArrowRight') {
        dom.btnNextQuestion.click();
      }
    });

    // Nút Quay lại câu trước
    dom.btnPrevQuestion.addEventListener('click', () => {
      if (state.currentIndex > 0) {
        clearTimeout(state.autoAdvanceTimer);
        state.currentIndex -= 1;
        renderCurrentQuestion(true);
        syncProgressToServer(null, null);
      }
    });

    // Nút Câu tiếp theo / Hoàn thành
    dom.btnNextQuestion.addEventListener('click', () => {
      clearTimeout(state.autoAdvanceTimer);
      const q = state.questions[state.currentIndex];
      if (!q) return;
      const currentAns = Number(state.answers[q.id]);
      if (!(currentAns >= 1 && currentAns <= 5)) {
        dom.quizValidationMsg.textContent = 'Vui lòng chọn một mức độ phù hợp trước khi chuyển sang câu tiếp theo.';
        dom.quizValidationMsg.classList.remove('hidden');
        return;
      }

      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderCurrentQuestion(true);
        syncProgressToServer(null, null);
      } else {
        attemptFinishQuizQuestions();
      }
    });

    // Màn hình 3: Hiện xác nhận của phụ huynh nếu dưới 16 tuổi (Nghị định 13/2023/NĐ-CP)
    dom.selectBirthYear.addEventListener('change', updateGuardianConsentVisibility);

    dom.selectMajor.addEventListener('change', () => {
      updateOtherMajorVisibility();
      if (dom.selectMajor.value === 'Khác' && dom.inputOtherMajor) {
        setTimeout(() => dom.inputOtherMajor.focus(), 50);
      }
      saveLocalState();
    });

    if (dom.inputOtherMajor) {
      dom.inputOtherMajor.addEventListener('input', () => {
        if (dom.inputOtherMajor.value.trim().length >= 2) {
          dom.errOtherMajor.textContent = '';
          dom.inputOtherMajor.classList.remove('input-invalid');
        }
        saveLocalState();
      });
    }

    ['inputFullname', 'inputEmail', 'inputSchool', 'selectBirthYear', 'selectMajor', 'inputConsent'].forEach(
      (key) => {
        dom[key].addEventListener('input', () => saveLocalState());
        dom[key].addEventListener('change', () => saveLocalState());
      }
    );

    dom.inputFullname.addEventListener('input', () => {
      if (dom.inputFullname.value.trim().length >= 2) {
        dom.errFullname.textContent = '';
        dom.inputFullname.classList.remove('input-invalid');
      }
    });

    dom.inputEmail.addEventListener('input', () => {
      if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(dom.inputEmail.value.trim())) {
        dom.errEmail.textContent = '';
        dom.inputEmail.classList.remove('input-invalid');
      }
    });

    dom.inputConsent.addEventListener('change', () => {
      if (dom.inputConsent.checked) {
        dom.errConsent.textContent = '';
      }
    });

    dom.participantForm.addEventListener('submit', handleSubmitParticipantForm);

    dom.btnBackToQuiz.addEventListener('click', () => {
      state.currentIndex = Math.max(0, state.questions.length - 1);
      renderCurrentQuestion(false);
      switchScreen('quiz');
    });

    // Modal Chính sách bảo mật
    dom.btnOpenPrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      dom.privacyModal.classList.remove('hidden');
    });

    dom.btnClosePrivacy.addEventListener('click', () => {
      dom.privacyModal.classList.add('hidden');
    });

    dom.btnAgreePrivacyModal.addEventListener('click', () => {
      dom.inputConsent.checked = true;
      dom.errConsent.textContent = '';
      dom.privacyModal.classList.add('hidden');
      saveLocalState();
    });

    // Màn hình 4: Tải PDF, Chia sẻ, Làm lại
    dom.btnDownloadPdf.addEventListener('click', handleDownloadPdf);
    dom.btnShareResult.addEventListener('click', openShareModal);

    dom.btnRetakeQuiz.addEventListener('click', () => {
      clearLocalState();
      startNewQuizSession();
    });

    dom.btnResultHomeLogo.addEventListener('click', (e) => {
      e.preventDefault();
      clearLocalState();
      state.sessionCode = null;
      state.answers = {};
      state.completedData = null;
      window.history.replaceState({}, '', '/');
      switchScreen('home');
    });

    // Modal Chia sẻ
    dom.btnCloseShare.addEventListener('click', () => {
      dom.shareModal.classList.add('hidden');
    });

    dom.btnCopyLink.addEventListener('click', () => {
      copyText(dom.shareUrlInput.value, 'Đã sao chép liên kết kết quả vào khay nhớ tạm!');
    });

    dom.btnCopySummary.addEventListener('click', () => {
      copyText(dom.shareModal.dataset.summary || dom.shareUrlInput.value, 'Đã sao chép nội dung chia sẻ kết quả!');
    });

    // Đóng modal khi click ra ngoài
    [dom.privacyModal, dom.shareModal, dom.adminModal].filter(Boolean).forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
      });
    });

    // Sự kiện đóng / gửi Modal Mã Quản Trị
    if (dom.btnCloseAdminModal) {
      dom.btnCloseAdminModal.addEventListener('click', () => dom.adminModal.classList.add('hidden'));
    }
    if (dom.btnCancelAdminModal) {
      dom.btnCancelAdminModal.addEventListener('click', () => dom.adminModal.classList.add('hidden'));
    }
    if (dom.adminForm) {
      dom.adminForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        await verifyAndUnlockAdmin(dom.inputAdminCode.value, false);
      });
    }

    // Nút khóa / ẩn lại công cụ quản trị
    document.querySelectorAll('.btn-admin-lock').forEach((btn) => {
      btn.addEventListener('click', lockAdminMode);
    });

    // Mở hộp thoại nhập mã bí mật khi nhấn 5 lần liên tiếp vào dòng bản quyền chân trang (tiện trên điện thoại)
    let secretClickCount = 0;
    let secretClickTimer = null;
    document.querySelectorAll('.admin-secret-trigger').forEach((el) => {
      el.addEventListener('click', () => {
        secretClickCount += 1;
        clearTimeout(secretClickTimer);
        if (secretClickCount >= 5) {
          secretClickCount = 0;
          openAdminModal();
          return;
        }
        secretClickTimer = setTimeout(() => {
          secretClickCount = 0;
        }, 1400);
      });
    });

    // Gõ trực tiếp mã bí mật trên bàn phím (VD: gõ liền "nttu2026") hoặc nhấn Ctrl + Shift + K
    let keyBuffer = '';
    let keyBufferTimer = null;
    document.addEventListener('keydown', (e) => {
      // Tổ hợp phím tắt Ctrl + Shift + K mở khung nhập mã
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openAdminModal();
        return;
      }

      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.ctrlKey || e.altKey || e.metaKey || e.key.length !== 1) return;

      keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-16);
      clearTimeout(keyBufferTimer);
      keyBufferTimer = setTimeout(() => {
        keyBuffer = '';
      }, 2500);

      if (keyBuffer.endsWith('nttuadmin')) {
        keyBuffer = '';
        verifyAndUnlockAdmin('nttuadmin', true);
      } else if (state.currentScreen !== 'quiz' && keyBuffer.endsWith('nttu2026')) {
        keyBuffer = '';
        verifyAndUnlockAdmin('nttu2026', true);
      }
    });
  }

  // ==================== KHỞI CHẠY ỨNG DỤNG ====================
  async function initApp() {
    bindEvents();

    // Khôi phục trạng thái mở khóa quản trị nếu trong cùng phiên tab hiện tại đã nhập đúng mã
    const savedAdminCode = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (savedAdminCode) {
      verifyAndUnlockAdmin(savedAdminCode, true);
    } else {
      applyAdminVisibility('');
    }

    try {
      const res = await fetch(apiUrl('/api/bootstrap'));
      const data = await res.json();
      if (res.ok && data.ok) {
        state.questions = data.questions || [];
        state.majors = data.majors || [];
        state.faculties = data.faculties || [];
        state.academicYears = data.academicYears || [];
        dom.homeQuestionCount.textContent = `${data.questionCount} câu hỏi`;
        populateFormDropdowns();

        // Nếu đã cấu hình Supabase Storage (nttu-media), ưu tiên nạp Logo/Media từ CDN Supabase kèm fallback local
        if (data.mediaBaseUrl) {
          document.querySelectorAll('img[src^="/assets/"]').forEach((img) => {
            const localSrc = img.getAttribute('src');
            const fileName = localSrc.replace(/^\/assets\//, '');
            img.onerror = () => {
              img.onerror = null;
              img.src = localSrc;
            };
            img.src = `${data.mediaBaseUrl}/${fileName}`;
          });
        }
      }
    } catch {
      showToast('Không thể tải dữ liệu câu hỏi từ máy chủ.');
    }

    // 1. Ưu tiên kiểm tra link chia sẻ kết quả ?session=NTTU-...
    const params = new URLSearchParams(window.location.search);
    const urlSessionCode = params.get('session');
    const localSaved = loadLocalState();

    if (urlSessionCode) {
      const ok = await restoreSessionFromCode(urlSessionCode, 'quiz', localSaved);
      if (ok) return;
    }

    // 2. Khôi phục tiến trình nếu người dùng tải lại trang trong quá trình làm bài
    if (localSaved && localSaved.sessionCode) {
      await restoreSessionFromCode(localSaved.sessionCode, localSaved.currentScreen || 'home', localSaved);
    }
  }

  initApp();
})();
