/* ==========================================================================
   PHYSICS DETECTIVE - Electric Field & Electrostatics Engine (HTML5 Canvas 60 FPS)
   Grade 11 Physics (Chương Điện trường - GDPT 2018: KNTT, CTST, Cánh Diều)
   Strict Separation: Exact SI Physics Layer vs Non-Linear Visual Normalization Layer
   ========================================================================== */

const COULOMB_K = 9.0e9; // N·m²/C² (Chuẩn SGK Vật lý 11)

const DIELECTRIC_ENVIRONMENTS = {
  vacuum: {
    id: 'vacuum',
    name: 'Chân không tuyệt đối',
    icon: '🌌',
    eps: 1.0,
    tint: null,
    dipoleDensity: 0,
    label: '🌌 ĐIỆN MÔI: CHÂN KHÔNG (ε = 1.00)'
  },
  air: {
    id: 'air',
    name: 'Không khí khô tiêu chuẩn',
    icon: '💨',
    eps: 1.0006,
    tint: 'rgba(56, 189, 248, 0.04)',
    dipoleDensity: 4,
    label: '💨 ĐIỆN MÔI: KHÔNG KHÍ KHÔ (ε = 1.0006)'
  },
  oil: {
    id: 'oil',
    name: 'Dầu biến áp / Dầu hỏa',
    icon: '🛢️',
    eps: 2.1,
    tint: 'rgba(234, 179, 8, 0.10)',
    dipoleDensity: 10,
    label: '🛢️ ĐIỆN MÔI: DẦU BIẾN ÁP (ε = 2.10)'
  },
  glass: {
    id: 'glass',
    name: 'Thủy tinh cách điện',
    icon: '🪟',
    eps: 5.0,
    tint: 'rgba(14, 165, 233, 0.12)',
    dipoleDensity: 14,
    label: '🪟 ĐIỆN MÔI: THỦY TINH (ε = 5.00)'
  },
  mica: {
    id: 'mica',
    name: 'Tấm điện môi Mica',
    icon: '💎',
    eps: 6.0,
    tint: 'rgba(168, 85, 247, 0.11)',
    dipoleDensity: 16,
    label: '💎 ĐIỆN MÔI: MICA CÁCH ĐIỆN (ε = 6.00)'
  },
  water: {
    id: 'water',
    name: 'Nước cất tinh khiết (H₂O phân cực)',
    icon: '💧',
    eps: 81.0,
    tint: 'rgba(2, 132, 199, 0.18)',
    dipoleDensity: 26,
    label: '💧 ĐIỆN MÔI: NƯỚC CẤT TINH KHIẾT (ε = 81.0 — Lưỡng cực H₂O)'
  }
};

window.DIELECTRIC_ENVIRONMENTS = DIELECTRIC_ENVIRONMENTS;

class PhysicsEngine {
  constructor() {
    this.currentCase = 'case1'; // case1 .. case6
    this.isRunning = false;
    this.simSpeed = 1.0;
    this.simTime = 0.0;
    this.phaseTime = 0.0; // Continuous subtle field pulse timer
    this.timeStep = 1 / 60;

    // Dielectric parameters
    this.environments = DIELECTRIC_ENVIRONMENTS;
    this.currentEnv = 'vacuum';
    this.eps = 1.0;

    // Dynamic 4-card sensor descriptors (Label + Value + Tone)
    this.sensorCards = [
      { label: '⚡ Lực F₁₂ (A→B)', value: '9.00 N', color: '' },
      { label: '⚡ Lực F₂₁ (B→A)', value: '9.00 N', color: '' },
      { label: '⚖️ Tỷ số F₁₂/F₂₁', value: '1.00', color: 'var(--amber)' },
      { label: '💧 Hằng số ε', value: '1.00', color: 'var(--green)' }
    ];

    // Lab interaction telemetry per case (Anti-Guessing & Facione T2)
    this.labTelemetry = {};
    this.state = {};
    this.initCaseState(this.currentCase);
  }

  ensureTelemetry(caseId) {
    if (!this.labTelemetry[caseId]) {
      this.labTelemetry[caseId] = {
        actionsCount: 0,
        testedVars: new Set(),
        simDurationSec: 0,
        verified: false
      };
    }
    return this.labTelemetry[caseId];
  }

