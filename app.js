/* ==========================================================================
   PHYSICS DETECTIVE - Main Application Controller & Router (Grade 11 Electric Field)
   Coordinates UI, 60 FPS Electrostatic & Field Loop, Dynamic Case Controls & Admin Routing
   ========================================================================== */

// 1. PIN Quản trị viên bí mật (Mặc định: 10112026)
const ADMIN_PIN = "10112026";

// 2. Global Navigation & Modal Controls
window.openPedagogyGuide = function () {
  const modal = document.getElementById('pedagogyGuideModal');
  if (modal) modal.classList.add('active');
};

window.closePedagogyGuide = function () {
  const modal = document.getElementById('pedagogyGuideModal');
  if (modal) modal.classList.remove('active');
};

window.runTutorialBắtBẻ = function (isCorrect) {
  const hpEl = document.getElementById('tutorialSophosHp');
  const rewardBox = document.getElementById('tutorialRewardBox');
  const actionBox = document.getElementById('tutorialActionBox');
  const startBtn = document.getElementById('btnStartGameFromTutorial');

  if (isCorrect) {
    if (window.audioFX) window.audioFX.playSuccess();
    if (hpEl) {
      hpEl.innerText = 'HP: 0/100 (BỊ HẠ GỤC!)';
      hpEl.style.color = 'var(--green)';
    }
    if (actionBox) {
      actionBox.querySelectorAll('button').forEach(b => {
        b.disabled = true;
        b.style.pointerEvents = 'none';
        b.style.opacity = '0.7';
      });
    }
    if (rewardBox) rewardBox.style.display = 'block';
    if (startBtn) {
      startBtn.innerText = '🚀 Vào Phá Án Vụ 1 Ngay ➜';
      startBtn.classList.add('btn-success');
    }
    if (window.investigationEngine && !window.investigationEngine.onboardingBonusAwarded) {
      window.investigationEngine.onboardingBonusAwarded = true;
      window.investigationEngine.recalculateScore();
    }
    if (window.showToast) {
      window.showToast('⚡ +50 Điểm Khởi Động! Bạn đã hiểu nguyên lý Lồng Faraday (E_trong = 0)!');
    }
  } else {
    if (window.audioFX) window.audioFX.playAlert();
    if (window.showToast) {
      window.showToast('⚠️ Đó là bẫy ngụy biện chết người của Dr. Sophos! Hãy bấm nút [BẮT BẺ NGAY] để xem giải thích Lồng Faraday!');
    }
  }
};

window.toggleGuideDetail = function () {
  const detail = document.getElementById('guideStepsDetail');
  const btn = document.getElementById('btnToggleGuideDetail');
  if (detail) {
    const isHidden = detail.style.display === 'none' || !detail.style.display;
    detail.style.display = isHidden ? 'block' : 'none';
    if (btn) btn.innerText = isHidden ? 'Ẩn 5 bước điều tra chi tiết ▲' : '📋 Xem 5 bước điều tra chi tiết ▼';
  }
};

// Mobile Quick Jump & Smooth Scroll (Dossier <-> Sandbox)
window.toggleMobileView = function () {
  const sim = document.querySelector('.sim-container') || document.querySelectorAll('.panel')[1];
  const dossier = document.getElementById('investigationContent');
  const pill = document.getElementById('mobileJumpPill');
  if (!sim || !dossier) return;

  const simRect = sim.getBoundingClientRect();
  if (simRect.top < window.innerHeight * 0.5) {
    dossier.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (pill) pill.innerHTML = '🔬 Xem Mô Phỏng';
  } else {
    sim.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (pill) pill.innerHTML = '📋 Lên Bảng Phá Án';
  }
};

window.scrollToSimulation = function () {
  const sim = document.querySelector('.sim-container') || document.querySelectorAll('.panel')[1];
  if (sim) sim.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const pill = document.getElementById('mobileJumpPill');
  if (pill) pill.innerHTML = '📋 Lên Bảng Phá Án';
};

window.scrollToInvestigation = function () {
  const dossier = document.getElementById('investigationContent');
  if (dossier) dossier.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const pill = document.getElementById('mobileJumpPill');
  if (pill) pill.innerHTML = '🔬 Xem Mô Phỏng';
};

window.addEventListener('scroll', () => {
  const pill = document.getElementById('mobileJumpPill');
  if (!pill || window.innerWidth > 768) return;
  const sim = document.querySelector('.sim-container');
  if (sim) {
    const rect = sim.getBoundingClientRect();
    pill.innerHTML = rect.top <= window.innerHeight * 0.4 ? '📋 Lên Bảng Phá Án' : '🔬 Xem Mô Phỏng';
  }
}, { passive: true });

// 3. Global Toast Notification Function
window.showToast = function (msg) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>⚡</span> <span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
};

// 4. Modal PIN Verification Logic for Admin Access
window.openAdminPinModal = function () {
  const modal = document.getElementById('adminPinModal');
  const input = document.getElementById('adminPinInput');
  const error = document.getElementById('adminPinError');
  if (error) error.style.display = 'none';
  if (input) {
    input.value = '';
    input.type = 'password';
  }
  if (modal) modal.classList.add('active');
  setTimeout(() => {
    if (input) input.focus();
  }, 120);
};

window.cancelAdminPin = function () {
  const modal = document.getElementById('adminPinModal');
  if (modal) modal.classList.remove('active');
  sessionStorage.removeItem('admin_unlocked');
  const cleanUrl = (window.location.origin && window.location.origin !== 'null')
    ? window.location.origin + window.location.pathname
    : window.location.href.split('?')[0];
  window.location.replace(cleanUrl);
};

window.togglePinVisibility = function () {
  const input = document.getElementById('adminPinInput');
  const btn = document.getElementById('btnTogglePinVisibility');
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    if (btn) btn.innerText = '🙈';
  } else {
    input.type = 'password';
    if (btn) btn.innerText = '👁️';
  }
};

