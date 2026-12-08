/* ==========================================================================
   PHYSICS DETECTIVE - Electric Field & Vector Renderer (HTML5 Canvas 60 FPS)
   Grade 11 Physics (Chương Điện trường - GDPT 2018)
   Features:
   1. Logarithmic Vector Length Normalization (Zero overflow, exact symmetry)
   2. 60 FPS Heatmap Vector Field Grid (Case 2 & Case 3)
   3. Direct Pointer Manipulation (Drag charges, 2D probe M, capacitor plate)
   4. High-Contrast Non-Overlapping Telemetry Badges (Light & Dark Themes)
   ========================================================================== */

class VectorRenderer {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.width = this.canvas ? this.canvas.width : 700;
    this.height = this.canvas ? this.canvas.height : 380;
    this.showVectors = true;
    this.p = this.palette();

    // Direct manipulation hit-targets & drag state
    this.hitTargets = [];
    this.activeDrag = null;
    this.bindPointerInteractions();
  }

  palette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (dark) {
      return {
        dark: true,
        grid: 'rgba(250, 250, 250, 0.05)',
        panelBg: 'rgba(24, 24, 27, 0.85)',
        platePos: '#ef4444',
        plateNeg: '#38bdf8',
        teal: '#38bdf8',
        tealDeep: '#0284c7',
        green: '#4ade80',
        greenDeep: '#16a34a',
        amber: '#fbbf24',
        amberDeep: '#d97706',
        rose: '#f87171',
        roseDeep: '#dc2626',
        purple: '#c084fc',
        gray: '#94a3b8',
        wire: '#a1a1aa',
        text: '#F8FAFC'
      };
    }
    return {
      dark: false,
      grid: 'rgba(28, 25, 23, 0.05)',
      panelBg: 'rgba(255, 255, 255, 0.90)',
      platePos: '#dc2626',
      plateNeg: '#0284c7',
      teal: '#0284c7',
      tealDeep: '#0369a1',
      green: '#16a34a',
      greenDeep: '#15803d',
      amber: '#d97706',
      amberDeep: '#b45309',
      rose: '#dc2626',
      roseDeep: '#991b1b',
      purple: '#7e22ce',
      gray: '#64748b',
      wire: '#52525b',
      text: '#0F172A'
    };
  }

  // Hàm nén phi tuyến Logarit: L_px = min(maxPx, minPx + K * ln(1 + |val|/refVal))
  logNorm(val, refVal, minPx = 14, scaleK = 22, maxPx = 92) {
    const absV = Math.abs(val);
    if (absV < 1e-9) return 0;
    const raw = minPx + scaleK * Math.log(1 + absV / Math.max(1e-9, refVal));
    return Math.min(maxPx, Math.max(minPx, raw));
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement ? this.canvas.parentElement.getBoundingClientRect() : null;
    const w = (rect && rect.width > 50) ? rect.width : (this.canvas.clientWidth > 50 ? this.canvas.clientWidth : 700);
    const h = (rect && rect.height > 50) ? rect.height : (this.canvas.clientHeight > 50 ? this.canvas.clientHeight : 380);
    this.canvas.width = Math.round(w);
    this.canvas.height = Math.round(h);
    this.width = this.canvas.width;
    this.height = this.canvas.height;
  }

  getCanvasCoords(evt) {
    if (!this.canvas) return { x: 0, y: 0 };
    const rect = this.canvas.getBoundingClientRect();
    const scaleX = this.width / Math.max(1, rect.width);
    const scaleY = this.height / Math.max(1, rect.height);
    return {
      x: (evt.clientX - rect.left) * scaleX,
      y: (evt.clientY - rect.top) * scaleY
    };
  }

  bindPointerInteractions() {
    if (!this.canvas) return;

    this.canvas.addEventListener('pointerdown', (evt) => {
      const engine = window.physicsEngine;
      if (!engine) return;
      if (window.investigationEngine && !window.investigationEngine.hasValidProfile()) {
        window.investigationEngine.openProfileModal();
        return;
      }

      const pt = this.getCanvasCoords(evt);
      let matched = null;
      for (const t of this.hitTargets) {
        const d = Math.hypot(pt.x - t.x, pt.y - t.y);
        if (d <= (t.r || 28)) {
          matched = t;
          break;
        }
      }

      // Ở Vụ 3 cho phép chạm bất kỳ vị trí nào trên mặt phẳng 2D để dời nhanh đầu dò M
      if (!matched && engine.currentCase === 'case3') {
        matched = { id: 'probe3_anywhere' };
      }

      if (matched) {
        this.activeDrag = matched.id;
        this.canvas.classList.add('is-dragging');
        try {
          this.canvas.setPointerCapture(evt.pointerId);
        } catch (e) {}
        this.applyPointerMove(pt, engine);
      }
    });

    this.canvas.addEventListener('pointermove', (evt) => {
      const engine = window.physicsEngine;
      if (!engine) return;
      const pt = this.getCanvasCoords(evt);

      if (!this.activeDrag) {
        const hovering = this.hitTargets.some(t => Math.hypot(pt.x - t.x, pt.y - t.y) <= (t.r || 28)) || engine.currentCase === 'case3';
        this.canvas.classList.toggle('is-draggable', hovering);
        return;
      }

      evt.preventDefault();
      this.applyPointerMove(pt, engine);
    });

    const stopDrag = (evt) => {
      if (!this.activeDrag) return;
      this.activeDrag = null;
      this.canvas.classList.remove('is-dragging');
      try {
        if (evt && evt.pointerId !== undefined && this.canvas.hasPointerCapture(evt.pointerId)) {
          this.canvas.releasePointerCapture(evt.pointerId);
        }
      } catch (e) {}
    };

    this.canvas.addEventListener('pointerup', stopDrag);
    this.canvas.addEventListener('pointercancel', stopDrag);
  }

  applyPointerMove(pt, engine) {
    const s = engine.state;
    const cx = this.width / 2;
    const cy = this.height / 2 + 8;

    if (engine.currentCase === 'case1' && (this.activeDrag === 'c1_q1' || this.activeDrag === 'c1_q2')) {
      // Kéo thả 2 quả cầu điện tích thay đổi khoảng cách r (4 -> 25 cm)
      const pxPerCm = Math.min(18, (this.width - 140) / 26);
      const halfDistPx = Math.abs(pt.x - cx);
      const newRCm = Math.max(4.0, Math.min(25.0, (halfDistPx * 2) / pxPerCm));
      s.rCm = Math.round(newRCm * 2) / 2;
      engine.recomputePhysics();
      engine.recordInteraction('drag_charge');
      if (window.syncDynamicParamValues) window.syncDynamicParamValues();
    } else if (engine.currentCase === 'case2' && this.activeDrag === 'c2_probe') {
      // Kéo thả điểm đặt điện tích thử M quanh nguồn Q (r từ 1.2 -> 5.0 m)
      const qx = Math.round(this.width * 0.30);
      const qy = cy;
      const dx = pt.x - qx;
      const dy = pt.y - qy;
      const distPx = Math.max(46, Math.min(250, Math.hypot(dx, dy)));
      const pxPerMeter = Math.min(48, (this.width * 0.56) / 5.0);
      s.rMeters = Math.max(1.2, Math.min(5.0, Number((distPx / pxPerMeter).toFixed(1))));
      s.probeAngle = Math.atan2(dy, dx);
      engine.recomputePhysics();
      engine.recordInteraction('drag_probe');
      if (window.syncDynamicParamValues) window.syncDynamicParamValues();
    } else if (engine.currentCase === 'case3') {
      // Kéo thả đầu dò M tự do 2D để săn vùng an toàn E = 0
      const pxPerCm = Math.min(13.5, (this.width - 130) / 26);
      const offX = (pt.x - cx) / pxPerCm;
      const offY = (pt.y - cy) / pxPerCm;
      // Hút nhẹ vào trung điểm (0, 0) khi rà sát tâm (< 0.55 cm) để học sinh dễ kiểm chứng chính xác trung điểm M
      if (Math.hypot(offX, offY) < 0.55) {
        s.probeOffsetX = 0.0;
        s.probeOffsetY = 0.0;
      } else {
        s.probeOffsetX = Math.max(-13.5, Math.min(13.5, Number(offX.toFixed(2))));
        s.probeOffsetY = Math.max(-8.5, Math.min(8.5, Number(offY.toFixed(2))));
      }
      engine.recomputePhysics();
      engine.recordInteraction('drag_probe_2d');
      if (window.syncDynamicParamValues) window.syncDynamicParamValues();
    } else if (engine.currentCase === 'case6' && this.activeDrag === 'c6_plate') {
      // Kéo bản tụ phải trên Canvas để thay đổi khoảng cách d (1.0x -> 3.0x)
      const leftPlateX = Math.round(this.width * 0.30);
      const baseGapPx = 56;
      const rawGap = Math.max(baseGapPx, Math.min(baseGapPx * 3.0, pt.x - leftPlateX));
      s.dRatio = Math.round((rawGap / baseGapPx) * 10) / 10;
      engine.recomputePhysics();
      engine.recordInteraction('drag_plate');
      if (window.syncDynamicParamValues) window.syncDynamicParamValues();
    }
  }

  drawHighContrastBadge(ctx, text, x, y, options = {}) {
    let fontSize = options.fontSize || 10;
    const paddingX = options.paddingX || 6;
    const paddingY = options.paddingY || 3;
    const dark = this.p.dark;
    const bg = options.bg || (dark ? 'rgba(15, 23, 42, 0.92)' : 'rgba(255, 255, 255, 0.96)');
    const border = options.border || (dark ? 'rgba(255, 255, 255, 0.30)' : 'rgba(15, 23, 42, 0.22)');
    const color = options.color || (dark ? '#f8fafc' : '#0f172a');

    ctx.save();
    ctx.font = `bold ${fontSize}px "Inter", monospace`;
    let textW = ctx.measureText(text).width;
    let boxW = textW + paddingX * 2;

    const maxAllowedW = options.maxWidth || (this.width - 16);
    if (boxW > maxAllowedW && maxAllowedW > 50) {
      fontSize = Math.max(8, Math.round(fontSize * (maxAllowedW / boxW)));
      ctx.font = `bold ${fontSize}px "Inter", monospace`;
      textW = ctx.measureText(text).width;
      boxW = textW + paddingX * 2;
    }

    const boxH = fontSize + paddingY * 2;
    let boxX = x;
    let boxY = y;
    if (options.align === 'center') boxX = x - boxW / 2;
    else if (options.align === 'right') boxX = x - boxW;

    if (!options.noClamp) {
      boxX = Math.max(4, Math.min(this.width - boxW - 4, boxX));
      boxY = Math.max(4, Math.min(this.height - boxH - 4, boxY));
    }

    ctx.fillStyle = bg;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(boxX, boxY, boxW, boxH, 4);
    else ctx.rect(boxX, boxY, boxW, boxH);
    ctx.fill();
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, boxX + paddingX, boxY + boxH / 2);
    ctx.restore();
  }

  drawGrid(ctx) {
    ctx.strokeStyle = this.p.grid;
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 38) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }
    for (let y = 0; y < this.height; y += 38) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
  }

  drawArrow(ctx, fromX, fromY, dx, dy, color, label, options = {}) {
    if (!this.showVectors) return;
    const len = Math.hypot(dx, dy);
    if (len < 3) return;

    const toX = fromX + dx;
    const toY = fromY + dy;
    const headLen = Math.min(10, Math.max(6, len * 0.28));
    const angle = Math.atan2(dy, dx);

    ctx.save();
    if (options.dashed) ctx.setLineDash([5, 4]);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = options.lineWidth || 2.3;

    ctx.beginPath();
    ctx.moveTo(fromX, fromY);
    ctx.lineTo(toX, toY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    if (label) {
      let bx = toX;
      let by = toY;
      let align = options.align || 'left';
      if (options.offsetX !== undefined && options.offsetY !== undefined) {
        bx = toX + options.offsetX;
        by = toY + options.offsetY;
      } else if (options.side === 'above') {
        bx = toX;
        by = toY - 19;
        align = 'center';
      } else if (options.side === 'below') {
        bx = toX;
        by = toY + 7;
        align = 'center';
      } else if (options.side === 'left') {
        bx = toX - 8;
        by = toY - 8;
        align = 'right';
      } else if (options.side === 'right') {
        bx = toX + 8;
        by = toY - 8;
        align = 'left';
      } else {
        bx = toX + (Math.cos(angle) >= 0 ? 8 : -8);
        by = toY + (Math.sin(angle) >= 0 ? 5 : -18);
        align = Math.cos(angle) >= 0 ? 'left' : 'right';
      }

      this.drawHighContrastBadge(ctx, label, bx, by, {
        fontSize: options.fontSize || 9.2,
        color,
        align,
        paddingX: 5,
        paddingY: 2.5
      });
    }
    ctx.restore();
  }

  drawChargeSphere(ctx, x, y, radius, qVal, subLabel) {
    const isPos = qVal > 0.001;
    const isNeg = qVal < -0.001;
    const fill = isPos ? this.p.platePos : (isNeg ? this.p.plateNeg : this.p.gray);
    const signStr = isPos ? '+' : (isNeg ? '−' : '0');

    ctx.save();
    // Vòng hào quang tĩnh điện nhẹ
    ctx.beginPath();
    ctx.arc(x, y, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = isPos ? 'rgba(239, 68, 68, 0.14)' : (isNeg ? 'rgba(56, 189, 248, 0.14)' : 'rgba(148,163,184,0.1)');
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${Math.max(11, Math.round(radius * 0.85))}px "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(signStr, x, y);

    if (subLabel) {
      this.drawHighContrastBadge(ctx, subLabel, x, y + radius + 6, {
        align: 'center',
        fontSize: 8.8,
        color: fill
      });
    }
    ctx.restore();
  }

  // Vẽ Lưới Trường Vectơ 60 FPS (Heatmap theo cường độ |E|) cho Vụ 2 và Vụ 3
  drawVectorFieldGrid(ctx, charges, eps = 1.0) {
    const step = 38;
    ctx.save();
    for (let gx = 28; gx < this.width - 16; gx += step) {
      for (let gy = 44; gy < this.height - 20; gy += step) {
        let ex = 0;
        let ey = 0;
        let tooClose = false;

        for (const ch of charges) {
          const dx = gx - ch.x;
          const dy = gy - ch.y;
          const rPx = Math.hypot(dx, dy);
          if (rPx < (ch.minR || 26)) {
            tooClose = true;
            break;
          }
          const mag = (Math.abs(ch.q) / (eps * rPx * rPx)) * 9000;
          const sgn = ch.q >= 0 ? 1 : -1;
          ex += sgn * mag * (dx / rPx);
          ey += sgn * mag * (dy / rPx);
        }

        if (tooClose) continue;
        const eMag = Math.hypot(ex, ey);
        if (eMag < 0.02) continue;

        // Chuẩn hóa Heatmap: t từ 0 -> 1 theo ln(1 + eMag)
        const t = Math.min(1, Math.log(1 + eMag * 2.4) / 2.8);
        const alpha = 0.22 + 0.58 * t;
        let stroke;
        if (t < 0.5) {
          stroke = this.p.dark ? `rgba(56, 189, 248, ${alpha.toFixed(2)})` : `rgba(2, 132, 199, ${alpha.toFixed(2)})`;
        } else if (t < 0.8) {
          stroke = this.p.dark ? `rgba(251, 191, 36, ${alpha.toFixed(2)})` : `rgba(217, 119, 6, ${alpha.toFixed(2)})`;
        } else {
          stroke = this.p.dark ? `rgba(248, 113, 113, ${alpha.toFixed(2)})` : `rgba(220, 38, 38, ${alpha.toFixed(2)})`;
        }

        const ux = ex / eMag;
        const uy = ey / eMag;
        const arrowLen = 13;
        const x1 = gx - ux * (arrowLen * 0.45);
        const y1 = gy - uy * (arrowLen * 0.45);
        const x2 = gx + ux * (arrowLen * 0.55);
        const y2 = gy + uy * (arrowLen * 0.55);
        const ang = Math.atan2(uy, ux);

        ctx.strokeStyle = stroke;
        ctx.fillStyle = stroke;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - 4.5 * Math.cos(ang - 0.55), y2 - 4.5 * Math.sin(ang - 0.55));
        ctx.lineTo(x2 - 4.5 * Math.cos(ang + 0.55), y2 - 4.5 * Math.sin(ang + 0.55));
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
  }

  render(engine) {
    if (!this.ctx || !engine) return;
    const ctx = this.ctx;
    this.p = this.palette();
    this.hitTargets = [];

    ctx.clearRect(0, 0, this.width, this.height);
    this.drawGrid(ctx);

    switch (engine.currentCase) {
      case 'case1':
        this.renderCase1Coulomb(ctx, engine);
        break;
      case 'case2':
        this.renderCase2FieldDefinition(ctx, engine);
        break;
      case 'case3':
        this.renderCase3Superposition(ctx, engine);
        break;
      case 'case4':
        this.renderCase4ElectricWork(ctx, engine);
        break;
      case 'case5':
        this.renderCase5InkjetParabola(ctx, engine);
        break;
      case 'case6':
        this.renderCase6CapacitorEnergy(ctx, engine);
        break;
    }
  }

  // =========================================================================
  // VỤ ÁN 1: ĐỊNH LUẬT COULOMB & ĐIỆN MÔI (F12 = F21 & LƯỠNG CỰC H2O)
  // =========================================================================
  renderCase1Coulomb(ctx, engine) {
    const s = engine.state;
    const env = engine.environments[engine.currentEnv] || engine.environments.vacuum;
    const cx = this.width / 2;
    const cy = this.height / 2 + 12;

    if (env.tint) {
      ctx.fillStyle = env.tint;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    const pxPerCm = Math.min(18, (this.width - 140) / 26);
    const halfPx = (s.rCm * pxPerCm) / 2;
    const x1 = cx - halfPx;
    const x2 = cx + halfPx;

    // Vẽ các phân tử lưỡng cực điện môi (đặc biệt dày đặc trong nước tinh khiết ε = 81)
    if (env.dipoleDensity > 0) {
      ctx.save();
      const cols = Math.min(8, Math.max(3, Math.round(env.dipoleDensity / 3)));
      const rows = env.eps >= 50 ? 4 : 3;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const dx = 65 + (c + 0.5) * ((this.width - 130) / cols);
          const dy = 72 + (r + 0.5) * ((this.height - 120) / rows);
          if (Math.hypot(dx - x1, dy - cy) < 38 || Math.hypot(dx - x2, dy - cy) < 38) continue;

          // Tính hướng điện trường cục bộ để phân tử lưỡng cực xoay chiều chống lại trường ngoài
          const r1 = Math.max(25, Math.hypot(dx - x1, dy - cy));
          const r2 = Math.max(25, Math.hypot(dx - x2, dy - cy));
          const ex = (s.q1 * (dx - x1)) / (r1 * r1 * r1) + (s.q2 * (dx - x2)) / (r2 * r2 * r2);
          const ey = (s.q1 * (dy - cy)) / (r1 * r1 * r1) + (s.q2 * (dy - cy)) / (r2 * r2 * r2);
          const ang = Math.atan2(ey, ex) + Math.sin(engine.phaseTime * 2.2 + r + c) * 0.08;

          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(ang);
          ctx.globalAlpha = env.eps >= 50 ? 0.65 : 0.42;
          ctx.fillStyle = this.p.plateNeg;
          ctx.beginPath();
          ctx.arc(-6, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = this.p.platePos;
          ctx.beginPath();
          ctx.arc(6, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      ctx.restore();
    }

    // Thước đo khoảng cách r giữa tâm A và B
    const rulerY = this.height - 34;
    ctx.save();
    ctx.strokeStyle = this.p.gray;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, cy + 24);
    ctx.lineTo(x1, rulerY);
    ctx.moveTo(x2, cy + 24);
    ctx.lineTo(x2, rulerY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(x1, rulerY);
    ctx.lineTo(x2, rulerY);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    this.drawHighContrastBadge(ctx, `r = ${s.rCm.toFixed(1)} cm (Kéo A hoặc B để đổi r)`, cx, rulerY - 10, {
      align: 'center',
      fontSize: 8.8
    });
    ctx.restore();

    // Hiệu ứng hạt sơn bay (khi bấm Chạy Kiểm Chứng và trái dấu) để thấy a_sơn >> a_khung_xe
    const prod = s.q1 * s.q2;
    if (engine.isRunning && Math.abs(prod) > 0.01) {
      const attract = prod < 0;
      const startX = x2;
      const targetX = attract ? (x1 + 28) : Math.min(this.width - 24, x2 + 95);
      const px = startX + (targetX - startX) * s.paintDrift;
      ctx.save();
      ctx.beginPath();
      ctx.arc(px, cy - 30, 5, 0, Math.PI * 2);
      ctx.fillStyle = this.p.amber;
      ctx.fill();
      this.drawHighContrastBadge(ctx, 'Hạt sơn nhẹ (m₂ ≪ m₁ ⇒ a₂ = F/m₂ rất lớn!)', px, cy - 52, {
        align: 'center',
        fontSize: 8.3,
        color: this.p.amber
      });
      ctx.restore();
    }

    // Hai quả cầu điện tích A (khung xe lớn hơn một chút) và B (hạt sơn)
    const rA = 23;
    const rB = 17;
    this.drawChargeSphere(ctx, x1, cy, rA, s.q1, `A: q₁ = ${s.q1 >= 0 ? '+' : ''}${s.q1.toFixed(1)} μC`);
    this.drawChargeSphere(ctx, x2, cy, rB, s.q2, `B: q₂ = ${s.q2 >= 0 ? '+' : ''}${s.q2.toFixed(1)} μC`);

    // Đăng ký vùng kéo thả trực tiếp trên Canvas
    this.hitTargets.push({ id: 'c1_q1', x: x1, y: cy, r: 32 });
    this.hitTargets.push({ id: 'c1_q2', x: x2, y: cy, r: 30 });

    // Vẽ 2 vectơ lực F21 (tác dụng lên A) và F12 (tác dụng lên B): ĐỘ DÀI BẰNG NHAU TUYỆT ĐỐI!
    if (s.f12 > 1e-6) {
      const isAttract = s.q1 * s.q2 < 0;
      const vecLen = this.logNorm(s.f12, 1.5, 18, 22, Math.min(95, Math.max(26, halfPx - 26)));
      const fLabel = s.f12 < 0.1 ? `${(s.f12 * 1000).toFixed(1)} mN` : `${s.f12.toFixed(2)} N`;

      if (isAttract) {
        // Hút nhau: F21 từ A hướng sang phải, F12 từ B hướng sang trái (tách nhẹ trục y 8px để không đè đầu mũi tên khi gần nhau)
        this.drawArrow(ctx, x1 + rA, cy - 7, vecLen, 0, this.p.amber, `F₂₁ = ${fLabel}`, { side: 'above' });
        this.drawArrow(ctx, x2 - rB, cy + 7, -vecLen, 0, this.p.teal, `F₁₂ = ${fLabel}`, { side: 'below' });
      } else {
        // Đẩy nhau: F21 hướng sang trái, F12 hướng sang phải
        this.drawArrow(ctx, x1 - rA, cy, -vecLen, 0, this.p.amber, `F₂₁ = ${fLabel}`, { side: 'above' });
        this.drawArrow(ctx, x2 + rB, cy, vecLen, 0, this.p.teal, `F₁₂ = ${fLabel}`, { side: 'above' });
      }
    }

    this.drawHighContrastBadge(ctx, env.label, 12, 12, {
      fontSize: 9.2,
      color: engine.eps > 1.5 ? this.p.teal : this.p.green
    });
    this.drawHighContrastBadge(ctx, '⚖ ĐỊNH LUẬT COULOMB & NEWTON III: |F₁₂| = |F₂₁| = k|q₁q₂|/(ε·r²)', 12, 36, {
      fontSize: 8.8,
      color: this.p.amber
    });
  }

  // =========================================================================
  // VỤ ÁN 2: BÓNG MA ĐIỆN TRƯỜNG (E = F/q ĐỘC LẬP VỚI ĐIỆN TÍCH THỬ q)
  // =========================================================================
  renderCase2FieldDefinition(ctx, engine) {
    const s = engine.state;
    const env = engine.environments[engine.currentEnv] || engine.environments.vacuum;
    const qx = Math.round(this.width * 0.30);
    const qy = Math.round(this.height * 0.54);

    if (env.tint) {
      ctx.fillStyle = env.tint;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // 1. Vẽ Lưới Trường Vectơ E nền (60 FPS Heatmap) chỉ phụ thuộc nguồn Q và ε!
    if (Math.abs(s.sourceQ) > 0.01) {
      this.drawVectorFieldGrid(ctx, [{ x: qx, y: qy, q: s.sourceQ, minR: 32 }], engine.eps);
    }

    // 2. Điện tích nguồn Q
    this.drawChargeSphere(ctx, qx, qy, 24, s.sourceQ, `Nguồn Q = ${s.sourceQ >= 0 ? '+' : ''}${s.sourceQ.toFixed(1)} μC`);

    // 3. Điểm khảo sát M trong trường
    const pxPerMeter = Math.min(48, (this.width * 0.56) / 5.0);
    const distPx = s.rMeters * pxPerMeter;
    const mx = qx + Math.cos(s.probeAngle) * distPx;
    const my = qy + Math.sin(s.probeAngle) * distPx;

    // Đường gióng khoảng cách r từ Q tới điểm M
    ctx.save();
    ctx.strokeStyle = this.p.gray;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(qx, qy);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.restore();

    // Tâm chữ thập điểm M
    ctx.save();
    ctx.strokeStyle = this.p.green;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    this.hitTargets.push({ id: 'c2_probe', x: mx, y: my, r: 30 });

    // Vectơ cường độ điện trường E_M tại điểm M (LUÔN TỒN TẠI DÙ RÚT BỎ q!)
    const ux = Math.cos(s.probeAngle) * (s.sourceQ >= 0 ? 1 : -1);
    const uy = Math.sin(s.probeAngle) * (s.sourceQ >= 0 ? 1 : -1);
    const eLen = this.logNorm(s.fieldKVm, 0.8, 22, 26, 95);
    this.drawArrow(ctx, mx, my - 6, ux * eLen, uy * eLen, this.p.green, `E_M = ${s.fieldKVm.toFixed(2)} kV/m (Đứng im khi đổi q!)`, {
      side: 'above',
      lineWidth: 2.8
    });

    if (!s.isTestRemoved) {
      // Vẽ điện tích thử q > 0 đặt tại M và vectơ lực điện F = qE (dài tỷ lệ theo q)
      this.drawChargeSphere(ctx, mx, my, 12, s.testQ, `Thử q = +${s.testQ.toFixed(1)} nC (Kéo M được)`);
      const fLen = this.logNorm(s.forceMicroN, 1.5, 16, 24, 105);
      this.drawArrow(ctx, mx, my + 7, ux * fLen, uy * fLen, this.p.amber, `F = ${s.forceMicroN.toFixed(2)} μN`, {
        side: 'below',
        lineWidth: 2.4
      });
    } else {
      // Hộp cách điện góc dưới phải chứa hạt thử q đã rút ra ngoài
      const boxW = 165, boxH = 54;
      const bx = this.width - boxW - 12;
      const by = this.height - boxH - 12;
      ctx.save();
      ctx.fillStyle = this.p.panelBg;
      ctx.strokeStyle = this.p.rose;
      ctx.lineWidth = 1.5;
      ctx.fillRect(bx, by, boxW, boxH);
      ctx.strokeRect(bx, by, boxW, boxH);
      this.drawChargeSphere(ctx, bx + 22, by + 27, 10, 1, '');
      ctx.fillStyle = this.p.text;
      ctx.font = 'bold 9.5px "Inter", sans-serif';
      ctx.fillText('Đã rút bỏ q ra ngoài!', bx + 40, by + 20);
      ctx.fillStyle = this.p.green;
      ctx.font = 'bold 9px "Inter", sans-serif';
      ctx.fillText(`F = 0 nhưng E_M = ${s.fieldKVm.toFixed(2)} kV/m`, bx + 40, by + 37);
      ctx.restore();

      this.drawHighContrastBadge(ctx, 'Điểm M (Trống — Không có q)', mx, my + 16, {
        align: 'center',
        fontSize: 8.6,
        color: this.p.green
      });
    }

    this.drawHighContrastBadge(ctx, '🔍 Kéo thanh trượt q hoặc bấm [Rút bỏ q]: Lưới trường E quanh Q vẫn tồn tại khách quan!', 12, 12, {
      fontSize: 9.0,
      color: this.p.teal
    });
  }

  // =========================================================================
  // VỤ ÁN 3: NGUYÊN LÝ CHỒNG CHẤT ĐIỆN TRƯỜNG (KÉO ĐẦU DÒ M 2D)
  // =========================================================================
  renderCase3Superposition(ctx, engine) {
    const s = engine.state;
    const cx = this.width / 2;
    const cy = this.height / 2 + 10;
    const pxPerCm = Math.min(13.5, (this.width - 130) / 26);

    const ax = cx - 10 * pxPerCm;
    const ay = cy;
    const bx = cx + 10 * pxPerCm;
    const by = cy;

    const qA = s.absQ;
    const qB = s.pairMode === 'opposite' ? -s.absQ : s.absQ;

    // 1. Vẽ Lưới Trường Vectơ Tổng Hợp 2D
    this.drawVectorFieldGrid(ctx, [
      { x: ax, y: ay, q: qA, minR: 28 },
      { x: bx, y: by, q: qB, minR: 28 }
    ], 1.0);

    // Trục nối AB & đánh dấu trung điểm O
    ctx.save();
    ctx.strokeStyle = this.p.gray;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = this.p.amber;
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    this.drawHighContrastBadge(ctx, 'Trung điểm O', cx, cy + 12, { align: 'center', fontSize: 8.3 });
    ctx.restore();

    // 2. Hai điện cực A và B
    this.drawChargeSphere(ctx, ax, ay, 20, qA, `A (+${s.absQ.toFixed(1)} μC)`);
    this.drawChargeSphere(ctx, bx, by, 20, qB, `B (${qB >= 0 ? '+' : ''}${qB.toFixed(1)} μC)`);

    // 3. Đầu dò cảm biến M(x, y) kéo thả 2D
    const mx = cx + s.probeOffsetX * pxPerCm;
    const my = cy + s.probeOffsetY * pxPerCm;
    this.hitTargets.push({ id: 'c3_probe', x: mx, y: my, r: 34 });

    // Quy đổi vectơ E1, E2, E_sum sang độ dài pixel trực quan (giữ đúng hướng và quy tắc hình bình hành!)
    const scaleVec = (vec) => {
      const mag = Math.hypot(vec.x, vec.y);
      if (mag < 5) return { dx: 0, dy: 0 };
      const len = this.logNorm(mag, 600, 14, 24, 82);
      return { dx: (vec.x / mag) * len, dy: (vec.y / mag) * len };
    };

    const v1 = scaleVec(s.e1Vec);
    const v2 = scaleVec(s.e2Vec);
    const vSum = { dx: v1.dx + v2.dx, dy: v1.dy + v2.dy };

    // Vẽ đường gióng hình bình hành khi E1 và E2 không cùng phương
    if (Math.hypot(vSum.dx, vSum.dy) > 6 && s.angleDeg > 8 && s.angleDeg < 172) {
      ctx.save();
      ctx.strokeStyle = this.p.gray;
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(mx + v1.dx, my + v1.dy);
      ctx.lineTo(mx + vSum.dx, my + vSum.dy);
      ctx.moveTo(mx + v2.dx, my + v2.dy);
      ctx.lineTo(mx + vSum.dx, my + vSum.dy);
      ctx.stroke();
      ctx.restore();
    }

    // Vẽ E1 (nét đứt), E2 (nét đứt) và E tổng hợp (nét đậm)
    this.drawArrow(ctx, mx, my, v1.dx, v1.dy, this.p.teal, 'E₁', { dashed: true, lineWidth: 2.0, side: 'above' });
    this.drawArrow(ctx, mx, my, v2.dx, v2.dy, this.p.amber, 'E₂', { dashed: true, lineWidth: 2.0, side: 'below' });

    if (s.eTotalKVm >= 15) {
      this.drawArrow(ctx, mx, my, vSum.dx, vSum.dy, this.p.rose, `E = ${(s.eTotalKVm >= 1000 ? (s.eTotalKVm / 1000).toFixed(2) + ' MV/m' : s.eTotalKVm.toFixed(0) + ' kV/m')}`, {
        lineWidth: 3.1,
        side: 'right'
      });
    }

    // Đầu dò cảm biến M
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, 10, 0, Math.PI * 2);
    ctx.fillStyle = s.eTotalKVm < 15 ? this.p.green : this.p.purple;
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('M', mx, my);
    ctx.restore();

    // Thông báo trạng thái đặc biệt tại trung điểm
    const nearCenter = Math.hypot(s.probeOffsetX, s.probeOffsetY) < 0.7;
    if (nearCenter && s.pairMode === 'opposite') {
      this.drawHighContrastBadge(ctx, '⚠️ TRUNG ĐIỂM (+Q, −Q): E₁ ↑↑ E₂ CÙNG CHIỀU ⇒ E_M = 2E₁ (KHÔNG TRIỆT TIÊU!)', 12, 12, {
        fontSize: 9.0,
        color: this.p.rose
      });
    } else if (nearCenter && s.pairMode === 'same') {
      this.drawHighContrastBadge(ctx, '🎯 ĐIỂM MÙ AN TOÀN (+Q, +Q): E₁ ↑↓ E₂ NGƯỢC CHIỀU ⇒ E_M = 0 kV/m!', 12, 12, {
        fontSize: 9.0,
        color: this.p.green
      });
    } else {
      this.drawHighContrastBadge(ctx, '🖐️ Chạm & kéo đầu dò M khắp màn hình để kiểm chứng E = E₁ + E₂!', 12, 12, {
        fontSize: 9.0,
        color: this.p.teal
      });
    }
  }

  // =========================================================================
  // VỤ ÁN 4: CÔNG CỦA LỰC ĐIỆN & TÍNH CHẤT LỰC THẾ (3 QUỸ ĐẠO A -> B)
  // =========================================================================
  renderCase4ElectricWork(ctx, engine) {
    const s = engine.state;
    const leftPlateX = 54;
    const rightPlateX = this.width - 54;
    const topY = 54;
    const botY = this.height - 34;

    // 1. Hai bản cực tạo điện trường đều E hướng từ Trái (+) sang Phải (-)
    ctx.save();
    ctx.fillStyle = this.p.platePos;
    ctx.fillRect(leftPlateX - 8, topY, 10, botY - topY);
    ctx.fillStyle = this.p.plateNeg;
    ctx.fillRect(rightPlateX - 2, topY, 10, botY - topY);

    for (let y = topY + 22; y < botY - 12; y += 44) {
      this.drawArrow(ctx, leftPlateX + 12, y, rightPlateX - leftPlateX - 26, 0, 'rgba(148, 163, 184, 0.30)', '', { lineWidth: 1.4 });
    }
    this.drawHighContrastBadge(ctx, 'BẢN DƯƠNG (+)', leftPlateX - 4, topY - 22, { fontSize: 8.5, color: this.p.platePos });
    this.drawHighContrastBadge(ctx, 'BẢN ÂM (−)', rightPlateX + 8, topY - 22, { align: 'right', fontSize: 8.5, color: this.p.plateNeg });
    this.drawHighContrastBadge(ctx, `Điện trường đều E = ${s.fieldE} V/m (Hướng Trái ➔ Phải)`, this.width / 2, 12, {
      align: 'center',
      fontSize: 9.2,
      color: this.p.teal
    });
    ctx.restore();

    // Điểm xuất phát A (bên phải) và đích B (bên trái) => AB ngược chiều E (d = -10 cm)
    const ax = rightPlateX - 58;
    const bx = leftPlateX + 58;
    const midY = (topY + botY) / 2 + 8;
    const spanX = ax - bx;

    // Đường gióng mặt đẳng thế qua A và B
    ctx.save();
    ctx.strokeStyle = this.p.gray;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(ax, topY + 12);
    ctx.lineTo(ax, botY - 12);
    ctx.moveTo(bx, topY + 12);
    ctx.lineTo(bx, botY - 12);
    ctx.stroke();
    ctx.restore();

    this.drawHighContrastBadge(ctx, 'Xuất phát A', ax, botY - 18, { align: 'center', fontSize: 8.5 });
    this.drawHighContrastBadge(ctx, 'Đích B (d = −10cm)', bx, botY - 18, { align: 'center', fontSize: 8.5, color: this.p.green });

    const showStraight = s.pathMode === 'all' || s.pathMode === 'straight';
    const showCurve = s.pathMode === 'all' || s.pathMode === 'curve';
    const showZigzag = s.pathMode === 'all' || s.pathMode === 'zigzag';
    const p = s.progress;

    // Quỹ đạo 1: Đường thẳng (ở tầng trên nhẹ hoặc giữa)
    const yStraight = midY - 56;
    if (showStraight) {
      ctx.save();
      ctx.strokeStyle = this.p.teal;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(ax, yStraight);
      ctx.lineTo(bx, yStraight);
      ctx.stroke();
      ctx.restore();

      const px = ax - spanX * p;
      this.drawParticleWithWork(ctx, px, yStraight, s.particleType, `Đường 1 (s=${s.pathsStats.straight.sCm.toFixed(1)}cm): A₁ = ${s.pathsStats.straight.workEv >= 0 ? '+' : ''}${s.pathsStats.straight.workEv.toFixed(1)} eV`, this.p.teal);
    }

    // Quỹ đạo 2: Đường vòng cung
    if (showCurve) {
      ctx.save();
      ctx.strokeStyle = this.p.purple;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const x = ax - spanX * t;
        const y = midY + 4 + Math.sin(t * Math.PI) * 52;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      const px = ax - spanX * p;
      const py = midY + 4 + Math.sin(p * Math.PI) * 52;
      this.drawParticleWithWork(ctx, px, py, s.particleType, `Đường 2 (s=${s.pathsStats.curve.sCm.toFixed(1)}cm): A₂ = ${s.pathsStats.curve.workEv >= 0 ? '+' : ''}${s.pathsStats.curve.workEv.toFixed(1)} eV`, this.p.purple);
    }

    // Quỹ đạo 3: Đường zíc-zắc dài gấp 3 lần (30 cm)
    if (showZigzag) {
      const nodes = [
        { u: 0.0, y: 0.0 },
        { u: 0.0, y: 4.2 },
        { u: 0.65, y: 4.2 },
        { u: 0.25, y: -3.6 },
        { u: 1.0, y: -3.6 },
        { u: 1.0, y: 0.0 }
      ];
      const yScale = 10.5;
      ctx.save();
      ctx.strokeStyle = this.p.amber;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      nodes.forEach((n, idx) => {
        const x = ax - spanX * n.u;
        const y = midY + n.y * yScale;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();

      const zz = engine.evalZigzagPath(p, s.totalDistAB_cm);
      const px = ax - spanX * zz.u;
      const py = midY + zz.yCm * yScale;
      const segNote = (zz.segIndex === 0 || zz.segIndex === 4) && p > 0 && p < 1 ? ' [⊥ E ⇒ ΔA=0!]' : '';
      this.drawParticleWithWork(ctx, px, py, s.particleType, `Zíc-zắc (s=${s.pathsStats.zigzag.sCm.toFixed(1)}cm): A₃ = ${s.pathsStats.zigzag.workEv >= 0 ? '+' : ''}${s.pathsStats.zigzag.workEv.toFixed(1)} eV${segNote}`, this.p.amber);
    }
  }

  drawParticleWithWork(ctx, x, y, particleType, badgeText, color) {
    const isElec = particleType === 'electron';
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = isElec ? this.p.plateNeg : this.p.platePos;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(isElec ? 'e⁻' : 'p⁺', x, y);

    // Vectơ lực điện F = qE (Electron q<0 nên F ngược chiều E hướng sang Trái; Proton q>0 hướng sang Phải)
    const fDir = isElec ? -26 : 26;
    this.drawArrow(ctx, x + (isElec ? -10 : 10), y, fDir, 0, isElec ? this.p.green : this.p.rose, 'F', {
      fontSize: 8.2,
      lineWidth: 2.0
    });

    this.drawHighContrastBadge(ctx, badgeText, x, y - 26, {
      align: 'center',
      fontSize: 8.4,
      color
    });
    ctx.restore();
  }

  // =========================================================================
  // VỤ ÁN 5: QUỸ ĐẠO GIỌT MỰC (CHUYỂN ĐỘNG PARABOL TRONG ĐIỆN TRƯỜNG ĐỀU)
  // =========================================================================
  renderCase5InkjetParabola(ctx, engine) {
    const s = engine.state;
    const nozzleX = 68;
    const centerY = Math.round(this.height * 0.52);
    const plateStartX = 135;
    const plateEndX = Math.round(this.width * 0.70);
    const paperX = this.width - 52;
    const plateHalfGapPx = 108;

    const pxPerMeterX = (plateEndX - plateStartX) / s.plateLenM;
    const pxPerMeterY = plateHalfGapPx / (s.plateGapM * 0.5);

    // 1. Hai bản cực lái tia phẳng song song
    const topPos = s.topPositive;
    const topColor = topPos ? this.p.platePos : this.p.plateNeg;
    const botColor = topPos ? this.p.plateNeg : this.p.platePos;

    ctx.save();
    ctx.fillStyle = topColor;
    ctx.fillRect(plateStartX, centerY - plateHalfGapPx - 12, plateEndX - plateStartX, 12);
    ctx.fillStyle = botColor;
    ctx.fillRect(plateStartX, centerY + plateHalfGapPx, plateEndX - plateStartX, 12);

    this.drawHighContrastBadge(ctx, `BẢN TRÊN (${topPos ? '+' : '−'}) • U = ${s.voltageU} V`, (plateStartX + plateEndX) / 2, centerY - plateHalfGapPx - 32, {
      align: 'center',
      fontSize: 8.8,
      color: topColor
    });
    this.drawHighContrastBadge(ctx, `BẢN DƯỚI (${topPos ? '−' : '+'})`, (plateStartX + plateEndX) / 2, centerY + plateHalfGapPx + 16, {
      align: 'center',
      fontSize: 8.8,
      color: botColor
    });

    // Đường sức điện trường đều E giữa 2 bản tụ
    if (s.voltageU > 0) {
      for (let x = plateStartX + 32; x < plateEndX - 18; x += 48) {
        const fromY = topPos ? (centerY - plateHalfGapPx + 6) : (centerY + plateHalfGapPx - 6);
        const dy = topPos ? (plateHalfGapPx * 2 - 14) : -(plateHalfGapPx * 2 - 14);
        this.drawArrow(ctx, x, fromY, 0, dy, 'rgba(148, 163, 184, 0.28)', '', { lineWidth: 1.3 });
      }
    }

    // Trục phun ngang ban đầu (y = 0)
    ctx.strokeStyle = this.p.gray;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(nozzleX, centerY);
    ctx.lineTo(paperX, centerY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Vẽ đường cong Parabol lý thuyết dự kiến (nét mảnh) đối chiếu với dây cung thẳng xiên góc (bẫy Sophos)
    const exitX = plateEndX;
    const tExit = s.plateLenM / s.v0;
    const exitYM = 0.5 * s.ay * tExit * tExit;
    const clampedExitYPx = Math.max(-plateHalfGapPx, Math.min(plateHalfGapPx, -exitYM * pxPerMeterY));

    if (s.voltageU > 0) {
      // Dây cung thẳng xiên góc mờ để thấy rõ sự khác biệt giữa Parabol (uốn cong) và đường thẳng xiên!
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(plateStartX, centerY);
      ctx.lineTo(exitX, centerY + clampedExitYPx);
      ctx.stroke();
      ctx.setLineDash([]);

      // Đường chuẩn Parabol y = 1/2 * ay * (x/v0)^2
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 40; i++) {
        const xm = (s.plateLenM * i) / 40;
        const tm = xm / s.v0;
        const ym = 0.5 * s.ay * tm * tm;
        const px = plateStartX + xm * pxPerMeterX;
        const py = centerY - ym * pxPerMeterY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, Math.max(centerY - plateHalfGapPx, Math.min(centerY + plateHalfGapPx, py)));
      }
      ctx.stroke();
    }

    // Đầu phun mực bên trái
    ctx.fillStyle = this.p.gray;
    ctx.fillRect(22, centerY - 12, nozzleX - 22, 24);
    ctx.fillStyle = this.p.tealDeep;
    ctx.fillRect(nozzleX, centerY - 6, 12, 12);
    this.drawHighContrastBadge(ctx, 'Đầu phun (q < 0)', 46, centerY + 18, { align: 'center', fontSize: 8.3 });

    // Màn giấy in bên phải & các vết mực đã bắn
    ctx.fillStyle = this.p.dark ? '#e2e8f0' : '#ffffff';
    ctx.strokeStyle = this.p.gray;
    ctx.lineWidth = 2;
    ctx.fillRect(paperX, 34, 14, this.height - 68);
    ctx.strokeRect(paperX, 34, 14, this.height - 68);
    this.drawHighContrastBadge(ctx, 'Màn giấy', paperX + 7, 14, { align: 'center', fontSize: 8.4 });

    s.inkMarks.forEach((mk) => {
      const my = Math.max(40, Math.min(this.height - 40, centerY - mk.y * pxPerMeterY));
      ctx.beginPath();
      ctx.arc(paperX + 7, my, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = this.p.purple;
      ctx.fill();
    });

    // Vệt sáng quỹ đạo thực của giọt mực đang bay
    if (s.trail.length > 1) {
      ctx.strokeStyle = this.p.green;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      s.trail.forEach((pt, idx) => {
        const px = Math.min(paperX, plateStartX + pt.x * pxPerMeterX);
        const py = centerY - pt.y * pxPerMeterY;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    // Giọt mực tích điện âm (q < 0) & 2 vectơ thành phần vx (ngang không đổi), vy (dọc tăng đều)
    const dropPxX = s.dropletX_m > 0 ? Math.min(paperX, plateStartX + s.dropletX_m * pxPerMeterX) : plateStartX;
    const dropPxY = centerY - s.dropletY_m * pxPerMeterY;

    this.drawChargeSphere(ctx, dropPxX, dropPxY, 10, -1, '');
    const vxLen = Math.min(54, 18 + s.vx * 0.9);
    this.drawArrow(ctx, dropPxX + 10, dropPxY, vxLen, 0, this.p.teal, `vx = ${s.vx.toFixed(0)}m/s`, { side: 'right', fontSize: 8.5 });

    if (Math.abs(s.vy) > 0.15) {
      const vyLen = Math.min(56, Math.max(14, Math.abs(s.vy) * 7.5)) * (s.vy >= 0 ? -1 : 1);
      this.drawArrow(ctx, dropPxX, dropPxY + (vyLen < 0 ? -10 : 10), 0, vyLen, this.p.amber, `vy = ${Math.abs(s.vy).toFixed(1)}m/s`, {
        side: vyLen < 0 ? 'above' : 'below',
        fontSize: 8.5
      });
    }

    this.drawHighContrastBadge(ctx, `Quỹ đạo Parabol: Hạt âm (q < 0) luôn uốn về phía BẢN DƯƠNG (${topPos ? 'Lên trên' : 'Xuống dưới'})!`, 12, 12, {
      fontSize: 8.8,
      color: this.p.green
    });
    ctx.restore();
  }

  // =========================================================================
  // VỤ ÁN 6: TỤ ĐIỆN PHẲNG & ĐỊNH LUẬT BẢO TOÀN NĂNG LƯỢNG (AED / FLASH)
  // =========================================================================
  renderCase6CapacitorEnergy(ctx, engine) {
    const s = engine.state;
    const env = engine.environments[engine.currentEnv] || engine.environments.vacuum;

    const leftPlateX = Math.round(this.width * 0.28);
    const baseGapPx = 56;
    const gapPx = baseGapPx * s.dRatio;
    const rightPlateX = leftPlateX + gapPx;
    const plateTopY = 82;
    const plateH = 175;
    const plateBottomY = plateTopY + plateH;

    // 1. Khối điện môi ε chèn giữa 2 bản tụ (nếu ε > 1.01)
    if (engine.eps > 1.05) {
      ctx.save();
      ctx.fillStyle = env.tint || 'rgba(56, 189, 248, 0.16)';
      ctx.strokeStyle = this.p.teal;
      ctx.lineWidth = 1.4;
      ctx.fillRect(leftPlateX + 10, plateTopY + 8, gapPx - 12, plateH - 16);
      ctx.strokeRect(leftPlateX + 10, plateTopY + 8, gapPx - 12, plateH - 16);
      this.drawHighContrastBadge(ctx, `Điện môi ε = ${engine.eps}`, leftPlateX + gapPx / 2 + 4, plateTopY + plateH / 2 - 10, {
        align: 'center',
        fontSize: 8.5,
        color: this.p.teal
      });
      ctx.restore();
    }

    // Đường sức điện trường E giữa 2 bản tụ
    for (let y = plateTopY + 20; y < plateBottomY - 12; y += 34) {
      this.drawArrow(ctx, leftPlateX + 12, y, Math.max(14, gapPx - 18), 0, 'rgba(251, 191, 36, 0.45)', '', { lineWidth: 1.6 });
    }

    // 2. Hai bản tụ kim loại phẳng (Bản phải cho phép kéo thả trực tiếp!)
    ctx.save();
    ctx.fillStyle = this.p.platePos;
    ctx.fillRect(leftPlateX - 6, plateTopY, 12, plateH);
    ctx.fillStyle = this.p.plateNeg;
    ctx.fillRect(rightPlateX, plateTopY, 12, plateH);

    // Vẽ số lượng dấu (+) và (-) tỷ lệ với điện tích Q (Khi ngắt khóa K, số dấu này KHÓA CỨNG không đổi!)
    const iconCount = Math.max(2, Math.min(9, Math.round((s.chargeQ / 1000) * 5)));
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 11px "Inter", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < iconCount; i++) {
      const iy = plateTopY + ((i + 0.5) * plateH) / iconCount;
      ctx.fillText('+', leftPlateX, iy);
      ctx.fillText('−', rightPlateX + 6, iy);
    }
    ctx.restore();

    this.hitTargets.push({ id: 'c6_plate', x: rightPlateX + 6, y: plateTopY + plateH / 2, r: 38 });

    // Vectơ lực hút tĩnh điện & Ngoại lực kéo tay (Công cơ học A_cơ = ΔW)
    if (!s.switchConnected && s.dRatio > 1.05) {
      const midPlateY = plateTopY + plateH / 2;
      this.drawArrow(ctx, rightPlateX, midPlateY - 18, -32, 0, this.p.rose, 'Fhút tĩnh điện', { side: 'above', fontSize: 8.3 });
      this.drawArrow(ctx, rightPlateX + 12, midPlateY + 18, 40, 0, this.p.green, `Fngoại kéo (+${s.mechWorkDelta.toFixed(1)} mJ công cơ học!)`, {
        side: 'right',
        fontSize: 8.5
      });
    }

    // 3. Mạch điện nguồn U0 = 100V và Công tắc Khóa K bên dưới
    const wireY = this.height - 38;
    const batX = 76;
    const swX = 148;

    ctx.save();
    ctx.strokeStyle = this.p.wire;
    ctx.lineWidth = 2.2;
    // Dây từ bản dương xuống nguồn và khóa K
    ctx.beginPath();
    ctx.moveTo(leftPlateX, plateBottomY);
    ctx.lineTo(leftPlateX, wireY);
    ctx.lineTo(swX + 26, wireY);
    ctx.moveTo(swX, wireY);
    ctx.lineTo(batX + 10, wireY);
    ctx.stroke();

    // Dây từ cực âm nguồn sang bản âm
    ctx.beginPath();
    ctx.moveTo(batX - 6, wireY);
    ctx.lineTo(36, wireY);
    ctx.lineTo(36, this.height - 14);
    ctx.lineTo(rightPlateX + 6, this.height - 14);
    ctx.lineTo(rightPlateX + 6, plateBottomY);
    ctx.stroke();

    // Ký hiệu Nguồn U0 = 100 V
    ctx.strokeStyle = this.p.platePos;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(batX + 8, wireY - 12);
    ctx.lineTo(batX + 8, wireY + 12);
    ctx.stroke();
    ctx.strokeStyle = this.p.plateNeg;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(batX - 4, wireY - 7);
    ctx.lineTo(batX - 4, wireY + 7);
    ctx.stroke();
    this.drawHighContrastBadge(ctx, 'Nguồn 100V', batX + 2, wireY - 30, { align: 'center', fontSize: 8.2 });

    // Cần gạt Khóa K (Đóng vs Mở)
    ctx.strokeStyle = s.switchConnected ? this.p.green : this.p.rose;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(swX, wireY, 3, 0, Math.PI * 2);
    ctx.arc(swX + 26, wireY, 3, 0, Math.PI * 2);
    ctx.moveTo(swX, wireY);
    if (s.switchConnected) {
      ctx.lineTo(swX + 26, wireY);
    } else {
      ctx.lineTo(swX + 22, wireY - 15);
    }
    ctx.stroke();
    this.drawHighContrastBadge(ctx, s.switchConnected ? 'K: ĐÓNG (U=100V)' : 'K: NGẮT (Q=const)', swX + 13, wireY - 32, {
      align: 'center',
      fontSize: 8.4,
      color: s.switchConnected ? this.p.green : this.p.rose
    });
    ctx.restore();

    // 4. Biểu đồ cột trực quan C - Q - U - W bên phải Canvas
    const chartW = Math.min(200, Math.round(this.width * 0.30));
    const chartX = this.width - chartW - 14;
    const chartY = 52;
    const chartH = 215;

    ctx.save();
    ctx.fillStyle = this.p.panelBg;
    ctx.strokeStyle = this.p.gray;
    ctx.lineWidth = 1.2;
    ctx.fillRect(chartX, chartY, chartW, chartH);
    ctx.strokeRect(chartX, chartY, chartW, chartH);

    const bars = [
      { name: 'C', valStr: `${s.capC.toFixed(1)}μF`, ratio: Math.min(1, s.capC / 25), color: this.p.teal },
      { name: 'Q', valStr: `${(s.chargeQ / 1000).toFixed(2)}mC`, ratio: Math.min(1, s.chargeQ / 2500), color: this.p.green },
      { name: 'U', valStr: `${s.voltageU.toFixed(0)}V`, ratio: Math.min(1, s.voltageU / 300), color: this.p.amber },
      { name: 'W', valStr: `${s.energyW.toFixed(0)}mJ`, ratio: Math.min(1, s.energyW / 155), color: this.p.rose }
    ];

    const slotW = (chartW - 20) / bars.length;
    const maxBarH = chartH - 56;
    bars.forEach((b, idx) => {
      const bx = chartX + 10 + idx * slotW + 5;
      const bw = slotW - 10;
      const bh = Math.max(6, b.ratio * maxBarH);
      const by = chartY + chartH - 24 - bh;

      ctx.fillStyle = b.color;
      ctx.fillRect(bx, by, bw, bh);

      ctx.fillStyle = this.p.text;
      ctx.font = 'bold 9.5px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.name, bx + bw / 2, chartY + chartH - 10);
      ctx.font = 'bold 8px "JetBrains Mono", monospace';
      ctx.fillText(b.valStr, bx + bw / 2, by - 7);
    });
    ctx.restore();

    const headerMsg = s.switchConnected
      ? `🔌 ĐANG NỐI NGUỒN (U = 100V không đổi): W = ½CU² = ${s.energyW.toFixed(1)} mJ`
      : `✂️ ĐÃ NGẮT NGUỒN (Q = ${s.chargeQ.toFixed(0)}μC khóa cứng): Kéo xa bản tụ (d=${s.dRatio.toFixed(1)}x) ⇒ W = Q²/2C = ${s.energyW.toFixed(1)} mJ!`;
    this.drawHighContrastBadge(ctx, headerMsg, 12, 12, {
      fontSize: 8.9,
      color: s.switchConnected ? this.p.teal : this.p.green
    });
  }
}

window.VectorRenderer = VectorRenderer;