  recordInteraction(actionKey, deltaDuration = 0) {
    const t = this.ensureTelemetry(this.currentCase);
    if (actionKey) {
      t.actionsCount += 1;
      t.testedVars.add(actionKey);
    }
    if (deltaDuration > 0) {
      t.simDurationSec += deltaDuration;
    }

    // Kiểm tra điều kiện mở khóa chống bấm mò theo từng vụ án
    const vars = t.testedVars;
    let passed = false;
    switch (this.currentCase) {
      case 'case1':
        passed = vars.has('change_eps') || vars.has('change_q1') || vars.has('change_q2') || vars.has('change_r') || vars.has('drag_charge') || t.simDurationSec >= 1.2;
        break;
      case 'case2':
        passed = vars.has('change_q_test') || vars.has('remove_q_test') || vars.has('drag_probe') || vars.has('change_Q') || t.simDurationSec >= 1.2;
        break;
      case 'case3':
        passed = vars.has('drag_probe_2d') || vars.has('toggle_pair_mode') || vars.has('snap_midpoint') || vars.has('change_Q3') || t.simDurationSec >= 1.2;
        break;
      case 'case4':
        passed = (vars.has('run_sim') && t.simDurationSec >= 0.8) || vars.has('toggle_particle') || vars.has('select_path');
        break;
      case 'case5':
        passed = (vars.has('run_sim') && t.simDurationSec >= 0.6) || vars.has('change_U') || vars.has('change_v0') || vars.has('flip_plates');
        break;
      case 'case6':
        passed = (vars.has('change_d') || vars.has('drag_plate') || vars.has('change_eps')) || (vars.has('toggle_switch_K') && t.actionsCount >= 2);
        break;
      default:
        passed = t.actionsCount > 0;
    }

    const newlyVerified = !t.verified && passed;
    if (passed) t.verified = true;

    if (window.investigationEngine && typeof window.investigationEngine.syncLabTelemetry === 'function') {
      window.investigationEngine.syncLabTelemetry(this.currentCase, {
        actionsCount: t.actionsCount,
        testedVars: Array.from(t.testedVars),
        simDurationSec: Number(t.simDurationSec.toFixed(1)),
        verified: t.verified
      }, newlyVerified);
    }
  }