window.submitAdminPin = function () {
  const input = document.getElementById('adminPinInput');
  const error = document.getElementById('adminPinError');
  const modal = document.getElementById('adminPinModal');
  const val = input ? input.value.trim() : '';

  if (val === ADMIN_PIN) {
    if (error) error.style.display = 'none';
    if (modal) modal.classList.remove('active');
    sessionStorage.setItem('admin_unlocked', 'true');
    renderAdminDashboard();
    if (window.showToast) window.showToast('✅ Đã xác thực thành công mã PIN quản trị!');
  } else {
    if (error) {
      error.innerText = '❌ Mã PIN không chính xác! Vui lòng nhập đúng mã 10112026 hoặc bấm Quay lại giao diện học sinh.';
      error.style.display = 'block';
    }
    if (input) {
      input.value = '';
      input.focus();
    }
  }
};

// 5. Admin Dashboard & Student View Switching Helpers
window.switchToStudentView = function () {
  sessionStorage.removeItem('admin_unlocked');
  const cleanUrl = (window.location.origin && window.location.origin !== 'null')
    ? window.location.origin + window.location.pathname
    : window.location.href.split('?')[0];
  window.location.replace(cleanUrl);
};

window.logoutAdmin = function () {
  sessionStorage.removeItem('admin_unlocked');
  alert('Đã đăng xuất khỏi phiên làm việc Quản trị viên!');
  const cleanUrl = (window.location.origin && window.location.origin !== 'null')
    ? window.location.origin + window.location.pathname
    : window.location.href.split('?')[0];
  window.location.replace(cleanUrl);
};

window.refreshAdminDashboard = function () {
  if (window.investigationEngine) {
    window.investigationEngine.loadSavedProfile();
    window.investigationEngine.loadSavedAnswers();
  }
  renderAdminDashboard();
  if (window.showToast) window.showToast('🔄 Đã làm mới số liệu NCKH Sư Phạm!');
};

window.resetStudentData = function () {
  if (confirm('Bạn có chắc chắn muốn xóa toàn bộ kết quả bài làm của thí sinh hiện tại để kiểm tra lượt mới không?')) {
    try {
      localStorage.removeItem('physics_e11_student_answers');
      localStorage.removeItem('physics_e11_student_profile');
      localStorage.removeItem('physics_e11_solved_cases');
    } catch (e) {}

    if (window.investigationEngine) {
      window.investigationEngine.resetAllProgress();
      window.investigationEngine.studentProfile = { name: '', className: '', schoolName: '', registeredAt: null };
      window.investigationEngine.syncStudentDisplay();
    }
    renderAdminDashboard();
    alert('Đã xóa dữ liệu thí sinh hiện tại thành công!');
  }
};

// Google Sheets Integration Handlers
window.saveGoogleSheetsUrl = function () {
  const input = document.getElementById('googleSheetsUrlInput');
  const badge = document.getElementById('googleSheetsStatusBadge');
  const fb = document.getElementById('googleSheetsFeedback');
  if (!input) return;

  const url = input.value.trim();
  if (url && !url.startsWith('http')) {
    if (fb) {
      fb.style.display = 'block';
      fb.style.color = 'var(--crimson)';
      fb.innerText = '❌ Đường link không hợp lệ! Vui lòng dán link Web App của Google Apps Script bắt đầu bằng https://script.google.com/...';
    }
    return;
  }

  try {
    if (url) {
      localStorage.setItem('physics_google_sheets_url', url);
      if (badge) {
        badge.innerText = '🟢 Đã Cấu Hình Webhook';
        badge.style.background = 'rgba(34,197,94,0.15)';
        badge.style.color = 'var(--green)';
      }
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = 'var(--green)';
        fb.innerText = '✅ Đã lưu cấu hình Google Sheets thành công! Dữ liệu học sinh nộp bài sẽ tự động gửi về đây.';
      }
      if (window.showToast) window.showToast('✅ Đã lưu liên kết Google Sheets!');
    } else {
      localStorage.removeItem('physics_google_sheets_url');
      if (badge) {
        badge.innerText = '⏳ Chưa cấu hình Webhook URL';
        badge.style.background = 'rgba(234,179,8,0.15)';
        badge.style.color = 'var(--amber)';
      }
      if (fb) {
        fb.style.display = 'block';
        fb.style.color = 'var(--text-muted)';
        fb.innerText = 'ℹ️ Đã xóa liên kết Google Sheets.';
      }
    }
  } catch (e) {
    console.error(e);
  }
};

window.testGoogleSheetsConnection = async function () {
  const input = document.getElementById('googleSheetsUrlInput');
  const fb = document.getElementById('googleSheetsFeedback');
  const url = (input && input.value.trim()) ? input.value.trim() : (window.GOOGLE_SHEETS_URL || localStorage.getItem('physics_google_sheets_url') || '');

  if (!url || !url.startsWith('http')) {
    alert('Vui lòng dán đường link Web App Google Apps Script trước khi kiểm tra!');
    return;
  }

  if (fb) {
    fb.style.display = 'block';
    fb.style.color = 'var(--cyan)';
    fb.innerText = '⏳ Đang gửi dữ liệu kiểm tra Chương Điện Trường (Vật lý 11) tới Google Sheets...';
  }

  const testPayload = {
    id: 'test_e11_' + Date.now(),
    curriculumChapter: 'Chương Điện Trường - Vật lý 11 (GDPT 2018)',
    studentProfile: {
      name: 'Kiểm Tra Kết Nối (Điện Trường 11)',
      className: 'Test-11A1',
      schoolName: 'Hệ Thống NCKH Sư Phạm Vật Lý 11',
      registeredAt: new Date().toISOString()
    },
    score: 900,
    solvedCasesCount: 6,
    solvedCaseIds: ['case1', 'case2', 'case3', 'case4', 'case5', 'case6'],
    facione: { t1: 100, t2: 100, t3: 100, t4: 100 },
    completedAt: new Date().toISOString(),
    studentAnswers: {}
  };

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(testPayload)
    });
    if (fb) {
      fb.style.display = 'block';
      fb.style.color = 'var(--green)';
      fb.innerText = '🚀 Đã gửi tín hiệu kiểm tra thành công! Hãy mở Google Sheets để xác nhận dòng "Kiểm Tra Kết Nối (Điện Trường 11)".';
    }
    if (window.showToast) window.showToast('🚀 Đã gửi kiểm tra kết nối Google Sheets!');
  } catch (err) {
    if (fb) {
      fb.style.display = 'block';
      fb.style.color = 'var(--crimson)';
      fb.innerText = '❌ Gặp lỗi khi gửi tới Google Sheets: ' + err.message;
    }
  }
};

