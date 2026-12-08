/* ==========================================================================
   PHYSICS DETECTIVE - Investigation Engine (Grade 11 Electric Field Edition)
   Orchestrates 5 Critical Thinking Phases per Electric Field Case (GDPT 2018)
   Includes:
   - Multi-Trap Highlighter with Anti-Spam Penalty (Facione T1)
   - Anti-Guessing Experimental Verification Gate & Observation Timer (Facione T2)
   - Socratic Dialectical Duel + RAG Free-Text Grounding (Facione T3)
   - Metacognitive Confidence & Phase 5 Self-Regulation Calibration (Facione T4)
   - Offline-Resilient Google Sheets Sync Queue
   ========================================================================== */

window.GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxe_lt7lmYAE4kqOiyB12WVQwjp-EgMKXQRIRy6fqu2jIx5oGgU04deTNlVn0QfWO7f/exec';

const STORAGE_KEYS = {
  PROFILE: 'physics_e11_student_profile',
  ANSWERS: 'physics_e11_student_answers',
  SOLVED: 'physics_e11_solved_cases',
  RECORDS: 'physics_e11_student_records',
  PENDING: 'physics_e11_unsynced_records'
};

window.PHYSICS_STORAGE_KEYS = STORAGE_KEYS;

class InvestigationEngine {
  constructor() {
    this.currentCaseIndex = 0;
    this.currentPhase = 1; // 1: Classify, 2: Highlighter, 3: POE + Lab Gate, 4: Socratic Duel, 5: Verdict & Self-Reg
    this.score = 0;
    this.onboardingBonusAwarded = false;
    this.solvedCases = new Set();

    // Duel State
    this.sophosHp = 100;
    this.currentRound = 0;
    this.currentConfidencePct = 80;

    // Transparent Rubric Facione metrics (0 - 100%)
    this.facione = {
      t1: 0, // Analysis: Phase 1 Classification + Phase 2 Highlighter (with blind-click penalty)
      t2: 0, // Evaluation: Phase 3 POE + Independent Variables Tested on Canvas
      t3: 0, // Inference: Phase 4 First-attempt Socratic Refutation
      t4: 0  // Self-Regulation: Confidence Calibration & Misconception Revision at Phase 5
    };

    this.studentProfile = {
      name: '',
      className: '',
      schoolName: '',
      registeredAt: null
    };

    this.studentAnswers = {};
    this.duelInputMode = 'standard'; // 'standard' | 'rag'
    this.container = document.getElementById('investigationContent');

    this.loadSavedProfile();
    this.loadSavedAnswers();
    this.loadSolvedCases();

    this.initRemoteConfig();
    window.addEventListener('online', () => this.flushPendingQueue());

    window.addEventListener('resize', () => {
      if (this.currentPhase === 3) this.alignConfidenceTicks();
    });
  }