  initCaseState(caseId) {
    this.currentCase = caseId;
    this.simTime = 0.0;
    this.isRunning = false;
    this.ensureTelemetry(caseId);

    // Môi trường điện môi áp dụng trực tiếp cho Vụ 1, Vụ 2 và Vụ 6
    if (caseId !== 'case1' && caseId !== 'case2' && caseId !== 'case6') {
      this.eps = 1.0;
    } else {
      const env = this.environments[this.currentEnv] || this.environments.vacuum;
      this.eps = env.eps;
    }

    switch (caseId) {
      case 'case1': {
        // Vụ án 1: Định luật Coulomb & Điện môi (Sơn tĩnh điện)
        this.state = {
          q1: 10.0,         // μC (Vật sơn A tích điện dương lớn)
          q2: -1.0,         // μC (Hạt sơn B tích điện âm)
          rCm: 10.0,        // Khoảng cách r (cm), từ 4 -> 25 cm
          f12: 0.0,         // N
          f21: 0.0,         // N
          paintDrift: 0.0,  // Hiệu ứng hạt sơn vi mô bay về khung xe khi bấm Chạy
          pulsePhase: 0.0
        };
        break;
      }

      case 'case2': {
        // Vụ án 2: Bóng ma Điện trường (E = F/q không phụ thuộc q thử)
        // Q = +2.0 μC, r = 3.0 m, ε = 1 => E = 2.00 kV/m; q = +2.0 nC => F = 4.00 μN (Khớp 100% DOCX)
        this.state = {
          sourceQ: 2.0,          // μC (-10 đến +10 μC, khác 0)
          testQ: 2.0,            // nC (+0.5 đến +10 nC)
          rMeters: 3.0,          // Khoảng cách điểm M tới Q (1.2m đến 5.0m)
          probeAngle: 0.0,       // Góc đặt điểm M quanh Q (rad)
          isTestRemoved: false,  // Nút [Rút bỏ q khỏi trường]
          forceMicroN: 4.0,      // μN
          fieldKVm: 2.0          // kV/m
        };
        break;
      }

      case 'case3': {
        // Vụ án 3: Điểm mù An toàn (Nguyên lý chồng chất điện trường 2D)
        // Hai điện tích tại A (-130px, 0) và B (+130px, 0) ứng với AB = 20 cm (13 px = 1 cm)
        this.state = {
          absQ: 2.0,             // μC (1 đến 10 μC)
          pairMode: 'opposite',  // 'opposite' (+Q, -Q) hoặc 'same' (+Q, +Q)
          probeOffsetX: 0.0,     // Tọa độ M tính từ trung điểm O (cm): -12 đến +12 cm
          probeOffsetY: -4.5,    // Tọa độ M tính từ trục AB (cm): khởi tạo lệch nhẹ để thấy quy tắc hình bình hành, kéo về (0,0) là trung điểm
          e1KVm: 0.0,
          e2KVm: 0.0,
          eTotalKVm: 0.0,
          angleDeg: 0.0,
          e1Vec: { x: 0, y: 0 },
          e2Vec: { x: 0, y: 0 },
          eSumVec: { x: 0, y: 0 }
        };
        break;
      }

      case 'case4': {
        // Vụ án 4: Đường vòng tốn sức (Công của lực điện A = qEd trên 3 quỹ đạo)
        // E đều hướng từ Trái (+) sang Phải (-). Hạt đi từ A (bên phải) sang B (bên trái): AB ngược chiều E (d = -10 cm)
        this.state = {
          fieldE: 500,           // V/m (200 đến 1000 V/m)
          particleType: 'electron', // 'electron' (q = -e) | 'proton' (q = +e)
          pathMode: 'all',       // 'all' | 'straight' | 'curve' | 'zigzag'
          progress: 0.0,         // 0.0 (tại A) -> 1.0 (tại B)
          totalDistAB_cm: 10.0,  // |AB| = 10 cm => hình chiếu đại số lên chiều E là d = -10.0 cm
          initialKe_eV: 10.0,    // eV cho electron (60 eV cho proton để không bị bật ngược trước khi tới B ở E=500)
          pathsStats: {
            straight: { sCm: 0, dCm: 0, workEv: 0 },
            curve: { sCm: 0, dCm: 0, workEv: 0 },
            zigzag: { sCm: 0, dCm: 0, workEv: 0 }
          }
        };
        break;
      }

      case 'case5': {
        // Vụ án 5: Quỹ đạo giọt mực (Chuyển động ném ngang của điện tích âm trong điện trường đều)
        this.state = {
          voltageU: 200,         // V (0 đến 500 V)
          v0: 20,                // m/s (12 đến 45 m/s)
          topPositive: true,     // Bản trên (+), bản dưới (-)
          qOverM: 0.16,          // |q|/m = 0.16 C/kg => tại U=200V, v0=20m/s cho ay=1600 m/s², vy=3.20 m/s, y=3.20 mm
          plateLenM: 0.04,       // L = 4.0 cm
          plateGapM: 0.02,       // d = 2.0 cm
          dropletX_m: 0.0,       // Vị trí x hiện tại (0 -> 0.055 m tới màn giấy)
          dropletY_m: 0.0,       // Độ lệch y hiện tại (m, dương là hướng lên)
          vx: 20.0,
          vy: 0.0,
          ay: 0.0,
          exitDeflectionMm: 0.0,
          trail: [],             // Vệt sáng quỹ đạo Parabol
          inkMarks: []           // Vết chấm mực lưu lại trên màn giấy để đối chiếu khi đổi U, v0
        };
        break;
      }

      case 'case6': {
        // Vụ án 6: Năng lượng tự bốc hơi? (Tụ điện phẳng: Đóng nguồn U=const vs Ngắt nguồn Q=const)
        this.state = {
          sourceU0: 100.0,       // Nguồn nạp U0 = 100 V
          baseC0: 10.0,          // Điện dung gốc C0 = 10.0 μF tại dRatio = 1.0, ε = 1.0
          switchConnected: false,// Mặc định đã sạc đầy ở 100V rồi NGẮT KHÓA K đúng bối cảnh vụ án!
          lockedQ: 1000.0,       // Q = C0 * U0 = 1000 μC được khóa cứng khi ngắt nguồn
          dRatio: 1.0,           // Khoảng cách bản tụ d/d0: 1.0x -> 3.0x
          capC: 10.0,            // μF
          chargeQ: 1000.0,       // μC
          voltageU: 100.0,       // V
          energyW: 50.0,         // mJ
          mechWorkDelta: 0.0,    // Công cơ học ngoại lực thực hiện ΔW (mJ)
          wireChargeFlow: 0.0    // Hiệu ứng dòng điện tích chạy về nguồn khi đóng K
        };
        break;
      }
    }

    this.recomputePhysics();
  }