window.syncAllRecordsToGoogleSheets = async function () {
  if (!window.investigationEngine) return;
  const res = await window.investigationEngine.syncAllRecordsToGoogleSheets();
  if (res.success) {
    alert(`🎉 Đã đồng bộ thành công ${res.count} bản ghi bài làm lên Google Sheets!`);
  } else {
    alert(`⚠️ ${res.message || 'Không thể đồng bộ lên Google Sheets. Vui lòng kiểm tra lại URL!'}`);
  }
};

// 6. Light / Dark Theme Management
const THEME_KEY = 'physics-detective-theme';

function applyTheme(theme) {
  const dark = theme === 'dark';
  const root = document.documentElement;
  root.classList.add('theme-switching');
  if (dark) root.setAttribute('data-theme', 'dark');
  else root.removeAttribute('data-theme');
  void root.offsetWidth;
  root.classList.remove('theme-switching');

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', dark ? '#121212' : '#FBFBF9');

  const themeIcon = document.getElementById('themeBtnIcon');
  const themeLabel = document.getElementById('themeBtnLabel');
  const btnTheme = document.getElementById('btnToggleTheme');
  if (themeIcon) themeIcon.textContent = dark ? '🌙' : '☀️';
  if (themeLabel) themeLabel.textContent = dark ? 'Tối' : 'Sáng';
  if (btnTheme) {
    btnTheme.setAttribute('aria-pressed', String(dark));
    btnTheme.title = dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối';
  }

  const themeIconAdmin = document.getElementById('themeBtnIconAdmin');
  const themeLabelAdmin = document.getElementById('themeBtnLabelAdmin');
  const btnThemeAdmin = document.getElementById('btnToggleThemeAdmin');
  if (themeIconAdmin) themeIconAdmin.textContent = dark ? '🌙' : '☀️';
  if (themeLabelAdmin) themeLabelAdmin.textContent = dark ? 'Tối' : 'Sáng';
  if (btnThemeAdmin) {
    btnThemeAdmin.setAttribute('aria-pressed', String(dark));
    btnThemeAdmin.title = dark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối';
  }

  document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: dark ? 'dark' : 'light' } }));
}

function initTheme() {
  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch (e) {}
  applyTheme(savedTheme);

  const toggleHandler = () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    applyTheme(next);
  };

  const btnTheme = document.getElementById('btnToggleTheme');
  if (btnTheme) btnTheme.addEventListener('click', toggleHandler);

  const btnThemeAdmin = document.getElementById('btnToggleThemeAdmin');
  if (btnThemeAdmin) btnThemeAdmin.addEventListener('click', toggleHandler);
}

