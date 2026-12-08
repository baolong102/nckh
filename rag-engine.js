/**
 * ============================================================================
 * RAG SCAFFOLDING KNOWLEDGE ENGINE & SOCRATIC EVALUATOR (VẬT LÝ 11 - GDPT 2018)
 * ============================================================================
 * Thiết kế theo Cơ chế Giàn giáo Sư phạm (Pedagogical Scaffolding Guardrail):
 * 1. Kho tri thức chuẩn Chương Điện Trường - Vật lý 11 (dùng chung cho cả 3 bộ SGK:
 *    Kết nối tri thức với cuộc sống, Chân trời sáng tạo, Cánh diều).
 * 2. Nguyên tắc Giàn giáo Chống Lộ Đáp Án:
 *    - CHỈ truy xuất định nghĩa gốc SGK, công thức bảo chứng (LaTeX/KaTeX),
 *      gợi ý thao tác biến kiểm soát trên Canvas và CÂU HỎI GỢI MỞ SOCRATIC.
 *    - TUYỆT ĐỐI KHÔNG giải hộ hay tiết lộ đáp án cuối cùng của Dr. Sophos!
 * 3. Bộ chấm lập luận tự luận Socratic (Phase 4 Free-Text Argumentation).
 * ============================================================================
 */

(function (window) {
  'use strict';

  const ELECTRIC_FIELD_KNOWLEDGE_CORPUS = [
    {
      caseId: 1,
      caseCode: 'CASE_01_COULOMB',
      lessonTitle: 'Định luật Coulomb & Vai trò của Điện môi',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 16 | CTST Bài 11 | Cánh Diều Chủ đề 3 (Định luật Coulomb).',
      abstract: 'Lực tương tác tĩnh điện giữa hai điện tích điểm đặt trong điện môi đồng chất có phương nằm trên đường thẳng nối hai điện tích, có độ lớn tỉ lệ thuận với tích độ lớn của hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng.',
      keyEntities: ['coulomb', 'dien tich', 'dien moi', 'nuoc tinh khiet', 'f12', 'f21', 'hang so dien moi', 'dinh luat 3 newton', 'hat son', 'quan tinh'],
      sgkQuote: '«Độ lớn lực tương tác giữa hai điện tích điểm tỉ lệ thuận với tích độ lớn của hai điện tích và tỉ lệ nghịch với bình phương khoảng cách giữa chúng; trong điện môi đồng chất có hằng số điện môi ε, lực giảm đi ε lần so với trong chân không.» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Biểu thức độ lớn lực Coulomb trong điện môi',
          formula: 'F_{12} = F_{21} = \\frac{k \\cdot |q_1 q_2|}{\\varepsilon \\cdot r^2} \\quad (k = 9 \\times 10^9\\ \\text{N}\\cdot\\text{m}^2/\\text{C}^2)',
          explanation: 'Tích số |q₁q₂| có tính giao hoán đối xứng hoàn toàn giữa hai điện tích; hằng số điện môi ε ≥ 1 nằm ở mẫu số.'
        },
        {
          label: 'Liên hệ Định luật III & Định luật II Newton cho hai vật mang điện',
          formula: '\\vec{F}_{12} = -\\vec{F}_{21} \\implies |\\vec{F}_{12}| = |\\vec{F}_{21}|, \\quad a_1 = \\frac{F}{m_1},\\ a_2 = \\frac{F}{m_2}',
          explanation: 'Hai điện tích luôn chịu lực có cùng độ lớn, nhưng gia tốc thu được tỉ lệ nghịch với khối lượng quán tính m của từng vật.'
        }
      ],
      labGuidance: 'Thử kéo thanh trượt q₁ lên +10 μC và q₂ ở −1 μC, sau đó chuyển Menu môi trường từ Chân không (ε = 1) sang Nước cất tinh khiết (ε = 81) và quan sát độ dài hai mũi tên F₁₂, F₂₁.',
      scaffoldingQuestions: [
        '1. Trong biểu thức k|q₁q₂|/(εr²), nếu hoán đổi vai trò của q₁ và q₂ thì giá trị của biểu thức lực có thay đổi không?',
        '2. Nước máy sinh hoạt dẫn điện vì có lẫn các ion muối khoáng, còn Nước cất tinh khiết là chất điện môi có ε = 81 nằm ở TỬ SỐ hay MẪU SỐ của công thức Coulomb?'
      ]
    },

    {
      caseId: 2,
      caseCode: 'CASE_02_ELECTRIC_FIELD_E',
      lessonTitle: 'Khái niệm Điện trường & Cường độ điện trường E = F/q',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 17 | CTST Bài 12 | Cánh Diều Chủ đề 3 (Điện trường).',
      abstract: 'Điện trường là dạng vật chất bao quanh điện tích và truyền tương tác giữa các điện tích. Cường độ điện trường tại một điểm là đại lượng đặc trưng cho tác dụng lực của điện trường tại điểm đó, được xác định bằng thương số giữa độ lớn lực điện F tác dụng lên điện tích thử q (q > 0) đặt tại điểm đó và độ lớn của q.',
      keyEntities: ['cuong do dien truong', 'dien tich thu', 'dien tich nguon', 'e = f/q', 'khach quan', 'mau so', 'rut bo q'],
      sgkQuote: '«Điện trường tồn tại khách quan xung quanh điện tích nguồn. Cường độ điện trường E tại một điểm chỉ phụ thuộc vào điện tích nguồn Q, khoảng cách r và môi trường điện môi, không phụ thuộc vào điện tích thử q.» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Công thức định nghĩa Cường độ điện trường',
          formula: 'E = \\frac{F}{|q|}',
          explanation: 'Điện tích thử q đóng vai trò là đầu dò thăm dò trường tại điểm khảo sát M.'
        },
        {
          label: 'Cường độ điện trường gây bởi một điện tích điểm nguồn Q',
          formula: 'F = \\frac{k |Q \\cdot q|}{\\varepsilon r^2} \\implies E = \\frac{F}{|q|} = \\frac{k |Q|}{\\varepsilon r^2}',
          explanation: 'Đại lượng q ở tử số (trong F) và q ở mẫu số tự triệt tiêu hoàn toàn.'
        }
      ],
      labGuidance: 'Trên Phòng thí nghiệm ảo, hãy kéo thanh trượt Điện tích thử q tăng gấp đôi (từ 2 nC lên 4 nC), rồi bấm nút [🧲 Rút Bỏ q Khỏi Trường] và đọc đồng hồ Cường độ E tại M.',
      scaffoldingQuestions: [
        '1. Khi bạn tăng điện tích thử q lên gấp đôi tại cùng điểm M, tử số F đứng yên hay cũng tăng lên gấp đôi?',
        '2. Khi bạn tắt chiếc radio thu sóng trong phòng, sóng phát thanh của nhà đài trong không gian căn phòng có biến mất không? Điện trường của nguồn Q cũng tương tự như thế nào?'
      ]
    },

    {
      caseId: 3,
      caseCode: 'CASE_03_SUPERPOSITION',
      lessonTitle: 'Nguyên lý Chồng chất Điện trường (Cộng Vectơ)',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 17 | CTST Bài 12 | Cánh Diều Chủ đề 3 (Tổng hợp điện trường).',
      abstract: 'Khi tại một điểm M có đồng thời nhiều điện trường do các điện tích Q₁, Q₂... gây ra, vectơ cường độ điện trường tổng hợp tại M bằng tổng các vectơ cường độ điện trường thành phần theo quy tắc hình bình hành.',
      keyEntities: ['chong chat', 'tong hop', 'vecto', 'trung diem', 'trai dau', 'cung dau', 'triet tieu', 'vung an toan', 'hinh binh hanh'],
      sgkQuote: '«Các điện trường đồng thời tác dụng một cách độc lập với nhau. Vectơ cường độ điện trường tổng hợp tại một điểm bằng tổng vectơ các cường độ điện trường thành phần: E = E₁ + E₂.» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Nguyên lý chồng chất vectơ điện trường',
          formula: '\\vec{E}_M = \\vec{E}_1 + \\vec{E}_2',
          explanation: 'Vectơ E do điện tích DƯƠNG gây ra luôn hướng RA XA nó; vectơ E do điện tích ÂM gây ra luôn hướng VỀ PHÍA nó.'
        },
        {
          label: 'Độ lớn điện trường tổng hợp theo góc hợp α = (E₁, E₂)',
          formula: 'E_M = \\sqrt{E_1^2 + E_2^2 + 2 E_1 E_2 \\cos\\alpha}',
          explanation: 'Nếu E₁ ↑↑ E₂ (α = 0°) thì E = E₁ + E₂; chỉ khi E₁ ↑↓ E₂ (α = 180°) và E₁ = E₂ thì mới có E = |E₁ − E₂| = 0.'
        }
      ],
      labGuidance: 'Hãy kéo đầu dò M vào đúng Trung điểm O giữa A và B, quan sát chiều của hai mũi tên nét đứt E₁ và E₂ ở chế độ Trái dấu (+Q, −Q) so với chế độ Cùng dấu (+Q, +Q).',
      scaffoldingQuestions: [
        '1. Đứng tại trung điểm M ở giữa A(+Q) bên trái và B(−Q) bên phải: vectơ E₁ (ra xa +Q) chỉ sang hướng nào, và vectơ E₂ (hướng về −Q) chỉ sang hướng nào?',
        '2. Hai vectơ cùng chỉ về một hướng thì cộng dồn lại hay triệt tiêu nhau?'
      ]
    },

    {
      caseId: 4,
      caseCode: 'CASE_04_ELECTRIC_WORK',
      lessonTitle: 'Công của Lực điện & Tính chất Trường Lực Thế',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 19 | CTST Bài 13 | Cánh Diều Chủ đề 3 (Thế năng điện & Công lực điện).',
      abstract: 'Công của lực điện làm dịch chuyển một điện tích q trong điện trường đều không phụ thuộc vào hình dạng của đường đi mà chỉ phụ thuộc vào vị trí của điểm đầu và điểm cuối của độ dịch chuyển. Trường tĩnh điện là một trường thế.',
      keyEntities: ['cong cua luc dien', 'a = qed', 'luc the', 'zic zac', 'duong cong', 'hinh chieu d', 'electron', 'nguoc chieu duong suc', 'dong nang'],
      sgkQuote: '«Công của lực điện trong sự dịch chuyển của điện tích trong điện trường đều từ M đến N là A_MN = qEd, không phụ thuộc vào hình dạng của đường đi mà chỉ phụ thuộc vào vị trí của điểm đầu M và điểm cuối N.» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Công của lực điện trong điện trường đều',
          formula: 'A_{AB} = q \\cdot E \\cdot d \\quad (\\text{với } d = s \\cdot \\cos\\alpha)',
          explanation: 'd là hình chiếu đại số của vectơ độ dịch chuyển AB lên phương và chiều của đường sức điện trường E.'
        },
        {
          label: 'Hướng lực điện và Định lý Động năng',
          formula: '\\vec{F} = q \\vec{E}, \\quad W_{đB} - W_{đA} = A_{AB}',
          explanation: 'Chú ý xét dấu của CẢ q và d! Khi q < 0 (electron), vectơ lực điện F luôn ngược chiều với vectơ đường sức E.'
        }
      ],
      labGuidance: 'Bấm nút [▶ Phóng Hạt (3 Tuyến)] để quan sát đồng hồ công A₁, A₂, A₃ trên đường thẳng, đường cong và đường zíc-zắc (chú ý đoạn đi vuông góc với đường sức E).',
      scaffoldingQuestions: [
        '1. Trên đường zíc-zắc, khi hạt rẽ ngang vuông góc với đường sức (α = 90°, cos90° = 0) thì công lực điện trên đoạn đó bằng bao nhiêu?',
        '2. Với electron có q < 0 đi ngược chiều đường sức E (tức hình chiếu d < 0), tích số A = q · E · d mang dấu DƯƠNG hay dấu ÂM?'
      ]
    },

    {
      caseId: 5,
      caseCode: 'CASE_05_PARABOLIC_TRAJECTORY',
      lessonTitle: 'Chuyển động của Điện tích trong Điện trường đều',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 18 | CTST Bài 12 | Cánh Diều Chủ đề 3 (Điện trường đều).',
      abstract: 'Khi một hạt mang điện tích q bay vào điện trường đều giữa hai bản phẳng song song theo phương vuông góc với đường sức với vận tốc ban đầu v₀, hạt chịu lực điện không đổi vuông góc với v₀ nên chuyển động tương tự vật bị ném ngang theo quỹ đạo nhánh Parabol.',
      keyEntities: ['giot muc', 'parabol', 'nem ngang', 'dien truong deu', 'do lech y', 'ban duong', 'ban am', 'duong thang xien', 'v0', 'hieu dien the u'],
      sgkQuote: '«Điện tích bay vào điện trường đều theo phương vuông góc với đường sức có quỹ đạo là một nhánh parabol, tương tự chuyển động ném ngang trong trường trọng lực đều.» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Phân tích chuyển động theo hai trục vuông góc Ox, Oy',
          formula: 'x = v_0 t, \\quad y = \\frac{1}{2} a_y t^2 \\quad \\text{với } a_y = \\frac{|q| E}{m} = \\frac{|q| U}{m d}',
          explanation: 'Phương ngang Ox không có lực tác dụng (v_x = v₀ = const); phương dọc Oy chịu lực điện không đổi gây gia tốc a_y = const.'
        },
        {
          label: 'Phương trình quỹ đạo Parabol & Độ lệch tại mép bản tụ (x = L)',
          formula: 'y(x) = \\left( \\frac{|q| U}{2 m d v_0^2} \\right) x^2 \\implies y_{\\text{ra}} = \\frac{|q| U L^2}{2 m d v_0^2}',
          explanation: 'Vì y phụ thuộc vào x² nên quỹ đạo là đường cong bậc hai (Parabol), không phải phương trình bậc nhất của đường thẳng xiên.'
        }
      ],
      labGuidance: 'Thử phun giọt mực ở U = 200 V rồi kéo U lên 400 V (gấp đôi), hoặc tăng v₀ lên gấp đôi và so sánh đường cong xanh lá với đường dây cung thẳng nét đứt.',
      scaffoldingQuestions: [
        '1. Giọt mực mang điện tích ÂM (q < 0) sẽ bị bản cực mang điện DƯƠNG hay bản cực mang điện ÂM hút về phía nó?',
        '2. Nhìn vào công thức độ lệch y_ra ở trên: y tỉ lệ với lũy thừa bậc mấy của U và tỉ lệ nghịch với lũy thừa bậc mấy của v₀?'
      ]
    },

    {
      caseId: 6,
      caseCode: 'CASE_06_CAPACITOR_ENERGY',
      lessonTitle: 'Tụ điện phẳng & Bảo toàn Năng lượng khi Đóng / Ngắt Nguồn',
      curriculumRef: 'SGK Vật lí 11 (GDPT 2018) — KNTT Bài 21 | CTST Bài 14–15 | Cánh Diều Chủ đề 3 (Tụ điện & Năng lượng tụ điện).',
      abstract: 'Điện dung C của tụ điện phẳng tỉ lệ thuận với hằng số điện môi ε, diện tích đối diện S và tỉ lệ nghịch với khoảng cách d giữa hai bản tụ. Khi phân tích năng lượng điện trường trong tụ điện, việc đầu tiên bắt buộc là xác định đại lượng bất biến (U không đổi khi nối nguồn, hay Q không đổi khi đã ngắt nguồn).',
      keyEntities: ['tu dien', 'dien dung c', 'ngat nguon', 'dong nguon', 'khoa k', 'nang luong tu dien', 'bao toan nang luong', 'cong co hoc', 'keo ban tu'],
      sgkQuote: '«Tụ điện tích điện ở hiệu điện thế U có điện tích Q = CU và dự trữ năng lượng điện trường W = ½CU² = ½QU = Q²/(2C).» (SGK Vật lí 11 - GDPT 2018)',
      latexFormulas: [
        {
          label: 'Điện dung của tụ điện phẳng và liên hệ Q - C - U',
          formula: 'C = \\frac{\\varepsilon \\varepsilon_0 S}{d} = \\frac{\\varepsilon S}{4\\pi k d}, \\qquad Q = C \\cdot U',
          explanation: 'Khi kéo hai bản tụ ra xa nhau gấp đôi (d\' = 2d), điện dung C giảm đi một nửa (C\' = C/2).'
        },
        {
          label: 'Hai dạng công thức Năng lượng tụ điện theo điều kiện biên',
          formula: 'W = \\frac{1}{2} C U^2 \\; (\\text{tiện dùng khi } U = \\text{const}), \\qquad W = \\frac{Q^2}{2C} \\; (\\text{tiện dùng khi } Q = \\text{const})',
          explanation: 'Cả hai công thức luôn tương đương toán học, nhưng phải chọn công thức gắn với đại lượng KHÔNG ĐỔI trong từng trạng thái của khóa K!'
        }
      ],
      labGuidance: 'Trên Phòng thí nghiệm ảo, gạt Khóa K sang [✂️ NGẮT NGUỒN], kéo thanh trượt khoảng cách d từ 1.0x lên 2.0x và quan sát 4 cột biểu đồ C, Q, U, W cùng mũi tên ngoại lực kéo bản tụ.',
      scaffoldingQuestions: [
        '1. Trong tình huống đã NGẮT KHÓA K khỏi nguồn điện (mạch điện bị hở hoàn toàn), đại lượng nào trên hai bản tụ không có đường thoát ra ngoài: U hay Q?',
        '2. Hai bản tụ tích điện trái dấu hút nhau mạnh; khi tay bạn kéo chúng tách xa nhau gấp đôi, công cơ học của tay bạn đã chuyển hóa đi đâu?'
      ]
    }
  ];

  class RAGEngine {
    constructor() {
      this.corpus = ELECTRIC_FIELD_KNOWLEDGE_CORPUS;
      this.apiMode = 'hybrid-local';
      this.backendUrl = 'http://localhost:8000/api/chat';
      this.loadConfig();
    }

    loadConfig() {
      try {
        const saved = localStorage.getItem('rag_e11_config');
        if (saved) {
          const cfg = JSON.parse(saved);
          if (cfg.apiMode) this.apiMode = cfg.apiMode;
          if (cfg.backendUrl) this.backendUrl = cfg.backendUrl;
        }
      } catch (e) {}
    }

    saveConfig(cfg) {
      if (cfg.apiMode) this.apiMode = cfg.apiMode;
      if (cfg.backendUrl) this.backendUrl = cfg.backendUrl;
      try {
        localStorage.setItem('rag_e11_config', JSON.stringify({
          apiMode: this.apiMode,
          backendUrl: this.backendUrl
        }));
      } catch (e) {}
    }

    normalizeStr(str) {
      if (!str) return '';
      return str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    // Kiểm tra xem học sinh có đang hỏi thẳng đáp án ("đáp án là gì", "chọn câu nào", copy lời Sophos) không
    detectDirectAnswerAttempt(promptText) {
      const q = this.normalizeStr(promptText);
      const triggers = ['dap an', 'chon cau nao', 'chon a hay b', 'sophos dung hay sai', 'giai ho', 'chi dap an', 'cau nao dung'];
      return triggers.some(t => q.includes(t));
    }

    async query(promptText, preferredCaseId = null) {
      return this.localScaffoldingRetrieve(promptText, preferredCaseId);
    }

    localScaffoldingRetrieve(promptText, preferredCaseId = null) {
      const qNorm = this.normalizeStr(promptText);
      const qTokens = qNorm.split(' ').filter(t => t.length > 1);
      const numericPref = typeof preferredCaseId === 'string'
        ? parseInt(preferredCaseId.replace(/\D/g, ''), 10) || 1
        : (preferredCaseId || 1);

      let bestCase = null;
      let maxScore = -1;

      this.corpus.forEach(item => {
        let score = (item.caseId === numericPref) ? 3.5 : 0;
        item.keyEntities.forEach(ent => {
          const entNorm = this.normalizeStr(ent);
          if (qNorm.includes(entNorm)) score += 4.5;
          else {
            entNorm.split(' ').forEach(t => {
              if (qTokens.includes(t)) score += 1.2;
            });
          }
        });

        const contentNorm = this.normalizeStr(item.abstract + ' ' + item.lessonTitle);
        qTokens.forEach(tk => {
          if (contentNorm.includes(tk)) score += 0.7;
        });

        if (score > maxScore) {
          maxScore = score;
          bestCase = item;
        }
      });

      if (!bestCase) {
        bestCase = this.corpus.find(c => c.caseId === numericPref) || this.corpus[0];
      }

      return {
        sourceMode: 'scaffolding-local',
        isDirectAnswerBlocked: this.detectDirectAnswerAttempt(promptText),
        caseId: bestCase.caseId,
        caseTitle: bestCase.lessonTitle,
        curriculumSource: bestCase.curriculumRef,
        abstract: bestCase.abstract,
        sgkQuote: bestCase.sgkQuote,
        allFormulas: bestCase.latexFormulas,
        labGuidance: bestCase.labGuidance,
        scaffoldingQuestions: bestCase.scaffoldingQuestions,
        confidence: Math.min(99, Math.max(82, Math.round(maxScore * 8 + 70)))
      };
    }

    // Bộ chấm lập luận tự luận Socratic cho 6 vụ án Điện trường (Phase 4)
    evaluateStudentArgument(caseIdInput, studentText) {
      const caseId = typeof caseIdInput === 'string'
        ? (parseInt(caseIdInput.replace(/\D/g, ''), 10) || 1)
        : (caseIdInput || 1);

      if (!studentText || studentText.trim().length < 6) {
        return {
          isCorrect: false,
          damage: 0,
          confidenceScore: 15,
          sophosReaction: 'Hừm! Vài chữ cụt lủn thế kia thì làm sao bẻ gãy được lập luận của ta!',
          socratesAdvice: 'Cố vấn Socrates: Hãy nêu rõ công thức định luật Vật lý 11 và số liệu vừa kiểm chứng trên Canvas!',
          groundingRef: null
        };
      }

      const caseData = this.corpus.find(c => c.caseId === caseId) || this.corpus[0];
      const t = this.normalizeStr(studentText);
      let hits = 0;
      let corePrinciple = false;

      caseData.keyEntities.forEach(ent => {
        if (t.includes(this.normalizeStr(ent))) hits++;
      });

      if (caseId === 1) {
        if (t.includes('bang nhau') || t.includes('f12 = f21') || t.includes('dinh luat 3') || t.includes('dinh luat iii')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('khoi luong') || t.includes('gia toc') || t.includes('dien moi') || t.includes('81') || t.includes('giam')) hits += 2;
      } else if (caseId === 2) {
        if (t.includes('khong phu thuoc') || t.includes('khong doi') || t.includes('khach quan') || t.includes('nguon q')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('triet tieu') || t.includes('f tang') || t.includes('dau do') || t.includes('vat chat')) hits += 2;
      } else if (caseId === 3) {
        if (t.includes('cung chieu') || t.includes('cung huong') || t.includes('vecto') || t.includes('2e1') || t.includes('gap doi')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('cung dau') || t.includes('nguoc chieu') || t.includes('ra xa') || t.includes('huong ve')) hits += 2;
      } else if (caseId === 4) {
        if (t.includes('luc the') || t.includes('khong phu thuoc') || t.includes('hinh chieu') || t.includes('qed')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('dien tich am') || t.includes('cong duong') || t.includes('tang toc') || t.includes('nguoc chieu')) hits += 2;
      } else if (caseId === 5) {
        if (t.includes('parabol') || t.includes('ban duong') || t.includes('nem ngang') || t.includes('gap doi') || t.includes('giam 4')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('trai dau') || t.includes('tiep tuyen') || t.includes('gia toc')) hits += 2;
      } else if (caseId === 6) {
        if (t.includes('q khong doi') || t.includes('q = const') || t.includes('cong co hoc') || t.includes('nguoc ve nguon') || t.includes('q^2')) {
          corePrinciple = true;
          hits += 3;
        }
        if (t.includes('tang gap doi') || t.includes('bao toan') || t.includes('luc hut')) hits += 2;
      }

      const isStrong = (hits >= 4 && corePrinciple) || hits >= 6;
      const isModerate = hits >= 2;

      let damage = 0;
      let isCorrect = false;
      let sophosReaction = '';
      let socratesAdvice = '';

      if (isStrong) {
        isCorrect = true;
        damage = 50;
        sophosReaction = `Không thể nào! Ngươi nắm vững cả bản chất ${caseData.lessonTitle} lẫn số liệu cảm biến thực nghiệm sao?! Ta chịu thua ở luận điểm này!`;
        socratesAdvice = '🦉 Cố vấn Socrates: Lập luận phản biện xuất sắc! Kết hợp chặt chẽ định luật Vật lý 11 và bằng chứng định lượng.';
      } else if (isModerate) {
        isCorrect = true;
        damage = 35;
        sophosReaction = 'Hừ... ngươi nói đúng hướng rồi đấy, nhưng giải thích định lượng vẫn còn có thể chặt chẽ hơn!';
        socratesAdvice = '🦉 Cố vấn Socrates: Khá tốt! Em đã nắm đúng ý cốt lõi; bổ sung rõ công thức định luật sẽ đạt sát thương tối đa 50/50.';
      } else {
        isCorrect = false;
        damage = 0;
        sophosReaction = 'Ha ha! Lập luận mơ hồ thiếu căn cứ định luật thế kia thì chưa đủ sức bác bỏ ta đâu!';
        socratesAdvice = '🦉 Cố vấn Socrates: Hãy mở nút [🧠 RAG Giàn Giáo] để xem lại công thức gốc SGK và trả lời câu hỏi gợi mở trước khi viết lại nhé!';
      }

      return {
        isCorrect,
        damage,
        confidenceScore: Math.min(98, Math.round(hits * 14 + 25)),
        sophosReaction,
        socratesAdvice,
        groundingRef: {
          caseCode: caseData.caseCode,
          lesson: caseData.lessonTitle,
          source: caseData.curriculumRef,
          formula: caseData.latexFormulas[0]
        }
      };
    }
  }

  class RAGAssistantUI {
    constructor(engine) {
      this.engine = engine;
      this.activeCaseId = 1;
    }

    openModal(preferredCaseId = null) {
      if (preferredCaseId) {
        this.activeCaseId = typeof preferredCaseId === 'string'
          ? (parseInt(preferredCaseId.replace(/\D/g, ''), 10) || 1)
          : preferredCaseId;
      } else if (window.investigationEngine) {
        const c = window.investigationEngine.getCurrentCase();
        if (c) this.activeCaseId = c.numericId || (window.investigationEngine.currentCaseIndex + 1);
      }

      let modal = document.getElementById('ragAssistantModal');
      if (!modal) {
        this.injectModalHtml();
        modal = document.getElementById('ragAssistantModal');
      }

      if (modal) {
        this.syncCaseSelector();
        this.renderSuggestedQuestions();
        this.triggerDefaultQuery();
        modal.classList.add('active');
        if (window.audioFX) window.audioFX.playClick();
      }
    }

    closeModal() {
      const modal = document.getElementById('ragAssistantModal');
      if (modal) modal.classList.remove('active');
    }

    injectModalHtml() {
      const div = document.createElement('div');
      div.id = 'ragAssistantModal';
      div.className = 'modal-overlay';
      div.innerHTML = `
        <div class="modal-content rag-modal-content">
          <div class="modal-header rag-modal-header">
            <div style="display:flex; align-items:center; gap:12px;">
              <div class="rag-header-badge">🧠 RAG Giàn Giáo</div>
              <div>
                <h3 style="margin:0; font-size:1.08rem; color:var(--text-main); font-weight:700;">
                  TRỢ LÝ TRI THỨC GIÀN GIÁO — CHƯƠNG ĐIỆN TRƯỜNG (VẬT LÝ 11)
                </h3>
                <p style="margin:2px 0 0 0; font-size:0.75rem; color:var(--text-muted);">
                  Cơ chế Scaffolding Sư phạm: Cung cấp Định nghĩa SGK, Công thức gốc &amp; Câu hỏi gợi mở (Tuyệt đối không lộ đáp án)
                </p>
              </div>
            </div>
            <button class="btn" onclick="window.ragUI.closeModal()" style="padding:4px 10px; font-size:1.1rem;" aria-label="Đóng">&times;</button>
          </div>

          <div class="modal-body rag-modal-body">
            <div class="rag-scope-bar">
              <div style="display:flex; align-items:center; gap:8px; flex:1; min-width:240px;">
                <label for="ragCaseSelector" style="font-size:0.82rem; font-weight:600; color:var(--text-main); white-space:nowrap;">📚 Chuyên đề Vật lý 11:</label>
                <select id="ragCaseSelector" class="rag-select" onchange="window.ragUI.onScopeChange(this.value)">
                  <option value="1">Vụ án 1: Định luật Coulomb &amp; Hằng số điện môi ε</option>
                  <option value="2">Vụ án 2: Cường độ điện trường E = F/q</option>
                  <option value="3">Vụ án 3: Nguyên lý chồng chất điện trường (Cộng Vectơ)</option>
                  <option value="4">Vụ án 4: Công của lực điện A = qEd &amp; Lực thế</option>
                  <option value="5">Vụ án 5: Chuyển động của điện tích trong điện trường đều</option>
                  <option value="6">Vụ án 6: Tụ điện phẳng &amp; Bảo toàn năng lượng (Đóng/Ngắt K)</option>
                </select>
              </div>

              <div class="rag-status-chip">
                <span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--green);"></span>
                <span style="font-size:0.75rem; font-weight:600; color:var(--green);">Chế độ Chống Lộ Đáp Án: BẬT</span>
              </div>
            </div>

            <div class="rag-search-box">
              <input type="text" id="ragQueryInput" class="rag-input" placeholder="Tra cứu định nghĩa SGK, công thức Coulomb, E = F/q, A = qEd, tụ điện..." onkeydown="if(event.key==='Enter') window.ragUI.handleUserQuery()">
              <button class="btn btn-primary" onclick="window.ragUI.handleUserQuery()" style="min-width:110px; justify-content:center;">
                🔍 Tra cứu
              </button>
            </div>

            <div class="rag-quick-questions" id="ragQuickQuestions"></div>
            <div id="ragResultsArea" class="rag-results-container"></div>
          </div>
        </div>
      `;
      document.body.appendChild(div);
      div.addEventListener('click', (e) => {
        if (e.target === div) this.closeModal();
      });
    }

    syncCaseSelector() {
      const select = document.getElementById('ragCaseSelector');
      if (select) select.value = String(this.activeCaseId);
    }

    onScopeChange(val) {
      this.activeCaseId = parseInt(val, 10) || 1;
      this.renderSuggestedQuestions();
      this.triggerDefaultQuery();
      if (window.audioFX) window.audioFX.playClick();
    }

    renderSuggestedQuestions() {
      const container = document.getElementById('ragQuickQuestions');
      if (!container) return;

      const questionsMap = {
        1: [
          'Công thức định luật Coulomb trong môi trường điện môi ε là gì?',
          'Liên hệ giữa lực tương tác tĩnh điện và Định luật II, III Newton?',
          'Nước cất tinh khiết đóng vai trò gì trong tĩnh điện học?'
        ],
        2: [
          'Định nghĩa cường độ điện trường E = F/q trong SGK Vật lý 11?',
          'Điện tích thử q đóng vai trò gì khi khảo sát điện trường của nguồn Q?'
        ],
        3: [
          'Quy tắc xác định chiều vectơ cường độ điện trường của điện tích âm và dương?',
          'Công thức tổng hợp hai vectơ cường độ điện trường thành phần?'
        ],
        4: [
          'Công thức A = qEd phụ thuộc vào những đại lượng nào?',
          'Cách xét dấu của q và hình chiếu d khi hạt mang điện âm di chuyển?'
        ],
        5: [
          'Phương trình quỹ đạo của điện tích bay vuông góc vào điện trường đều?',
          'Công thức tính độ lệch y tại mép ra của bản tụ phẳng?'
        ],
        6: [
          'Khi nào dùng công thức W = ½CU² và khi nào dùng W = Q²/2C?',
          'Công thức điện dung C của tụ điện phẳng phụ thuộc d và ε thế nào?'
        ]
      };

      const qs = questionsMap[this.activeCaseId] || questionsMap[1];
      container.innerHTML = `
        <div style="font-size:0.75rem; color:var(--text-muted); font-weight:600; margin-bottom:4px;">💡 Gợi ý tra cứu kiến thức nền SGK Vật lý 11:</div>
        <div style="display:flex; flex-wrap:wrap; gap:6px;">
          ${qs.map(q => `
            <button class="rag-chip-btn" onclick="window.ragUI.quickAsk('${q.replace(/'/g, "\\'")}')">
              ${q}
            </button>
          `).join('')}
        </div>
      `;
    }

    quickAsk(questionText) {
      const input = document.getElementById('ragQueryInput');
      if (input) input.value = questionText;
      this.handleUserQuery();
    }

    triggerDefaultQuery() {
      const res = this.engine.localScaffoldingRetrieve('', this.activeCaseId);
      this.renderRetrievalResults(res);
    }

    async handleUserQuery() {
      const input = document.getElementById('ragQueryInput');
      const text = input ? input.value.trim() : '';
      if (!text) {
        this.triggerDefaultQuery();
        return;
      }
      if (window.audioFX) window.audioFX.playClick();
      const res = await this.engine.query(text, this.activeCaseId);
      this.renderRetrievalResults(res);
    }

    renderRetrievalResults(res) {
      const container = document.getElementById('ragResultsArea');
      if (!container || !res) return;

      const renderMath = (latex) => {
        if (window.katex) {
          try {
            return window.katex.renderToString(latex, { throwOnError: false, displayMode: true });
          } catch (e) {}
        }
        return `<div class="rag-formula-fallback"><code>${latex}</code></div>`;
      };

      container.innerHTML = `
        ${res.isDirectAnswerBlocked ? `
          <div class="rag-card" style="border-left:4px solid var(--amber); background:rgba(161, 98, 7, 0.08);">
            <strong style="color:var(--amber); font-size:0.86rem;">🛡️ CHẾ ĐỘ GIÀN GIÁO SƯ PHẠM (SCAFFOLDING GUARDRAIL):</strong>
            <p style="font-size:0.82rem; color:var(--text-main); margin:4px 0 0 0; line-height:1.5;">
              Để bảo vệ quá trình tự rèn luyện <strong>Tư duy Phản biện</strong> của bạn, Trợ lý RAG <strong>không giải hộ hay tiết lộ trực tiếp đáp án</strong>. Hãy dựa vào Công thức gốc SGK và trả lời Câu hỏi gợi mở bên dưới để tự tay đánh bại Dr. Sophos!
            </p>
          </div>
        ` : ''}

        <!-- Nguồn SGK Bảo Chứng -->
        <div class="rag-card rag-grounding-banner">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:8px;">
            <div>
              <span class="rag-badge rag-badge-gold">📖 BẢO CHỨNG SGK VẬT LÝ 11 (GDPT 2018)</span>
              <h4 style="margin:6px 0 2px 0; color:var(--text-main); font-size:0.95rem;">${res.caseTitle}</h4>
              <p style="margin:0; font-size:0.78rem; color:var(--text-muted); font-style:italic;">${res.curriculumSource}</p>
            </div>
            <div class="rag-confidence-badge">
              <span>Độ khớp chủ đề:</span>
              <strong>${res.confidence}%</strong>
            </div>
          </div>
        </div>

        <!-- Trích dẫn định nghĩa SGK -->
        <div class="rag-card">
          <h5 style="color:var(--cyan); margin:0 0 6px 0; font-size:0.85rem;">📑 ĐỊNH NGHĨA &amp; NGUYÊN LÝ CHUẨN SÁCH GIÁO KHOA:</h5>
          <blockquote class="rag-blockquote">${res.sgkQuote}</blockquote>
          <p style="font-size:0.82rem; color:var(--text-main); margin:8px 0 0 0; line-height:1.55;">${res.abstract}</p>
        </div>

        <!-- Công thức gốc LaTeX -->
        <div class="rag-card">
          <h5 style="color:var(--green); margin:0 0 8px 0; font-size:0.85rem;">🧮 CÔNG THỨC VẬT LÝ GỐC BẢO CHỨNG:</h5>
          ${(res.allFormulas || []).map(f => `
            <div class="rag-formula-block">
              <div style="font-size:0.78rem; font-weight:700; color:var(--text-dim); margin-bottom:4px;">● ${f.label}:</div>
              <div class="rag-math-display">${renderMath(f.formula)}</div>
              <p style="font-size:0.78rem; color:var(--text-muted); margin:4px 0 0 0; line-height:1.45;">↳ <em>Giải nghĩa đại lượng:</em> ${f.explanation}</p>
            </div>
          `).join('')}
        </div>

        <!-- Câu hỏi gợi mở tư duy Socratic (KHÔNG LỘ ĐÁP ÁN!) -->
        <div class="rag-card" style="border-left:4px solid var(--purple);">
          <h5 style="color:var(--purple); margin:0 0 6px 0; font-size:0.86rem;">🦉 CÂU HỎI GỢI MỞ TƯ DUY (SCAFFOLDING QUESTIONS):</h5>
          <div style="display:flex; flex-direction:column; gap:6px; font-size:0.83rem; color:var(--text-main); line-height:1.5;">
            ${(res.scaffoldingQuestions || []).map(q => `<div style="background:var(--bg-alt); padding:8px 10px; border-radius:6px;">💡 ${q}</div>`).join('')}
          </div>
          <div style="margin-top:10px; padding-top:8px; border-top:1px dashed var(--border-color); font-size:0.8rem; color:var(--cyan);">
            🔬 <strong>Gợi ý kiểm chứng trên Canvas 60 FPS:</strong> ${res.labGuidance}
          </div>
        </div>
      `;
    }
  }

  const ragEngine = new RAGEngine();
  const ragUI = new RAGAssistantUI(ragEngine);

  window.RAGEngine = RAGEngine;
  window.ragEngine = ragEngine;
  window.ragUI = ragUI;
  window.openRAGAssistant = function (caseId = null) {
    window.ragUI.openModal(caseId);
  };
})(window);