  // Hàm tính toán Lớp Vật Lý chuẩn hệ SI cho từng vụ án
  recomputePhysics() {
    const s = this.state;
    if (!s) return;

    switch (this.currentCase) {
      case 'case1': {
        const rM = Math.max(0.04, s.rCm / 100);
        const q1C = s.q1 * 1e-6;
        const q2C = s.q2 * 1e-6;
        const f = (COULOMB_K * Math.abs(q1C * q2C)) / (this.eps * rM * rM);
        s.f12 = f;
        s.f21 = f;

        const fmtF = (val) => {
          if (val === 0) return '0.00 N';
          if (val < 0.1) return `${(val * 1000).toFixed(1)} mN`;
          return `${val.toFixed(2)} N`;
        };
        const ratioStr = (Math.abs(s.q1) > 0.001 && Math.abs(s.q2) > 0.001) ? '1.00 (F₁₂ = F₂₁)' : '0.00';

        this.sensorCards = [
          { label: '⚡ Lực F₁₂ (A hút/đẩy B)', value: fmtF(s.f12), color: 'var(--cyan)' },
          { label: '⚡ Lực F₂₁ (B hút/đẩy A)', value: fmtF(s.f21), color: 'var(--amber)' },
          { label: '⚖️ Tỷ số F₁₂ / F₂₁', value: ratioStr, color: 'var(--green)' },
          { label: `💧 Điện môi ε (r=${s.rCm.toFixed(1)}cm)`, value: `ε = ${this.eps}`, color: '' }
        ];
        break;
      }

      case 'case2': {
        const rM = Math.max(0.8, s.rMeters);
        const absSourceC = Math.abs(s.sourceQ) * 1e-6;
        // E (V/m) = k|Q| / (ε * r^2) => đổi sang kV/m
        const eVm = (COULOMB_K * absSourceC) / (this.eps * rM * rM);
        s.fieldKVm = eVm / 1000.0;
        // F (μN) = |q(nC) * 10^-9 * E(V/m)| * 10^6 = |q(nC)| * E(kV/m)
        s.forceMicroN = s.isTestRemoved ? 0.0 : Math.abs(s.testQ) * s.fieldKVm;

        this.sensorCards = [
          { label: '🔋 Điện tích nguồn Q', value: `${s.sourceQ >= 0 ? '+' : ''}${s.sourceQ.toFixed(1)} μC`, color: '' },
          { label: '🧪 Điện tích thử q', value: s.isTestRemoved ? 'ĐÃ RÚT BỎ' : `+${s.testQ.toFixed(1)} nC`, color: s.isTestRemoved ? 'var(--crimson)' : '' },
          { label: '💥 Lực điện F (tại M)', value: `${s.forceMicroN.toFixed(2)} μN`, color: 'var(--amber)' },
          { label: `⚡ Cường độ E (r=${s.rMeters.toFixed(1)}m)`, value: `${s.fieldKVm.toFixed(2)} kV/m`, color: 'var(--green)' }
        ];
        break;
      }

      case 'case3': {
        // A tại (-10 cm, 0), B tại (+10 cm, 0)
        const ax = -10.0, ay = 0.0;
        const bx = 10.0, by = 0.0;
        const mx = s.probeOffsetX;
        const my = s.probeOffsetY;

        const qA = s.absQ * 1e-6; // +Q
        const qB = (s.pairMode === 'opposite' ? -s.absQ : s.absQ) * 1e-6;

        const dx1 = mx - ax, dy1 = my - ay;
        const r1Cm = Math.max(2.2, Math.hypot(dx1, dy1));
        const r1M = r1Cm / 100.0;
        const e1Mag = (COULOMB_K * Math.abs(qA)) / (r1M * r1M) / 1000.0; // kV/m
        const sgn1 = qA >= 0 ? 1 : -1;
        const e1x = sgn1 * e1Mag * (dx1 / r1Cm);
        const e1y = sgn1 * e1Mag * (dy1 / r1Cm);

        const dx2 = mx - bx, dy2 = my - by;
        const r2Cm = Math.max(2.2, Math.hypot(dx2, dy2));
        const r2M = r2Cm / 100.0;
        const e2Mag = (COULOMB_K * Math.abs(qB)) / (r2M * r2M) / 1000.0; // kV/m
        const sgn2 = qB >= 0 ? 1 : -1;
        const e2x = sgn2 * e2Mag * (dx2 / r2Cm);
        const e2y = sgn2 * e2Mag * (dy2 / r2Cm);

        const ex = e1x + e2x;
        const ey = e1y + e2y;
        const eSumMag = Math.hypot(ex, ey);

        let cosAlpha = 1.0;
        if (e1Mag > 1e-6 && e2Mag > 1e-6) {
          cosAlpha = Math.max(-1, Math.min(1, (e1x * e2x + e1y * e2y) / (e1Mag * e2Mag)));
        }
        const angleDeg = (Math.acos(cosAlpha) * 180) / Math.PI;

        s.e1KVm = e1Mag;
        s.e2KVm = e2Mag;
        s.eTotalKVm = eSumMag;
        s.angleDeg = angleDeg;
        s.e1Vec = { x: e1x, y: e1y };
        s.e2Vec = { x: e2x, y: e2y };
        s.eSumVec = { x: ex, y: ey };

        const fmtE = (v) => (v >= 1000 ? `${(v / 1000).toFixed(2)} MV/m` : `${v.toFixed(0)} kV/m`);
        this.sensorCards = [
          { label: '🔹 Độ lớn |E₁| (từ A)', value: fmtE(e1Mag), color: 'var(--cyan)' },
          { label: '🔸 Độ lớn |E₂| (từ B)', value: fmtE(e2Mag), color: 'var(--amber)' },
          { label: '📐 Góc hợp (E₁, E₂)', value: `${angleDeg.toFixed(0)}°`, color: '' },
          { label: '⚡ Tổng hợp |E_M|', value: eSumMag < 15 ? '≈ 0 kV/m (Triệt tiêu!)' : fmtE(eSumMag), color: eSumMag < 15 ? 'var(--green)' : 'var(--crimson)' }
        ];
        break;
      }

      case 'case4': {
        const p = Math.max(0, Math.min(1, s.progress));
        const qSign = s.particleType === 'electron' ? -1 : 1; // tính theo đơn vị e => Công A (eV) = qSign * E(V/m) * d(m)
        s.initialKe_eV = s.particleType === 'electron' ? 10.0 : 65.0;

        // Tuyến 1: Thẳng A -> B (d = -10 * p cm, s = 10 * p cm)
        const d1Cm = -s.totalDistAB_cm * p;
        const s1Cm = s.totalDistAB_cm * p;
        const w1Ev = qSign * s.fieldE * (d1Cm / 100.0);

        // Tuyến 2: Vòng cung sin (chiều dài cung ~ 14.6 cm, hình chiếu cuối vẫn là -10 cm)
        const d2Cm = -s.totalDistAB_cm * p;
        const s2Cm = 14.6 * p;
        const w2Ev = qSign * s.fieldE * (d2Cm / 100.0);

        // Tuyến 3: Zíc-zắc dài gấp 3 lần (30 cm): có đoạn vuông góc E (Δd=0) & đoạn lùi-tiến!
        const zz = this.evalZigzagPath(p, s.totalDistAB_cm);
        const d3Cm = zz.dCm;
        const s3Cm = 30.0 * p;
        const w3Ev = qSign * s.fieldE * (d3Cm / 100.0);

        s.pathsStats = {
          straight: { sCm: s1Cm, dCm: d1Cm, workEv: w1Ev },
          curve: { sCm: s2Cm, dCm: d2Cm, workEv: w2Ev },
          zigzag: { sCm: s3Cm, dCm: d3Cm, workEv: w3Ev }
        };

        // Chọn thông số hiển thị lên 4 thẻ cảm biến (ưu tiên zíc-zắc khi chạy cả 3 để thấy rõ s=30cm nhưng d=-10cm!)
        const activeKey = s.pathMode === 'all' ? 'zigzag' : s.pathMode;
        const st = s.pathsStats[activeKey] || s.pathsStats.zigzag;
        const wd = Math.max(0, s.initialKe_eV + st.workEv);

        this.sensorCards = [
          { label: `📏 Quãng đường s (${activeKey === 'zigzag' ? 'Zíc-zắc' : (activeKey === 'curve' ? 'Cong' : 'Thẳng')})`, value: `${st.sCm.toFixed(1)} cm`, color: '' },
          { label: '📐 Hình chiếu d (dọc E)', value: `${st.dCm.toFixed(1)} cm`, color: 'var(--cyan)' },
          { label: '⚡ Công lực điện A = qEd', value: `${st.workEv >= 0 ? '+' : ''}${st.workEv.toFixed(1)} eV`, color: st.workEv >= 0 ? 'var(--green)' : 'var(--crimson)' },
          { label: '🚀 Động năng Wđ', value: `${wd.toFixed(1)} eV`, color: 'var(--amber)' }
        ];
        break;
      }

      case 'case5': {
        // Giọt mực q < 0: Bản trên (+) thì lực hút hướng LÊN (+1), bản trên (-) thì lực đẩy hướng XUỐNG (-1)
        const dirSign = s.topPositive ? 1 : -1;
        const ayMag = (s.qOverM * s.voltageU) / s.plateGapM; // m/s²
        s.ay = dirSign * ayMag;
        s.vx = s.v0;

        // Tính độ lệch chuẩn tại mép ra của bản tụ (x = L = 0.04 m)
        const tExit = s.plateLenM / s.v0;
        s.exitDeflectionMm = 0.5 * s.ay * tExit * tExit * 1000.0; // mm

        // Nếu chưa bấm chạy, hiển thị thông số chuẩn tại mép bản tụ để học sinh có thể kéo U, v0 thấy ngay quy luật
        const dispVy = this.isRunning || s.dropletX_m > 0.001 ? s.vy : (s.ay * tExit);
        const dispYMm = this.isRunning || s.dropletX_m > 0.001 ? (s.dropletY_m * 1000.0) : s.exitDeflectionMm;

        this.sensorCards = [
          { label: '➡️ Vận tốc ngang vx', value: `${s.vx.toFixed(1)} m/s`, color: 'var(--cyan)' },
          { label: '↕️ Vận tốc dọc vy', value: `${dispVy >= 0 ? '+' : ''}${dispVy.toFixed(2)} m/s`, color: 'var(--amber)' },
          { label: '🎯 Độ lệch y (ra bản tụ)', value: `${dispYMm >= 0 ? '+' : ''}${dispYMm.toFixed(2)} mm`, color: 'var(--green)' },
          { label: '📈 Gia tốc dọc ay', value: `${s.ay >= 0 ? '+' : ''}${s.ay.toFixed(0)} m/s²`, color: '' }
        ];
        break;
      }

      case 'case6': {
        // C = C0 * ε / dRatio
        const cNow = (s.baseC0 * this.eps) / s.dRatio;
        s.capC = cNow;

        if (s.switchConnected) {
          // ĐÓNG KHÓA K: Nối nguồn => U = U0 = 100 V không đổi!
          s.voltageU = s.sourceU0;
          s.chargeQ = cNow * s.voltageU;
          s.lockedQ = s.chargeQ; // Cập nhật điện tích hiện có trên bản tụ trước khi ngắt
          // W (mJ): 0.5 * C(μF)*10^-6 * U(V)^2 * 10^3 = 0.5 * C * U^2 / 1000
          s.energyW = (0.5 * cNow * s.voltageU * s.voltageU) / 1000.0;
          s.mechWorkDelta = 0.0;
        } else {
          // NGẮT KHÓA K: Cô lập điện tích => Q = lockedQ = const!
          s.chargeQ = s.lockedQ;
          s.voltageU = s.chargeQ / cNow;
          // W = Q^2 / (2C)
          s.energyW = (0.5 * s.chargeQ * s.chargeQ) / (cNow * 1000.0);
          const baseW = (0.5 * s.chargeQ * s.chargeQ) / (s.baseC0 * 1000.0);
          s.mechWorkDelta = s.energyW - baseW;
        }

        this.sensorCards = [
          { label: `🔋 Điện dung C (d=${s.dRatio.toFixed(1)}d₀)`, value: `${s.capC.toFixed(2)} μF`, color: 'var(--cyan)' },
          { label: s.switchConnected ? '⚡ Điện tích Q (Biến thiên)' : '🔒 Điện tích Q (Bất biến)', value: `${s.chargeQ.toFixed(0)} μC`, color: s.switchConnected ? '' : 'var(--green)' },
          { label: s.switchConnected ? '🔌 Điện áp U (Khóa 100V)' : '📈 Điện áp U = Q/C', value: `${s.voltageU.toFixed(1)} V`, color: 'var(--amber)' },
          { label: '🔥 Năng lượng điện W', value: `${s.energyW.toFixed(1)} mJ`, color: 'var(--crimson)' }
        ];
        break;
      }
    }
  }