  loadSolvedCases() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SOLVED);
      if (saved) {
        this.solvedCases = new Set(JSON.parse(saved));
        this.updateCaseSelectorUI();
      }
    } catch (e) {}
  }

  saveSolvedCases() {
    try {
      localStorage.setItem(STORAGE_KEYS.SOLVED, JSON.stringify([...this.solvedCases]));
    } catch (e) {}
  }

  persistAnswers() {
    try {
      localStorage.setItem(STORAGE_KEYS.ANSWERS, JSON.stringify(this.studentAnswers));
    } catch (e) {}
  }

  resetAllProgress() {
    this.studentAnswers = {};
    this.solvedCases.clear();
    this.score = 0;
    this.currentCaseIndex = 0;
    this.currentPhase = 1;
    this.sophosHp = 100;
    this.currentRound = 0;
    this.facione = { t1: 0, t2: 0, t3: 0, t4: 0 };
    if (window.physicsEngine) {
      window.physicsEngine.labTelemetry = {};
    }
    try {
      localStorage.removeItem(STORAGE_KEYS.ANSWERS);
      localStorage.removeItem(STORAGE_KEYS.SOLVED);
    } catch (e) {}
    this.updateScoreDisplay();
    this.updateCaseSelectorUI();
  }

  hasValidProfile() {
    const p = this.studentProfile;
    return !!(p && p.name && p.name.trim() && p.className && p.className.trim() && p.schoolName && p.schoolName.trim());
  }

  loadSavedProfile() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROFILE);
      if (saved) {
        this.studentProfile = JSON.parse(saved);
        this.syncStudentDisplay();
      }
    } catch (e) {}
  }

  loadSavedAnswers() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ANSWERS);
      if (saved) {
        this.studentAnswers = JSON.parse(saved);
        this.recalculateScore();
      }
    } catch (e) {}
  }

  // =========================================================================
  // MINH BẠCH HÓA THUẬT TOÁN CHẤM ĐIỂM & RUBRIC FACIONE (T1–T4)
  // Tổng điểm tối đa: 6 vụ án × 150 điểm/vụ = 900 điểm
  // =========================================================================
  recalculateScore() {
    let totalScore = 0;
    let t1Sum = 0, t1Cases = 0;
    let t2Sum = 0, t2Cases = 0;
    let t3Sum = 0, t3Rounds = 0;
    let t4Sum = 0, t4Cases = 0;

    if (window.CASES_DATA) {
      window.CASES_DATA.forEach(c => {
        const cAns = this.studentAnswers[c.id];
        if (!cAns) return;

        // 1. Bước 1 (Phân loại: 3 câu × 15đ = 45đ) + Bước 2 (Bút dạ quang: tối đa 20đ) -> Facione T1
        let clsAnswered = 0;
        let clsCorrect = 0;
        if (c.classifyItems) {
          c.classifyItems.forEach(item => {
            if (cAns[item.id] && cAns[item.id].chosen) {
              clsAnswered++;
              if (cAns[item.id].isCorrect) {
                clsCorrect++;
                totalScore += 15;
              }
            }
          });
        }

        const totalTraps = (c.sophosSegments || []).filter(s => s.isFallacy).length || 1;
        const foundArr = Array.isArray(cAns.highlightedTraps) ? cAns.highlightedTraps : (cAns.fallacyUnmasked ? [0] : []);
        const foundTraps = Math.min(totalTraps, foundArr.length);
        const wrongClicks = cAns.wrongHighlightClicks || 0;

        if (foundTraps > 0 || wrongClicks > 0) {
          const phase2Pts = Math.max(0, Math.round((foundTraps / totalTraps) * 20) - wrongClicks * 5);
          totalScore += phase2Pts;
        }

        if (clsAnswered > 0 || foundTraps > 0 || wrongClicks > 0) {
          const p1Acc = clsAnswered > 0 ? (clsCorrect / c.classifyItems.length) : 0;
          const p2Acc = Math.max(0, (foundTraps / totalTraps) - wrongClicks * 0.15);
          const caseT1 = (foundTraps > 0 || wrongClicks > 0)
            ? (0.60 * p1Acc + 0.40 * p2Acc) * 100
            : (p1Acc * 100);
          t1Sum += Math.min(100, Math.max(0, caseT1));
          t1Cases++;
        }

        // 2. Bước 3 (POE 20đ + Thực nghiệm biến kiểm soát trên Canvas 15đ = 35đ) -> Facione T2
        const poe = cAns.poeAnswer;
        const lab = cAns.labVerification;
        if (poe && poe.isCorrect) totalScore += 20;
        if (lab && lab.verified) totalScore += 15;

        if (poe || (lab && lab.actionsCount > 0)) {
          const poeScore = (poe && poe.isCorrect) ? 1.0 : 0.35;
          const varCount = (lab && Array.isArray(lab.testedVars)) ? lab.testedVars.length : 0;
          const durSec = (lab && lab.simDurationSec) ? lab.simDurationSec : 0;
          const labRichness = lab && lab.verified
            ? Math.min(1.0, 0.55 + 0.15 * Math.min(3, varCount) + (durSec >= 1.0 ? 0.10 : 0))
            : Math.min(0.4, varCount * 0.15);
          t2Sum += (0.40 * poeScore + 0.60 * labRichness) * 100;
          t2Cases++;
        }

        // 3. Bước 4 (Đối chất Socratic: 2 vòng × 25đ = 50đ) -> Facione T3
        let duelCorrectThisCase = 0;
        if (cAns.duelRounds) {
          Object.values(cAns.duelRounds).forEach(r => {
            t3Rounds++;
            if (r && r.isCorrect) {
              duelCorrectThisCase++;
              const ratio = r.isRAG ? Math.min(1, (r.damage || 35) / 50) : 1;
              totalScore += Math.round(25 * ratio);
              t3Sum += ratio * 100;
            } else {
              t3Sum += 15;
            }
          });
        }

        // 4. Bước 5 (Hiệu chuẩn tự tin & Tự điều chỉnh nhận thức từ dự đoán sai sang kết luận đúng) -> Facione T4
        if (poe) {
          const conf = poe.confidence || 80;
          const sr = cAns.selfRegAnswer;
          let caseT4 = 60;
          if (poe.isCorrect) {
            // Dự đoán đúng đi kèm độ tự tin có cơ sở
            const baseCalib = conf >= 80 ? 92 : (conf >= 60 ? 84 : 74);
            caseT4 = (sr && sr.isCorrect) ? Math.min(100, baseCalib + 8) : baseCalib;
          } else {
            // Dự đoán ban đầu SAI (bị vướng ngộ nhận!): Nếu tự kiểm chứng Canvas, thắng đối chất và tự đính chính đúng ở Bước 5 -> Điểm Tự điều chỉnh T4 RẤT CAO!
            const revisedViaDuel = duelCorrectThisCase > 0;
            const revisedAtVerdict = sr && sr.isCorrect;
            if (revisedAtVerdict) {
              caseT4 = 94;
            } else if (revisedViaDuel && lab && lab.verified) {
              caseT4 = 85;
            } else {
              // Đoán sai mà tự tin mù quáng 100% nhưng chưa đính chính
              caseT4 = conf >= 80 ? 35 : 52;
            }
          }
          t4Sum += caseT4;
          t4Cases++;
        }
      });
    }

    this.score = Math.min(900, totalScore);
    this.facione = {
      t1: t1Cases > 0 ? Math.round(t1Sum / t1Cases) : 0,
      t2: t2Cases > 0 ? Math.round(t2Sum / t2Cases) : 0,
      t3: t3Rounds > 0 ? Math.round(t3Sum / t3Rounds) : 0,
      t4: t4Cases > 0 ? Math.round(t4Sum / t4Cases) : 0
    };

    this.updateScoreDisplay();
  }

  // Đồng bộ Telemetry thao tác thực nghiệm từ PhysicsEngine sang hồ sơ học sinh (Anti-Guessing Gate)
  syncLabTelemetry(caseId, telemetry, newlyVerified = false) {
    if (!caseId) return;
    if (!this.studentAnswers[caseId]) this.studentAnswers[caseId] = {};
    const prev = this.studentAnswers[caseId].labVerification || {};
    const mergedVars = Array.from(new Set([...(prev.testedVars || []), ...(telemetry.testedVars || [])]));

    this.studentAnswers[caseId].labVerification = {
      actionsCount: Math.max(prev.actionsCount || 0, telemetry.actionsCount || 0),
      testedVars: mergedVars,
      simDurationSec: Math.max(prev.simDurationSec || 0, telemetry.simDurationSec || 0),
      verified: !!(prev.verified || telemetry.verified),
      updatedAt: new Date().toISOString()
    };

    this.persistAnswers();
    this.recalculateScore();

    // Cập nhật trực tiếp giao diện Khóa Thực Nghiệm ở Bước 3 mà không làm giật màn hình khi đang kéo thanh trượt
    if (this.currentPhase === 3 && this.getCurrentCase() && this.getCurrentCase().id === caseId) {
      const gateBox = document.getElementById('labVerificationGateBox');
      const nextBtn = document.getElementById('btnNextToDuel');
      const lv = this.studentAnswers[caseId].labVerification;
      const hasPoe = !!this.studentAnswers[caseId].poeAnswer;

      if (gateBox) {
        gateBox.className = `lab-gate-box ${lv.verified ? 'unlocked' : 'locked'}`;
        gateBox.innerHTML = this.buildLabGateInnerHtml(this.getCurrentCase(), lv);
      }
      if (nextBtn) {
        nextBtn.disabled = !(hasPoe && lv.verified);
      }
      if (newlyVerified && window.showToast) {
        window.showToast('🔓 Đã xác thực kiểm chứng thực nghiệm trên Canvas! Bạn có thể tiến vào Đối chất Socratic.');
      }
    }
  }

  buildLabGateInnerHtml(c, lv) {
    const varCount = (lv && Array.isArray(lv.testedVars)) ? lv.testedVars.length : 0;
    const dur = (lv && lv.simDurationSec) ? lv.simDurationSec.toFixed(1) : '0.0';
    const verified = !!(lv && lv.verified);

    return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
        <strong style="color:${verified ? 'var(--green)' : 'var(--amber)'};">
          ${verified ? '🔓 ĐÃ XÁC THỰC THỰC NGHIỆM (MỞ KHÓA BƯỚC 4)' : '🔒 KHÓA CHỐNG BẤM MÒ: YÊU CẦU KIỂM CHỨNG TRÊN CANVAS'}
        </strong>
        <span class="hud-badge" style="color:${verified ? 'var(--green)' : 'var(--text-muted)'};">
          Biến đã thử: ${varCount} • Quan sát: ${dur}s
        </span>
      </div>
      <p style="margin:0; color:var(--text-main); font-size:0.82rem;">
        🔬 <strong>Nhiệm vụ thực nghiệm:</strong> ${c.labRequirementText}
      </p>
      <button class="btn btn-primary mobile-only-btn" onclick="window.scrollToSimulation()" style="margin-top:8px; width:100%; justify-content:center; padding:9px; font-weight:600;">
        🔬 Xuống Phòng Thí Nghiệm Kiểm Chứng Ngay ⬇
      </button>
    `;
  }

  syncStudentDisplay() {
    const disp = document.getElementById('studentDisplay');
    const label = document.getElementById('studentProfileLabel');
    const chip = document.getElementById('studentProfileChip');
    if (disp) {
      if (this.hasValidProfile()) {
        const fullInfo = `${this.studentProfile.name} • ${this.studentProfile.className} (${this.studentProfile.schoolName})`;
        disp.innerText = fullInfo;
        disp.title = fullInfo;
        disp.style.color = 'var(--cyan)';
        if (label) label.innerText = '🔒 Thí sinh:';
        if (chip) {
          chip.title = `Thí sinh: ${fullInfo}\n(Thông tin đã khóa trong suốt bài thi. Hoàn thành 6 vụ án để đổi thí sinh).`;
          chip.style.cursor = 'default';
        }
      } else {
        disp.innerText = 'Chưa đăng ký (Bắt buộc nhập)';
        disp.title = 'Bấm để đăng ký Họ tên, Lớp, Trường';
        disp.style.color = 'var(--crimson)';
        if (label) label.innerText = '👤 Thí sinh:';
        if (chip) {
          chip.title = 'Bấm để đăng ký Họ tên, Lớp, Trường';
          chip.style.cursor = 'pointer';
        }
      }
    }
  }

  openProfileModal(isForNew = false) {
    if (this.hasValidProfile() && !isForNew) {
      if (window.showToast) {
        window.showToast('🔒 Thông tin thí sinh đã được khóa trong suốt bài thi. Hoàn thành 6 vụ án để bấm nút "Hoàn Thành" và đổi người dùng khác!');
      }
      return;
    }

    const modal = document.getElementById('studentModal');
    if (modal) {
      const nameInp = document.getElementById('studentNameInput');
      const classInp = document.getElementById('studentClassInput');
      const schoolInp = document.getElementById('studentSchoolInput');
      const alertBox = document.getElementById('studentModalAlert');

      if (isForNew) {
        if (nameInp) nameInp.value = '';
        if (classInp) classInp.value = '';
        if (schoolInp) schoolInp.value = '';
      } else {
        if (nameInp) nameInp.value = this.studentProfile.name || '';
        if (classInp) classInp.value = this.studentProfile.className || '';
        if (schoolInp) schoolInp.value = this.studentProfile.schoolName || '';
      }
      if (alertBox) alertBox.style.display = 'none';

      modal.classList.add('active');
      if (nameInp) setTimeout(() => nameInp.focus(), 150);
    }
  }

  closeProfileModal() {
    if (!this.hasValidProfile()) {
      const alertBox = document.getElementById('studentModalAlert');
      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.innerText = '⚠️ Bạn phải nhập đầy đủ Họ tên, Lớp và Trường thì mới có thể bắt đầu điều tra!';
      }
      return;
    }
    const modal = document.getElementById('studentModal');
    if (modal) modal.classList.remove('active');
  }

  saveProfile(forceReset = false) {
    const nameInp = document.getElementById('studentNameInput');
    const classInp = document.getElementById('studentClassInput');
    const schoolInp = document.getElementById('studentSchoolInput');
    const alertBox = document.getElementById('studentModalAlert');

    const name = nameInp ? nameInp.value.trim() : '';
    const className = classInp ? classInp.value.trim() : '';
    const schoolName = schoolInp ? schoolInp.value.trim() : '';

    if (!name || !className || !schoolName) {
      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.innerText = '⚠️ Vui lòng nhập đầy đủ cả 3 thông tin: Họ tên, Lớp và Trường!';
      }
      return;
    }

    const oldName = (this.studentProfile && this.studentProfile.name) ? this.studentProfile.name.trim() : '';
    const isNewStudent = oldName && oldName.toLowerCase() !== name.toLowerCase();

    if (forceReset || isNewStudent) {
      this.resetAllProgress();
    }

    this.studentProfile = {
      name,
      className,
      schoolName,
      registeredAt: new Date().toISOString()
    };

    try {
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(this.studentProfile));
    } catch (e) {}

    this.syncStudentDisplay();
    const modal = document.getElementById('studentModal');
    if (modal) modal.classList.remove('active');

    if (window.showToast) {
      window.showToast(`👤 Xin chào điều tra viên: ${name} (Lớp ${className})!`);
    }
    if (window.audioFX) window.audioFX.playSuccess();

    this.render();

    if (window.openPedagogyGuide) {
      setTimeout(() => window.openPedagogyGuide(), 250);
    }
  }

  saveCompletedRecord() {
    if (!this.hasValidProfile()) return null;
    try {
      this.recalculateScore();
      const recordsStr = localStorage.getItem(STORAGE_KEYS.RECORDS);
      const records = recordsStr ? JSON.parse(recordsStr) : [];
      const record = {
        id: 'rec_e11_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
        curriculumChapter: 'Chương Điện Trường - Vật lý 11 (GDPT 2018)',
        studentProfile: { ...this.studentProfile },
        score: this.score,
        solvedCasesCount: this.solvedCases.size,
        solvedCaseIds: [...this.solvedCases],
        facione: { ...this.facione },
        completedAt: new Date().toISOString(),
        studentAnswers: JSON.parse(JSON.stringify(this.studentAnswers))
      };
      records.push(record);
      localStorage.setItem(STORAGE_KEYS.RECORDS, JSON.stringify(records));
      this.syncToGoogleSheets(record);
      return record;
    } catch (e) {
      console.error('Lỗi khi lưu kết quả bài thi:', e);
      return null;
    }
  }

  // Offline Queue & Google Sheets Sync
  getPendingQueue() {
    try {
      const q = localStorage.getItem(STORAGE_KEYS.PENDING);
      return q ? JSON.parse(q) : [];
    } catch (e) {
      return [];
    }
  }

  enqueuePendingRecord(record) {
    try {
      const queue = this.getPendingQueue();
      if (!queue.some(r => r.id === record.id)) {
        queue.push(record);
        localStorage.setItem(STORAGE_KEYS.PENDING, JSON.stringify(queue));
      }
    } catch (e) {}
  }

  dequeuePendingRecord(recordId) {
    try {
      let queue = this.getPendingQueue().filter(r => r.id !== recordId);
      localStorage.setItem(STORAGE_KEYS.PENDING, JSON.stringify(queue));
    } catch (e) {}
  }

  async flushPendingQueue() {
    const queue = this.getPendingQueue();
    if (!queue.length) return;

    const url = window.GOOGLE_SHEETS_URL || localStorage.getItem('physics_google_sheets_url') || '';
    if (!url || !url.startsWith('http')) return;

    const successfulIds = [];
    for (const record of queue) {
      try {
        await fetch(url, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(record)
        });
        successfulIds.push(record.id);
      } catch (err) {
        break;
      }
    }

    if (successfulIds.length > 0) {
      const remaining = this.getPendingQueue().filter(r => !successfulIds.includes(r.id));
      localStorage.setItem(STORAGE_KEYS.PENDING, JSON.stringify(remaining));
      if (window.showToast) {
        window.showToast(`☁️ Đã đồng bộ ${successfulIds.length} bài thi lên Google Sheets!`);
      }
    }
  }

  async initRemoteConfig() {
    try {
      const res = await fetch('config.json?v=' + Date.now());
      if (res.ok) {
        const cfg = await res.json();
        if (cfg && cfg.googleSheetsUrl && cfg.googleSheetsUrl.startsWith('http')) {
          window.GOOGLE_SHEETS_URL = cfg.googleSheetsUrl;
        }
      }
    } catch (e) {}
    this.flushPendingQueue();
  }

  async syncToGoogleSheets(record) {
    if (!record) return { success: false, message: 'Không có dữ liệu bản ghi' };
    const url = window.GOOGLE_SHEETS_URL || localStorage.getItem('physics_google_sheets_url') || '';
    if (!url || !url.startsWith('http')) {
      return { success: false, message: 'Chưa cấu hình URL Google Sheets' };
    }

    this.enqueuePendingRecord(record);
    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(record)
      });
      this.dequeuePendingRecord(record.id);
      return { success: true };
    } catch (err) {
      return { success: false, queued: true, error: err };
    }
  }

  async syncAllRecordsToGoogleSheets() {
    let records = [];
    try {
      const recordsStr = localStorage.getItem(STORAGE_KEYS.RECORDS);
      if (recordsStr) records = JSON.parse(recordsStr);
    } catch (e) {}

    if (!records.length) {
      return { success: false, message: 'Chưa có bản ghi bài làm nào trong bộ nhớ máy!' };
    }

    const url = window.GOOGLE_SHEETS_URL || localStorage.getItem('physics_google_sheets_url') || '';
    if (!url || !url.startsWith('http')) {
      return { success: false, message: 'Vui lòng dán và lưu URL Google Sheets Web App hợp lệ!' };
    }

    try {
      await fetch(url, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(records)
      });
      return { success: true, count: records.length };
    } catch (err) {
      return { success: false, error: err };
    }
  }

  finishAndSubmitExam(forceWithoutConfirm = false) {
    if (!this.hasValidProfile()) {
      this.openProfileModal(true);
      return;
    }

    const name = this.studentProfile.name;
    const className = this.studentProfile.className;
    const schoolName = this.studentProfile.schoolName;
    const solvedCount = this.solvedCases.size;
    const currentScore = this.score;

    if (!forceWithoutConfirm) {
      const confirmMsg = `Bạn có chắc chắn muốn HOÀN THÀNH và lưu kết quả của thí sinh ${name} để chuyển sang người dùng khác không?\n\n` +
        `• Thí sinh: ${name} (Lớp ${className} - ${schoolName})\n` +
        `• Điểm phản biện: ${currentScore} / 900 điểm\n` +
        `• Vụ án Điện trường đã hoàn thành: ${solvedCount} / 6 vụ án\n\n` +
        `Kết quả và log thực nghiệm sẽ được lưu vĩnh viễn vào hệ thống & đồng bộ Google Sheets!`;
      if (!confirm(confirmMsg)) return;
    }

    this.saveCompletedRecord();
    this.resetAllProgress();

    this.studentProfile = { name: '', className: '', schoolName: '', registeredAt: null };
    try {
      localStorage.removeItem(STORAGE_KEYS.PROFILE);
    } catch (e) {}

    this.syncStudentDisplay();
    this.closeCompletionModal();
    this.loadCase(0);

    if (window.showToast) {
      window.showToast(`🎉 Đã lưu bài thi của "${name}"! Mời nhập thông tin thí sinh tiếp theo.`);
    }
    if (window.audioFX) window.audioFX.playSuccess();

    setTimeout(() => this.openProfileModal(true), 350);
  }

  openCompletionModal() {
    const modal = document.getElementById('completionModal');
    if (modal) {
      this.recalculateScore();
      this.renderCompletionModal();
      modal.classList.add('active');
      if (window.audioFX) window.audioFX.playSuccess();
    }
  }

  closeCompletionModal() {
    const modal = document.getElementById('completionModal');
    if (modal) modal.classList.remove('active');
  }

  renderCompletionModal() {
    const modalBody = document.getElementById('completionModalBody');
    if (!modalBody) return;

    let rankBadge = 'Tập sự';
    let rankColor = 'var(--text-muted)';
    if (this.score >= 700) {
      rankBadge = '🎖️ Bậc Thầy Tư Duy Phản Biện Điện Trường (Xuất Sắc)';
      rankColor = 'var(--green)';
    } else if (this.score >= 450) {
      rankBadge = '🕵️ Điều Tra Viên Socratic (Khá Giỏi)';
      rankColor = 'var(--cyan)';
    } else {
      rankBadge = '🔍 Thám Tử Logic Tiềm Năng (Đang Phát Triển)';
      rankColor = 'var(--amber)';
    }

    modalBody.innerHTML = `
      <div style="background:rgba(34,197,94,0.1); border:2px solid var(--green); border-radius:10px; padding:18px; text-align:center;">
        <div style="font-size:2.4rem; margin-bottom:6px;">🏆 ⚡ 🌟</div>
        <h2 style="color:var(--green); font-size:1.35rem; margin:0 0 8px 0; font-weight:800;">
          XUẤT SẮC HOÀN THÀNH 6 CHUYÊN ÁN ĐIỆN TRƯỜNG (VẬT LÝ 11)!
        </h2>
        <p style="font-size:0.92rem; color:var(--text-main); margin:0; line-height:1.6;">
          Chúc mừng học sinh <strong>${this.studentProfile.name || 'Em'}</strong> (Lớp <strong>${this.studentProfile.className || '-'}</strong>, Trường <strong>${this.studentProfile.schoolName || '-'}</strong>) đã chinh phục toàn bộ 6 chuyên đề Chương Điện Trường (GDPT 2018), bóc trần mọi ngụy biện vô hình của Tiến sĩ Sophos bằng thực nghiệm kiểm chứng 60 FPS!
        </p>
      </div>

      <div style="background:var(--bg-alt); border:1px solid var(--border-color); border-radius:8px; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px; border-bottom:1px dashed var(--border-color); padding-bottom:10px;">
          <div>
            <span style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:700;">Tổng điểm phản biện</span>
            <div style="font-size:1.8rem; font-weight:800; color:var(--green);">${this.score} <span style="font-size:1rem; color:var(--text-muted); font-weight:400;">/ 900 điểm</span></div>
          </div>
          <div style="text-align:right;">
            <span style="font-size:0.8rem; text-transform:uppercase; color:var(--text-muted); font-weight:700;">Danh hiệu khoa học</span>
            <div style="margin-top:4px;"><span class="hud-badge" style="background:rgba(45,74,62,0.25); color:${rankColor}; border:1px solid ${rankColor}; font-size:0.88rem; padding:4px 12px;">${rankBadge}</span></div>
          </div>
        </div>

        <div style="font-weight:700; font-size:0.85rem; color:var(--text-muted); margin-bottom:8px;">📊 CHỈ SỐ NĂNG LỰC RUBRIC FACIONE T1–T4 (CHẤM TỰ ĐỘNG TỪ HÀNH VI THỰC NGHIỆM):</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:10px;">
          <div style="background:var(--bg-card); padding:10px; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
            <div style="color:var(--cyan); font-weight:700; font-size:1.2rem;">${this.facione.t1}%</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">T1: Phân tích lập luận</div>
          </div>
          <div style="background:var(--bg-card); padding:10px; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
            <div style="color:var(--green); font-weight:700; font-size:1.2rem;">${this.facione.t2}%</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">T2: Bằng chứng thực nghiệm</div>
          </div>
          <div style="background:var(--bg-card); padding:10px; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
            <div style="color:var(--crimson); font-weight:700; font-size:1.2rem;">${this.facione.t3}%</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">T3: Bác bỏ ngụy biện</div>
          </div>
          <div style="background:var(--bg-card); padding:10px; border-radius:6px; border:1px solid var(--border-color); text-align:center;">
            <div style="color:var(--amber); font-weight:700; font-size:1.2rem;">${this.facione.t4}%</div>
            <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">T4: Tự điều chỉnh nhận thức</div>
          </div>
        </div>
      </div>

      <div style="background:rgba(56,189,248,0.06); border:1px solid var(--cyan); border-radius:8px; padding:16px;">
        <div style="font-weight:700; font-size:0.92rem; color:var(--cyan); margin-bottom:8px;">
          🚀 BẠN MUỐN LÀM GÌ TIẾP THEO?
        </div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:10px;">
          <button class="btn btn-primary" onclick="window.pedagogyAnalytics.exportDataJSON()" style="padding:10px; font-weight:600; justify-content:center;">
            📥 1. Tải Hồ Sơ Nộp Thầy Cô
          </button>
          <button class="btn" onclick="window.print()" style="padding:10px; font-weight:600; justify-content:center;">
            🖨️ 2. In Chứng Chỉ / PDF
          </button>
          <button class="btn" onclick="window.investigationEngine.retryCurrentPlayer()" style="padding:10px; font-weight:600; justify-content:center; color:var(--green); border-color:var(--green);">
            🔄 3. Chơi Lại Cải Thiện Điểm
          </button>
          <button class="btn btn-success" onclick="window.investigationEngine.finishAndSubmitExam()" style="padding:10px; font-weight:700; justify-content:center;">
            ✅ 4. Hoàn Thành &amp; Nộp Bài
          </button>
        </div>
      </div>
    `;
  }

  retryCurrentPlayer() {
    const name = this.studentProfile.name || 'Em';
    if (confirm(`Bạn có chắc muốn chơi lại từ đầu để cải thiện điểm số không?\n(Kết quả hiện tại của "${name}" sẽ được lưu vào lịch sử trước khi làm mới)`)) {
      this.saveCompletedRecord();
      this.resetAllProgress();
      this.closeCompletionModal();
      this.loadCase(0);
      if (window.showToast) {
        window.showToast(`🔄 Đã bắt đầu lượt thi mới cho ${name}!`);
      }
    }
  }

  loadCase(index) {
    if (index < 0 || index >= window.CASES_DATA.length) return;
    this.currentCaseIndex = index;
    this.currentPhase = 1;
    this.currentRound = 0;

    const currentCase = this.getCurrentCase();
    // Khôi phục HP của Sophos dựa trên các vòng đấu đã trả lời (nếu quay lại vụ án cũ)
    const savedDuel = (this.studentAnswers[currentCase.id] && this.studentAnswers[currentCase.id].duelRounds) || {};
    let hp = 100;
    Object.values(savedDuel).forEach(r => {
      if (r && r.isCorrect) hp = Math.max(0, hp - (r.damage || 50));
    });
    this.sophosHp = hp;

    if (window.physicsEngine) {
      window.physicsEngine.currentEnv = 'vacuum';
      window.physicsEngine.initCaseState(currentCase.simModule);
      // Khôi phục trạng thái khóa thực nghiệm nếu học sinh đã xác thực vụ này trước đó
      const savedLab = this.studentAnswers[currentCase.id] && this.studentAnswers[currentCase.id].labVerification;
      if (savedLab && savedLab.verified) {
        window.physicsEngine.labTelemetry[currentCase.simModule] = {
          actionsCount: savedLab.actionsCount || 1,
          testedVars: new Set(savedLab.testedVars || ['verified']),
          simDurationSec: savedLab.simDurationSec || 1.5,
          verified: true
        };
      }
    }

    this.render();
    this.updateCaseSelectorUI();
    if (window.syncCaseControls) window.syncCaseControls();
  }

  getCurrentCase() {
    return window.CASES_DATA[this.currentCaseIndex];
  }

  render() {
    if (!this.container) return;
    const currentCase = this.getCurrentCase();
    let html = '';

    if (!this.hasValidProfile()) {
      html += `
        <div class="narrative-card" style="border-left: 4px solid var(--crimson); background: rgba(239, 68, 68, 0.08); margin-bottom: 16px;">
          <h4 style="color:var(--crimson); margin-bottom:4px;">⚠️ YÊU CẦU ĐĂNG KÝ HỌC SINH TRƯỚC KHI ĐIỀU TRA</h4>
          <p style="font-size:0.86rem; color:var(--text-main);">
            Để ghi nhận chính xác Rubric năng lực phản biện Facione (T1–T4) và log thực nghiệm Điện trường 11, bạn bắt buộc nhập <strong>Họ tên, Lớp và Trường</strong> trước khi mở hồ sơ vụ án.
          </p>
          <div style="margin-top:10px;">
            <button class="btn btn-primary" onclick="window.investigationEngine.openProfileModal()">
              ✍️ Nhập Thông Tin Học Sinh Ngay
            </button>
          </div>
        </div>
      `;
    }

    html += `
      <div class="case-header-box">
        <span class="hud-badge" style="margin-bottom:6px; display:inline-block;">${currentCase.badge} • ${currentCase.curriculum}</span>
        <h2>${currentCase.title}</h2>
        <div class="meta" style="flex-wrap:wrap; gap:10px;">
          <span>Chủ đề: ${currentCase.subtitle}</span>
          <span>• Tiến độ: Bước ${this.currentPhase}/5</span>
        </div>
        <p style="font-size:0.83rem; color:var(--text-muted); margin-top:8px; line-height:1.5;">
          ${currentCase.description}
        </p>
      </div>

      <div class="step-indicator">
        <div class="step-dot ${this.currentPhase >= 1 ? 'active' : ''} ${this.currentPhase > 1 ? 'completed' : ''}"></div>
        <div class="step-dot ${this.currentPhase >= 2 ? 'active' : ''} ${this.currentPhase > 2 ? 'completed' : ''}"></div>
        <div class="step-dot ${this.currentPhase >= 3 ? 'active' : ''} ${this.currentPhase > 3 ? 'completed' : ''}"></div>
        <div class="step-dot ${this.currentPhase >= 4 ? 'active' : ''} ${this.currentPhase > 4 ? 'completed' : ''}"></div>
        <div class="step-dot ${this.currentPhase >= 5 ? 'active' : ''} ${this.currentPhase > 5 ? 'completed' : ''}"></div>
      </div>
    `;

    switch (this.currentPhase) {
      case 1:
        html += this.renderPhase1Classify(currentCase);
        break;
      case 2:
        html += this.renderPhase2Fallacy(currentCase);
        break;
      case 3:
        html += this.renderPhase3POE(currentCase);
        break;
      case 4:
        html += this.renderPhase4SocraticDuel(currentCase);
        break;
      case 5:
        html += this.renderPhase5Verdict(currentCase);
        break;
    }

    this.container.innerHTML = html;
    if (this.currentPhase === 3) {
      requestAnimationFrame(() => this.alignConfidenceTicks());
    }
  }

  // =========================================================================
  // BƯỚC 1: PHÂN LOẠI SỰ THẬT - Ý KIẾN - GIẢ THUYẾT (T1)
  // =========================================================================
  renderPhase1Classify(c) {
    const caseAnswers = this.studentAnswers[c.id] || {};
    let allAnswered = true;
    const typeNames = { fact: 'Sự Thật', opinion: 'Ý Kiến', hypothesis: 'Giả Thuyết' };

    const itemsHtml = c.classifyItems.map((item, idx) => {
      const saved = caseAnswers[item.id];
      const isAnswered = !!(saved && saved.chosen);
      if (!isAnswered) allAnswered = false;

      const chosen = saved ? saved.chosen : null;
      const isCorrect = saved ? saved.isCorrect : false;

      return `
        <div class="classify-item" id="item_${item.id}" data-answered="${isAnswered ? 'true' : 'false'}">
          <div class="classify-text"><strong>${idx + 1}.</strong> "${item.text}"</div>
          <div class="classify-options">
            <button class="btn-classify ${chosen === 'fact' ? 'selected-fact' : ''}"
                    ${isAnswered ? 'disabled style="pointer-events:none; opacity:0.85;"' : ''}
                    onclick="window.investigationEngine.handleClassify('${item.id}', 'fact')">
              SỰ THẬT
            </button>
            <button class="btn-classify ${chosen === 'opinion' ? 'selected-opinion' : ''}"
                    ${isAnswered ? 'disabled style="pointer-events:none; opacity:0.85;"' : ''}
                    onclick="window.investigationEngine.handleClassify('${item.id}', 'opinion')">
              Ý KIẾN
            </button>
            <button class="btn-classify ${chosen === 'hypothesis' ? 'selected-hypothesis' : ''}"
                    ${isAnswered ? 'disabled style="pointer-events:none; opacity:0.85;"' : ''}
                    onclick="window.investigationEngine.handleClassify('${item.id}', 'hypothesis')">
              GIẢ THUYẾT
            </button>
          </div>
          <div class="classify-feedback" id="feedback_${item.id}" style="display:${isAnswered ? 'block' : 'none'}; font-size:0.82rem; margin-top:6px; line-height:1.4;">
            ${isAnswered ? (
              isCorrect
                ? `<div style="background:rgba(45,74,62,0.1); border-left:3px solid var(--green); padding:8px 12px; border-radius:4px;"><strong style="color:var(--green)">✅ PHÂN LOẠI CHÍNH XÁC (+15đ):</strong> <span style="color:var(--text-main); margin-left:4px;">${item.explanation}</span></div>`
                : `<div style="background:rgba(153,27,27,0.08); border-left:3px solid var(--crimson); padding:8px 12px; border-radius:4px;"><strong style="color:var(--crimson)">⚠️ NHẦM LẪN NHẬN THỨC:</strong> <span style="color:var(--text-main); margin-left:4px;">Bạn chọn <em>${typeNames[chosen] || chosen}</em>. Thực tế đây là <strong>${typeNames[item.type]}</strong>: ${item.explanation}</span></div>`
            ) : ''}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="narrative-card">
        <p><strong>BƯỚC 1 — PHÂN TÍCH DỮ KIỆN HIỆN TRƯỜNG (FACIONE T1):</strong> Phân loại rạch ròi từng mệnh đề thành
        <strong style="color:var(--green)">SỰ THẬT ĐO ĐẠC</strong>, <strong style="color:var(--amber)">Ý KIẾN CẢM TÍNH</strong> hoặc <strong style="color:var(--cyan)">GIẢ THUYẾT KHOA HỌC</strong>.</p>
      </div>

      <div class="classify-list">
        ${itemsHtml}
      </div>

      <div style="margin-top: 18px; display:flex; justify-content:space-between; align-items:center;">
        <span style="font-size:0.82rem; color:var(--text-muted);">
          ${this.hasValidProfile() ? `Thí sinh: <strong>${this.studentProfile.name}</strong> (${this.studentProfile.className})` : '<strong style="color:var(--crimson)">Chưa đăng ký thông tin</strong>'}
        </span>
        <button class="btn btn-primary" id="btnNextPhase" onclick="window.investigationEngine.nextPhase()" ${allAnswered && this.hasValidProfile() ? '' : 'disabled'}>
          Sang Bước 2: Bóc Ngụy Biện ➜
        </button>
      </div>
    `;
  }

  handleClassify(itemId, chosenType) {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }

    const currentCase = this.getCurrentCase();
    const item = currentCase.classifyItems.find(x => x.id === itemId);
    if (!item) return;

    if (!this.studentAnswers[currentCase.id]) {
      this.studentAnswers[currentCase.id] = {};
    }
    if (this.studentAnswers[currentCase.id][itemId] && this.studentAnswers[currentCase.id][itemId].chosen) {
      return;
    }

    const isCorrect = item.type === chosenType;
    this.studentAnswers[currentCase.id][itemId] = {
      chosen: chosenType,
      target: item.type,
      isCorrect,
      text: item.text,
      timestamp: new Date().toISOString()
    };
    this.persistAnswers();

    if (isCorrect) {
      if (window.audioFX) window.audioFX.playSuccess();
    } else {
      if (window.audioFX) window.audioFX.playAlert();
    }

    this.recalculateScore();
    this.render();
  }

  // =========================================================================
  // BƯỚC 2: BÚT DẠ QUANG KHOANH CỤM TỪ BẪY (CHỐNG KHOANH BỪA TOÀN ĐOẠN)
  // =========================================================================
  renderPhase2Fallacy(c) {
    const caseAns = this.studentAnswers[c.id] || {};
    const segments = c.sophosSegments || [];
    const totalTraps = segments.filter(s => s.isFallacy).length || 1;
    const foundTraps = Array.isArray(caseAns.highlightedTraps) ? caseAns.highlightedTraps : [];
    const wrongSegments = Array.isArray(caseAns.wrongSegmentsClicked) ? caseAns.wrongSegmentsClicked : [];
    const lastClickedIdx = caseAns.lastHighlightedIdx !== undefined ? caseAns.lastHighlightedIdx : null;
    const allTrapsFound = foundTraps.length >= totalTraps;

    const segmentsHtml = segments.map((seg, idx) => {
      const isFoundTrap = foundTraps.includes(idx);
      const isWrongClicked = wrongSegments.includes(idx);
      let cls = 'highlighter-segment';
      if (isFoundTrap) cls += ' highlighted-fallacy';
      else if (isWrongClicked) cls += ' highlighted-wrong';

      return `
        <span class="${cls}"
              id="seg_${c.id}_${idx}"
              onclick="window.investigationEngine.handleHighlightSegment('${c.id}', ${idx})"
              title="Chạm Bút Dạ Quang vào mệnh đề này">
          ${seg.text}
        </span>
      `;
    }).join(' ');

    const lastSeg = lastClickedIdx !== null ? segments[lastClickedIdx] : null;

    return `
      <div class="fallacy-banner" style="justify-content:space-between; flex-wrap:wrap;">
        <span>🚨 BƯỚC 2: DÙNG BÚT DẠ QUANG KHOANH CỤM TỪ BẪY CỦA DR. SOPHOS</span>
        <span class="trap-progress-pill ${allTrapsFound ? 'done' : ''}">
          🎯 Đã khoanh trúng: ${foundTraps.length} / ${totalTraps} cụm bẫy
        </span>
      </div>

      <div class="highlighter-toolbar">
        <div class="highlighter-tool-badge">
          <span style="font-size:1.1rem;">🖍️</span>
          <strong>BÚT DẠ QUANG PHẢN BIỆN</strong>
        </div>
        <div class="highlighter-instruction">
          Chạm khoanh đúng <strong>${totalTraps} cụm từ ngụy biện</strong> bên dưới <em>(Lưu ý: Khoanh bừa vào câu dữ kiện đúng sẽ bị trừ điểm T1!)</em>
        </div>
      </div>

      <div class="narrative-card sophos">
        <h4 style="color:var(--crimson); margin-bottom:8px; display:flex; align-items:center; gap:6px;">
          <span>🦹‍♂️</span> TIẾN SĨ SOPHOS TUYÊN BỐ:
        </h4>
        <div class="highlighter-text-container" id="sophosStatementContainer">
          "${segmentsHtml}"
        </div>
      </div>

      <div id="highlighterFeedback" style="margin-top:12px;">
        ${lastSeg ? (
          lastSeg.isFallacy ? `
            <div class="dossier-card feedback-correct" style="margin-bottom:10px;">
              <strong style="color:var(--green)">🎯 KHOANH ĐÚNG CỤM BẪY:</strong>
              <span style="color:var(--text-main); margin-left:4px;">${lastSeg.hint}</span>
            </div>
          ` : `
            <div class="dossier-card feedback-fallacy" style="margin-bottom:10px;">
              <strong style="color:var(--crimson)">⚠️ KHOANH NHẦM CÂU TRUNG TÍNH (−5đ chính xác T1):</strong>
              <span style="color:var(--text-main); margin-left:4px;">${lastSeg.hint}</span>
            </div>
          `
        ) : ''}

        ${allTrapsFound ? `
          <div class="dossier-card feedback-correct" style="border-left:4px solid var(--amber);">
            <h4 style="color:var(--amber); margin-bottom:6px;">
              🏆 ĐÃ BÓC TRẦN TOÀN BỘ ${totalTraps}/${totalTraps} BẪY NGỤY BIỆN!
            </h4>
            <p style="color:var(--text-main); font-size:0.88rem;"><strong>Hồ sơ ngụy biện:</strong> ${c.fallacyType}</p>
            <p style="color:var(--text-muted); font-size:0.84rem; margin-top:4px; line-height:1.5;"><strong>Bản chất vật lý:</strong> ${c.fallacyExplanation}</p>
          </div>
        ` : `
          <div class="narrative-card socrates" style="margin-bottom:0;">
            <h4 style="color:var(--purple); margin-bottom:4px;">🦉 CỐ VẤN SOCRATES:</h4>
            <p style="font-size:0.85rem;">
              ${foundTraps.length === 0
                ? `Trong lời nói của Dr. Sophos có ${totalTraps} mệnh đề suy diễn sai bản chất Điện trường. Hãy đọc kỹ và chạm vào từng cụm bẫy!`
                : `Rất tốt! Bạn đã tìm thấy ${foundTraps.length}/${totalTraps} cụm bẫy. Hãy khoanh nốt cụm từ ngụy biện còn lại để đạt điểm phân tích tối đa!`}
            </p>
          </div>
        `}
      </div>

      <div style="margin-top: 18px; display:flex; justify-content:space-between;">
        <button class="btn" onclick="window.investigationEngine.prevPhase()">⬅ Quay lại</button>
        <button class="btn btn-primary" onclick="window.investigationEngine.nextPhase()" ${foundTraps.length > 0 ? '' : 'disabled'}>
          Sang Bước 3: Thực Nghiệm 60 FPS ➜
        </button>
      </div>
    `;
  }

  handleHighlightSegment(caseId, segmentIdx) {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }
    const c = this.getCurrentCase();
    if (!c || c.id !== caseId) return;
    const segments = c.sophosSegments || [];
    const seg = segments[segmentIdx];
    if (!seg) return;

    if (!this.studentAnswers[caseId]) this.studentAnswers[caseId] = {};
    const cAns = this.studentAnswers[caseId];
    if (!Array.isArray(cAns.highlightedTraps)) cAns.highlightedTraps = [];
    if (!Array.isArray(cAns.wrongSegmentsClicked)) cAns.wrongSegmentsClicked = [];

    cAns.lastHighlightedIdx = segmentIdx;

    if (seg.isFallacy) {
      if (!cAns.highlightedTraps.includes(segmentIdx)) {
        cAns.highlightedTraps.push(segmentIdx);
        const totalTraps = segments.filter(s => s.isFallacy).length || 1;
        cAns.fallacyUnmasked = cAns.highlightedTraps.length >= totalTraps;
        if (window.audioFX) window.audioFX.playSuccess();
        if (window.showToast) {
          window.showToast(`🎯 Đã bóc trần ${cAns.highlightedTraps.length}/${totalTraps} cụm bẫy ngụy biện!`);
        }
      } else if (window.audioFX) {
        window.audioFX.playClick();
      }
    } else {
      if (!cAns.wrongSegmentsClicked.includes(segmentIdx)) {
        cAns.wrongSegmentsClicked.push(segmentIdx);
        cAns.wrongHighlightClicks = (cAns.wrongHighlightClicks || 0) + 1;
      }
      if (window.audioFX) window.audioFX.playAlert();
    }

    this.persistAnswers();
    this.recalculateScore();
    this.render();
  }

  // =========================================================================
  // BƯỚC 3: DỰ ĐOÁN POE + ĐỘ TỰ TIN + KHÓA KIỂM CHỨNG THỰC NGHIỆM (T2)
  // =========================================================================
  getConfidenceInfo(val) {
    const num = parseInt(val, 10) || 80;
    if (num <= 20) return { pct: 20, vibe: 'Phỏng đoán mơ hồ', short: 'Đoán thử', color: 'var(--crimson)' };
    if (num <= 40) return { pct: 40, vibe: 'Chưa đủ cơ sở', short: 'Nghi ngờ', color: 'var(--amber)' };
    if (num <= 60) return { pct: 60, vibe: 'Phân vân 50/50', short: 'Cân nhắc', color: 'var(--cyan)' };
    if (num <= 80) return { pct: 80, vibe: 'Có cơ sở lý thuyết', short: 'Khá chắc', color: 'var(--green)' };
    return { pct: 100, vibe: 'Khẳng định chắc chắn', short: 'Tuyệt đối', color: 'var(--purple)' };
  }

  alignConfidenceTicks() {
    const slider = document.getElementById('confidenceSlider');
    const track = document.getElementById('confidenceTicksTrack');
    if (!slider || !track) return;
    const w = slider.offsetWidth;
    if (!w) return;
    const thumbW = 20;
    track.querySelectorAll('.conf-tick-item').forEach(item => {
      const val = parseInt(item.dataset.val, 10);
      const p = (val - 20) / 80;
      const centerPx = (thumbW / 2) + p * (w - thumbW);
      item.style.position = 'absolute';
      item.style.left = `${centerPx.toFixed(1)}px`;
      item.style.transform = 'translateX(-50%)';
    });
    const currentVal = parseInt(slider.value, 10) || 80;
    const fillPct = ((currentVal - 20) / 80) * 100;
    const info = this.getConfidenceInfo(currentVal);
    slider.style.setProperty('--fill-pct', `${fillPct}%`);
    slider.style.setProperty('--conf-color', info.color);
  }

  updateConfidence(val) {
    const info = this.getConfidenceInfo(val);
    this.currentConfidencePct = info.pct;

    const slider = document.getElementById('confidenceSlider');
    if (slider) {
      if (parseInt(slider.value, 10) !== info.pct) slider.value = info.pct;
      const fillPct = ((info.pct - 20) / 80) * 100;
      slider.style.setProperty('--fill-pct', `${fillPct}%`);
      slider.style.setProperty('--conf-color', info.color);
    }

    const valEl = document.getElementById('confidenceVal');
    if (valEl) {
      valEl.innerHTML = `${info.pct}% — <strong>${info.vibe}</strong> <span style="font-size:0.85em; opacity:0.85;">(${info.short})</span>`;
      valEl.style.color = info.color;
    }

    document.querySelectorAll('.conf-tick-item').forEach(t => {
      const tVal = parseInt(t.dataset.val, 10);
      const tInfo = this.getConfidenceInfo(tVal);
      const mark = t.querySelector('.conf-tick-mark');
      if (tVal === info.pct) {
        t.classList.add('active');
        t.style.fontWeight = '700';
        t.style.color = tInfo.color;
        if (mark) {
          mark.style.background = tInfo.color;
          mark.style.boxShadow = `0 0 6px ${tInfo.color}`;
        }
      } else {
        t.classList.remove('active');
        t.style.fontWeight = '400';
        t.style.color = 'var(--text-muted)';
        if (mark) {
          mark.style.background = 'var(--border-strong)';
          mark.style.boxShadow = 'none';
        }
      }
    });

    this.alignConfidenceTicks();
    if (window.audioFX) window.audioFX.playClick();
  }

  renderPhase3POE(c) {
    const caseAns = this.studentAnswers[c.id] || {};
    const savedPoe = caseAns.poeAnswer;
    const isAnswered = !!savedPoe;
    const savedConf = (savedPoe && savedPoe.confidence) ? savedPoe.confidence : (this.currentConfidencePct || 80);
    const currentConf = this.getConfidenceInfo(savedConf);
    const lv = caseAns.labVerification || { actionsCount: 0, testedVars: [], simDurationSec: 0, verified: false };
    const canProceedToDuel = isAnswered && lv.verified;

    return `
      <div class="poe-container">
        <h3 style="color:var(--cyan); margin-bottom:8px;">⚡ BƯỚC 3: DỰ ĐOÁN POE &amp; KIỂM CHỨNG THỰC NGHIỆM 60 FPS</h3>
        <p style="font-size:0.86rem; color:var(--text-muted); margin-bottom:10px;">
          <em>Bước 3A: Hãy chọn mức độ tự tin nhận thức của bạn trước, sau đó chốt phương án dự đoán POE:</em>
        </p>

        <div class="confidence-slider-box" style="margin-top:8px;">
          <label style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
            <span style="color:var(--text-main);">ĐỘ TIN CẬY NHẬN THỨC BAN ĐẦU:</span>
            <span id="confidenceVal" style="color:${currentConf.color}; font-weight:700;">
              ${currentConf.pct}% — <strong>${currentConf.vibe}</strong> <span style="font-size:0.85em; opacity:0.85;">(${currentConf.short})</span>
            </span>
          </label>
          <div class="confidence-track-wrap">
            <input type="range" class="slider-input" id="confidenceSlider" min="20" max="100" step="20" value="${currentConf.pct}"
                   style="--fill-pct: ${((currentConf.pct - 20) / 80) * 100}%; --conf-color: ${currentConf.color};"
                   ${isAnswered ? 'disabled' : ''}
                   oninput="window.investigationEngine.updateConfidence(this.value)">
            <div class="confidence-ticks-track" id="confidenceTicksTrack">
              ${[20, 40, 60, 80, 100].map(val => {
                const itemInfo = this.getConfidenceInfo(val);
                const isActive = currentConf.pct === val;
                const p = (val - 20) / 80;
                const initialLeft = `calc(${p * 100}% + ${(10 - 20 * p).toFixed(1)}px)`;
                return `
                  <div class="conf-tick-item ${isActive ? 'active' : ''}" data-val="${val}"
                       ${!isAnswered ? `onclick="window.investigationEngine.updateConfidence(${val})"` : ''}
                       style="left:${initialLeft}; cursor:${isAnswered ? 'default' : 'pointer'}; font-weight:${isActive ? '700' : '400'}; color:${isActive ? itemInfo.color : 'var(--text-muted)'};">
                    <div class="conf-tick-mark" style="background:${isActive ? itemInfo.color : 'var(--border-strong)'};"></div>
                    <strong>${val}%</strong>
                    <small style="color:var(--text-dim); font-size:0.7rem;">${itemInfo.short}</small>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <p style="font-size:0.88rem; margin:14px 0 10px 0;"><strong>Câu hỏi dự đoán (Predict):</strong> ${c.poeQuestion}</p>

        <div class="choice-list">
          ${c.poeOptions.map((opt, i) => {
            let extraClass = '';
            let style = '';
            if (isAnswered) {
              style = 'pointer-events:none; opacity:0.88;';
              if ((savedPoe.chosenOptionId || savedPoe.optId) === opt.id) {
                extraClass = 'selected ' + (savedPoe.isCorrect ? 'correct' : 'fallacy');
              }
            }
            return `
              <div class="choice-btn ${extraClass}" id="poe_opt_${opt.id}" style="${style}" onclick="window.investigationEngine.handlePoeChoice('${opt.id}', ${!!opt.correct})">
                <span><strong>${String.fromCharCode(65 + i)}.</strong></span>
                <span>${opt.text}</span>
              </div>
            `;
          }).join('')}
        </div>

        <div id="poeFeedback" style="display:${isAnswered ? 'block' : 'none'}; margin:14px 0;">
          ${isAnswered ? `
            <div class="dossier-card ${savedPoe.isCorrect ? 'feedback-correct' : 'feedback-fallacy'}">
              <strong style="color:${savedPoe.isCorrect ? 'var(--green)' : 'var(--crimson)'}">
                ${savedPoe.isCorrect ? '✅ DỰ ĐOÁN PHÙ HỢP ĐỊNH LUẬT (+20đ):' : '⚠️ PHÁT HIỆN XUNG ĐỘT NHẬN THỨC (CƠ HỘI TỰ ĐIỀU CHỈNH T4):'}
              </strong>
              <p style="margin-top:4px; font-size:0.86rem; color:var(--text-main); line-height:1.5;">${savedPoe.explanation}</p>
            </div>
          ` : ''}
        </div>

        <!-- Anti-Guessing Experimental Verification Gate -->
        <div id="labVerificationGateBox" class="lab-gate-box ${lv.verified ? 'unlocked' : 'locked'}">
          ${this.buildLabGateInnerHtml(c, lv)}
        </div>

        <div style="margin-top: 18px; display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <button class="btn" onclick="window.investigationEngine.prevPhase()">⬅ Quay lại</button>
          <button class="btn btn-primary" id="btnNextToDuel" onclick="window.investigationEngine.nextPhase()" ${canProceedToDuel ? '' : 'disabled'}>
            Sang Bước 4: Đối Chất Socratic ➜
          </button>
        </div>
      </div>
    `;
  }

  handlePoeChoice(optId, isCorrect) {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }

    const currentCase = this.getCurrentCase();
    if (!this.studentAnswers[currentCase.id]) this.studentAnswers[currentCase.id] = {};
    if (this.studentAnswers[currentCase.id].poeAnswer) return;

    const opt = currentCase.poeOptions.find(o => o.id === optId);
    const confInfo = this.getConfidenceInfo(this.currentConfidencePct);
    this.studentAnswers[currentCase.id].poeAnswer = {
      optId,
      chosenOptionId: optId,
      chosenText: opt ? opt.text : '',
      isCorrect,
      confidence: confInfo.pct,
      confidenceLabel: `${confInfo.vibe} (${confInfo.short})`,
      explanation: opt ? opt.explanation : '',
      timestamp: new Date().toISOString()
    };

    this.persistAnswers();
    if (isCorrect) {
      if (window.audioFX) window.audioFX.playSuccess();
    } else {
      if (window.audioFX) window.audioFX.playDamage();
    }

    this.recalculateScore();
    this.render();
  }

  // =========================================================================
  // BƯỚC 4: ĐỐI CHẤT SOCRATIC VỚI DR. SOPHOS (TRẮC NGHIỆM & TỰ LUẬN RAG)
  // =========================================================================
  renderPhase4SocraticDuel(c) {
    const duel = c.socraticDuel;
    const round = duel.rounds[this.currentRound] || duel.rounds[duel.rounds.length - 1];
    const caseAns = this.studentAnswers[c.id] || {};
    const duelRounds = caseAns.duelRounds || {};
    const savedRound = duelRounds[this.currentRound];
    const isAnswered = !!savedRound;
    const isRAG = savedRound && savedRound.isRAG;
    const currentMode = isAnswered ? (isRAG ? 'rag' : 'standard') : (this.duelInputMode || 'standard');

    return `
      <div class="ai-duel-header">
        <div>
          <strong style="color:var(--crimson)">🩸 SINH LỰC NGỤY BIỆN DR. SOPHOS:</strong>
          <span style="font-family:var(--font-mono); color:var(--text-main);">${this.sophosHp}%</span>
        </div>
        <div class="hp-track">
          <div class="hp-fill" style="width: ${this.sophosHp}%;"></div>
        </div>
        <div>
          <span class="hud-badge">⚔️ VÒNG ĐỐI CHẤT: ${this.currentRound + 1}/${duel.rounds.length}</span>
        </div>
      </div>

      <div class="narrative-card sophos">
        <h4 style="color:var(--crimson); margin-bottom:4px;">🦹‍♂️ CÂU HỎI GÀI BẪY CỦA DR. SOPHOS:</h4>
        <p>"${round.sophosAttack}"</p>
      </div>

      <div class="socratic-box">
        <h4 style="color:var(--purple); margin-bottom:6px;">🦉 3 TẦNG GỢI Ý GIÀN GIÁO SOCRATIC:</h4>
        <p><span class="tier-badge">Tầng 1 (Quan sát)</span> ${round.socratesHint.t1}</p>
        <p style="margin-top:4px;"><span class="tier-badge">Tầng 2 (Cô lập biến)</span> ${round.socratesHint.t2}</p>
        <p style="margin-top:4px;"><span class="tier-badge">Tầng 3 (Định luật)</span> ${round.socratesHint.t3}</p>
      </div>

      <div class="rag-mode-tabs">
        <button type="button" class="rag-tab-btn ${currentMode !== 'rag' ? 'active' : ''}"
          ${isAnswered ? 'disabled style="opacity:0.6;"' : ''}
          onclick="window.investigationEngine.setDuelInputMode('standard')">
          🔘 Chọn Lập Luận Đối Chất (Trắc nghiệm)
        </button>
        <button type="button" class="rag-tab-btn ${currentMode === 'rag' ? 'active' : ''}"
          ${isAnswered ? 'disabled style="opacity:0.6;"' : ''}
          onclick="window.investigationEngine.setDuelInputMode('rag')">
          ⚡ Tự Viết Lập Luận Phản Biện (Chấm Tự Luận RAG)
        </button>
      </div>

      ${currentMode === 'rag' ? `
        <div class="rag-duel-container">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
            <span style="font-size:0.84rem; font-weight:700; color:var(--cyan);">
              ✍️ TỰ VIẾT LẬP LUẬN BẰNG ĐỊNH LUẬT &amp; SỐ LIỆU CẢM BIẾN:
            </span>
            <button type="button" class="btn" style="font-size:0.75rem; padding:4px 8px; color:var(--amber); border-color:var(--amber);" onclick="window.openRAGAssistant(${c.numericId})">
              📖 Mở RAG Giàn Giáo (SGK Vật Lý 11)
            </button>
          </div>
          <textarea id="ragArgumentInput" class="rag-argument-textarea" placeholder="Nhập lập luận phản bác của em (nêu rõ công thức định luật, đại lượng bất biến và kết quả vừa đo trên Canvas)..." ${isAnswered ? 'disabled' : ''}>${savedRound && savedRound.studentText ? savedRound.studentText : ''}</textarea>
          ${!isAnswered ? `
            <div class="rag-argument-actions">
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button type="button" class="rag-chip-btn" onclick="window.investigationEngine.insertArgumentSnippet('Theo định luật Vật lý 11, ')">+ Định luật</button>
                <button type="button" class="rag-chip-btn" onclick="window.investigationEngine.insertArgumentSnippet('Số liệu cảm biến trên mô phỏng cho thấy ')">+ Số liệu Canvas</button>
                <button type="button" class="rag-chip-btn" onclick="window.investigationEngine.insertArgumentSnippet('Dr. Sophos đã đánh tráo khái niệm giữa ')">+ Chỉ lỗi ngụy biện</button>
              </div>
              <button type="button" class="btn btn-primary" onclick="window.investigationEngine.handleRAGDuelSubmit()" style="font-weight:700;">
                ⚔️ Tung Lập Luận Phản Biện
              </button>
            </div>
          ` : ''}
        </div>
      ` : `
        <div class="choice-list">
          <p style="font-size:0.82rem; font-weight:700; color:var(--cyan); margin-bottom:4px;">⚖️ CHỌN LẬP LUẬN KHOA HỌC ĐỂ BẺ GÃY DR. SOPHOS:</p>
          ${round.responses.map((resp, i) => {
            let extraClass = '';
            let style = '';
            if (isAnswered) {
              style = 'pointer-events:none; opacity:0.88;';
              if (savedRound.optionIdx === i) {
                extraClass = 'selected ' + (savedRound.isCorrect ? 'correct' : 'fallacy');
              }
            }
            return `
              <div class="choice-btn ${extraClass}" style="${style}" onclick="window.investigationEngine.handleDuelResponse(${i})">
                <span><strong>${String.fromCharCode(65 + i)}.</strong></span>
                <span>${resp.text}</span>
              </div>
            `;
          }).join('')}
        </div>
      `}

      <div id="duelFeedback" style="display:${isAnswered ? 'block' : 'none'}; margin:12px 0;">
        ${isAnswered ? (isRAG ? `
          <div class="dossier-card ${savedRound.isCorrect ? 'feedback-correct' : 'feedback-fallacy'}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; flex-wrap:wrap; gap:6px;">
              <strong style="color:${savedRound.isCorrect ? 'var(--green)' : 'var(--crimson)'}">
                ${savedRound.isCorrect ? '✅ LẬP LUẬN TỰ LUẬN VỮNG CHẮC:' : '⚠️ LẬP LUẬN CHƯA ĐỦ CƠ SỞ ĐỊNH LUẬT:'}
              </strong>
              <span class="hud-badge" style="color:var(--green)">Độ chuẩn xác: ${savedRound.confidenceScore || 85}%</span>
            </div>
            <div style="margin-bottom:8px; font-size:0.84rem; line-height:1.5;">
              <strong>🦹‍♂️ Dr. Sophos:</strong> "${savedRound.sophosReaction || savedRound.feedbackText}"
            </div>
            <div style="background:var(--bg-card); padding:8px 10px; border-radius:6px; font-size:0.82rem; border-left:3px solid var(--purple);">
              ${savedRound.socratesAdvice || ''}
            </div>
          </div>
        ` : `
          <div class="dossier-card ${savedRound.isCorrect ? 'feedback-correct' : 'feedback-fallacy'}">
            <strong style="color:${savedRound.isCorrect ? 'var(--green)' : 'var(--crimson)'}">
              ${savedRound.isCorrect ? '✅ PHẢN BIỆN ĐANH THÉP (+25đ):' : '⚠️ MẮC PHƯƠNG ÁN NHIỄU:'}
            </strong> ${savedRound.feedbackText}
          </div>
        `) : ''}

        ${isAnswered && this.sophosHp <= 0 ? `
          <div class="purified-badge" style="margin-top:12px;">
            🏆 TIẾN SĨ SOPHOS ĐÃ BỊ THUYẾT PHỤC HOÀN TOÀN. CHÂN LÝ ĐIỆN TRƯỜNG ĐÃ ĐƯỢC XÁC LẬP!
          </div>
        ` : ''}
      </div>

      <div style="margin-top: 18px; display:flex; justify-content:space-between;">
        <button class="btn" onclick="window.investigationEngine.prevPhase()">⬅ Quay lại</button>
        <button class="btn btn-primary" id="btnNextDuelStep" onclick="window.investigationEngine.advanceDuel()" style="display:${isAnswered ? 'inline-flex' : 'none'};">
          ${(this.sophosHp <= 0 || this.currentRound >= duel.rounds.length - 1) ? 'Sang Bước 5: Phán Quyết & Tự Điều Chỉnh ➜' : 'Vòng Đối Chất Tiếp Theo ➜'}
        </button>
      </div>
    `;
  }

  setDuelInputMode(mode) {
    this.duelInputMode = mode;
    this.render();
  }

  insertArgumentSnippet(snippet) {
    const input = document.getElementById('ragArgumentInput');
    if (input) {
      input.value = (input.value ? input.value + ' ' : '') + snippet;
      input.focus();
    }
  }

  handleRAGDuelSubmit() {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }

    const currentCase = this.getCurrentCase();
    if (!this.studentAnswers[currentCase.id]) this.studentAnswers[currentCase.id] = {};
    if (!this.studentAnswers[currentCase.id].duelRounds) this.studentAnswers[currentCase.id].duelRounds = {};
    if (this.studentAnswers[currentCase.id].duelRounds[this.currentRound]) return;

    const input = document.getElementById('ragArgumentInput');
    const studentText = input ? input.value.trim() : '';
    if (!studentText || studentText.length < 6) {
      if (window.showToast) window.showToast('⚠️ Vui lòng nhập lập luận phản biện trước khi gửi!');
      if (input) input.focus();
      return;
    }

    const evalRes = window.ragEngine.evaluateStudentArgument(currentCase.numericId, studentText);

    this.studentAnswers[currentCase.id].duelRounds[this.currentRound] = {
      isRAG: true,
      responseId: 'RAG_FREE_TEXT',
      responseText: studentText,
      studentText,
      damage: evalRes.damage,
      isCorrect: evalRes.isCorrect,
      feedbackText: evalRes.sophosReaction,
      confidenceScore: evalRes.confidenceScore,
      sophosReaction: evalRes.sophosReaction,
      socratesAdvice: evalRes.socratesAdvice,
      groundingRef: evalRes.groundingRef,
      timestamp: new Date().toISOString()
    };

    if (evalRes.isCorrect) {
      this.sophosHp = Math.max(0, this.sophosHp - evalRes.damage);
      if (window.audioFX) {
        if (this.sophosHp <= 0) window.audioFX.playPurified();
        else window.audioFX.playSuccess();
      }
    } else if (window.audioFX) {
      window.audioFX.playAlert();
    }

    this.persistAnswers();
    this.recalculateScore();
    this.render();
  }

  handleDuelResponse(optionIdx) {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }

    const currentCase = this.getCurrentCase();
    const round = currentCase.socraticDuel.rounds[this.currentRound];
    const resp = round && round.responses ? round.responses[optionIdx] : null;
    if (!resp) return;

    if (!this.studentAnswers[currentCase.id]) this.studentAnswers[currentCase.id] = {};
    if (!this.studentAnswers[currentCase.id].duelRounds) this.studentAnswers[currentCase.id].duelRounds = {};
    if (this.studentAnswers[currentCase.id].duelRounds[this.currentRound]) return;

    this.studentAnswers[currentCase.id].duelRounds[this.currentRound] = {
      optionIdx,
      responseId: resp.id,
      responseText: resp.text,
      damage: resp.damage,
      isCorrect: resp.correct,
      feedbackText: resp.feedback,
      timestamp: new Date().toISOString()
    };

    if (resp.correct) {
      this.sophosHp = Math.max(0, this.sophosHp - resp.damage);
      if (window.audioFX) {
        if (this.sophosHp <= 0) window.audioFX.playPurified();
        else window.audioFX.playSuccess();
      }
    } else if (window.audioFX) {
      window.audioFX.playAlert();
    }

    this.persistAnswers();
    this.recalculateScore();
    this.render();
  }

  advanceDuel() {
    const c = this.getCurrentCase();
    if (this.sophosHp <= 0 || this.currentRound >= c.socraticDuel.rounds.length - 1) {
      this.nextPhase();
    } else {
      this.currentRound++;
      this.render();
    }
  }

  // =========================================================================
  // BƯỚC 5: PHÁN QUYẾT KHOA HỌC & ĐỐI CHIẾU TỰ ĐIỀU CHỈNH NHẬN THỨC (T4)
  // =========================================================================
  handleSelfRegulation(optId) {
    const c = this.getCurrentCase();
    if (!c || !c.selfRegulationPrompt) return;
    if (!this.studentAnswers[c.id]) this.studentAnswers[c.id] = {};
    if (this.studentAnswers[c.id].selfRegAnswer) return;

    const opt = c.selfRegulationPrompt.options.find(o => o.id === optId);
    if (!opt) return;

    this.studentAnswers[c.id].selfRegAnswer = {
      optId,
      text: opt.text,
      isCorrect: !!opt.correct,
      timestamp: new Date().toISOString()
    };

    this.persistAnswers();
    if (opt.correct) {
      if (window.audioFX) window.audioFX.playSuccess();
    } else {
      if (window.audioFX) window.audioFX.playAlert();
    }
    this.recalculateScore();
    this.render();
  }

  renderPhase5Verdict(c) {
    const verdict = c.verdicts[0];
    const wasAlreadySolved = this.solvedCases.has(c.id);
    this.solvedCases.add(c.id);
    this.saveSolvedCases();
    this.recalculateScore();
    this.updateCaseSelectorUI();

    const caseAns = this.studentAnswers[c.id] || {};
    const poe = caseAns.poeAnswer;
    const lv = caseAns.labVerification || {};
    const sr = c.selfRegulationPrompt;
    const savedSr = caseAns.selfRegAnswer;

    const isAllCasesSolved = this.solvedCases.size >= window.CASES_DATA.length;
    if (isAllCasesSolved && !wasAlreadySolved) {
      setTimeout(() => this.openCompletionModal(), 750);
    }

    return `
      <div class="purified-badge">
        <h3 style="color:var(--green); margin-bottom:8px;">🏆 ${verdict.title}</h3>
        <p style="font-size:0.92rem; line-height:1.6; color:var(--text-main);">${verdict.summary}</p>
      </div>

      <!-- Thẻ Tự Điều Chỉnh Nhận Thức (Facione T4: Đối chiếu dự đoán ban đầu vs Kết luận thực nghiệm) -->
      <div class="dossier-card" style="border-left:4px solid var(--amber); background:var(--bg-alt);">
        <h4 style="color:var(--amber); margin-bottom:6px;">🔄 ĐỐI CHIẾU &amp; TỰ ĐIỀU CHỈNH NHẬN THỨC (FACIONE T4):</h4>
        <p style="font-size:0.84rem; color:var(--text-main); line-height:1.5; margin-bottom:10px;">
          • <strong>Dự đoán ban đầu của bạn ở Bước 3:</strong>
          ${poe
            ? `${poe.isCorrect ? '<span style="color:var(--green); font-weight:700;">Chính xác ngay từ đầu</span>' : '<span style="color:var(--crimson); font-weight:700;">Từng bị bẫy trực giác đánh lừa</span>'} (Độ tự tin lúc dự đoán: <strong>${poe.confidence}%</strong>).`
            : 'Chưa ghi nhận.'}
          <br>
          • <strong>Bằng chứng thực nghiệm đã thu thập:</strong> Đã kiểm chứng <strong>${(lv.testedVars || []).length}</strong> thao tác biến kiểm soát trên Canvas (${(lv.simDurationSec || 0).toFixed(1)}s quan sát).
        </p>

        ${sr ? `
          <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:6px; padding:12px;">
            <div style="font-size:0.84rem; font-weight:700; color:var(--cyan); margin-bottom:8px;">
              🎯 Câu hỏi chốt vận dụng &amp; đính chính mô hình tư duy (T4):
            </div>
            <p style="font-size:0.85rem; color:var(--text-main); margin-bottom:8px;">${sr.question}</p>
            <div class="choice-list" style="margin:8px 0;">
              ${sr.options.map((opt, idx) => {
                let cls = '';
                let st = '';
                if (savedSr) {
                  st = 'pointer-events:none; opacity:0.88;';
                  if (savedSr.optId === opt.id) cls = 'selected ' + (savedSr.isCorrect ? 'correct' : 'fallacy');
                }
                return `
                  <div class="choice-btn ${cls}" style="padding:9px 12px; font-size:0.83rem; ${st}" onclick="window.investigationEngine.handleSelfRegulation('${opt.id}')">
                    <span><strong>${String.fromCharCode(65 + idx)}.</strong></span>
                    <span>${opt.text}</span>
                  </div>
                `;
              }).join('')}
            </div>
            ${savedSr ? `
              <div style="font-size:0.82rem; margin-top:6px; color:${savedSr.isCorrect ? 'var(--green)' : 'var(--crimson)'}; font-weight:600;">
                ${savedSr.isCorrect ? '✅ Đã xác lập mô hình tư duy chuẩn xác!' : '⚠️ Ghi nhớ quy tắc cốt lõi:'}
                <span style="color:var(--text-main); font-weight:400;"> ${sr.takeaway}</span>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>

      <div class="dossier-card">
        <h4 style="color:var(--cyan); margin-bottom:6px;">📋 HỒ SƠ CHUYÊN ÁN ĐÃ LƯU VÀO SỔ CÁI NCKH:</h4>
        <ul style="padding-left:18px; line-height:1.6; font-size:0.84rem; color:var(--text-main);">
          <li>Chuyên đề Vật lý 11: <strong>${c.subtitle}</strong>.</li>
          <li>Bẫy ngụy biện đã vạch trần: <strong>${c.fallacyType}</strong>.</li>
          <li>Rubric Facione hiện tại: <strong>T1 = ${this.facione.t1}% • T2 = ${this.facione.t2}% • T3 = ${this.facione.t3}% • T4 = ${this.facione.t4}%</strong>.</li>
        </ul>
      </div>

      <div style="margin-top: 22px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button class="btn" onclick="window.investigationEngine.prevPhase()">⬅ Quay lại</button>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          ${isAllCasesSolved ? `
            <button class="btn btn-success" onclick="window.investigationEngine.finishAndSubmitExam()" style="font-weight:700;">
              ✅ Hoàn Thành &amp; Nộp Bài (Đổi Thí Sinh)
            </button>
            <button class="btn btn-primary" onclick="window.investigationEngine.openCompletionModal()" style="font-weight:700; background:var(--green); border-color:var(--green);">
              🏆 Xem Chứng Chỉ Vinh Danh ➜
            </button>
          ` : `
            <button class="btn btn-primary" onclick="window.investigationEngine.loadNextCase()">
              Tiếp tục sang Vụ án tiếp theo ➜
            </button>
          `}
        </div>
      </div>
    `;
  }

  nextPhase() {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }
    if (this.currentPhase < 5) {
      this.currentPhase++;
      this.render();
    }
  }

  prevPhase() {
    if (this.currentPhase > 1) {
      this.currentPhase--;
      this.render();
    }
  }

  loadNextCase() {
    if (!this.hasValidProfile()) {
      this.openProfileModal();
      return;
    }
    const nextIdx = (this.currentCaseIndex + 1) % window.CASES_DATA.length;
    this.loadCase(nextIdx);
  }

  updateScoreDisplay() {
    const el = document.getElementById('scoreDisplay');
    if (el) el.innerText = this.score;

    const rankEl = document.getElementById('rankDisplay');
    if (rankEl) {
      if (this.score < 250) rankEl.innerText = 'Tập sự';
      else if (this.score < 450) rankEl.innerText = 'Thám tử Logic';
      else if (this.score < 700) rankEl.innerText = 'Điều tra viên Socratic';
      else rankEl.innerText = 'Bậc Thầy Phản Biện';
    }
  }

  updateCaseSelectorUI() {
    const chips = document.querySelectorAll('.case-chip');
    chips.forEach((chip, i) => {
      const isActive = i === this.currentCaseIndex;
      chip.classList.toggle('active', isActive);
      const caseId = window.CASES_DATA[i].id;
      chip.classList.toggle('solved', this.solvedCases.has(caseId));
      if (isActive) {
        try {
          chip.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        } catch (e) {}
      }
    });
    if (window.syncCaseScrollCircles) window.syncCaseScrollCircles();
  }
}

window.investigationEngine = new InvestigationEngine();
