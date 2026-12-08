/* ==========================================================================
   PHYSICS DETECTIVE - Case Data & Socratic Dialogues (Grade 11 Electric Field)
   6 Practical Electrostatics & Electric Field Cases (Vật lý 11 - GDPT 2018)
   Compatible across all 3 textbooks: Kết nối tri thức, Chân trời sáng tạo, Cánh diều
   ========================================================================== */

window.CASES_DATA = [
  // =========================================================================
  // VỤ ÁN 1: ĐỊNH LUẬT COULOMB & ĐIỆN MÔI (PHUN SƠN TĨNH ĐIỆN)
  // =========================================================================
  {
    id: 'case1',
    numericId: 1,
    title: 'VỤ ÁN 1: CUỘC CHIẾN “KẺ MẠNH THẮNG THẾ”',
    subtitle: 'Định luật Coulomb, Tương tác đôi & Hằng số điện môi ε',
    curriculum: 'Vật lý 11 (GDPT 2018) - Định luật Coulomb',
    badge: 'TƯƠNG TÁC TĨNH ĐIỆN',
    simModule: 'case1',
    description: 'Trong dây chuyền buồng phun sơn tĩnh điện ô tô công nghiệp, các hạt sơn mịn tích điện âm (q₂ = −1 μC) lao vút tới bám chặt vào bề mặt khung kim loại tích điện dương lớn gấp 10 lần (q₁ = +10 μC). Tiến sĩ Sophos tuyên bố: vật mang điện tích lớn hơn đã tạo lực kéo áp đảo bên nhỏ hơn, và nếu nhúng vào nước cất tinh khiết thì lực hút sẽ tăng vọt!',
    labRequirementText: 'Hãy kéo thay đổi điện tích q₁, q₂, kéo trực tiếp quả cầu A/B trên Canvas hoặc đổi môi trường sang Nước cất tinh khiết (ε = 81) để kiểm chứng tỷ số F₁₂/F₂₁!',

    // Bước 1: Phân loại Sự thật - Ý kiến - Giả thuyết (T1)
    classifyItems: [
      {
        id: 'c1_1',
        text: 'Hạt A có điện tích q₁ = +10 μC, hạt B có điện tích q₂ = −1 μC đặt cách nhau r = 10 cm trong chân không.',
        type: 'fact',
        explanation: 'Đây là thông số định lượng đo đạc khách quan của hệ hai điện tích điểm, là SỰ THẬT.'
      },
      {
        id: 'c1_2',
        text: 'Trong tự nhiên, bên nào mang điện tích lớn hơn thì chắc chắn áp đảo và kéo bên kia bằng lực mạnh hơn.',
        type: 'opinion',
        explanation: 'Đây là suy diễn cảm tính áp đặt tâm lý "kẻ mạnh hiếp kẻ yếu" vào vật lý, trái với Định luật III Newton, là Ý KIẾN.'
      },
      {
        id: 'c1_3',
        text: 'Độ lớn lực hút của A lên B luôn bằng độ lớn lực hút của B lên A, và giảm đi ε lần khi đặt trong chất điện môi đồng chất.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC có thể kiểm chứng trực tiếp bằng cảm biến lực tĩnh điện và thí nghiệm đổi điện môi.'
      }
    ],

    // Bước 2: Bẫy ngụy biện của Dr. Sophos (Bút Dạ Quang - 2 cụm từ bẫy chuẩn DOCX)
    sophosStatement: 'Điện tích q₁ = +10 μC lớn gấp 10 lần q₂ = −1 μC, nên lực mà q₁ hút q₂ chắc chắn mạnh gấp 10 lần lực q₂ hút q₁! Hơn nữa, nếu nhúng cả hai vào nước tinh khiết thì lực tương tác sẽ tăng vọt vì nước là chất dẫn điện!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Điện tích q₁ = +10 μC có độ lớn gấp 10 lần điện tích q₂ = −1 μC,',
        isFallacy: false,
        hint: 'Đây là dữ kiện so sánh độ lớn |q₁| = 10|q₂| hoàn toàn đúng, chưa phải chỗ suy luận ngụy biện.'
      },
      {
        id: 's2',
        text: 'nên lực mà q₁ hút q₂ chắc chắn mạnh gấp 10 lần lực q₂ hút q₁!',
        isFallacy: true,
        hint: 'Chính xác! Bẫy trực giác "điện tích lớn lực mạnh" — vi phạm Định luật Coulomb và Định luật III Newton (|F₁₂| = |F₂₁|).'
      },
      {
        id: 's3',
        text: 'Hơn nữa, khi thay đổi môi trường bao quanh hệ hai điện tích,',
        isFallacy: false,
        hint: 'Đây chỉ là mệnh đề chuyển ý nêu điều kiện thí nghiệm.'
      },
      {
        id: 's4',
        text: 'nếu nhúng cả hai vào nước tinh khiết thì lực tương tác sẽ tăng vọt vì nước là chất dẫn điện!',
        isFallacy: true,
        hint: 'Chính xác! Đánh tráo nước sinh hoạt (chứa ion tạp chất dẫn điện) với Nước cất tinh khiết (chất điện môi phân cực có ε = 81 làm GIẢM lực 81 lần).'
      }
    ],
    fallacyType: 'NGỤY BIỆN TRỰC GIÁC "VẬT LỚN LỰC MẠNH" & ĐÁNH TRÁO BẢN CHẤT ĐIỆN MÔI',
    fallacyExplanation: 'Lực Coulomb phụ thuộc vào tích số chung |q₁·q₂| nên hai điện tích luôn tác dụng lên nhau cặp lực trực đối có độ lớn bằng nhau tuyệt đối (F₁₂ = F₂₁). Đồng thời, nước cất tinh khiết không có ion tự do mà là chất điện môi có ε = 81, các phân tử lưỡng cực H₂O xoay chiều làm suy yếu lực tĩnh điện 81 lần.',

    // Bước 3: POE (Dự đoán - Quan sát 60 FPS - Giải thích)
    poeQuestion: 'Khi q₁ = +10 μC tương tác với q₂ = −1 μC ở cách nhau r = 10 cm, nếu nhúng toàn bộ hệ từ chân không (ε = 1) vào nước cất tinh khiết (ε = 81) thì cặp lực F₁₂ và F₂₁ biến đổi thế nào?',
    poeOptions: [
      {
        id: 'opt1',
        text: 'Lực F₁₂ luôn lớn gấp 10 lần F₂₁, và cả hai đều tăng mạnh khi nhúng vào nước tinh khiết.',
        correct: false,
        explanation: 'Sập cả hai bẫy của Dr. Sophos! Độ lớn lực tương tác luôn đối xứng F₁₂ = F₂₁, và điện môi nước tinh khiết (ε = 81) phân cực làm giảm lực đi 81 lần chứ không tăng.'
      },
      {
        id: 'opt2',
        text: 'Hai lực luôn bằng nhau tuyệt đối (F₁₂ = F₂₁ = 9.00 N trong chân không) và cùng giảm đi 81 lần (còn ≈ 0.11 N) trong nước tinh khiết.',
        correct: true,
        explanation: 'Chính xác tuyệt đối! Theo F = k|q₁q₂|/(ε·r²), tại r = 0.1 m trong chân không: F₁₂ = F₂₁ = 9 N. Trong nước tinh khiết (ε = 81), các lưỡng cực H₂O làm suy yếu trường khiến F₁₂ = F₂₁ = 9/81 ≈ 0.111 N.'
      },
      {
        id: 'opt3',
        text: 'Hai lực bằng nhau trong chân không, nhưng khi vào nước tinh khiết thì q₁ lớn hơn nên F₁₂ giảm ít hơn F₂₁.',
        correct: false,
        explanation: 'Ngộ nhận bất đối xứng: Hằng số điện môi ε nằm ở mẫu số chung của công thức Coulomb, do đó cả F₁₂ và F₂₁ đều giảm đúng 81 lần và luôn bằng nhau.'
      }
    ],

    // Bước 4: Đối chất Socratic (2 vòng)
    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Nếu q₁ và q₂ hút nhau với lực bằng nhau, vậy tại sao trong thực tế buồng phun sơn, hạt sơn nhẹ (q₂) lại lao vút về phía khung xe (q₁) chứ khung xe không bay về phía hạt sơn?',
          socratesHint: {
            t1: 'Hãy tách bạch giữa ĐỘ LỚN LỰC TÁC DỤNG (F) và GIA TỐC CHUYỂN ĐỘNG (a) của từng vật.',
            t2: 'So sánh khối lượng quán tính m₂ của hạt bụi sơn (vài microgam) với khối lượng m₁ của khung thép ô tô (hàng trăm kilôgam).',
            t3: 'Lực F₁₂ = F₂₁ = k|q₁q₂|/(εr²) bằng nhau, nhưng theo Định luật II Newton a = F/m: vì m₂ siêu nhỏ nên gia tốc a₂ của hạt sơn cực lớn!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Lực tương tác F₁₂ = F₂₁ = k|q₁q₂|/(εr²) là hoàn toàn bằng nhau theo Định luật III Newton! Hạt sơn bay vút đi là do khối lượng (quán tính) của nó siêu nhỏ nên thu gia tốc a = F/m rất lớn, còn khung xe gắn cố định và có khối lượng lớn!',
              damage: 50,
              correct: true,
              feedback: 'Phản biện đanh thép! Phân biệt rành mạch giữa Lực tương tác tĩnh điện và Gia tốc quán tính a = F/m.'
            },
            {
              id: 'r2',
              text: 'Vì điện tích q₁ lớn hơn nên tạo ra vùng lực kéo áp đảo cuốn hạt sơn bay vào, còn nước tinh khiết dẫn điện giúp truyền lực nhanh hơn.',
              damage: 0,
              correct: false,
              feedback: 'Mắc bẫy trực giác! Điện tích lớn không làm F₁₂ khác F₂₁; sự khác biệt chuyển động là do khối lượng m₂ ≪ m₁.'
            }
          ]
        },
        {
          sophosAttack: 'Còn chuyện nước thì sao? Ai cũng biết tay ướt chạm vào điện là bị giật! Sao ngươi dám cãi rằng nước tinh khiết làm lực tương tác tĩnh điện yếu đi 81 lần?',
          socratesHint: {
            t1: 'Nước máy / mồ hôi tay ngoài đời khác Nước cất tinh khiết (H₂O nguyên chất) ở thành phần nào?',
            t2: 'Quan sát các hạt lưỡng cực xanh-đỏ xoay chiều trên Canvas khi bạn chọn môi trường Nước tinh khiết (ε = 81).',
            t3: 'Nước sinh hoạt dẫn điện vì chứa muối khoáng phân li thành ion tự do; còn Nước cất tinh khiết là chất ĐIỆN MÔI phân cực có ε = 81, tạo điện trường phụ ngược chiều làm giảm lực Coulomb 81 lần!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Ông đã đánh tráo nước máy (có ion tạp chất dẫn điện) với Nước cất tinh khiết! Nước tinh khiết là chất điện môi có hằng số ε = 81; các phân tử H₂O lưỡng cực định hướng ngược trường ngoài làm lực F = F₀/ε giảm đi 81 lần!',
              damage: 50,
              correct: true,
              feedback: 'Chính xác tuyệt đối! Tiến sĩ Sophos hoàn toàn câm nín trước sự phân biệt chuẩn xác giữa chất dẫn điện ion và chất điện môi phân cực!'
            },
            {
              id: 'r4',
              text: 'Vì nước có lực cản chất lỏng nhớt giống như lực ma sát nên cản không cho lực điện truyền từ A sang B.',
              damage: 0,
              correct: false,
              feedback: 'Nhầm lẫn cơ học với điện từ học! Lực tĩnh điện suy giảm ngay cả khi hai quả cầu đứng yên là do sự phân cực điện môi ε = 81, không phải do lực cản nhớt.'
            }
          ]
        }
      ]
    },

    // Bước 5: Phán quyết & Tự điều chỉnh nhận thức (T4)
    selfRegulationPrompt: {
      question: 'Sau khi hoàn thành Vụ án 1, nếu tăng điện tích q₁ lên gấp 4 lần và giữ nguyên q₂, tỷ số độ lớn lực |F₁₂| / |F₂₁| sẽ bằng bao nhiêu?',
      options: [
        { id: 'sr1', text: 'Bằng 4 (vì q₁ tăng 4 lần nên kéo mạnh gấp 4).', correct: false },
        { id: 'sr2', text: 'Vẫn luôn bằng 1.00 (cả F₁₂ và F₂₁ đều cùng tăng gấp 4 lần).', correct: true }
      ],
      takeaway: 'Dù độ lớn hai điện tích chênh lệch bao nhiêu lần, lực Coulomb luôn là lực tương tác đôi đối xứng: |F₁₂| = |F₂₁|.'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: BẤT BIẾN TƯƠNG TÁC ĐÔI COULOMB & VAI TRÒ ĐIỆN MÔI',
        result: 'perfect',
        summary: 'Lực tĩnh điện Coulomb luôn là cặp lực trực đối có độ lớn bằng nhau (F₁₂ = F₂₁ = k|q₁q₂|/(ε·r²)), phụ thuộc vào tích |q₁q₂| và tỷ lệ nghịch với hằng số điện môi ε. Môi trường điện môi có ε càng lớn, sự phân cực càng làm lực tĩnh điện suy yếu mạnh.'
      }
    ]
  },

  // =========================================================================
  // VỤ ÁN 2: BÓNG MA ĐIỆN TRƯỜNG (BẢN CHẤT CƯỜNG ĐỘ ĐIỆN TRƯỜNG E = F/q)
  // =========================================================================
  {
    id: 'case2',
    numericId: 2,
    title: 'VỤ ÁN 2: BÓNG MA ĐIỆN TRƯỜNG',
    subtitle: 'Khái niệm Điện trường & Bản chất vật lý của công thức định nghĩa E = F/q',
    curriculum: 'Vật lý 11 (GDPT 2018) - Cường độ điện trường',
    badge: 'ĐỊNH NGHĨA TRƯỜNG',
    simModule: 'case2',
    description: 'Tại trạm cảm biến đo cường độ điện trường khí quyển sân bay (dùng cảnh báo sớm dông sét), kỹ thuật viên đặt điện tích thử q vào điểm M để đo E. Tiến sĩ Sophos nhìn công thức E = F/q liền cười nhạo: "Vì q nằm ở mẫu số nên tăng q gấp đôi thì E giảm một nửa, còn rút bỏ q ra khỏi trạm thì điện trường tại M biến mất về 0!"',
    labRequirementText: 'Hãy kéo thanh trượt thay đổi Điện tích thử q hoặc bấm nút [🧲 Rút Bỏ q Khỏi Trường] trên Phòng thí nghiệm để xem Cường độ E tại M có thay đổi hay biến mất không!',

    classifyItems: [
      {
        id: 'c2_1',
        text: 'Đặt điện tích thử q = +2.0 nC tại điểm M cách điện tích nguồn Q một khoảng r = 3.0 m, cảm biến ghi nhận lực điện F = 4.0 μN.',
        type: 'fact',
        explanation: 'Đây là số liệu đo đạc trực tiếp từ thiết bị cảm biến tại điểm khảo sát M, là SỰ THẬT.'
      },
      {
        id: 'c2_2',
        text: 'Công thức có q nằm dưới mẫu số, nên q càng lớn thì cường độ điện trường E càng nhỏ là điều hiển nhiên về mặt toán học.',
        type: 'opinion',
        explanation: 'Đây là nhận định suy diễn toán học hình thức tách rời bản chất vật lý (quên mất F cũng tỷ lệ thuận với q), là Ý KIẾN SAI LẦM.'
      },
      {
        id: 'c2_3',
        text: 'Cường độ điện trường E tại điểm M là thuộc tính khách quan của riêng nguồn Q, hoàn toàn không phụ thuộc vào độ lớn hay sự có mặt của điện tích thử q.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC cốt lõi về tính khách quan của trường điện từ cần kiểm chứng thực nghiệm.'
      }
    ],

    sophosStatement: 'Sách giáo khoa ghi rõ E = F/q! Vì q nằm dưới mẫu số nên nếu tôi thay điện tích thử q lớn gấp đôi, cường độ điện trường E tại điểm M sẽ giảm đi một nửa. Thậm chí, nếu rút bỏ hẳn q đi thì điện trường tại M lập tức biến mất (E = 0)!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Sách giáo khoa ghi rõ công thức định nghĩa E = F/q với q đặt ở mẫu số!',
        isFallacy: false,
        hint: 'Công thức định nghĩa E = F/q trong SGK là hoàn toàn đúng, chưa phải mệnh đề ngụy biện.'
      },
      {
        id: 's2',
        text: 'Vì q nằm dưới mẫu số nên nếu tôi thay điện tích thử q lớn gấp đôi, cường độ điện trường E tại điểm M sẽ giảm đi một nửa.',
        isFallacy: true,
        hint: 'Chính xác! Ngụy biện toán học hình thức: coi tử số F là hằng số cố định khi tăng mẫu số q (thực tế F tăng gấp đôi theo q nên F/q không đổi!).'
      },
      {
        id: 's3',
        text: 'Thậm chí, xét khi không đặt đầu dò cảm biến tại vị trí khảo sát:',
        isFallacy: false,
        hint: 'Đây chỉ là câu dẫn nêu tình huống rút đầu dò.'
      },
      {
        id: 's4',
        text: 'nếu rút bỏ hẳn q đi thì điện trường tại M lập tức biến mất (E = 0)!',
        isFallacy: true,
        hint: 'Chính xác! Phủ nhận tính tồn tại vật chất khách quan của điện trường xung quanh điện tích nguồn Q.'
      }
    ],
    fallacyType: 'NGỤY BIỆN TOÁN HỌC THUẦN TÚY TÁCH RỜI BẢN CHẤT VẬT LÝ',
    fallacyExplanation: 'Công thức E = F/q là công thức ĐỊNH NGHĨA dùng thương số F/q để đo trường, tương tự ρ = m/V của khối lượng riêng. Khi q tăng n lần thì lực điện F = |q|E cũng tăng n lần, khiến tỷ số E = F/q = k|Q|/(εr²) giữ nguyên không đổi và tồn tại khách quan quanh nguồn Q dù rút bỏ q.',

    poeQuestion: 'Tại điểm M đang có E = 2.00 kV/m (với q = +2 nC chịu lực F = 4 μN). Nếu tăng điện tích thử lên q\' = +6 nC (gấp 3 lần), rồi sau đó rút bỏ hẳn q ra khỏi trường thì số đo E tại M lần lượt là bao nhiêu?',
    poeOptions: [
      {
        id: 'opt1',
        text: 'Khi q tăng gấp 3 thì E giảm còn 0.67 kV/m; khi rút bỏ q thì E = 0 kV/m.',
        correct: false,
        explanation: 'Mắc bẫy toán học hình thức! Lực F không đứng yên ở 4 μN mà tăng gấp 3 lên 12 μN, nên E = 12/6 = 2.00 kV/m không hề giảm.'
      },
      {
        id: 'opt2',
        text: 'Khi q tăng gấp 3 thì lực F tăng lên 12.0 μN nhưng E vẫn giữ nguyên 2.00 kV/m; khi rút bỏ q thì F = 0 nhưng điện trường tại M vẫn tồn tại E = 2.00 kV/m.',
        correct: true,
        explanation: 'Chuẩn xác 100%! Điện tích thử q chỉ là công cụ thăm dò trường. Cường độ điện trường E = k|Q|/(εr²) chỉ phụ thuộc vào nguồn Q, khoảng cách r và điện môi ε.'
      },
      {
        id: 'opt3',
        text: 'Khi q tăng gấp 3 thì E tăng gấp 3 lên 6.00 kV/m vì lực điện mạnh gấp 3.',
        correct: false,
        explanation: 'Nhầm lẫn giữa Lực điện F (phụ thuộc cả Q và q) với Cường độ điện trường E (chỉ đặc trưng riêng cho nguồn Q tại điểm M).'
      }
    ],

    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Nếu E hoàn toàn không phụ thuộc vào điện tích thử q, vậy tại sao các nhà vật lý lại viết công thức E = F/q có chữ q chình ình ở mẫu số thay vì bỏ luôn q đi?',
          socratesHint: {
            t1: 'Làm thế nào mắt thường phát hiện được điện trường vô hình tại một điểm M bất kỳ nếu chưa biết trước nguồn Q ở đâu?',
            t2: 'Hãy liên tưởng: muốn biết gia tốc trọng trường g tại một nơi, ta treo vật khối lượng m vào lực kế đo trọng lượng P rồi lấy g = P/m.',
            t3: 'q chỉ đóng vai trò "vật thử thăm dò". Vì F = k|Qq|/(εr²) tỷ lệ thuận bậc nhất với q, phép chia F/q triệt tiêu hoàn toàn q để lộ ra đặc trưng riêng E = k|Q|/(εr²) của nguồn!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Điện tích thử q đóng vai trò là "đầu dò đo lường" để nhận biết trường vô hình! Khi q tăng n lần thì lực F = k|Qq|/(εr²) cũng tăng đúng n lần, nên phép chia E = F/q triệt tiêu hoàn toàn q, cho ra hằng số đặc trưng riêng của nguồn tại M!',
              damage: 50,
              correct: true,
              feedback: 'Xuất sắc! Giải thích thấu đáo ý nghĩa vật lý của đại lượng định nghĩa bằng thương số (tương tự g = P/m hay R = U/I).'
            },
            {
              id: 'r2',
              text: 'Vì E tỷ lệ nghịch với q khi F không đổi, và khi q = 0 thì phép chia không xác định nên các nhà vật lý quy ước tạm E = 0.',
              damage: 0,
              correct: false,
              feedback: 'Sập bẫy Dr. Sophos! Tại một điểm cố định trong trường của Q, không thể giữ F không đổi khi thay đổi q.'
            }
          ]
        },
        {
          sophosAttack: 'Thế khi ngươi rút bỏ q ra ngoài, cảm biến lực báo F = 0! Không có một chút lực nào ở M thì lấy căn cứ đâu khẳng định điện trường E = 2.00 kV/m vẫn đang tồn tại ở đó?',
          socratesHint: {
            t1: 'Khi không có ai bật radio trong phòng, sóng vô tuyến phát ra từ đài phát thanh có biến mất khỏi căn phòng không?',
            t2: 'Điện trường là một dạng VẬT CHẤT tồn tại khách quan bao quanh điện tích nguồn Q.',
            t3: 'Bằng chứng thực nghiệm: Bất cứ lúc nào đặt lại một hạt thử q bất kỳ vào đúng điểm M, lập tức nó chịu lực F = q·E ngay tức khắc với cùng tỷ số E = 2.00 kV/m!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Điện trường là dạng vật chất tồn tại khách quan bao quanh nguồn Q, không cần q mới sinh ra! Bằng chứng là lưới trường của Q vẫn duy trì và bất cứ khi nào đưa hạt thử q bất kỳ trở lại M, lực F = qE lập tức xuất hiện đúng tỷ lệ 2.00 kV/m!',
              damage: 50,
              correct: true,
              feedback: 'Đòn chốt hạ hoàn hảo! Bản chất vật chất khách quan của trường điện từ đã đánh bại hoàn toàn ngụy biện duy cảm của Sophos!'
            },
            {
              id: 'r4',
              text: 'Khi rút q ra thì điện trường tạm thời tắt đi để tiết kiệm năng lượng, khi nào đưa q lại gần thì Q mới phát trường trở lại.',
              damage: 0,
              correct: false,
              feedback: 'Ngộ nhận nghiêm trọng: Điện trường tĩnh luôn tồn tại thường trực xung quanh điện tích nguồn Q.'
            }
          ]
        }
      ]
    },

    selfRegulationPrompt: {
      question: 'Muốn làm cường độ điện trường E tại điểm M giảm đi 4 lần (trong cùng môi trường), ta phải thay đổi biến số nào sau đây?',
      options: [
        { id: 'sr1', text: 'Tăng điện tích thử q đặt tại M lên gấp 4 lần.', correct: false },
        { id: 'sr2', text: 'Tăng khoảng cách r từ nguồn Q đến điểm M lên gấp 2 lần (hoặc giảm độ lớn nguồn |Q| đi 4 lần).', correct: true }
      ],
      takeaway: 'Chỉ có nguồn Q, khoảng cách r và điện môi ε mới quyết định E = k|Q|/(εr²); điện tích thử q không bao giờ làm thay đổi E của trường gốc.'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: TÍNH KHÁCH QUAN CỦA CƯỜNG ĐỘ ĐIỆN TRƯỜNG E',
        result: 'perfect',
        summary: 'Cường độ điện trường E = F/q đặc trưng cho điện trường tại một điểm về phương diện tác dụng lực. Điện trường tồn tại khách quan quanh điện tích nguồn Q: độ lớn E = k|Q|/(ε·r²) chỉ phụ thuộc vào Q, r, ε và hoàn toàn độc lập với điện tích thử q.'
      }
    ]
  },

  // =========================================================================
  // VỤ ÁN 3: ĐIỂM MÙ AN TOÀN (NGUYÊN LÝ CHỒNG CHẤT ĐIỆN TRƯỜNG)
  // =========================================================================
  {
    id: 'case3',
    numericId: 3,
    title: 'VỤ ÁN 3: ĐIỂM MÙ AN TOÀN',
    subtitle: 'Nguyên lý chồng chất điện trường & Phép cộng Vectơ E = E₁ + E₂',
    curriculum: 'Vật lý 11 (GDPT 2018) - Tổng hợp cường độ điện trường',
    badge: 'CHỒNG CHẤT VECTƠ',
    simModule: 'case3',
    description: 'Một kỹ sư y sinh cần đặt vi mạch cảm biến siêu nhạy vào vùng không bị nhiễu điện trường (E = 0) giữa hai điện cực điểm A (+Q) và B (−Q) cách nhau 20 cm. Tiến sĩ Sophos chỉ ngay vào trung điểm M chính giữa A và B: "Một bên +Q, một bên −Q đối xứng hoàn hảo thì cộng lại bằng 0, đặt ở chính giữa chắc chắn E_M = 0 an toàn tuyệt đối!"',
    labRequirementText: 'Hãy chạm kéo đầu dò cảm biến M trên màn hình 2D vào Trung điểm O (hoặc bấm [🎯 Đưa M Về Trung Điểm AB]) và thử chuyển đổi giữa cặp Trái dấu (+Q/−Q) với Cùng dấu (+Q/+Q)!',

    classifyItems: [
      {
        id: 'c3_1',
        text: 'Hai điện cực điểm đặt cố định tại A (+Q) và B (−Q) cách nhau 20 cm, điểm M là trung điểm nằm cách đều A và B một khoảng 10 cm.',
        type: 'fact',
        explanation: 'Cấu hình hình học và giá trị điện tích tại hai cực A, B là dữ kiện thiết kế thực tế, là SỰ THẬT.'
      },
      {
        id: 'c3_2',
        text: 'Có một điện tích dương và một điện tích âm đối xứng nhau thì ở chính giữa chúng chắc chắn cân bằng và có điện trường bằng 0.',
        type: 'opinion',
        explanation: 'Đây là suy đoán cảm tính do cộng đại số dấu điện tích (+Q) + (−Q) = 0 thay vì xét hướng vectơ, là Ý KIẾN NGỤY BIỆN.'
      },
      {
        id: 'c3_3',
        text: 'Tại trung điểm M của cặp điện tích trái dấu (+Q, −Q), hai vectơ thành phần E₁ và E₂ cùng hướng nên điện trường tổng hợp mạnh gấp đôi mỗi trường thành phần.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC rút ra từ nguyên lý chồng chất vectơ, kiểm chứng được ngay bằng đầu dò điện trường 2D.'
      }
    ],

    sophosStatement: 'Tại trung điểm M giữa hai điện tích trái dấu +Q và −Q, điện tích +Q thì đẩy ra, điện tích −Q thì hút vào — hai tác dụng trái ngược nhau hoàn toàn! Vậy chúng triệt tiêu nhau tạo ra một “vùng an toàn” có cường độ điện trường E_M = 0!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Xét tại trung điểm M nằm cách đều hai điện tích điểm trái dấu +Q (tại A) và −Q (tại B):',
        isFallacy: false,
        hint: 'Đây chỉ là câu xác lập vị trí điểm khảo sát M trên đoạn AB.'
      },
      {
        id: 's2',
        text: 'điện tích +Q thì đẩy ra, điện tích −Q thì hút vào — hai tác dụng trái ngược nhau hoàn toàn!',
        isFallacy: true,
        hint: 'Chính xác! Bẫy ngôn từ "đẩy ra vs hút vào": đứng tại trung điểm M ở giữa A và B, "đẩy ra xa A (+Q)" và "hút về phía B (−Q)" thực chất lại CÙNG CHỈ VỀ MỘT HƯỚNG (từ A sang B)!'
      },
      {
        id: 's3',
        text: 'Vậy chúng triệt tiêu nhau tạo ra một “vùng an toàn” có cường độ điện trường E_M = 0!',
        isFallacy: true,
        hint: 'Chính xác! Kết luận sai hoàn toàn do lấy (+Q) + (−Q) = 0 đại số, trong khi thực tế E_M = E₁ + E₂ = 2E₁ cực mạnh!'
      }
    ],
    fallacyType: 'NGỤY BIỆN CỘNG ĐẠI SỐ BỎ QUA HƯỚNG VECTƠ',
    fallacyExplanation: 'Vectơ cường độ điện trường luôn hướng RA XA điện tích dương và HƯỚNG VỀ điện tích âm. Khi M nằm giữa A(+Q) và B(−Q), vectơ E₁ (ra xa A) hướng sang B, và vectơ E₂ (hướng về B) CŨNG hướng sang B! Hai vectơ cùng phương cùng chiều (α = 0°) nên cộng hưởng thành E_M = 2E₁, tuyệt đối không triệt tiêu!',

    poeQuestion: 'Khi kéo đầu dò M vào đúng trung điểm O giữa hai điện cực cách nhau 20 cm (|Q| = 2 μC), kết quả đo |E_M| ở hai chế độ Trái dấu (+Q, −Q) và Cùng dấu (+Q, +Q) lần lượt là gì?',
    poeOptions: [
      {
        id: 'opt1',
        text: 'Trái dấu (+Q, −Q) cho E_M = 0; còn Cùng dấu (+Q, +Q) cho E_M = 2E₁.',
        correct: false,
        explanation: 'Ngược hoàn toàn với bản chất vectơ! Hai điện tích trái dấu tạo ra hai vectơ E₁, E₂ cùng chiều ở khoảng giữa chúng nên cộng dồn thành 2E₁.'
      },
      {
        id: 'opt2',
        text: 'Trái dấu (+Q, −Q) có E₁ ↑↑ E₂ (α = 0°) nên E_M = 2E₁ = 3.60 MV/m; chỉ khi Cùng dấu (+Q, +Q) thì E₁ ↑↓ E₂ (α = 180°) mới triệt tiêu cho E_M = 0!',
        correct: true,
        explanation: 'Chính xác xuất sắc! Muốn hai vectơ bằng nhau triệt tiêu nhau (E = 0), chúng phải NGƯỢC CHIỀU nhau (α = 180°), điều này xảy ra tại trung điểm của hai điện tích CÙNG DẤU.'
      },
      {
        id: 'opt3',
        text: 'Cả hai trường hợp đều có E_M = 0 tại trung điểm vì tính đối xứng hình học.',
        correct: false,
        explanation: 'Đối xứng vị trí chỉ đảm bảo độ lớn |E₁| = |E₂|, còn tổng vectơ bằng 0 hay bằng 2E₁ quyết định bởi góc hợp α giữa hai vectơ.'
      }
    ],

    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Thật vô lý! Rõ ràng (+Q) cộng (−Q) bằng 0, tại sao ở chính giữa hai điện tích trái dấu thì trường lại mạnh gấp đôi, còn giữa hai điện tích cùng dấu (+Q và +Q) thì trường lại triệt tiêu bằng 0?',
          socratesHint: {
            t1: 'Quy tắc xác định chiều vectơ cường độ điện trường E do một điện tích điểm gây ra là gì?',
            t2: 'Đặt mình đứng tại trung điểm M giữa A(+Q) bên trái và B(−Q) bên phải: A đẩy về hướng nào? B hút về hướng nào?',
            t3: 'A(+Q) ở bên trái đẩy sang PHẢI (E₁ →); B(−Q) ở bên phải cũng hút sang PHẢI (E₂ →)! Cùng chỉ sang phải nên E = E₁ + E₂ = 2E₁. Còn khi cả A và B đều dương (+Q), cả hai cùng đẩy vào giữa ngược chiều nhau nên triệt tiêu!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Vì cường độ điện trường tuân theo phép cộng VECTƠ chứ không cộng đại số điện tích! Tại trung điểm giữa +Q và −Q, cả E₁ (hướng ra xa +Q) và E₂ (hướng về −Q) đều chỉ về cùng một phía (α = 0°) nên cộng hưởng E = 2E₁. Chỉ khi hai điện tích cùng dấu thì E₁, E₂ mới ngược chiều (α = 180°) và triệt tiêu nhau!',
              damage: 50,
              correct: true,
              feedback: 'Lập luận vectơ sắc như dao cạo! Bẻ gãy hoàn toàn thói quen cộng đại số dấu điện tích.'
            },
            {
              id: 'r2',
              text: 'Vì (+Q) và (−Q) phóng tia lửa điện qua trung điểm nên làm cảm biến bị chập mạch báo số đo tăng gấp đôi.',
              damage: 0,
              correct: false,
              feedback: 'Giải thích sai bản chất: E = 2E₁ là kết quả chồng chất tĩnh điện hoàn toàn bình thường theo nguyên lý E = E₁ + E₂.'
            }
          ]
        },
        {
          sophosAttack: 'Được lắm! Vậy nếu máy y tế BẮT BUỘC giữ nguyên hai cực trái dấu +Q và −Q có cùng độ lớn |Q|, ta chỉ cần dời vi mạch M ra ngoài đoạn AB (ví dụ lệch sang bên trái A hoặc bên phải B) là tìm được điểm E = 0 chứ gì?',
          socratesHint: {
            t1: 'Ở bên ngoài đoạn AB (trên đường thẳng nối A, B), hai vectơ E₁ và E₂ quả thật ngược chiều nhau (α = 180°). Nhưng để triệt tiêu thì ngoài ngược chiều còn cần điều kiện gì?',
            t2: 'Cần thêm độ lớn |E₁| = |E₂|, tức là k|Q|/r₁² = k|Q|/r₂² ⇒ r₁ = r₂!',
            t3: 'Không một điểm hữu hạn nào nằm ngoài đoạn AB mà lại cách đều cả A lẫn B (luôn gần một cực hơn cực kia)! Do đó với cặp (+Q, −Q) cùng độ lớn, KHÔNG TỒN TẠI điểm hữu hạn nào có E = 0!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Không tồn tại điểm hữu hạn nào có E = 0 cho cặp (+Q, −Q) cùng độ lớn! Ở ngoài đoạn AB tuy E₁ và E₂ ngược chiều nhưng điểm M luôn gần một cực hơn cực kia (r₁ ≠ r₂ nên |E₁| ≠ |E₂|), không bao giờ triệt tiêu được trừ khi ra xa vô cùng hoặc phải đổi sang hai cực cùng dấu!',
              damage: 50,
              correct: true,
              feedback: 'Tư duy hình học và giải tích vectơ đỉnh cao! Tiến sĩ Sophos hoàn toàn tâm phục khẩu phục!'
            },
            {
              id: 'r4',
              text: 'Đúng vậy, chỉ cần đặt lệch sang bên trái cực A cách A đúng 10 cm là E₁ và E₂ tự triệt tiêu về 0.',
              damage: 0,
              correct: false,
              feedback: 'Sai số khoảng cách: Đặt cách A 10 cm thì cách B tới 30 cm (gấp 3 lần), nên |E₁| lớn gấp 9 lần |E₂|, không thể triệt tiêu!'
            }
          ]
        }
      ]
    },

    selfRegulationPrompt: {
      question: 'Để tổng hợp cường độ điện trường tại điểm M nơi hai vectơ thành phần có cùng độ lớn E₁ = E₂ = E₀ và hợp với nhau góc α = 90°, độ lớn E_M bằng:',
      options: [
        { id: 'sr1', text: 'E_M = 2E₀ (vì luôn lấy E₁ + E₂).', correct: false },
        { id: 'sr2', text: 'E_M = E₀·√2 (theo định lý Pythagore cho hình vuông vectơ).', correct: true }
      ],
      takeaway: 'Luôn vẽ hướng từng vectơ thành phần (dương hướng ra, âm hướng vào) rồi áp dụng quy tắc hình bình hành: E² = E₁² + E₂² + 2E₁E₂cosα.'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: NGUYÊN LÝ CHỒNG CHẤT VECTƠ ĐIỆN TRƯỜNG',
        result: 'perfect',
        summary: 'Điện trường tổng hợp tuân theo phép cộng vectơ: E = E₁ + E₂. Tuyệt đối không được cộng đại số dấu điện tích mà phải xác định phương, chiều, độ lớn của từng vectơ thành phần để xét điều kiện cộng hưởng hay triệt tiêu.'
      }
    ]
  },

  // =========================================================================
  // VỤ ÁN 4: ĐƯỜNG VÒNG TỐN SỨC (CÔNG CỦA LỰC ĐIỆN & TÍNH CHẤT LỰC THẾ)
  // =========================================================================
  {
    id: 'case4',
    numericId: 4,
    title: 'VỤ ÁN 4: ĐƯỜNG VÒNG TỐN SỨC',
    subtitle: 'Công của lực điện A = qEd, Trường lực thế & Dấu điện tích hạt mang điện',
    curriculum: 'Vật lý 11 (GDPT 2018) - Công của lực điện & Thế năng điện',
    badge: 'TRƯỜNG LỰC THẾ',
    simModule: 'case4',
    description: 'Trong buồng gia tốc vi mạch bán dẫn, chùm hạt electron (q = −e < 0) di chuyển từ cực A sang cực B (với hướng AB ngược chiều đường sức điện trường đều E) theo 3 tuyến: thẳng (10 cm), vòng cung (14.6 cm) và zíc-zắc (30 cm). Tiến sĩ Sophos khẳng định: đi đường zíc-zắc dài gấp 3 phải tốn công gấp 3, và bay ngược chiều đường sức E chắc chắn bị lực điện hãm lại (công âm)!',
    labRequirementText: 'Hãy bấm [▶ Phóng Hạt (3 Tuyến)] để quan sát đồng hồ công A trên cả 3 quỹ đạo, và thử gạt đổi giữa Electron (q < 0) với Proton (q > 0)!',

    classifyItems: [
      {
        id: 'c4_1',
        text: 'Một electron (q < 0) di chuyển từ điểm A đến điểm B (với AB ngược chiều đường sức E đều) theo 3 tuyến đường: thẳng, vòng cung và zíc-zắc.',
        type: 'fact',
        explanation: 'Đây là mô tả điều kiện thí nghiệm về loại hạt, vị trí đầu-cuối và hình dạng 3 quỹ đạo khảo sát, là SỰ THẬT.'
      },
      {
        id: 'c4_2',
        text: 'Đi đường zíc-zắc dài gấp 3 lần đường thẳng thì lực điện bắt buộc phải làm việc mệt gấp 3 lần và sinh công lớn gấp 3.',
        type: 'opinion',
        explanation: 'Áp đặt sai cảm giác đi bộ chịu ma sát đời thường sang lực tĩnh điện (lực thế), là Ý KIẾN NGỘ NHẬN.'
      },
      {
        id: 'c4_3',
        text: 'Công của lực điện thực hiện trên cả 3 tuyến đường từ A đến B đều bằng nhau tuyệt đối và có giá trị dương (A > 0) giúp electron tăng tốc.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC dựa trên tính chất trường lực thế A = qEd cần kiểm chứng trên buồng mô phỏng.'
      }
    ],

    sophosStatement: 'Nếu cho electron đi từ A đến B theo đường zíc-zắc dài gấp 3 lần đường thẳng, lực điện phải sinh công lớn gấp 3 lần! Hơn nữa, vì nó bay NGƯỢC chiều đường sức điện nên nó đang đi ngược dòng, chắc chắn bị lực điện hãm lại (sinh công âm)!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Khi dẫn hạt electron di chuyển từ vị trí A sang vị trí B trong điện trường đều:',
        isFallacy: false,
        hint: 'Đây là câu dẫn xác định điểm đầu A và điểm cuối B.'
      },
      {
        id: 's2',
        text: 'nếu đi theo đường zíc-zắc dài gấp 3 lần đường thẳng, lực điện phải sinh công lớn gấp 3 lần!',
        isFallacy: true,
        hint: 'Chính xác! Đánh đồng Lực điện (lực thế, công chỉ phụ thuộc hình chiếu d) với Lực ma sát (lực không thế, công phụ thuộc quãng đường s).'
      },
      {
        id: 's3',
        text: 'Hơn nữa, vì nó bay NGƯỢC chiều đường sức điện nên đang đi ngược dòng, chắc chắn bị lực điện hãm lại (sinh công âm)!',
        isFallacy: true,
        hint: 'Chính xác! Quên dấu âm của electron (q < 0): lực điện F = qE NGƯỢC chiều E, nên electron bay ngược chiều E chính là bay CÙNG chiều lực điện F (A > 0, tăng tốc)!'
      }
    ],
    fallacyType: 'NGỤY BIỆN ĐÁNH ĐỒNG LỰC MA SÁT VỚI LỰC THẾ & BỎ QUÊN DẤU ĐIỆN TÍCH ÂM',
    fallacyExplanation: 'Trường tĩnh điện là trường thế: công A = qEd không phụ thuộc hình dạng đường đi mà chỉ phụ thuộc hình chiếu đại số d từ điểm đầu A tới điểm cuối B lên phương đường sức. Với electron (q < 0) đi ngược chiều E (d < 0), tích số A = q·E·d = (−)·(+)·(−) > 0: lực điện sinh công dương làm tăng động năng của electron!',

    poeQuestion: 'Trong điện trường đều E = 500 V/m, electron (q = −e) đi từ A đến B ngược chiều E với khoảng cách hình chiếu |d| = 10 cm (d = −0.10 m). Công của lực điện trên đường thẳng (s = 10 cm) và đường zíc-zắc (s = 30 cm) lần lượt là:',
    poeOptions: [
      {
        id: 'opt1',
        text: 'Đường thẳng A₁ = −50 eV; đường zíc-zắc dài gấp 3 nên A₃ = −150 eV.',
        correct: false,
        explanation: 'Sai cả độ lớn lẫn dấu! Công lực điện không nhân với quãng đường cong s = 30 cm, và electron mang điện âm đi ngược E sẽ nhận công dương.'
      },
      {
        id: 'opt2',
        text: 'Cả hai đường (và cả đường vòng cung) đều cho cùng một công dương A₁ = A₂ = A₃ = +50.0 eV, giúp động năng electron tăng thêm 50 eV!',
        correct: true,
        explanation: 'Hoàn toàn chính xác! Các đoạn đi vuông góc đường sức có d = 0 (công bằng 0), đoạn lùi và tiến tự bù trừ nhau; kết quả chỉ phụ thuộc d_AB = −0.10 m ⇒ A = (−1e)·(500)·(−0.10) = +50.0 eV.'
      },
      {
        id: 'opt3',
        text: 'Cả hai đường đều có công bằng nhau nhưng mang dấu âm A = −50.0 eV vì hạt đi ngược chiều đường sức E.',
        correct: false,
        explanation: 'Chỉ đúng với hạt mang điện DƯƠNG (như Proton)! Với Electron (q < 0), lực điện F = qE ngược chiều E nên đi ngược E là đi xuôi theo chiều lực kéo F (công phát động A > 0).'
      }
    ],

    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Vô lý! Công cơ học học từ lớp 10 là A = F·s! Đường zíc-zắc rõ ràng dài 30 cm gấp 3 lần đường thẳng 10 cm, tại sao tổng công của lực điện trên hai đường lại bằng nhau y hệt được?',
          socratesHint: {
            t1: 'Trong công thức tổng quát của công nguyên tố ΔA = F · Δs · cosα, thừa số Δs · cosα chính là đại lượng hình học nào?',
            t2: 'Quan sát đồng hồ công A₃ trên Canvas ở những đoạn electron rẽ ngang vuông góc (α = 90°) và đoạn đi giật lùi rồi tiến lên!',
            t3: 'Đoạn vuông góc với E có cos90° = 0 nên ΔA = 0; đoạn đi lùi sinh công âm bị triệt tiêu sạch bởi đoạn tiến bù lại! Cộng toàn bộ các đoạn Δd_i chỉ còn lại đúng hình chiếu d_AB từ điểm đầu tới điểm cuối!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Vì công tính theo A = F·s·cosα = qE·d với d = s·cosα là hình chiếu độ dịch chuyển lên phương đường sức! Trên đường zíc-zắc, các đoạn vuông góc E không sinh công (cos90° = 0), các đoạn lùi và tiến bù trừ triệt tiêu nhau, nên tổng công chỉ phụ thuộc vị trí đầu A và cuối B (tính chất Lực thế)!',
              damage: 50,
              correct: true,
              feedback: 'Chứng minh giải tích quá chặt chẽ! Làm sáng tỏ hoàn toàn bản chất trường lực thế.'
            },
            {
              id: 'r2',
              text: 'Vì khi đi đường zíc-zắc dài hơn thì cường độ điện trường E tự động giảm đi 3 lần để giữ cho công không đổi.',
              damage: 0,
              correct: false,
              feedback: 'Sai bản chất: Trong điện trường đều, E = const tại mọi điểm; công không đổi là do tổng hình chiếu đại số ΣΔd = d_AB không đổi.'
            }
          ]
        },
        {
          sophosAttack: 'Thế còn chuyện electron bay NGƯỢC chiều mũi tên đường sức E? Đi ngược dòng điện trường mà ngươi lại dám bảo lực điện sinh công dương tăng tốc cho nó à?',
          socratesHint: {
            t1: 'Chiều đường sức điện trường E được quy ước theo chiều lực tác dụng lên điện tích DƯƠNG hay ÂM?',
            t2: 'Với electron mang điện tích ÂM (q = −e < 0), vectơ lực điện F = q·E cùng chiều hay ngược chiều với E?',
            t3: 'Vì q < 0 nên F ↑↓ E (hướng về bản dương bên trái). Electron bay ngược chiều E tức là bay CÙNG CHIỀU với lực điện F (góc hợp giữa F và v là 0°), nên F là lực phát động sinh công dương A = qEd > 0!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Chiều đường sức E là chiều lực tác dụng lên hạt DƯƠNG! Vì electron mang điện ÂM (q < 0) nên lực điện F = qE hướng NGƯỢC chiều E. Do đó khi electron bay ngược chiều E là nó đang bay CÙNG chiều lực điện F kéo nó về bản dương ⇒ sinh công phát động A > 0 làm động năng tăng vọt!',
              damage: 50,
              correct: true,
              feedback: 'Đòn phản biện chuẩn xác tuyệt đối! Xét dấu đồng thời cả q < 0 và d < 0 cho A = qEd > 0.'
            },
            {
              id: 'r4',
              text: 'Vì electron có khối lượng rất nhỏ nên lách qua giữa các đường sức điện trường mà không bị đường sức cản lại.',
              damage: 0,
              correct: false,
              feedback: 'Ngộ nhận hình ảnh hóa: Đường sức chỉ là đường biểu diễn hình học của trường liên tục, không phải các sợi dây vật chất có khe hở!'
            }
          ]
        }
      ]
    },

    selfRegulationPrompt: {
      question: 'Nếu dẫn một hạt điện tích đi theo một đường cong khép kín bất kỳ trong điện trường tĩnh rồi quay trở về đúng điểm xuất phát ban đầu (A trùng B), tổng công của lực điện bằng bao nhiêu?',
      options: [
        { id: 'sr1', text: 'Bằng 0 (vì điểm đầu trùng điểm cuối nên hình chiếu d = 0).', correct: true },
        { id: 'sr2', text: 'Lớn hơn 0 và tỷ lệ với chu vi vòng khép kín đó.', correct: false }
      ],
      takeaway: 'Đặc trưng cốt tử của Trường lực thế: Công của lực tĩnh điện trên mọi đường cong kín luôn bằng 0 (A_kín = 0).'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: LỰC TĨNH ĐIỆN LÀ LỰC THẾ (A = qEd)',
        result: 'perfect',
        summary: 'Công của lực tĩnh điện không phụ thuộc vào hình dạng đường đi mà chỉ phụ thuộc vào vị trí điểm đầu và điểm cuối (A = qEd). Cần xét nghiêm ngặt dấu của cả điện tích q và hình chiếu đại số d: hạt mang điện âm đi ngược chiều đường sức sẽ nhận công dương và tăng động năng.'
      }
    ]
  },

  // =========================================================================
  // VỤ ÁN 5: QUỸ ĐẠO GIỌT MỰC (CHUYỂN ĐỘNG TRONG ĐIỆN TRƯỜNG ĐỀU)
  // =========================================================================
  {
    id: 'case5',
    numericId: 5,
    title: 'VỤ ÁN 5: QUỸ ĐẠO GIỌT MỰC',
    subtitle: 'Chuyển động ném ngang của điện tích trong điện trường đều (Quỹ đạo Parabol)',
    curriculum: 'Vật lý 11 (GDPT 2018) - Chuyển động của điện tích trong điện trường đều',
    badge: 'ĐỘNG LỰC HỌC HẠT TÍCH ĐIỆN',
    simModule: 'case5',
    description: 'Trong đầu in của máy in phun công nghiệp (Inkjet Printer), giọt mực vi mô tích điện âm (q < 0) được bắn theo phương ngang với tốc độ lớn v₀ vào vùng điện trường đều giữa hai bản kim loại phẳng song song (bản trên tích điện dương +, bản dưới tích điện âm −). Tiến sĩ Sophos quả quyết: hạt âm phải bay về phía bản âm cho đồng bộ, và vì bay cực nhanh nên quỹ đạo là một đường thẳng xiên góc!',
    labRequirementText: 'Hãy bấm [▶ Phun Giọt Mực], thử kéo thanh trượt Hiệu điện thế U, Vận tốc v₀ hoặc bấm [🔄 Đảo Cực] để đối chiếu quỹ đạo thực với đường thẳng xiên!',

    classifyItems: [
      {
        id: 'c5_1',
        text: 'Giọt mực tích điện âm (q < 0) được phun theo phương ngang với vận tốc v₀ vào khoảng giữa hai bản phẳng song song (bản trên dương, bản dưới âm).',
        type: 'fact',
        explanation: 'Đây là cấu hình kỹ thuật và điều kiện biên ban đầu của hệ thống lái tia tĩnh điện, là SỰ THẬT.'
      },
      {
        id: 'c5_2',
        text: 'Giọt mực bay nhanh như đạn bắn nên lực điện chỉ làm nó bẻ góc ngay cửa vào thành một đường thẳng xiên góc sắc nét.',
        type: 'opinion',
        explanation: 'Nhầm lẫn giữa chuyển động có gia tốc ngang/dọc khác phương với chuyển động thẳng đều, là Ý KIẾN NGỘ NHẬN.'
      },
      {
        id: 'c5_3',
        text: 'Trong vùng giữa hai bản tụ, giọt mực âm sẽ vạch ra một nhánh đường cong Parabol uốn lên về phía bản tích điện dương.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC rút ra từ phương trình động học hai chiều x = v₀t và y = ½a_y·t².'
      }
    ],

    sophosStatement: 'Giọt mực tích điện âm bay ngang vào giữa hai bản tụ với tốc độ cực lớn v₀. Vì nó mang điện âm nên bị hút về phía bản âm cho đồng bộ, và vì bay quá nhanh nên quỹ đạo của nó là một đường thẳng xiên góc sắc nét!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Giọt mực tích điện âm được phun theo phương ngang vào giữa hai bản tụ với vận tốc ban đầu v₀.',
        isFallacy: false,
        hint: 'Đây là mô tả đúng trạng thái bay ngang ban đầu của giọt mực.'
      },
      {
        id: 's2',
        text: 'Vì nó mang điện âm nên bị hút về phía bản âm cho đồng bộ,',
        isFallacy: true,
        hint: 'Chính xác! Sai quy tắc tương tác điện tích cơ bản: điện tích cùng dấu đẩy nhau, trái dấu hút nhau ⇒ giọt mực âm phải bị hút về phía BẢN DƯƠNG!'
      },
      {
        id: 's3',
        text: 'và vì bay quá nhanh nên quỹ đạo của nó là một đường thẳng xiên góc sắc nét!',
        isFallacy: true,
        hint: 'Chính xác! Theo phương ngang v_x = v₀ = const, còn phương dọc có gia tốc không đổi a_y ⇒ v_y = a_y·t tăng dần đều khiến phương vận tốc đổi liên tục tạo thành đường cong PARABOL y ∝ x²!'
      }
    ],
    fallacyType: 'NGỤY BIỆN SAI QUY TẮC DẤU ĐIỆN TÍCH & ĐÁNH ĐỒNG PARABOL VỚI ĐƯỜNG THẲNG XIÊN',
    fallacyExplanation: 'Giọt mực tích điện âm (q < 0) chịu lực hút tĩnh điện hướng về bản DƯƠNG (ngược chiều đường sức E). Vì lực điện vuông góc với vận tốc ban đầu v₀, hạt thực hiện chuyển động tương tự ném ngang: phương Ox thẳng đều (x = v₀t), phương Oy nhanh dần đều (y = ½a_y·t²). Khử t ta được y = [|q|U / (2md·v₀²)]·x² — là phương trình nhánh cong PARABOL chứ không bao giờ là đường thẳng xiên khi U ≠ 0!',

    poeQuestion: 'Với bản trên tích điện dương (+), bản dưới tích điện âm (−) và hiệu điện thế U = 200 V > 0, giọt mực tích điện âm (q < 0) bay ngang vào giữa hai bản tụ sẽ chuyển động như thế nào?',
    poeOptions: [
      {
        id: 'opt1',
        text: 'Bị hút lệch xuống phía bản âm theo một đường thẳng xiên góc.',
        correct: false,
        explanation: 'Sai cả hướng lệch lẫn dạng quỹ đạo! Điện tích âm bị bản âm đẩy và bản dương hút lên trên theo đường cong bậc hai Parabol.'
      },
      {
        id: 'opt2',
        text: 'Vạch ra một nhánh cong Parabol uốn LÊN về phía bản dương (với v_x không đổi, v_y tăng tuyến tính theo thời gian).',
        correct: true,
        explanation: 'Chính xác hoàn toàn! Lực điện F = |q|E không đổi hướng thẳng đứng lên trên gây ra gia tốc a_y = |q|U/(md) = const, tạo quỹ đạo Parabol y = ½a_y(x/v₀)².'
      },
      {
        id: 'opt3',
        text: 'Uốn lên phía bản dương nhưng khi tăng vận tốc v₀ lên thật lớn (40 m/s) thì quỹ đạo biến hẳn thành đường thẳng xiên góc.',
        correct: false,
        explanation: 'Ngộ nhận giới hạn: Khi tăng v₀, thời gian bay qua tụ t = L/v₀ nhỏ đi nên nhánh Parabol duỗi thoải hơn (độ lệch y giảm), nhưng phương trình vẫn là bậc hai y ∝ x², không phải đường thẳng xiên!'
      }
    ],

    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Được rồi, cứ cho là nó cong lên phía bản dương đi! Vậy thử tài định lượng của ngươi: Nếu tôi tăng hiệu điện thế U giữa hai bản tụ lên GẤP ĐÔI (từ 200 V lên 400 V, giữ nguyên v₀), độ lệch y của giọt mực ngay khi ra khỏi mép bản tụ sẽ thay đổi thế nào?',
          socratesHint: {
            t1: 'Viết công thức gia tốc dọc a_y của hạt mang điện trong điện trường đều E = U/d.',
            t2: 'Thời gian hạt bay hết chiều dài L của bản tụ là t = L / v₀ (không đổi vì giữ nguyên v₀).',
            t3: 'Độ lệch tại mép bản tụ là y = ½ · a_y · t² = [|q|·U / (2·m·d)] · (L/v₀)². Vì y tỷ lệ thuận bậc nhất với U nên tăng U gấp đôi thì độ lệch y tăng đúng GẤP ĐÔI!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Theo phương trình ném ngang tĩnh điện y = ½·a_y·t² = [|q|U / (2md)]·(L/v₀)², độ lệch y tỷ lệ thuận bậc nhất với hiệu điện thế U! Do đó khi tăng U gấp đôi (giữ nguyên v₀) thì độ lệch y tăng đúng GẤP ĐÔI (từ 3.20 mm lên 6.40 mm trên cảm biến)!',
              damage: 50,
              correct: true,
              feedback: 'Khớp từng milimét với số liệu cảm biến thực nghiệm! Đó chính là nguyên lý điều khiển vị trí chấm mực chính xác bằng điện áp U trong máy in phun!'
            },
            {
              id: 'r2',
              text: 'Vì U có bình phương trong công thức năng lượng nên tăng U gấp đôi thì độ lệch y phải tăng gấp 4 lần.',
              damage: 0,
              correct: false,
              feedback: 'Nhầm công thức! Gia tốc a_y = |q|U/(md) chỉ bậc nhất theo U, còn thời gian t = L/v₀ không phụ thuộc U nên y chỉ tỷ lệ bậc nhất với U.'
            }
          ]
        },
        {
          sophosAttack: 'Thế nếu tôi giữ nguyên U = 200 V nhưng tăng tốc độ bắn ngang v₀ lên GẤP ĐÔI (từ 20 m/s lên 40 m/s), độ lệch y sẽ giảm mấy lần và sau khi bay ra khỏi mép bản tụ (vùng ngoài bản tụ có E = 0), giọt mực sẽ bay tiếp theo đường gì?',
          socratesHint: {
            t1: 'Nhìn vào mẫu số của công thức y = [|q|U / (2md)] · (L / v₀)²: vận tốc v₀ có số mũ mấy?',
            t2: 'v₀ nằm trong bình phương (t = L/v₀ ⇒ t² = L²/v₀²), nên v₀ tăng gấp 2 thì y giảm 2² = 4 lần!',
            t3: 'Còn khi đã thoát ra khỏi bản tụ (x > L), điện trường E = 0 (hợp lực = 0): theo Định luật I Newton, giọt mực bay THẲNG ĐỀU theo phương tiếp tuyến của Parabol tại mép ra tới đập vào màn giấy!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Vì thời gian chịu lực điện giảm một nửa (t = L/v₀) mà y = ½a_y·t² ∝ 1/v₀², nên tăng v₀ gấp đôi làm độ lệch y GIẢM 4 LẦN! Và ngay khi thoát khỏi bản tụ (E = 0), hạt chuyển sang bay THẲNG ĐỀU theo phương tiếp tuyến tới màn giấy!',
              damage: 50,
              correct: true,
              feedback: 'Đỉnh cao cơ - điện kết hợp! Giải quyết trọn vẹn cả hai giai đoạn chuyển động bên trong bản tụ (Parabol) và bên ngoài bản tụ (tiếp tuyến thẳng đều)!'
            },
            {
              id: 'r4',
              text: 'Tăng v₀ gấp đôi thì y chỉ giảm 2 lần, và ra khỏi bản tụ hạt tiếp tục uốn cong vòng tròn quay ngược lại bản dương.',
              damage: 0,
              correct: false,
              feedback: 'Sai cả hai ý: y tỷ lệ nghịch với v₀² (giảm 4 lần), và khi ra ngoài vùng điện trường (F = 0) thì hạt bay thẳng đều theo quán tính.'
            }
          ]
        }
      ]
    },

    selfRegulationPrompt: {
      question: 'Nếu thay giọt mực tích điện âm (q < 0) bằng một giọt mực tích điện DƯƠNG (q > 0) bay ngang vào cùng hệ bản tụ (bản trên +, bản dưới −), quỹ đạo của nó sẽ là:',
      options: [
        { id: 'sr1', text: 'Nhánh đường cong Parabol uốn XUỐNG về phía bản âm ở dưới.', correct: true },
        { id: 'sr2', text: 'Đường thẳng nằm ngang đi xuyên qua chính giữa vì lực điện hướng dọc.', correct: false }
      ],
      takeaway: 'Mọi hạt tích điện bay vuông góc vào điện trường đều đều vạch nhánh Parabol uốn về phía bản cực TRÁI DẤU với điện tích của hạt.'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: ĐỘNG HỌC PARABOL CỦA HẠT MANG ĐIỆN TRONG ĐIỆN TRƯỜNG ĐỀU',
        result: 'perfect',
        summary: 'Hạt mang điện bay vuông góc vào điện trường đều thực hiện chuyển động tương tự ném ngang: quỹ đạo bên trong bản tụ là nhánh cong Parabol uốn về phía bản trái dấu với độ lệch y = [|q|U / (2md)]·(L/v₀)², tỷ lệ thuận với U và tỷ lệ nghịch với v₀².'
      }
    ]
  },

  // =========================================================================
  // VỤ ÁN 6: NĂNG LƯỢNG TỰ BỐC HƠI? (TỤ ĐIỆN & BẢO TOÀN NĂNG LƯỢNG)
  // =========================================================================
  {
    id: 'case6',
    numericId: 6,
    title: 'VỤ ÁN 6: NĂNG LƯỢNG TỰ BỐC HƠI?',
    subtitle: 'Tụ điện phẳng, Đại lượng bất biến khi Đóng/Ngắt nguồn & Bảo toàn năng lượng',
    curriculum: 'Vật lý 11 (GDPT 2018) - Tụ điện & Năng lượng tụ điện',
    badge: 'TỤ ĐIỆN & NĂNG LƯỢNG',
    simModule: 'case6',
    description: 'Trong phòng thí nghiệm kiểm định tụ điện cao áp của máy sốc tim tự động (AED) và đèn Flash máy ảnh: Tụ điện phẳng không khí (C₀ = 10 μF) được nạp đầy bởi nguồn U₀ = 100 V (năng lượng W₀ = 50 mJ), sau đó NGẮT KHÓA K khỏi nguồn rồi kéo hai bản tụ ra xa nhau gấp đôi (d\' = 2d₀). Tiến sĩ Sophos la lên: "C giảm một nửa trong khi U vẫn 100 V, vậy W = ½CU² mất đi một nửa — năng lượng tự bốc hơi khỏi vũ trụ!"',
    labRequirementText: 'Hãy giữ Khóa K ở trạng thái [✂️ NGẮT NGUỒN], kéo khoảng cách bản tụ d lên 2.0x d₀ (bằng thanh trượt hoặc kéo bản tụ trên Canvas), rồi thử gạt sang [🔌 ĐÓNG NGUỒN] để đối chiếu U và W!',

    classifyItems: [
      {
        id: 'c6_1',
        text: 'Tụ điện phẳng không khí được nạp đầy bởi nguồn U₀ = 100 V, sau đó NGẮT CÔNG TẮC K khỏi nguồn rồi kéo hai bản tụ ra xa gấp đôi (d\' = 2d₀).',
        type: 'fact',
        explanation: 'Đây là trình tự thao tác thực nghiệm rõ ràng (Nạp điện -> Ngắt khóa K -> Kéo giãn bản tụ), là SỰ THẬT.'
      },
      {
        id: 'c6_2',
        text: 'Đã rút phích cắm ngắt khỏi nguồn thì hiệu điện thế U giữa hai bản tụ chắc chắn vẫn phải đứng yên ở mức 100 V không đổi.',
        type: 'opinion',
        explanation: 'Nhầm lẫn tai hại giữa đại lượng bất biến khi nối nguồn (U = const) với khi ngắt nguồn (Q = const), là Ý KIẾN NGỘ NHẬN.'
      },
      {
        id: 'c6_3',
        text: 'Khi đã ngắt nguồn, điện tích Q trên hai bản tụ bị cô lập không đổi; kéo xa bản tụ gấp đôi làm điện áp U và năng lượng W tăng gấp đôi nhờ công cơ học kéo bản tụ.',
        type: 'hypothesis',
        explanation: 'Đây là GIẢ THUYẾT KHOA HỌC bảo toàn điện tích và bảo toàn năng lượng có thể kiểm chứng ngay trên đồng hồ U, Q, C, W.'
      }
    ],

    sophosStatement: 'Sau khi sạc đầy tụ và NGẮT KHỎI NGUỒN, tôi kéo hai bản tụ ra xa gấp đôi. Vì đã ngắt nguồn nên hiệu điện thế U giữ nguyên không đổi, trong khi điện dung C giảm một nửa. Theo công thức W = ½CU², năng lượng tụ điện giảm đi một nửa! Một nửa năng lượng đã tự bốc hơi vào hư không!',
    sophosSegments: [
      {
        id: 's1',
        text: 'Sau khi sạc đầy tụ điện phẳng và NGẮT KHỎI NGUỒN, tôi kéo hai bản tụ ra xa gấp đôi khiến điện dung C = εS/(4πkd) giảm đi một nửa.',
        isFallacy: false,
        hint: 'Mệnh đề này hoàn toàn ĐÚNG: d tăng gấp đôi thì điện dung C của tụ điện phẳng giảm đi một nửa (từ 10 μF xuống 5 μF).'
      },
      {
        id: 's2',
        text: 'Vì đã ngắt nguồn nên hiệu điện thế U giữ nguyên không đổi!',
        isFallacy: true,
        hint: 'Chính xác! Chọn sai đại lượng bất biến: Ngắt nguồn thì mạch hở, ĐIỆN TÍCH Q mới bị khóa cứng không đổi (Q = const), còn U = Q/C phải TĂNG GẤP ĐÔI (lên 200 V)!'
      },
      {
        id: 's3',
        text: 'Theo công thức W = ½CU², năng lượng tụ điện giảm đi một nửa — một nửa năng lượng đã tự bốc hơi vào hư không!',
        isFallacy: true,
        hint: 'Chính xác! Áp dụng W = ½CU² với giả định sai U = const dẫn tới kết luận vi phạm Định luật Bảo toàn Năng lượng (thực tế W = Q²/(2C) TĂNG GẤP ĐÔI từ 50 mJ lên 100 mJ)!'
      }
    ],
    fallacyType: 'NGỤY BIỆN CHỌN SAI ĐẠI LƯỢNG BẤT BIẾN (ĐÁNH TRÁO Q = const VỚI U = const)',
    fallacyExplanation: 'Khi NGẮT KHÓA K khỏi nguồn, các điện tích trên hai bản tụ không có đường thoát nên Q = const = 1000 μC. Khi kéo d tăng gấp đôi, C giảm một nửa (còn 5 μF) làm U = Q/C tăng gấp đôi (lên 200 V)! Tính theo đại lượng bất biến Q: W = Q²/(2C) tăng gấp đôi (từ 50 mJ lên 100 mJ). Phần 50 mJ tăng thêm chính là công cơ học tay ta tốn sức kéo hai bản tụ trái dấu tách xa nhau!',

    poeQuestion: 'Tụ điện C₀ = 10 μF nạp đầy ở U₀ = 100 V (Q₀ = 1000 μC, W₀ = 50 mJ) rồi NGẮT KHÓA K. Khi kéo hai bản tụ ra xa gấp đôi (d = 2d₀, C = 5 μF) trong không khí, các thông số Q, U và W lúc này bằng bao nhiêu?',
    poeOptions: [
      {
        id: 'opt1',
        text: 'U = 100 V (giữ nguyên), Q giảm còn 500 μC và năng lượng giảm còn W = 25 mJ.',
        correct: false,
        explanation: 'Đó là trường hợp ĐÓNG KHÓA K (vẫn nối nguồn)! Khi đã ngắt khóa K, dây dẫn bị hở thì 500 μC điện tích không thể tự biến mất đi đâu được.'
      },
      {
        id: 'opt2',
        text: 'Q = 1000 μC (bất biến), điện áp tăng vọt lên U = 200 V và năng lượng điện trường tăng gấp đôi lên W = 100 mJ!',
        correct: true,
        explanation: 'Chuẩn xác tuyệt đối! Vì Q = 1000 μC khóa cứng và C giảm còn 5 μF ⇒ U = Q/C = 1000/5 = 200 V, và W = Q²/(2C) = ½·Q·U = 100 mJ (tăng thêm đúng 50 mJ công cơ học).'
      },
      {
        id: 'opt3',
        text: 'Cả Q = 1000 μC, U = 100 V và W = 50 mJ đều giữ nguyên không đổi vì tụ đã bị cô lập hoàn toàn.',
        correct: false,
        explanation: 'Vi phạm hệ thức Q = C·U! Khi hình học bản tụ thay đổi (d tăng gấp đôi ⇒ C giảm một nửa), không thể đồng thời giữ nguyên cả Q lẫn U.'
      }
    ],

    socraticDuel: {
      initialSophosHp: 100,
      rounds: [
        {
          sophosAttack: 'Ngươi bảo năng lượng W của tụ điện TĂNG GẤP ĐÔI từ 50 mJ lên 100 mJ dù đã ngắt phích cắm khỏi nguồn điện ư?! Nguồn điện đã cắt đứt rồi thì 50 mJ năng lượng tăng thêm đó tự sinh ra từ hư không chắc?!',
          socratesHint: {
            t1: 'Hai bản tụ đang tích điện TRÁI DẤU (+Q và −Q) thì chúng tác dụng lực gì lên nhau?',
            t2: 'Chúng HÚT NHAU rất mạnh! Muốn kéo hai bản tụ tách xa nhau gấp đôi, bàn tay (ngoại lực) của bạn phải làm gì?',
            t3: 'Ngoại lực phải thực hiện CÔNG CƠ HỌC dương (A_cơ > 0) để thắng lực hút tĩnh điện giữa hai bản tụ! Toàn bộ 50 mJ công cơ học của tay ta đã chuyển hóa nguyên vẹn thành 50 mJ năng lượng điện trường tăng thêm trong tụ!'
          },
          responses: [
            {
              id: 'r1',
              text: 'Không hề sinh ra từ hư không! Hai bản tụ tích điện trái dấu hút nhau mạnh; muốn kéo chúng ra xa gấp đôi, ngoại lực (tay ta) phải thực hiện CÔNG CƠ HỌC để thắng lực hút tĩnh điện! Phần 50 mJ năng lượng điện trường tăng thêm trong W = Q²/(2C) chính bằng công cơ học A_cơ ta đã bỏ ra!',
              damage: 50,
              correct: true,
              feedback: 'Tuyệt đỉnh Bảo toàn Năng lượng! Cơ năng của tay người thực nghiệm chuyển hóa trực tiếp thành năng lượng trường tĩnh điện!'
            },
            {
              id: 'r2',
              text: 'Do không khí lọt thêm vào khoảng trống giữa hai bản tụ mang sẵn 50 mJ nhiệt năng truyền cho bản kim loại.',
              damage: 0,
              correct: false,
              feedback: 'Sai hoàn toàn: Hiện tượng W tăng gấp đôi xảy ra y hệt ngay cả khi đặt toàn bộ tụ điện trong buồng chân không tuyệt đối!'
            }
          ]
        },
        {
          sophosAttack: 'Khá lắm! Vậy ta lật ngược bài toán: Nếu ta KHÔNG ngắt khóa K (vẫn giữ tụ nối với nguồn U = 100 V) rồi kéo hai bản tụ ra xa gấp đôi thì W = ½CU² giảm từ 50 mJ xuống 25 mJ! Lần này 25 mJ bị hụt đi đâu mất rồi?',
          socratesHint: {
            t1: 'Khi đóng khóa K giữ U = 100 V không đổi mà C giảm từ 10 μF xuống 5 μF, điện tích trên tụ giảm từ 1000 μC xuống còn 500 μC.',
            t2: 'Lượng điện tích ΔQ = 500 μC rời khỏi bản tụ đã chạy đi đâu qua dây dẫn kín?',
            t3: 'Lượng điện tích ΔQ chạy NGƯỢC VỀ NGUỒN ĐIỆN (nạp trả năng lượng lại cho nguồn)! Kể cả công cơ học kéo bản tụ và phần năng lượng giảm của tụ đều được hoàn trả về nguồn điện, tổng năng lượng toàn mạch vẫn bảo toàn tuyệt đối!'
          },
          responses: [
            {
              id: 'r3',
              text: 'Khi vẫn đóng khóa K nối nguồn (U = 100 V = const), C giảm một nửa khiến một nửa điện tích (ΔQ = 500 μC) chạy theo dây dẫn NGƯỢC VỀ NGUỒN ĐIỆN, thực hiện công nạp trả năng lượng lại cho nguồn! Quy tắc vàng: Nối nguồn U = const (dùng W = ½CU²), Ngắt nguồn Q = const (dùng W = Q²/2C)!',
              damage: 50,
              correct: true,
              feedback: 'CHẤN ĐỘNG HỘI ĐỒNG! Nắm trọn cả hai chế độ Đóng nguồn & Ngắt nguồn cùng bản chất dòng năng lượng hai chiều — Tiến sĩ Sophos hoàn toàn quy hàng!'
            },
            {
              id: 'r4',
              text: 'Khi nối nguồn thì U cũng vẫn tăng lên 200 V như khi ngắt nguồn nên năng lượng không hề giảm.',
              damage: 0,
              correct: false,
              feedback: 'Nhầm điều kiện biên: Khi khóa K đóng nối trực tiếp hai bản tụ vào nguồn lý tưởng 100 V, hiệu điện thế giữa hai bản tụ bị ghim cứng ở U = 100 V!'
            }
          ]
        }
      ]
    },

    selfRegulationPrompt: {
      question: 'Tụ điện phẳng đã sạc đầy rồi NGẮT KHỎI NGUỒN (Q = const). Nếu giữ nguyên khoảng cách d nhưng nhét một tấm điện môi Thủy tinh (ε = 5) lấp đầy khoảng giữa hai bản tụ, năng lượng điện trường W của tụ sẽ:',
      options: [
        { id: 'sr1', text: 'Giảm đi 5 lần (vì C tăng 5 lần trong khi Q = const ⇒ W = Q²/(2C) giảm 5 lần; tụ hút tấm điện môi vào và sinh công cơ học).', correct: true },
        { id: 'sr2', text: 'Tăng lên 5 lần (vì W = ½CU² mà C tăng 5 lần).', correct: false }
      ],
      takeaway: 'Quy tắc vàng bất bại: Đã NGẮT NGUỒN thì khóa cứng Q = const và luôn dùng công thức W = Q²/(2C)!'
    },
    verdicts: [
      {
        id: 'v_perfect',
        title: 'PHÁN QUYẾT KHOA HỌC: QUY TẮC VÀNG TỤ ĐIỆN & ĐỊNH LUẬT BẢO TOÀN NĂNG LƯỢNG',
        result: 'perfect',
        summary: 'Giải mọi bài toán biến thiên tụ điện bằng cách xác định đúng đại lượng bất biến: Nối nguồn ⇒ U = const (dùng W = ½CU²); Ngắt nguồn ⇒ Q = const (dùng W = Q²/2C). Không bao giờ có năng lượng "tự bốc hơi" — mọi độ biến thiên ΔW đều chuyển hóa từ công cơ học hoặc trao đổi ngược với nguồn điện!'
      }
    ]
  }
];