  // Quỹ đạo Zíc-zắc 5 đoạn có tổng độ dài đúng 30 cm cho hình chiếu AB = -10 cm (Case 4)
  // Gồm cả đoạn vuông góc đường sức (Δd = 0, công = 0) và đoạn đi lùi rồi tiến (công âm/dương triệt tiêu)!
  evalZigzagPath(p, distAB = 10.0) {
    // Các nút (dRatio từ 0 -> 1 ngược chiều E, yCm lệch ngang từ -5 -> +5 cm)
    // (0,0) -> (0, +4) [4cm vuông góc] -> (0.6, +4) [6cm tiến] -> (0.2, -3) [lùi 4cm + ngang] -> (1.0, -3) [8cm tiến] -> (1.0, 0) [3cm vuông góc]
    const nodes = [
      { u: 0.0, y: 0.0 },
      { u: 0.0, y: 4.2 },
      { u: 0.65, y: 4.2 },
      { u: 0.25, y: -3.6 },
      { u: 1.0, y: -3.6 },
      { u: 1.0, y: 0.0 }
    ];
    const segLens = [];
    let totalLen = 0;
    for (let i = 0; i < nodes.length - 1; i++) {
      const dx = (nodes[i + 1].u - nodes[i].u) * distAB;
      const dy = nodes[i + 1].y - nodes[i].y;
      const l = Math.hypot(dx, dy);
      segLens.push(l);
      totalLen += l;
    }

    let target = p * totalLen;
    for (let i = 0; i < segLens.length; i++) {
      if (target <= segLens[i] || i === segLens.length - 1) {
        const t = segLens[i] > 0 ? Math.min(1, target / segLens[i]) : 1;
        const u = nodes[i].u + (nodes[i + 1].u - nodes[i].u) * t;
        const y = nodes[i].y + (nodes[i + 1].y - nodes[i].y) * t;
        return { u, yCm: y, dCm: -u * distAB, segIndex: i };
      }
      target -= segLens[i];
    }
    return { u: 1, yCm: 0, dCm: -distAB, segIndex: 4 };
  }