// 7. Dynamic Case Parameter Controls Builder (Cases 1–6)
function renderDynamicParamsForCase(caseModule) {
  const box = document.getElementById('dynamicParamsBox');
  const engine = window.physicsEngine;
  if (!box || !engine || !engine.state) return;
  const s = engine.state;

  if (caseModule === 'case1') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC1Q1">Điện tích A (q₁):</label>
            <span class="param-ctrl-val" id="valC1Q1">${s.q1 >= 0 ? '+' : ''}${s.q1.toFixed(1)} μC</span>
          </div>
          <input type="range" id="sliderC1Q1" min="-10" max="10" step="0.5" value="${s.q1}">
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC1Q2">Điện tích B (q₂):</label>
            <span class="param-ctrl-val" id="valC1Q2">${s.q2 >= 0 ? '+' : ''}${s.q2.toFixed(1)} μC</span>
          </div>
          <input type="range" id="sliderC1Q2" min="-10" max="10" step="0.5" value="${s.q2}">
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC1R">Khoảng cách (r):</label>
            <span class="param-ctrl-val" id="valC1R">${s.rCm.toFixed(1)} cm</span>
          </div>
          <input type="range" id="sliderC1R" min="4" max="25" step="0.5" value="${s.rCm}">
        </div>
      </div>
    `;

    document.getElementById('sliderC1Q1').addEventListener('input', (e) => {
      s.q1 = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('change_q1');
      window.syncDynamicParamValues();
    });
    document.getElementById('sliderC1Q2').addEventListener('input', (e) => {
      s.q2 = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('change_q2');
      window.syncDynamicParamValues();
    });
    document.getElementById('sliderC1R').addEventListener('input', (e) => {
      s.rCm = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('change_r');
      window.syncDynamicParamValues();
    });
  } else if (caseModule === 'case2') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC2Q">Điện tích nguồn (Q):</label>
            <span class="param-ctrl-val" id="valC2Q">${s.sourceQ >= 0 ? '+' : ''}${s.sourceQ.toFixed(1)} μC</span>
          </div>
          <input type="range" id="sliderC2Q" min="-10" max="10" step="0.5" value="${s.sourceQ}">
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC2TestQ">Điện tích thử (q):</label>
            <span class="param-ctrl-val" id="valC2TestQ">+${s.testQ.toFixed(1)} nC</span>
          </div>
          <input type="range" id="sliderC2TestQ" min="0.5" max="10" step="0.5" value="${s.testQ}">
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC2R">Khoảng cách M (r):</label>
            <span class="param-ctrl-val" id="valC2R">${s.rMeters.toFixed(1)} m</span>
          </div>
          <input type="range" id="sliderC2R" min="1.2" max="5.0" step="0.2" value="${s.rMeters}">
        </div>
      </div>
    `;

    document.getElementById('sliderC2Q').addEventListener('input', (e) => {
      let v = parseFloat(e.target.value);
      if (Math.abs(v) < 0.5) v = 0.5;
      s.sourceQ = v;
      engine.recomputePhysics();
      engine.recordInteraction('change_Q');
      window.syncDynamicParamValues();
    });
    document.getElementById('sliderC2TestQ').addEventListener('input', (e) => {
      s.testQ = parseFloat(e.target.value);
      s.isTestRemoved = false;
      engine.recomputePhysics();
      engine.recordInteraction('change_q_test');
      window.syncCaseControls();
    });
    document.getElementById('sliderC2R').addEventListener('input', (e) => {
      s.rMeters = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('drag_probe');
      window.syncDynamicParamValues();
    });
  } else if (caseModule === 'case3') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label>Chế độ cặp điện tích A, B:</label>
          </div>
          <div class="segmented-toggle">
            <button type="button" class="seg-btn ${s.pairMode === 'opposite' ? 'active-crimson' : ''}" id="btnC3Opposite">
              ➕➖ Trái dấu (+Q / −Q)
            </button>
            <button type="button" class="seg-btn ${s.pairMode === 'same' ? 'active' : ''}" id="btnC3Same">
              ➕➕ Cùng dấu (+Q / +Q)
            </button>
          </div>
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC3Q">Độ lớn điện tích |Q|:</label>
            <span class="param-ctrl-val" id="valC3Q">${s.absQ.toFixed(1)} μC</span>
          </div>
          <input type="range" id="sliderC3Q" min="1" max="8" step="0.5" value="${s.absQ}">
          <small style="font-size:0.73rem; color:var(--text-muted);" id="valC3ProbePos">
            Tọa độ đầu dò M: (${s.probeOffsetX.toFixed(1)}, ${s.probeOffsetY.toFixed(1)}) cm
          </small>
        </div>
      </div>
    `;

    document.getElementById('btnC3Opposite').addEventListener('click', () => {
      s.pairMode = 'opposite';
      engine.recomputePhysics();
      engine.recordInteraction('toggle_pair_mode');
      if (window.audioFX) window.audioFX.playClick();
      renderDynamicParamsForCase('case3');
    });
    document.getElementById('btnC3Same').addEventListener('click', () => {
      s.pairMode = 'same';
      engine.recomputePhysics();
      engine.recordInteraction('toggle_pair_mode');
      if (window.audioFX) window.audioFX.playClick();
      renderDynamicParamsForCase('case3');
    });
    document.getElementById('sliderC3Q').addEventListener('input', (e) => {
      s.absQ = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('change_Q3');
      window.syncDynamicParamValues();
    });
  } else if (caseModule === 'case4') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head"><label>Loại hạt mang điện:</label></div>
          <div class="segmented-toggle">
            <button type="button" class="seg-btn ${s.particleType === 'electron' ? 'active' : ''}" id="btnC4Electron">
              🔵 Electron (q = −e &lt; 0)
            </button>
            <button type="button" class="seg-btn ${s.particleType === 'proton' ? 'active-crimson' : ''}" id="btnC4Proton">
              🔴 Proton (q = +e &gt; 0)
            </button>
          </div>
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head"><label>Tuyến đường khảo sát A ➔ B:</label></div>
          <div class="segmented-toggle">
            <button type="button" class="seg-btn ${s.pathMode === 'all' ? 'active' : ''}" data-path="all">Cả 3 đường</button>
            <button type="button" class="seg-btn ${s.pathMode === 'straight' ? 'active' : ''}" data-path="straight">Thẳng</button>
            <button type="button" class="seg-btn ${s.pathMode === 'curve' ? 'active' : ''}" data-path="curve">Cong</button>
            <button type="button" class="seg-btn ${s.pathMode === 'zigzag' ? 'active-amber' : ''}" data-path="zigzag">Zíc-zắc (3x)</button>
          </div>
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC4E">Điện trường đều (E):</label>
            <span class="param-ctrl-val" id="valC4E">${s.fieldE} V/m</span>
          </div>
          <input type="range" id="sliderC4E" min="200" max="1000" step="50" value="${s.fieldE}">
        </div>
      </div>
    `;

    document.getElementById('btnC4Electron').addEventListener('click', () => {
      s.particleType = 'electron';
      s.progress = 0;
      engine.recomputePhysics();
      engine.recordInteraction('toggle_particle');
      if (window.audioFX) window.audioFX.playClick();
      renderDynamicParamsForCase('case4');
    });
    document.getElementById('btnC4Proton').addEventListener('click', () => {
      s.particleType = 'proton';
      s.progress = 0;
      engine.recomputePhysics();
      engine.recordInteraction('toggle_particle');
      if (window.audioFX) window.audioFX.playClick();
      renderDynamicParamsForCase('case4');
    });
    box.querySelectorAll('[data-path]').forEach(btn => {
      btn.addEventListener('click', () => {
        s.pathMode = btn.dataset.path;
        s.progress = 0;
        engine.recomputePhysics();
        engine.recordInteraction('select_path');
        if (window.audioFX) window.audioFX.playClick();
        renderDynamicParamsForCase('case4');
      });
    });
    document.getElementById('sliderC4E').addEventListener('input', (e) => {
      s.fieldE = parseInt(e.target.value, 10);
      engine.recomputePhysics();
      engine.recordInteraction('select_path');
      window.syncDynamicParamValues();
    });
  } else if (caseModule === 'case5') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC5U">Hiệu điện thế lái tia (U):</label>
            <span class="param-ctrl-val" id="valC5U">${s.voltageU} V</span>
          </div>
          <input type="range" id="sliderC5U" min="0" max="500" step="25" value="${s.voltageU}">
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC5V0">Vận tốc phun ngang (v₀):</label>
            <span class="param-ctrl-val" id="valC5V0">${s.v0} m/s</span>
          </div>
          <input type="range" id="sliderC5V0" min="12" max="45" step="1" value="${s.v0}">
        </div>
      </div>
    `;

    document.getElementById('sliderC5U').addEventListener('input', (e) => {
      s.voltageU = parseInt(e.target.value, 10);
      s.dropletX_m = 0;
      s.dropletY_m = 0;
      s.vy = 0;
      s.trail = [];
      engine.recomputePhysics();
      engine.recordInteraction('change_U');
      window.syncDynamicParamValues();
    });
    document.getElementById('sliderC5V0').addEventListener('input', (e) => {
      s.v0 = parseInt(e.target.value, 10);
      s.dropletX_m = 0;
      s.dropletY_m = 0;
      s.vy = 0;
      s.trail = [];
      engine.recomputePhysics();
      engine.recordInteraction('change_v0');
      window.syncDynamicParamValues();
    });
  } else if (caseModule === 'case6') {
    box.innerHTML = `
      <div class="param-cards-grid">
        <div class="param-ctrl-card">
          <div class="param-ctrl-head"><label>Trạng thái Công tắc Khóa K:</label></div>
          <div class="segmented-toggle">
            <button type="button" class="seg-btn ${!s.switchConnected ? 'active-crimson' : ''}" id="btnC6Disconnect">
              ✂️ NGẮT NGUỒN (Q = const)
            </button>
            <button type="button" class="seg-btn ${s.switchConnected ? 'active' : ''}" id="btnC6Connect">
              🔌 ĐÓNG NGUỒN (U = 100V)
            </button>
          </div>
        </div>
        <div class="param-ctrl-card">
          <div class="param-ctrl-head">
            <label for="sliderC6D">Khoảng cách 2 bản tụ (d):</label>
            <span class="param-ctrl-val" id="valC6D">${s.dRatio.toFixed(1)}x d₀</span>
          </div>
          <input type="range" id="sliderC6D" min="1.0" max="3.0" step="0.1" value="${s.dRatio}">
        </div>
      </div>
    `;

    document.getElementById('btnC6Disconnect').addEventListener('click', () => {
      s.switchConnected = false;
      engine.recomputePhysics();
      engine.recordInteraction('toggle_switch_K');
      if (window.audioFX) window.audioFX.playClick();
      window.syncCaseControls();
      showToast('✂️ ĐÃ NGẮT KHỎA K: Điện tích Q bị cô lập không đổi trên hai bản tụ!');
    });
    document.getElementById('btnC6Connect').addEventListener('click', () => {
      s.switchConnected = true;
      engine.recomputePhysics();
      engine.recordInteraction('toggle_switch_K');
      if (window.audioFX) window.audioFX.playClick();
      window.syncCaseControls();
      showToast('🔌 ĐÃ ĐÓNG KHÓA K: Tụ điện nối nguồn giữ hiệu điện thế U = 100 V không đổi!');
    });
    document.getElementById('sliderC6D').addEventListener('input', (e) => {
      s.dRatio = parseFloat(e.target.value);
      engine.recomputePhysics();
      engine.recordInteraction('change_d');
      window.syncDynamicParamValues();
    });
  }
}

window.syncDynamicParamValues = function () {
  const engine = window.physicsEngine;
  if (!engine || !engine.state) return;
  const s = engine.state;

  if (engine.currentCase === 'case1') {
    const q1El = document.getElementById('valC1Q1');
    const q2El = document.getElementById('valC1Q2');
    const rEl = document.getElementById('valC1R');
    const rSlider = document.getElementById('sliderC1R');
    if (q1El) q1El.innerText = `${s.q1 >= 0 ? '+' : ''}${s.q1.toFixed(1)} μC`;
    if (q2El) q2El.innerText = `${s.q2 >= 0 ? '+' : ''}${s.q2.toFixed(1)} μC`;
    if (rEl) rEl.innerText = `${s.rCm.toFixed(1)} cm`;
    if (rSlider && document.activeElement !== rSlider) rSlider.value = s.rCm;
  } else if (engine.currentCase === 'case2') {
    const qEl = document.getElementById('valC2Q');
    const tqEl = document.getElementById('valC2TestQ');
    const rEl = document.getElementById('valC2R');
    const rSlider = document.getElementById('sliderC2R');
    if (qEl) qEl.innerText = `${s.sourceQ >= 0 ? '+' : ''}${s.sourceQ.toFixed(1)} μC`;
    if (tqEl) tqEl.innerText = `+${s.testQ.toFixed(1)} nC`;
    if (rEl) rEl.innerText = `${s.rMeters.toFixed(1)} m`;
    if (rSlider && document.activeElement !== rSlider) rSlider.value = s.rMeters;
  } else if (engine.currentCase === 'case3') {
    const qEl = document.getElementById('valC3Q');
    const posEl = document.getElementById('valC3ProbePos');
    if (qEl) qEl.innerText = `${s.absQ.toFixed(1)} μC`;
    if (posEl) posEl.innerText = `Tọa độ đầu dò M: (${s.probeOffsetX.toFixed(1)}, ${s.probeOffsetY.toFixed(1)}) cm`;
  } else if (engine.currentCase === 'case4') {
    const eEl = document.getElementById('valC4E');
    if (eEl) eEl.innerText = `${s.fieldE} V/m`;
  } else if (engine.currentCase === 'case5') {
    const uEl = document.getElementById('valC5U');
    const vEl = document.getElementById('valC5V0');
    if (uEl) uEl.innerText = `${s.voltageU} V`;
    if (vEl) vEl.innerText = `${s.v0} m/s`;
  } else if (engine.currentCase === 'case6') {
    const dEl = document.getElementById('valC6D');
    const dSlider = document.getElementById('sliderC6D');
    if (dEl) dEl.innerText = `${s.dRatio.toFixed(1)}x d₀`;
    if (dSlider && document.activeElement !== dSlider) dSlider.value = s.dRatio;
  }
};

// 8. Student Game Engine Initialization (Runs once)
let isGameInitialized = false;

function initStudentGameOnce() {
  if (isGameInitialized) return;
  isGameInitialized = true;

  if (!window.physicsEngine && window.PhysicsEngine) {
    window.physicsEngine = new window.PhysicsEngine();
  }

  const renderer = new VectorRenderer('physicsCanvas');
  window.vectorRenderer = renderer;

  window.addEventListener('resize', () => {
    if (renderer) renderer.resize();
  });
  renderer.resize();

  // Initialize Case Selector Chips
  const caseBar = document.getElementById('caseSelectorBar');
  let suppressClick = false;

  if (caseBar) {
    caseBar.innerHTML = window.CASES_DATA.map((c, idx) => `
      <div class="case-chip ${idx === 0 ? 'active' : ''}" data-case-index="${idx}">
        <span>⚡ Vụ án ${idx + 1}: ${(c.title.split(':')[1] || c.title).trim()}</span>
      </div>
    `).join('');

    caseBar.addEventListener('click', (e) => {
      if (suppressClick) {
        suppressClick = false;
        return;
      }
      const chip = e.target.closest('.case-chip');
      if (!chip) return;

      if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
        window.investigationEngine.openProfileModal();
        return;
      }

      const idx = parseInt(chip.dataset.caseIndex, 10);
      if (!isNaN(idx) && window.investigationEngine) {
        if (window.audioFX) window.audioFX.playClick();
        window.investigationEngine.loadCase(idx);
      }
    });

    // Horizontal Drag Scrolling for Case Bar
    let pointerDown = false;
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    const DRAG_THRESHOLD = 8;

    const btnScrollRight = document.getElementById('btnCaseScrollRight');
    const btnScrollLeft = document.getElementById('btnCaseScrollLeft');
    let cachedMaxScroll = 0;

    const syncButtonsState = () => {
      if (!btnScrollRight || !btnScrollLeft) return;
      if (cachedMaxScroll <= 10) {
        btnScrollRight.classList.add('hidden');
        btnScrollLeft.classList.add('hidden');
        return;
      }
      const atEnd = caseBar.scrollLeft >= cachedMaxScroll - 20;
      btnScrollLeft.classList.toggle('hidden', !atEnd);
      btnScrollRight.classList.toggle('hidden', atEnd);
    };

    const updateScrollMetrics = () => {
      cachedMaxScroll = Math.max(0, caseBar.scrollWidth - caseBar.clientWidth);
      caseBar.classList.toggle('is-scrollable', cachedMaxScroll > 10);
      syncButtonsState();
    };
    window.syncCaseScrollCircles = updateScrollMetrics;

    if (btnScrollRight) {
      btnScrollRight.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.audioFX) window.audioFX.playClick();
        updateScrollMetrics();
        caseBar.scrollTo({ left: cachedMaxScroll, behavior: 'smooth' });
      });
    }
    if (btnScrollLeft) {
      btnScrollLeft.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (window.audioFX) window.audioFX.playClick();
        caseBar.scrollTo({ left: 0, behavior: 'smooth' });
      });
    }

    let scrollTicking = false;
    caseBar.addEventListener('scroll', () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          syncButtonsState();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    }, { passive: true });

    caseBar.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.pointerType === 'touch') return;
      pointerDown = true;
      isDragging = false;
      suppressClick = false;
      startX = e.clientX;
      startScrollLeft = caseBar.scrollLeft;
    });

    caseBar.addEventListener('pointermove', (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - startX;
      if (!isDragging && Math.abs(dx) > DRAG_THRESHOLD) {
        isDragging = true;
        suppressClick = true;
        caseBar.classList.add('dragging');
        try { caseBar.setPointerCapture(e.pointerId); } catch (err) {}
      }
      if (isDragging) {
        e.preventDefault();
        caseBar.scrollLeft = startScrollLeft - dx;
      }
    });

    const endDrag = (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      if (isDragging) {
        isDragging = false;
        caseBar.classList.remove('dragging');
        try {
          if (e && e.pointerId && caseBar.hasPointerCapture && caseBar.hasPointerCapture(e.pointerId)) {
            caseBar.releasePointerCapture(e.pointerId);
          }
        } catch (err) {}
      }
    };

    caseBar.addEventListener('pointerup', endDrag);
    caseBar.addEventListener('pointercancel', endDrag);
    window.addEventListener('blur', endDrag);

    updateScrollMetrics();
    window.addEventListener('resize', updateScrollMetrics);
  }

  // Bind Simulation Control Buttons
  const btnRun = document.getElementById('btnRunSim');
  const btnReset = document.getElementById('btnResetSim');
  const btnAction = document.getElementById('btnSpecialAction');
  const envSelect = document.getElementById('envSelect');
  const envSelectRow = document.getElementById('envSelectRow');
  const speedSelectRow = document.getElementById('speedSelectRow');

  function updateRunButtonState() {
    if (!btnRun || !window.physicsEngine) return;
    if (window.physicsEngine.isRunning) {
      btnRun.innerHTML = '⏸ Tạm Dừng';
      btnRun.className = 'btn btn-amber';
    } else {
      const c = window.physicsEngine.currentCase;
      if (c === 'case4') btnRun.innerHTML = '▶ Phóng Hạt (3 Tuyến)';
      else if (c === 'case5') btnRun.innerHTML = '▶ Phun Giọt Mực';
      else if (c === 'case6') btnRun.innerHTML = '▶ Kéo Giãn Bản Tụ 2x';
      else btnRun.innerHTML = '▶ Chạy Kiểm Chứng';
      btnRun.className = 'btn btn-success';
    }
  }
  window.updateRunButtonState = updateRunButtonState;

  function syncCaseControls() {
    updateRunButtonState();
    const c = window.investigationEngine ? window.investigationEngine.getCurrentCase() : null;
    if (!c || !window.physicsEngine) return;

    const mod = c.simModule;
    const s = window.physicsEngine.state || {};

    // Hiển thị menu 6 môi trường điện môi cho Vụ 1, Vụ 2 và Vụ 6
    const showDielectric = mod === 'case1' || mod === 'case2' || mod === 'case6';
    if (envSelectRow) envSelectRow.style.display = showDielectric ? 'flex' : 'none';
    if (envSelect && showDielectric) envSelect.value = window.physicsEngine.currentEnv;

    if (speedSelectRow) {
      speedSelectRow.style.display = (mod === 'case4' || mod === 'case5' || mod === 'case1') ? 'flex' : 'none';
    }

    renderDynamicParamsForCase(mod);

    if (!btnAction) return;
    if (mod === 'case2') {
      btnAction.style.display = 'inline-flex';
      btnAction.innerText = s.isTestRemoved ? '🧪 Đặt Lại q Vào Điểm M' : '🧲 Rút Bỏ q Khỏi Trường';
    } else if (mod === 'case3') {
      btnAction.style.display = 'inline-flex';
      btnAction.innerText = '🎯 Đưa M Về Trung Điểm AB';
    } else if (mod === 'case5') {
      btnAction.style.display = 'inline-flex';
      btnAction.innerText = s.topPositive ? '🔄 Đảo Cực (Đang: Trên + / Dưới −)' : '🔄 Đảo Cực (Đang: Trên − / Dưới +)';
    } else {
      btnAction.style.display = 'none';
    }
  }
  window.syncCaseControls = syncCaseControls;

  // Load First Case
  window.investigationEngine.loadCase(0);
  syncCaseControls();

  if (envSelect) {
    envSelect.addEventListener('change', (e) => {
      if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
        window.investigationEngine.openProfileModal();
        return;
      }
      const env = window.physicsEngine.setEnvironment(e.target.value);
      if (window.audioFX) window.audioFX.playClick();
      showToast(`${env.icon} Đã chọn môi trường: ${env.name} (ε = ${env.eps})`);
    });
  }

  if (btnRun) {
    btnRun.addEventListener('click', () => {
      if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
        window.investigationEngine.openProfileModal();
        return;
      }

      if (window.physicsEngine.isRunning) {
        window.physicsEngine.isRunning = false;
        updateRunButtonState();
        if (window.audioFX) window.audioFX.playClick();
      } else {
        window.physicsEngine.restartRunIfFinished();
        window.physicsEngine.isRunning = true;
        window.physicsEngine.recordInteraction('run_sim', 0.25);
        updateRunButtonState();
        if (window.audioFX) window.audioFX.playClick();
        showToast('⚡ Đang chạy mô phỏng kiểm chứng Điện trường 60 FPS...');
      }
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      const c = window.investigationEngine.getCurrentCase();
      window.physicsEngine.currentEnv = 'vacuum';
      window.physicsEngine.initCaseState(c.simModule);
      window.physicsEngine.isRunning = false;
      if (window.audioFX) window.audioFX.playClick();
      syncCaseControls();
      showToast('🔄 Đã đặt lại trạng thái chuẩn của phòng thí nghiệm.');
    });
  }

  if (btnAction) {
    btnAction.addEventListener('click', () => {
      if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
        window.investigationEngine.openProfileModal();
        return;
      }
      const mod = window.physicsEngine.currentCase;
      const s = window.physicsEngine.state;
      if (window.audioFX) window.audioFX.playClick();

      if (mod === 'case2') {
        s.isTestRemoved = !s.isTestRemoved;
        window.physicsEngine.recomputePhysics();
        window.physicsEngine.recordInteraction('remove_q_test');
        syncCaseControls();
        showToast(s.isTestRemoved
          ? '🧲 ĐÃ RÚT BỎ q: Lực F = 0 nhưng lưới cường độ điện trường E tại M vẫn giữ nguyên!'
          : '🧪 Đã đặt lại điện tích thử q vào điểm khảo sát M.');
      } else if (mod === 'case3') {
        s.probeOffsetX = 0.0;
        s.probeOffsetY = 0.0;
        window.physicsEngine.recomputePhysics();
        window.physicsEngine.recordInteraction('snap_midpoint');
        window.syncDynamicParamValues();
        showToast(s.pairMode === 'opposite'
          ? '🎯 Tại trung điểm (+Q, −Q): E₁ và E₂ CÙNG HƯỚNG cộng dồn thành E = 2E₁ (Không hề bằng 0!)'
          : '🎯 Tại trung điểm (+Q, +Q): E₁ và E₂ NGƯỢC HƯỚNG triệt tiêu nhau tạo vùng an toàn E = 0!');
      } else if (mod === 'case5') {
        s.topPositive = !s.topPositive;
        s.dropletX_m = 0;
        s.dropletY_m = 0;
        s.vy = 0;
        s.trail = [];
        window.physicsEngine.recomputePhysics();
        window.physicsEngine.recordInteraction('flip_plates');
        syncCaseControls();
        showToast(s.topPositive
          ? '🔄 Đã đảo cực: Bản trên (+), Bản dưới (−) ⇒ Giọt mực âm uốn LÊN!'
          : '🔄 Đã đảo cực: Bản trên (−), Bản dưới (+) ⇒ Giọt mực âm uốn XUỐNG!');
      }
    });
  }

  const speedSelect = document.getElementById('speedSelect');
  if (speedSelect) {
    speedSelect.addEventListener('change', (e) => {
      window.physicsEngine.simSpeed = parseFloat(e.target.value);
    });
  }

  // Modal Overlay click to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        if (overlay.id === 'studentModal') {
          if (window.investigationEngine && window.investigationEngine.hasValidProfile()) {
            overlay.classList.remove('active');
          }
        } else if (overlay.id === 'pedagogyGuideModal') {
          window.closePedagogyGuide();
        } else if (overlay.id === 'adminPinModal') {
          window.cancelAdminPin();
        } else if (overlay.id === 'completionModal') {
          if (window.investigationEngine) window.investigationEngine.closeCompletionModal();
        }
      }
    });
  });

  // Dynamic 4-Card Sensor Updater
  function updateSensorDisplay() {
    const cards = window.physicsEngine.sensorCards || [];
    for (let i = 0; i < 4; i++) {
      const item = cards[i];
      if (!item) continue;
      const lblEl = document.getElementById(`sensorLabel${i + 1}`);
      const valEl = document.getElementById(`sensorVal${i + 1}`);
      if (lblEl && lblEl.innerText !== item.label) lblEl.innerText = item.label;
      if (valEl) {
        if (valEl.innerText !== item.value) valEl.innerText = item.value;
        valEl.style.color = item.color || 'var(--text-main)';
      }
    }
  }

  // 60 FPS Main Animation Loop
  function animLoop() {
    try {
      const studentView = document.getElementById('studentGameView');
      const isVisible = studentView && studentView.style.display !== 'none';
      if (isVisible && window.physicsEngine) {
        window.physicsEngine.step();
        renderer.render(window.physicsEngine);
        updateSensorDisplay();
        window.syncDynamicParamValues();
        updateRunButtonState();
      }
    } catch (err) {
      console.error('Simulation loop error:', err);
    }
    requestAnimationFrame(animLoop);
  }
  requestAnimationFrame(animLoop);
}

// 9. View Rendering Functions
function renderStudentGameView() {
  const studentView = document.getElementById('studentGameView');
  const adminView = document.getElementById('adminDashboardView');
  const pinModal = document.getElementById('adminPinModal');

  if (pinModal) pinModal.classList.remove('active');
  if (studentView) studentView.style.display = 'block';
  if (adminView) adminView.style.display = 'none';

  initStudentGameOnce();

  setTimeout(() => {
    if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
      window.investigationEngine.openProfileModal();
    }
  }, 200);
}

function renderAdminDashboard() {
  const studentView = document.getElementById('studentGameView');
  const adminView = document.getElementById('adminDashboardView');
  const pinModal = document.getElementById('adminPinModal');

  if (pinModal) pinModal.classList.remove('active');
  if (studentView) studentView.style.display = 'none';
  if (adminView) adminView.style.display = 'block';

  const prof = window.investigationEngine ? window.investigationEngine.studentProfile : null;
  const score = window.investigationEngine ? window.investigationEngine.score : 0;
  const solvedCount = window.investigationEngine ? window.investigationEngine.solvedCases.size : 0;

  const adminStudentEl = document.getElementById('adminStudentName');
  const adminClassEl = document.getElementById('adminStudentClass');
  const adminSchoolEl = document.getElementById('adminStudentSchool');
  const adminScoreEl = document.getElementById('adminStudentScore');
  const adminCasesEl = document.getElementById('adminCasesSolved');

  if (adminStudentEl) adminStudentEl.innerText = (prof && prof.name) ? prof.name : 'Chưa có thí sinh đang thi';
  if (adminClassEl) adminClassEl.innerText = (prof && prof.className) ? prof.className : '-';
  if (adminSchoolEl) adminSchoolEl.innerText = (prof && prof.schoolName) ? prof.schoolName : '-';
  if (adminScoreEl) adminScoreEl.innerText = `${score} điểm`;
  if (adminCasesEl) adminCasesEl.innerText = `${solvedCount} / 6 vụ án`;

  if (window.pedagogyAnalytics) {
    window.pedagogyAnalytics.renderRadar();
    window.pedagogyAnalytics.updateMetricsUI();
    window.pedagogyAnalytics.renderSpssStatsPanel();
    window.pedagogyAnalytics.renderStudentLedger();
    window.pedagogyAnalytics.renderTwoTierDiagnosticBank();
  }

  const sheetInput = document.getElementById('googleSheetsUrlInput');
  const sheetBadge = document.getElementById('googleSheetsStatusBadge');
  const activeSheetUrl = window.GOOGLE_SHEETS_URL || localStorage.getItem('physics_google_sheets_url') || '';
  if (sheetInput && !sheetInput.value) sheetInput.value = activeSheetUrl;
  if (sheetBadge) {
    if (activeSheetUrl) {
      sheetBadge.innerText = '🟢 Đã Cấu Hình Webhook Toàn Cầu';
      sheetBadge.style.background = 'rgba(34,197,94,0.15)';
      sheetBadge.style.color = 'var(--green)';
    } else {
      sheetBadge.innerText = '⏳ Chưa cấu hình Webhook URL';
      sheetBadge.style.background = 'rgba(234,179,8,0.15)';
      sheetBadge.style.color = 'var(--amber)';
    }
  }
}

// 10. Core Application Router
document.addEventListener('DOMContentLoaded', () => {
  initTheme();

  const pinInput = document.getElementById('adminPinInput');
  if (pinInput) {
    pinInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') window.submitAdminPin();
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const isAdminRequested = urlParams.get('mode') === 'admin';

  if (isAdminRequested) {
    const studentView = document.getElementById('studentGameView');
    const adminView = document.getElementById('adminDashboardView');
    if (studentView) studentView.style.display = 'none';
    if (adminView) adminView.style.display = 'none';
    window.openAdminPinModal();
  } else {
    renderStudentGameView();
  }
});
