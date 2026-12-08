/* ==========================================================================
   PHYSICS DETECTIVE - Pedagogy Analytics, Live vs Demo SPSS & Two-Tier Test Bank
   Grade 11 Electric Field Edition (Chương Điện Trường - GDPT 2018)
   Features:
   1. Facione & Ennis 4-Axis Radar Chart (T1–T4)
   2. Strict Separation: Live Empirical Classroom Data vs Demo Reference Framework
   3. SPSS-Ready CSV & JSON Exporters (with Lab Manipulation Time & Variables)
   4. 12-Item Two-Tier Diagnostic Pre-test / Post-test Bank (PER Standard)
   ========================================================================== */

const TWO_TIER_DIAGNOSTIC_BANK = [
  {
    qNum: 1,
    caseRef: 'Vụ án 1 (Coulomb)',
    misconception: 'Điện tích lớn hơn tác dụng lực mạnh hơn lên điện tích nhỏ.',
    tier1: 'Quả cầu A tích điện q₁ = +8 μC đặt gần quả cầu B tích điện q₂ = −2 μC. So sánh độ lớn lực tĩnh điện F₁₂ (A tác dụng lên B) và F₂₁ (B tác dụng lên A):',
    tier1Options: ['A. F₁₂ = 4 F₂₁', 'B. F₁₂ = 16 F₂₁', 'C. F₁₂ = F₂₁', 'D. F₂₁ = 4 F₁₂'],
    tier1Correct: 'C',
    tier2: 'Giải thích nào sau đây nêu ĐÚNG bản chất vật lý cho lựa chọn ở Tầng 1?',
    tier2Options: [
      '1. Vì điện tích của A lớn gấp 4 lần độ lớn điện tích của B nên tạo trường kéo áp đảo.',
      '2. Vì lực Coulomb là cặp lực tương tác trực đối tuân theo Định luật III Newton, phụ thuộc chung vào tích |q₁q₂|.',
      '3. Vì điện tích âm luôn bị hút mạnh hơn điện tích dương.',
      '4. Vì tổng đại số hai điện tích chia đều cho cả hai quả cầu.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 2,
    caseRef: 'Vụ án 1 (Điện môi)',
    misconception: 'Nước luôn dẫn điện nên làm tăng lực tương tác tĩnh điện.',
    tier1: 'Hai điện tích điểm đặt cố định cách nhau khoảng r. Khi đưa hệ từ không khí khô (ε ≈ 1) nhúng hoàn toàn vào nước cất tinh khiết (ε = 81), độ lớn lực tương tác tĩnh điện giữa chúng:',
    tier1Options: ['A. Tăng lên 81 lần', 'B. Giữ nguyên không đổi', 'C. Giảm đi 81 lần', 'D. Bằng 0 ngay lập tức'],
    tier1Correct: 'C',
    tier2: 'Vì sao xảy ra sự thay đổi đó?',
    tier2Options: [
      '1. Vì nước dẫn điện cực tốt nên truyền thêm lực điện giữa hai quả cầu.',
      '2. Vì nước cất tinh khiết là chất điện môi phân cực (không có ion tự do), các lưỡng cực H₂O định hướng làm suy yếu điện trường ε = 81 lần.',
      '3. Vì lực đẩy Archimedes của nước triệt tiêu lực hút tĩnh điện.',
      '4. Vì độ nhớt của nước cản trở đường sức đi qua.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 3,
    caseRef: 'Vụ án 2 (Định nghĩa E)',
    misconception: 'E = F/q có q ở mẫu số nên E tỉ lệ nghịch với q.',
    tier1: 'Đặt điện tích thử q > 0 tại điểm M trong điện trường của điện tích nguồn Q thì đo được cường độ điện trường là E. Nếu thay bằng điện tích thử q\' = 3q đặt tại đúng điểm M đó thì cường độ điện trường tại M là:',
    tier1Options: ['A. E / 3', 'B. 3 E', 'C. E (không đổi)', 'D. 9 E'],
    tier1Correct: 'C',
    tier2: 'Lý do nào giải thích đúng kết quả trên?',
    tier2Options: [
      '1. Vì q nằm ở mẫu số của công thức E = F/q trong khi F giữ nguyên.',
      '2. Vì khi điện tích thử tăng gấp 3 thì lực điện F tác dụng lên nó cũng tăng gấp 3, nên thương số E = F/q = k|Q|/(εr²) là hằng số chỉ phụ thuộc nguồn Q.',
      '3. Vì điện tích thử càng lớn thì càng đẩy nguồn Q ra xa hơn.',
      '4. Vì lực điện tăng gấp 3 nên điện trường tại M mạnh gấp 3.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 4,
    caseRef: 'Vụ án 2 (Tính khách quan của E)',
    misconception: 'Rút bỏ điện tích thử q thì điện trường tại điểm M biến mất.',
    tier1: 'Tại điểm M cách điện tích điểm Q một khoảng r đang đặt điện tích thử q, đo được E = 5 kV/m. Nếu nhấc bỏ hoàn toàn điện tích thử q ra khỏi vùng không gian đó (giữ nguyên Q) thì tại điểm M:',
    tier1Options: ['A. E = 0 kV/m và F = 0', 'B. E = 5 kV/m và F = 0', 'C. E = 5 kV/m và F vẫn khác 0', 'D. Không xác định được vì mẫu số q = 0'],
    tier1Correct: 'B',
    tier2: 'Giải thích cơ sở vật lý của nhận định trên:',
    tier2Options: [
      '1. Không có điện tích thử q chịu lực thì điện trường không thể tồn tại.',
      '2. Phép chia cho 0 không có nghĩa trong toán học nên E không tồn tại.',
      '3. Điện trường là dạng vật chất tồn tại khách quan xung quanh nguồn Q, không phụ thuộc việc ta có đặt điện tích thử q vào để đo hay không.',
      '4. Lực điện vẫn tiếp tục tác dụng lên không khí trống rỗng tại M.'
    ],
    tier2Correct: '3'
  },
  {
    qNum: 5,
    caseRef: 'Vụ án 3 (Chồng chất E)',
    misconception: 'Trung điểm giữa +Q và −Q có điện trường triệt tiêu bằng 0.',
    tier1: 'Hai điện tích điểm trái dấu có cùng độ lớn (+Q và −Q) đặt tại hai điểm A và B cách nhau 2a. Gọi E₀ là độ lớn cường độ điện trường do mỗi điện tích gây ra tại trung điểm M của AB. Độ lớn cường độ điện trường tổng hợp tại M là:',
    tier1Options: ['A. E_M = 0', 'B. E_M = E₀', 'C. E_M = 2 E₀', 'D. E_M = E₀ √2'],
    tier1Correct: 'C',
    tier2: 'Vì sao thu được kết quả đó tại trung điểm M?',
    tier2Options: [
      '1. Vì (+Q) + (−Q) = 0 nên hai tác dụng đẩy và hút triệt tiêu hoàn toàn nhau.',
      '2. Vì tại M, vectơ E₁ (hướng ra xa +Q) và vectơ E₂ (hướng về phía −Q) có cùng phương và CÙNG CHIỀU từ A sang B nên cộng hưởng E_M = E₁ + E₂.',
      '3. Vì hai vectơ vuông góc với nhau tại trung điểm.',
      '4. Vì điện tích dương luôn thắng điện tích âm.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 6,
    caseRef: 'Vụ án 3 (Điểm triệt tiêu E = 0)',
    misconception: 'Không phân biệt điều kiện triệt tiêu vectơ giữa cặp cùng dấu và trái dấu.',
    tier1: 'Muốn tạo ra một điểm "an toàn tĩnh điện" có cường độ điện trường tổng hợp E_M = 0 tại chính trung điểm M của đoạn thẳng AB nối hai điện tích điểm khác không, hai điện tích đặt tại A và B phải thỏa mãn:',
    tier1Options: ['A. Trái dấu và cùng độ lớn (+Q và −Q)', 'B. Cùng dấu và cùng độ lớn (+Q và +Q, hoặc −Q và −Q)', 'C. Cùng dấu nhưng độ lớn gấp đôi nhau (+Q và +2Q)', 'D. Trái dấu và độ lớn bất kỳ'],
    tier1Correct: 'B',
    tier2: 'Điều kiện vectơ nào bắt buộc phải xảy ra tại trung điểm M để E_M = 0?',
    tier2Options: [
      '1. Tổng đại số Q_A + Q_B phải bằng 0.',
      '2. Hai vectơ thành phần E₁ và E₂ tại M phải cùng giá, NGƯỢC CHIỀU (góc hợp 180°) và cùng độ lớn |E₁| = |E₂|.',
      '3. Hai vectơ thành phần phải cùng hướng ra xa đoạn AB.',
      '4. Khoảng cách giữa A và B phải lớn vô cùng.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 7,
    caseRef: 'Vụ án 4 (Lực thế A = qEd)',
    misconception: 'Đường đi càng dài ngoằn ngoèo thì lực điện sinh công càng lớn.',
    tier1: 'Một hạt mang điện q di chuyển từ điểm A đến điểm B trong điện trường đều E theo 2 con đường: Đường (1) là đoạn thẳng AB dài 10 cm; Đường (2) là đường gấp khúc zíc-zắc dài 30 cm nối A với B. So sánh công của lực điện trên 2 đường:',
    tier1Options: ['A. A₂ = 3 A₁', 'B. A₂ = 9 A₁', 'C. A₁ = A₂', 'D. A₂ = A₁ / 3'],
    tier1Correct: 'C',
    tier2: 'Bản chất vật lý nào quyết định mối quan hệ giữa A₁ và A₂?',
    tier2Options: [
      '1. Công luôn bằng lực nhân tổng quãng đường đi được A = F·s giống như lực ma sát.',
      '2. Trường tĩnh điện là trường lực thế: công A = qEd chỉ phụ thuộc vào hình chiếu d từ điểm đầu A đến điểm cuối B lên phương đường sức, không phụ thuộc hình dạng đường đi.',
      '3. Khi đi đường zíc-zắc thì vận tốc hạt giảm đi 3 lần nên bù trừ quãng đường.',
      '4. Lực điện tắt đi trên những đoạn gấp khúc.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 8,
    caseRef: 'Vụ án 4 (Dấu công của Electron)',
    misconception: 'Mọi hạt bay ngược chiều đường sức điện đều bị cản trở (sinh công âm).',
    tier1: 'Một electron (mang điện tích âm q = −e < 0) bay từ điểm A đến điểm B theo hướng NGƯỢC chiều đường sức của một điện trường đều. Trong quá trình này:',
    tier1Options: ['A. Lực điện sinh công âm (A < 0), electron chuyển động chậm dần', 'B. Lực điện sinh công dương (A > 0), động năng electron tăng lên', 'C. Lực điện không sinh công (A = 0)', 'D. Động năng electron không đổi'],
    tier1Correct: 'B',
    tier2: 'Giải thích vì sao có dấu của công và sự biến thiên động năng như vậy?',
    tier2Options: [
      '1. Vì bay ngược chiều đường sức là đi ngược dòng điện trường nên luôn bị lực cản.',
      '2. Vì electron có q < 0 nên vectơ lực điện F = qE hướng NGƯỢC chiều E; bay ngược chiều E chính là bay CÙNG chiều với lực điện F (q < 0 và d < 0 ⇒ A = qEd > 0).',
      '3. Vì khối lượng electron rất nhỏ nên không chịu tác dụng của đường sức.',
      '4. Vì công lực điện luôn luôn dương với mọi loại hạt.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 9,
    caseRef: 'Vụ án 5 (Quỹ đạo Parabol)',
    misconception: 'Hạt âm bị hút về bản âm và bay nhanh tạo quỹ đạo đường thẳng xiên.',
    tier1: 'Một giọt mực tích điện âm (q < 0) được phun theo phương ngang với vận tốc v₀ rất lớn vào vùng điện trường đều giữa hai bản kim loại phẳng nằm ngang (bản trên tích điện dương +, bản dưới tích điện âm −). Quỹ đạo của giọt mực trong vùng giữa hai bản tụ là:',
    tier1Options: ['A. Đường thẳng xiên góc hướng xuống bản âm', 'B. Đường thẳng xiên góc hướng lên bản dương', 'C. Nhánh đường cong Parabol uốn lên về phía bản dương', 'D. Nhánh đường cong Parabol uốn xuống về phía bản âm'],
    tier1Correct: 'C',
    tier2: 'Cơ sở động lực học nào tạo nên hình dạng và chiều lệch đó?',
    tier2Options: [
      '1. Điện tích âm đồng bộ với bản âm, và tốc độ lớn thắng độ cong làm quỹ đạo thẳng.',
      '2. Hạt âm bị hút về bản dương (lực F không đổi hướng lên): phương ngang thẳng đều (x = v₀t), phương dọc nhanh dần đều (y = ½a_y·t²) nên y ∝ x² là nhánh Parabol.',
      '3. Cả hai thành phần vận tốc v_x và v_y đều tăng đều như nhau tạo đường xiên.',
      '4. Lực từ trường uốn hạt bay theo cung tròn.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 10,
    caseRef: 'Vụ án 5 (Độ lệch y theo U và v₀)',
    misconception: 'Không nắm quan hệ định lượng y ∝ U / v₀².',
    tier1: 'Trong thí nghiệm giọt mực bay ngang qua bản tụ lái tia (chiều dài L, khoảng cách hai bản d), nếu giữ nguyên v₀ nhưng tăng hiệu điện thế U giữa hai bản tụ lên GẤP ĐÔI (giọt mực chưa chạm bản tụ) thì độ lệch y khi vừa ra khỏi bản tụ sẽ:',
    tier1Options: ['A. Giữ nguyên không đổi', 'B. Tăng lên gấp 2 lần', 'C. Tăng lên gấp 4 lần', 'D. Giảm đi 2 lần'],
    tier1Correct: 'B',
    tier2: 'Biểu thức nào chứng minh kết luận trên?',
    tier2Options: [
      '1. Vì năng lượng tỉ lệ với U² nên độ lệch tăng gấp 4 lần.',
      '2. Vì y = ½·a_y·t² = [|q|U / (2md)]·(L/v₀)², thời gian bay qua tụ t = L/v₀ không đổi còn gia tốc a_y tỉ lệ thuận bậc nhất với U.',
      '3. Vì U tăng làm vận tốc ngang v₀ cũng tăng gấp đôi nên y không đổi.',
      '4. Vì U tăng làm thời gian bay qua bản tụ giảm một nửa.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 11,
    caseRef: 'Vụ án 6 (Ngắt nguồn Q = const)',
    misconception: 'Ngắt tụ khỏi nguồn thì U giữ nguyên không đổi và W giảm tự bốc hơi.',
    tier1: 'Một tụ điện phẳng không khí được tích điện bởi nguồn U₀ = 100 V rồi NGẮT KHỎI NGUỒN ĐIỆN. Sau đó, ta kéo hai bản tụ ra xa nhau sao cho khoảng cách giữa chúng tăng gấp đôi (d\' = 2d). Khi đó hiệu điện thế U và năng lượng điện trường W của tụ điện thay đổi thế nào?',
    tier1Options: [
      'A. U giữ nguyên 100 V; năng lượng W giảm đi một nửa',
      'B. U giảm còn 50 V; năng lượng W giảm đi 4 lần',
      'C. U tăng gấp đôi lên 200 V; năng lượng W tăng gấp đôi',
      'D. Cả U và W đều giữ nguyên không đổi'
    ],
    tier1Correct: 'C',
    tier2: 'Giải thích nào tuân thủ đúng điều kiện biên và Định luật Bảo toàn Năng lượng?',
    tier2Options: [
      '1. Đã rút khỏi nguồn nên U = 100 V không đổi, C giảm một nửa nên W = ½CU² giảm một nửa tỏa ra không khí.',
      '2. Khi ngắt nguồn, điện tích Q bị cô lập không đổi (Q = const); C giảm một nửa làm U = Q/C tăng gấp đôi và W = Q²/(2C) tăng gấp đôi nhờ nhận công cơ học của tay kéo thắng lực hút giữa hai bản tụ.',
      '3. Kéo xa bản tụ làm điện dung C tăng gấp đôi nên W tăng gấp đôi.',
      '4. Không khí lọt thêm vào giữa hai bản tụ truyền thêm điện tích cho tụ.'
    ],
    tier2Correct: '2'
  },
  {
    qNum: 12,
    caseRef: 'Vụ án 6 (Đối chiếu Đóng nguồn U = const)',
    misconception: 'Áp dụng máy móc một công thức duy nhất cho cả đóng nguồn và ngắt nguồn.',
    tier1: 'Vẫn tụ điện phẳng đó nhưng lần này GIỮ NGUYÊN KẾT NỐI VỚI NGUỒN ĐIỆN (U₀ = 100 V không đổi) trong suốt lúc kéo hai bản tụ ra xa nhau gấp đôi (d\' = 2d). Năng lượng điện trường W trong tụ sẽ:',
    tier1Options: [
      'A. Tăng gấp đôi',
      'B. Giảm đi một nửa',
      'C. Giữ nguyên không đổi',
      'D. Tăng gấp 4 lần'
    ],
    tier1Correct: 'B',
    tier2: 'Vì sao năng lượng của tụ thay đổi như vậy và phần năng lượng chênh lệch đã đi đâu?',
    tier2Options: [
      '1. Vì nối nguồn nên Q vẫn không đổi như khi ngắt nguồn.',
      '2. Vì nối nguồn giữ U = 100 V = const, khi d tăng gấp đôi thì C giảm một nửa nên W = ½CU² giảm một nửa; đồng thời một nửa điện tích chạy ngược về nguồn nạp trả năng lượng lại cho nguồn điện.',
      '3. Vì phần năng lượng bị hụt đã tự biến mất không để lại dấu vết.',
      '4. Vì nguồn điện tự động tăng áp lên 200 V.'
    ],
    tier2Correct: '2'
  }
];

window.TWO_TIER_DIAGNOSTIC_BANK = TWO_TIER_DIAGNOSTIC_BANK;

class PedagogyAnalytics {
  constructor() {
    this.canvas = document.getElementById('radarCanvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.spssMode = 'live'; // Mặc định luôn là 'live' (Dữ liệu thực tế trung thực) theo góp ý NCKH!

    document.addEventListener('themechange', () => {
      const adminView = document.getElementById('adminDashboardView');
      if (adminView && adminView.style.display !== 'none') {
        this.renderRadar();
      }
    });
  }

  getSavedRecords() {
    try {
      const key = (window.PHYSICS_STORAGE_KEYS && window.PHYSICS_STORAGE_KEYS.RECORDS) || 'physics_e11_student_records';
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  }

  palette() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? {
      ring: 'rgba(250, 250, 250, 0.18)',
      axis: 'rgba(185, 211, 227, 0.35)',
      label: '#B9D3E3',
      fill: 'rgba(185, 211, 227, 0.22)',
      stroke: '#B9D3E3',
      point: '#B7CDAF',
      pointStroke: '#121212'
    } : {
      ring: 'rgba(28, 25, 23, 0.15)',
      axis: 'rgba(31, 78, 90, 0.3)',
      label: '#1F4E5A',
      fill: 'rgba(31, 78, 90, 0.16)',
      stroke: '#1F4E5A',
      point: '#2D4A3E',
      pointStroke: '#FBFBF9'
    };
  }

  setSpssMode(mode) {
    this.spssMode = mode === 'demo' ? 'demo' : 'live';
    const btnLive = document.getElementById('btnSpssLiveMode');
    const btnDemo = document.getElementById('btnSpssDemoMode');
    if (btnLive) btnLive.classList.toggle('active', this.spssMode === 'live');
    if (btnDemo) btnDemo.classList.toggle('active', this.spssMode === 'demo');
    this.renderSpssStatsPanel();
  }

  calcMeanSD(arr) {
    if (!arr || !arr.length) return { mean: 0, sd: 0 };
    const n = arr.length;
    const mean = arr.reduce((a, b) => a + b, 0) / n;
    if (n < 2) return { mean, sd: 0 };
    const variance = arr.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (n - 1);
    return { mean, sd: Math.sqrt(variance) };
  }

  // Tách bạch tuyệt đối 2 chế độ: Dữ liệu thực tế lớp học vs Khung mẫu Demo SPSS 26.0
  renderSpssStatsPanel() {
    const container = document.getElementById('spssStatsPanelBody');
    const records = this.getSavedRecords();

    const liveCountEl = document.getElementById('adminLiveRecordCount');
    const liveSubEl = document.getElementById('adminLiveRecordSub');
    if (liveCountEl) liveCountEl.innerText = `N = ${records.length} bài nộp`;
    if (liveSubEl) {
      liveSubEl.innerText = records.length > 0
        ? `Điểm TB thực tế: ${(records.reduce((s, r) => s + (r.score || 0), 0) / records.length).toFixed(1)} / 900`
        : 'Chưa có bài nộp — sẵn sàng thu thập Pilot / Thực nghiệm';
    }

    if (!container) return;

    if (this.spssMode === 'live') {
      if (records.length === 0) {
        container.innerHTML = `
          <div style="background:var(--bg-alt); border:1px dashed var(--green); border-radius:8px; padding:18px; line-height:1.6;">
            <div style="display:flex; align-items:center; gap:8px; color:var(--green); font-weight:700; font-size:0.9rem; margin-bottom:6px;">
              <span>🟢</span> CHẾ ĐỘ DỮ LIỆU THỰC TẾ TRUNG THỰC (N = 0 BẢN GHI)
            </div>
            <p style="font-size:0.83rem; color:var(--text-main); margin:0 0 8px 0;">
              Hiện chưa có học sinh nào bấm <strong>"Hoàn thành &amp; Nộp bài"</strong> trên thiết bị này. Theo đúng chuẩn liêm chính khoa học, hệ thống <strong>không hiển thị trộn lẫn số liệu giả lập</strong> ở chế độ thực tế.
            </p>
            <p style="font-size:0.8rem; color:var(--text-muted); margin:0;">
              💡 Ngay khi học sinh hoàn thành lượt chơi, bảng này sẽ tự động tính toán trực tiếp <strong>Mean ± SD</strong> của Điểm số, 4 thành tố <strong>Facione T1–T4</strong> và <strong>Thời gian thao tác thực nghiệm Canvas</strong> để xuất thẳng sang phần mềm SPSS 26.0. (Bạn có thể bấm tab <em>"🧪 Khung Mẫu Demo"</em> ở góc phải để xem bảng cấu trúc báo cáo mẫu khi thuyết trình đề cương).
            </p>
          </div>
        `;
        return;
      }

      const scores = records.map(r => r.score || 0);
      const t1s = records.map(r => (r.facione && r.facione.t1) || 0);
      const t2s = records.map(r => (r.facione && r.facione.t2) || 0);
      const t3s = records.map(r => (r.facione && r.facione.t3) || 0);
      const t4s = records.map(r => (r.facione && r.facione.t4) || 0);
      const labTimes = records.map(r => {
        const ans = r.studentAnswers || {};
        return Object.values(ans).reduce((sum, c) => sum + ((c && c.labVerification && c.labVerification.simDurationSec) || 0), 0);
      });

      const stScore = this.calcMeanSD(scores);
      const stScore10 = this.calcMeanSD(scores.map(x => (x / 900) * 10));
      const stT1 = this.calcMeanSD(t1s);
      const stT2 = this.calcMeanSD(t2s);
      const stT3 = this.calcMeanSD(t3s);
      const stT4 = this.calcMeanSD(t4s);
      const stTime = this.calcMeanSD(labTimes);

      container.innerHTML = `
        <div style="margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
          <span class="hud-badge" style="color:var(--green); border-color:var(--green);">
            🟢 SỐ LIỆU THỰC NGHIỆM THẬT ĐÃ THU THẬP (N = ${records.length} HỌC SINH)
          </span>
          <button class="btn" onclick="window.pedagogyAnalytics.exportCSVForSPSS()" style="font-size:0.75rem; padding:4px 10px; color:var(--green); border-color:var(--green);">
            📊 Tải File .CSV Chạy SPSS 26.0
          </button>
        </div>
        <div style="overflow-x:auto;">
          <table class="spss-table">
            <thead>
              <tr>
                <th>Biến số Đo lường Thực nghiệm</th>
                <th>Trung bình ± Độ lệch chuẩn (Mean ± SD)</th>
                <th>Min – Max</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Tổng điểm Phản biện (Thang 900)</strong></td>
                <td><strong style="color:var(--green)">${stScore.mean.toFixed(1)} ± ${stScore.sd.toFixed(1)} điểm</strong></td>
                <td>${Math.min(...scores)} – ${Math.max(...scores)}</td>
              </tr>
              <tr>
                <td><strong>Quy đổi Thang điểm 10.0</strong></td>
                <td><strong style="color:var(--cyan)">${stScore10.mean.toFixed(2)} ± ${stScore10.sd.toFixed(2)}</strong></td>
                <td>${((Math.min(...scores) / 900) * 10).toFixed(2)} – ${((Math.max(...scores) / 900) * 10).toFixed(2)}</td>
              </tr>
              <tr>
                <td><strong>T1 (Phân tích lập luận)</strong></td>
                <td>${stT1.mean.toFixed(1)}% ± ${stT1.sd.toFixed(1)}%</td>
                <td>${Math.min(...t1s)}% – ${Math.max(...t1s)}%</td>
              </tr>
              <tr>
                <td><strong>T2 (Đánh giá bằng chứng Canvas)</strong></td>
                <td>${stT2.mean.toFixed(1)}% ± ${stT2.sd.toFixed(1)}%</td>
                <td>${Math.min(...t2s)}% – ${Math.max(...t2s)}%</td>
              </tr>
              <tr>
                <td><strong>T3 (Bác bỏ ngụy biện Socratic)</strong></td>
                <td>${stT3.mean.toFixed(1)}% ± ${stT3.sd.toFixed(1)}%</td>
                <td>${Math.min(...t3s)}% – ${Math.max(...t3s)}%</td>
              </tr>
              <tr>
                <td><strong>T4 (Tự điều chỉnh nhận thức)</strong></td>
                <td>${stT4.mean.toFixed(1)}% ± ${stT4.sd.toFixed(1)}%</td>
                <td>${Math.min(...t4s)}% – ${Math.max(...t4s)}%</td>
              </tr>
              <tr>
                <td><strong>Thời gian thực nghiệm mô phỏng / HS</strong></td>
                <td>${stTime.mean.toFixed(1)}s ± ${stTime.sd.toFixed(1)}s</td>
                <td>${Math.min(...labTimes).toFixed(1)}s – ${Math.max(...labTimes).toFixed(1)}s</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    } else {
      // Chế độ Khung Mẫu Minh Họa Đề Cương (có cảnh báo minh bạch rõ ràng)
      container.innerHTML = `
        <div style="background:rgba(161, 98, 7, 0.10); border:1px solid var(--amber); border-radius:6px; padding:8px 12px; font-size:0.78rem; color:var(--amber); font-weight:600; margin-bottom:8px;">
          🧪 KHUNG MẪU MINH HỌA ĐỀ CƯƠNG (DEMO FRAMEWORK): Bảng dưới đây minh họa cấu trúc trình bày kết quả kiểm định SPSS 26.0 cho thiết kế nghiên cứu Pre-test / Post-test 2 tầng trên học sinh lớp 11.
        </div>
        <div style="overflow-x:auto;">
          <table class="spss-table">
            <thead>
              <tr>
                <th>Chỉ số Kiểm định SPSS 26.0 (Khung mẫu)</th>
                <th>Nhóm Thực nghiệm (Game Điện Trường)</th>
                <th>Nhóm Đối chứng (Truyền thống)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Thiết kế công cụ đo</strong></td>
                <td colspan="2">Đề chẩn đoán 2 tầng (12 câu Two-Tier Diagnostic Test — Chương Điện trường 11)</td>
              </tr>
              <tr>
                <td><strong>Quy mô mẫu dự kiến (N)</strong></td>
                <td>N₁ = 42 học sinh lớp 11</td>
                <td>N₂ = 42 học sinh lớp 11</td>
              </tr>
              <tr>
                <td><strong>Điểm Pre-test 2 tầng (Minh họa)</strong></td>
                <td>5.24 ± 0.88</td>
                <td>5.20 ± 0.85</td>
              </tr>
              <tr>
                <td><strong>Điểm Post-test 2 tầng (Minh họa)</strong></td>
                <td><strong style="color:var(--green)">8.42 ± 0.74 (Vượt ngộ nhận cao)</strong></td>
                <td>7.08 ± 0.82</td>
              </tr>
              <tr>
                <td><strong>Chỉ số kiểm định mục tiêu</strong></td>
                <td colspan="2">Paired &amp; Independent t-test (p &lt; 0.001) • Effect size Cohen's d &gt; 0.80 • Cronbach's α &gt; 0.80</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }
  }

  updateMetricsUI() {
    const f = window.investigationEngine.facione;
    const t1El = document.getElementById('metric_t1');
    const t2El = document.getElementById('metric_t2');
    const t3El = document.getElementById('metric_t3');
    const t4El = document.getElementById('metric_t4');

    if (t1El) t1El.innerText = `${f.t1}%`;
    if (t2El) t2El.innerText = `${f.t2}%`;
    if (t3El) t3El.innerText = `${f.t3}%`;
    if (t4El) t4El.innerText = `${f.t4}%`;
  }

  renderStudentLedger() {
    const container = document.getElementById('studentLedgerContainer');
    if (!container) return;

    const prof = window.investigationEngine.studentProfile;
    const answers = window.investigationEngine.studentAnswers || {};

    let totalAnswered = 0;
    let correctCount = 0;
    let rowsHtml = '';

    window.CASES_DATA.forEach((c, cIdx) => {
      const caseAns = answers[c.id];
      if (!caseAns) return;

      c.classifyItems.forEach(item => {
        const ans = caseAns[item.id];
        if (ans && ans.chosen) {
          totalAnswered++;
          if (ans.isCorrect) correctCount++;
          const typeLabels = { fact: 'SỰ THẬT', opinion: 'Ý KIẾN', hypothesis: 'GIẢ THUYẾT' };
          rowsHtml += `
            <tr>
              <td><strong>Vụ ${cIdx + 1} (B1)</strong></td>
              <td style="font-size:0.79rem;">"${ans.text}"</td>
              <td><strong>${typeLabels[ans.chosen] || ans.chosen}</strong></td>
              <td>${typeLabels[ans.target] || ans.target}</td>
              <td>${ans.isCorrect ? '<span style="color:var(--green)">✅ Đúng</span>' : '<span style="color:var(--crimson)">❌ Sai</span>'}</td>
            </tr>
          `;
        }
      });

      if (caseAns.poeAnswer) {
        const poe = caseAns.poeAnswer;
        const lv = caseAns.labVerification || {};
        rowsHtml += `
          <tr>
            <td><strong>Vụ ${cIdx + 1} (B3-POE)</strong></td>
            <td style="font-size:0.79rem;">Dự đoán POE + Thực nghiệm Canvas (${(lv.testedVars || []).length} biến, ${(lv.simDurationSec || 0).toFixed(1)}s)</td>
            <td>Tự tin: <strong>${poe.confidence}%</strong></td>
            <td>${lv.verified ? 'Đã kiểm chứng Canvas' : 'Chưa đủ thao tác'}</td>
            <td>${poe.isCorrect ? '<span style="color:var(--green)">✅ Đúng</span>' : '<span style="color:var(--amber)">🔄 Xung đột nhận thức</span>'}</td>
          </tr>
        `;
      }
    });

    const accuracyRate = totalAnswered > 0 ? ((correctCount / totalAnswered) * 100).toFixed(1) : '0.0';
    const records = this.getSavedRecords();

    let historyTableHtml = '';
    if (records.length > 0) {
      const historyRows = records.map((rec, idx) => {
        const p = rec.studentProfile || {};
        const f = rec.facione || {};
        const ans = rec.studentAnswers || {};
        const totalLabSec = Object.values(ans).reduce((s, c) => s + ((c && c.labVerification && c.labVerification.simDurationSec) || 0), 0);
        const totalVars = Object.values(ans).reduce((s, c) => s + ((c && c.labVerification && Array.isArray(c.labVerification.testedVars)) ? c.labVerification.testedVars.length : 0), 0);
        const dateStr = rec.completedAt ? new Date(rec.completedAt).toLocaleString('vi-VN') : '-';
        return `
          <tr>
            <td><strong>${idx + 1}</strong></td>
            <td><strong style="color:var(--cyan)">${p.name || '-'}</strong></td>
            <td>${p.className || '-'}</td>
            <td>${p.schoolName || '-'}</td>
            <td><strong style="color:var(--green)">${rec.score || 0} / 900</strong></td>
            <td>${rec.solvedCasesCount || 0}/6</td>
            <td style="font-size:0.74rem;">T1:${f.t1 || 0}% | T2:${f.t2 || 0}% | T3:${f.t3 || 0}% | T4:${f.t4 || 0}%</td>
            <td style="font-size:0.74rem;">${totalVars} biến • ${totalLabSec.toFixed(1)}s</td>
            <td style="font-size:0.74rem; color:var(--text-muted);">${dateStr}</td>
          </tr>
        `;
      }).join('');

      historyTableHtml = `
        <div style="background:var(--bg-card); padding:16px; border-radius:8px; border:1px solid var(--border-color); margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <h4 style="color:var(--green); font-size:0.92rem; margin:0;">
              📁 DANH SÁCH THÍ SINH ĐÃ HOÀN THÀNH (${records.length} BẢN GHI THỰC NGHIỆM)
            </h4>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button class="btn" onclick="window.pedagogyAnalytics.exportCSVForSPSS()" style="font-size:0.78rem; padding:5px 10px; border-color:var(--green); color:var(--green);">
                📊 Xuất CSV Chạy SPSS
              </button>
              <button class="btn btn-primary" onclick="window.pedagogyAnalytics.exportAllRecordsJSON()" style="font-size:0.78rem; padding:5px 10px;">
                📥 Xuất JSON Toàn Lớp
              </button>
              <button class="btn btn-danger" onclick="window.pedagogyAnalytics.clearHistoryRecords()" style="font-size:0.78rem; padding:5px 10px;">
                🗑️ Xóa Lịch Sử
              </button>
            </div>
          </div>
          <div style="max-height:220px; overflow-y:auto;">
            <table class="spss-table" style="font-size:0.78rem;">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Họ và Tên</th>
                  <th>Lớp</th>
                  <th>Trường</th>
                  <th>Điểm số</th>
                  <th>Vụ án</th>
                  <th>Rubric Facione T1–T4</th>
                  <th>Log Thực Nghiệm</th>
                  <th>Thời gian nộp</th>
                </tr>
              </thead>
              <tbody>${historyRows}</tbody>
            </table>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      ${historyTableHtml}
      <div style="background:var(--bg-card); padding:16px; border-radius:8px; border:1px solid var(--border-color);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <h4 style="color:var(--text-main); font-size:0.92rem; margin:0;">
            📋 SỔ CÁI HÀNH VI CHI TIẾT CỦA THÍ SINH ĐANG LÀM BÀI
          </h4>
          <div style="font-size:0.82rem; color:var(--text-muted);">
            Thí sinh: <strong style="color:var(--cyan)">${prof.name || 'Chưa đăng ký'}</strong> |
            Lớp: <strong>${prof.className || '-'}</strong> |
            Độ chính xác Bước 1: <strong style="color:var(--green)">${correctCount}/${totalAnswered} (${accuracyRate}%)</strong>
          </div>
        </div>
        <div style="max-height:200px; overflow-y:auto;">
          <table class="spss-table" style="font-size:0.78rem;">
            <thead>
              <tr>
                <th>Vụ / Bước</th>
                <th>Nội dung phát biểu / Hoạt động thực nghiệm</th>
                <th>Học sinh chọn</th>
                <th>Chuẩn đối chiếu</th>
                <th>Kết quả</th>
              </tr>
            </thead>
            <tbody>
              ${rowsHtml || '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Chưa có dữ liệu thao tác trong phiên hiện tại.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Hiển thị Ngân hàng 12 câu hỏi Trắc nghiệm Chẩn đoán 2 Tầng (Two-Tier Diagnostic Test - Chuẩn PER)
  renderTwoTierDiagnosticBank() {
    const container = document.getElementById('twoTierDiagnosticContainer');
    if (!container) return;

    const itemsHtml = TWO_TIER_DIAGNOSTIC_BANK.map(item => `
      <div style="background:var(--bg-alt); border:1px solid var(--border-color); border-radius:6px; padding:12px 14px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
          <strong style="color:var(--cyan); font-size:0.85rem;">Câu ${item.qNum}. [${item.caseRef}]</strong>
          <span class="hud-badge" style="color:var(--amber);">Bẫy ngộ nhận đo lường: ${item.misconception}</span>
        </div>
        <div style="font-size:0.83rem; color:var(--text-main); margin-bottom:6px;">
          <strong>• Tầng 1 (Hiện tượng / Định lượng):</strong> ${item.tier1}
          <div style="margin-top:3px; padding-left:12px; color:var(--text-muted); font-size:0.8rem;">
            ${item.tier1Options.join(' &nbsp;|&nbsp; ')}
          </div>
        </div>
        <div style="font-size:0.83rem; color:var(--text-main);">
          <strong>• Tầng 2 (Lý giải bản chất):</strong> ${item.tier2}
          <div style="margin-top:3px; padding-left:12px; color:var(--text-muted); font-size:0.8rem;">
            ${item.tier2Options.map(o => `<div>${o}</div>`).join('')}
          </div>
        </div>
        <div style="margin-top:6px; font-size:0.78rem; color:var(--green); font-weight:700;">
          ✅ Khóa đáp án kép chuẩn PER: Tầng 1 chọn [${item.tier1Correct}] VÀ Tầng 2 chọn [${item.tier2Correct}] (Đúng cả 2 tầng = 1 điểm; sai 1 trong 2 tầng = 0 điểm).
        </div>
      </div>
    `).join('');

    container.innerHTML = `
      <div style="background:var(--bg-card); border:1px solid var(--border-color); border-radius:var(--radius); padding:20px;">
        <details>
          <summary style="cursor:pointer; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; font-weight:700; font-size:0.96rem; color:var(--cyan);">
            <span>📝 BỘ ĐỀ KIỂM TRA CHẨN ĐOÁN 2 TẦNG (12 CÂU PRE-TEST &amp; POST-TEST ĐỒNG CẤU 6 VỤ ÁN ĐIỆN TRƯỜNG)</span>
            <span class="hud-badge" style="color:var(--green); border-color:var(--green);">Chuẩn PER Quốc Tế • Bấm để Mở / Thu gọn</span>
          </summary>
          <p style="font-size:0.83rem; color:var(--text-muted); margin:10px 0 12px 0; line-height:1.55;">
            Bộ công cụ đo lường đồng cấu 100% với 6 ngộ nhận cốt lõi trong 6 vụ án Chương Điện trường (Vật lý 11 – GDPT 2018). Quy tắc chấm điểm chuẩn Nghiên cứu Giáo dục Vật lý (PER): Học sinh chỉ được tính là vượt qua ngộ nhận khi chọn <strong>đúng đồng thời cả Tầng 1 (hiện tượng) và Tầng 2 (giải thích cơ chế)</strong>.
          </p>
          <div style="margin-bottom:12px;">
            <button class="btn btn-primary" onclick="window.pedagogyAnalytics.exportTwoTierTestMarkdown()" style="font-size:0.8rem; padding:6px 14px;">
              📥 Tải Bộ Đề Pre-test / Post-test 2 Tầng (.MD / Word)
            </button>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px; max-height:460px; overflow-y:auto; padding-right:4px;">
            ${itemsHtml}
          </div>
        </details>
      </div>
    `;
  }

  exportTwoTierTestMarkdown() {
    let md = '# ĐỀ KIỂM TRA CHẨN ĐOÁN TƯ DUY PHẢN BIỆN 2 TẦNG (PRE-TEST / POST-TEST)\n';
    md += '## Chủ đề: Chương Điện Trường — Vật lý 11 (Chương trình GDPT 2018)\n';
    md += '> **Quy tắc chấm điểm chuẩn PER:** Mỗi câu gồm 2 tầng. Học sinh chỉ được tính **1.0 điểm** khi trả lời đúng **CẢ Tầng 1 và Tầng 2** (chọn đúng Tầng 1 nhưng giải thích sai ở Tầng 2 vẫn tính 0 điểm).\n\n';

    TWO_TIER_DIAGNOSTIC_BANK.forEach(q => {
      md += `### Câu ${q.qNum} (${q.caseRef})\n`;
      md += `**Tầng 1:** ${q.tier1}\n`;
      q.tier1Options.forEach(o => { md += `- ${o}\n`; });
      md += `\n**Tầng 2:** ${q.tier2}\n`;
      q.tier2Options.forEach(o => { md += `- ${o}\n`; });
      md += `\n> *Đáp án chuẩn 2 tầng:* **${q.tier1Correct} - ${q.tier2Correct}** *(Ngộ nhận kiểm tra: ${q.misconception})*\n\n---\n\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'De_Kiem_Tra_Chan_Doan_2_Tang_Dien_Truong_VatLy11.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  exportCSVForSPSS() {
    const records = this.getSavedRecords();
    const headers = [
      'RecordID', 'CompletedAt', 'StudentName', 'ClassName', 'SchoolName',
      'TotalScore_900', 'Score_Scale10', 'SolvedCases',
      'T1_Analysis', 'T2_Evaluation', 'T3_Inference', 'T4_SelfReg',
      'TotalLabTimeSec', 'TotalVarsTested',
      'C1_POE_Correct', 'C2_POE_Correct', 'C3_POE_Correct',
      'C4_POE_Correct', 'C5_POE_Correct', 'C6_POE_Correct'
    ];

    const esc = (v) => `"${String(v !== undefined && v !== null ? v : '').replace(/"/g, '""')}"`;
    const rows = [headers.join(',')];

    const sourceList = records.length > 0 ? records : (
      window.investigationEngine && window.investigationEngine.hasValidProfile() ? [{
        id: 'active_session',
        completedAt: new Date().toISOString(),
        studentProfile: window.investigationEngine.studentProfile,
        score: window.investigationEngine.score,
        solvedCasesCount: window.investigationEngine.solvedCases.size,
        facione: window.investigationEngine.facione,
        studentAnswers: window.investigationEngine.studentAnswers
      }] : []
    );

    sourceList.forEach(rec => {
      const p = rec.studentProfile || {};
      const f = rec.facione || {};
      const ans = rec.studentAnswers || {};
      const totalLabSec = Object.values(ans).reduce((s, c) => s + ((c && c.labVerification && c.labVerification.simDurationSec) || 0), 0);
      const totalVars = Object.values(ans).reduce((s, c) => s + ((c && c.labVerification && Array.isArray(c.labVerification.testedVars)) ? c.labVerification.testedVars.length : 0), 0);
      const poeFlag = (cid) => (ans[cid] && ans[cid].poeAnswer ? (ans[cid].poeAnswer.isCorrect ? 1 : 0) : '');

      rows.push([
        esc(rec.id),
        esc(rec.completedAt),
        esc(p.name),
        esc(p.className),
        esc(p.schoolName),
        rec.score || 0,
        (((rec.score || 0) / 900) * 10).toFixed(2),
        rec.solvedCasesCount || 0,
        f.t1 || 0,
        f.t2 || 0,
        f.t3 || 0,
        f.t4 || 0,
        totalLabSec.toFixed(1),
        totalVars,
        poeFlag('case1'), poeFlag('case2'), poeFlag('case3'),
        poeFlag('case4'), poeFlag('case5'), poeFlag('case6')
      ].join(','));
    });

    const csvContent = '\uFEFF' + rows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SPSS_DienTruong_VatLy11_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  exportDataJSON() {
    const records = this.getSavedRecords();
    const exportData = {
      curriculum: 'Chương Điện Trường - Vật lý 11 (GDPT 2018)',
      studentProfile: window.investigationEngine.studentProfile,
      facioneMetrics: window.investigationEngine.facione,
      score: window.investigationEngine.score,
      answers: window.investigationEngine.studentAnswers,
      completedRecords: records,
      exportedAt: new Date().toISOString()
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `physics11_dientruong_${(exportData.studentProfile.name || 'student').replace(/\s+/g, '_')}.json`);
    dlAnchor.click();
    dlAnchor.remove();
  }

  exportAllRecordsJSON() {
    const records = this.getSavedRecords();
    const exportData = {
      description: 'Dữ liệu thực nghiệm NCKH Sư phạm Tư duy Phản biện — Chương Điện Trường Vật lý 11 (GDPT 2018)',
      totalRecords: records.length,
      exportedAt: new Date().toISOString(),
      records
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `NCKH_DienTruong11_AllStudents_${new Date().toISOString().slice(0, 10)}.json`);
    dlAnchor.click();
    dlAnchor.remove();
  }

  clearHistoryRecords() {
    if (confirm('Bạn có chắc chắn muốn xóa toàn bộ lịch sử các bản ghi bài thi đã lưu trên máy này không?')) {
      try {
        const key = (window.PHYSICS_STORAGE_KEYS && window.PHYSICS_STORAGE_KEYS.RECORDS) || 'physics_e11_student_records';
        localStorage.removeItem(key);
      } catch (e) {}
      this.renderSpssStatsPanel();
      this.renderStudentLedger();
      if (window.showToast) window.showToast('🗑️ Đã xóa lịch sử bản ghi trên thiết bị.');
    }
  }

  renderRadar() {
    this.canvas = document.getElementById('radarCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    const ctx = this.ctx;

    const width = this.canvas.width;
    const height = this.canvas.height;
    const cx = width / 2;
    const cy = height / 2;
    const radius = 90;

    ctx.clearRect(0, 0, width, height);
    const p = this.palette();

    const labels = [
      'T1: Phân tích lập luận',
      'T2: Bằng chứng thực nghiệm',
      'T3: Bác bỏ ngụy biện',
      'T4: Tự điều chỉnh'
    ];

    const f = window.investigationEngine.facione;
    const values = [f.t1 / 100, f.t2 / 100, f.t3 / 100, f.t4 / 100];
    const numAxes = 4;

    ctx.strokeStyle = p.ring;
    ctx.lineWidth = 1;
    for (let r = 0.25; r <= 1.0; r += 0.25) {
      ctx.beginPath();
      for (let i = 0; i < numAxes; i++) {
        const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
        const x = cx + radius * r * Math.cos(angle);
        const y = cy + radius * r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }

    ctx.strokeStyle = p.axis;
    for (let i = 0; i < numAxes; i++) {
      const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.stroke();

      ctx.font = 'bold 10px "Inter", sans-serif';
      ctx.fillStyle = p.label;
      const labelX = cx + (radius + 26) * Math.cos(angle);
      const labelY = cy + (radius + 16) * Math.sin(angle);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(labels[i], labelX, labelY);
    }

    ctx.beginPath();
    for (let i = 0; i < numAxes; i++) {
      const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
      const rVal = Math.max(0.05, radius * values[i]);
      const x = cx + rVal * Math.cos(angle);
      const y = cy + rVal * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = p.fill;
    ctx.fill();
    ctx.strokeStyle = p.stroke;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    for (let i = 0; i < numAxes; i++) {
      const angle = (i * 2 * Math.PI) / numAxes - Math.PI / 2;
      const rVal = Math.max(0.05, radius * values[i]);
      const x = cx + rVal * Math.cos(angle);
      const y = cy + rVal * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = p.point;
      ctx.fill();
      ctx.strokeStyle = p.pointStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  printReport() {
    window.print();
  }
}

window.pedagogyAnalytics = new PedagogyAnalytics();