  step() {
    this.phaseTime += this.timeStep;
    if (!this.isRunning) return;

    const dt = this.timeStep * this.simSpeed;
    this.simTime += dt;
    this.recordInteraction(null, dt);

    const s = this.state;
    switch (this.currentCase) {
      case 'case1': {
        // Hiệu ứng phóng hạt sơn vi mô từ B sang A (nếu trái dấu) hoặc đẩy ra (nếu cùng dấu) để minh họa a = F/m
        s.pulsePhase += dt * 3.2;
        s.paintDrift += dt * 0.55;
        if (s.paintDrift >= 1.0) {
          s.paintDrift = 0.0;
        }
        break;
      }

      case 'case2':
      case 'case3': {
        // Chế độ quét sóng trường điện từ 60 FPS trực quan
        break;
      }

      case 'case4': {
        // Hạt di chuyển từ cực A sang cực B trên cả 3 quỹ đạo
        s.progress += dt * 0.28;
        if (s.progress >= 1.0) {
          s.progress = 1.0;
          this.isRunning = false;
        }
        break;
      }

      case 'case5': {
        // Chuyển động ném ngang của giọt mực qua bản tụ dài L = 0.04m tới màn giấy ở x = 0.054m
        const paperX = 0.054;
        const subSteps = 3;
        const subDt = (dt * 0.0014) / subSteps; // Co giãn thời gian thực để mắt học sinh quan sát mượt 60 FPS (~2 giây bay qua tụ)

        for (let k = 0; k < subSteps; k++) {
          if (s.dropletX_m >= paperX) break;
          s.dropletX_m += s.vx * subDt;
          if (s.dropletX_m <= s.plateLenM) {
            // Bên trong điện trường đều giữa 2 bản tụ: gia tốc dọc ay không đổi -> Parabol!
            s.vy += s.ay * subDt;
          }
          // Ra khỏi bản tụ (x > L): tiếp tục bay thẳng theo tiếp tuyến đến màn giấy
          s.dropletY_m += s.vy * subDt;

          // Chạm giới hạn bản tụ nếu U quá lớn và v0 quá nhỏ
          const maxHalfGap = s.plateGapM * 0.48;
          if (s.dropletX_m <= s.plateLenM && Math.abs(s.dropletY_m) >= maxHalfGap) {
            s.dropletY_m = Math.sign(s.dropletY_m) * maxHalfGap;
            this.isRunning = false;
            break;
          }
        }

        s.trail.push({ x: s.dropletX_m, y: s.dropletY_m });
        if (s.trail.length > 240) s.trail.shift();

        if (s.dropletX_m >= paperX) {
          s.dropletX_m = paperX;
          s.inkMarks.push({
            y: s.dropletY_m,
            U: s.voltageU,
            v0: s.v0,
            topPos: s.topPositive
          });
          if (s.inkMarks.length > 6) s.inkMarks.shift();
          this.isRunning = false;
        }
        break;
      }

      case 'case6': {
        // Khi bấm Chạy Kiểm Chứng ở Vụ 6: tự động kéo giãn nhịp nhàng bản tụ d từ 1.0x -> 2.0x để thấy biến thiên U và W!
        if (s.dRatio < 2.0) {
          s.dRatio = Math.min(2.0, s.dRatio + dt * 0.55);
          if (s.dRatio >= 2.0) {
            this.isRunning = false;
          }
        } else {
          this.isRunning = false;
        }
        break;
      }
    }

    this.recomputePhysics();
  }

  isFinished() {
    const s = this.state;
    if (!s) return false;
    if (this.currentCase === 'case4') return s.progress >= 1.0;
    if (this.currentCase === 'case5') return s.dropletX_m >= 0.053 || (s.dropletX_m <= s.plateLenM && Math.abs(s.dropletY_m) >= s.plateGapM * 0.47);
    if (this.currentCase === 'case6') return s.dRatio >= 2.0 && !this.isRunning;
    return false;
  }

  restartRunIfFinished() {
    const s = this.state;
    if (!s) return;
    if (this.currentCase === 'case4' && s.progress >= 1.0) {
      s.progress = 0.0;
    } else if (this.currentCase === 'case5' && this.isFinished()) {
      s.dropletX_m = 0.0;
      s.dropletY_m = 0.0;
      s.vy = 0.0;
      s.trail = [];
    } else if (this.currentCase === 'case6' && s.dRatio >= 1.99) {
      s.dRatio = 1.0;
    }
    this.recomputePhysics();
  }

  setEnvironment(envKey) {
    if (!this.environments[envKey]) envKey = 'vacuum';
    this.currentEnv = envKey;
    const env = this.environments[envKey];
    this.eps = env.eps;
    this.recordInteraction('change_eps');
    this.recomputePhysics();
    return env;
  }
}

window.PhysicsEngine = PhysicsEngine;
window.physicsEngine = new PhysicsEngine();
