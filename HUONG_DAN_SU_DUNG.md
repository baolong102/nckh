# ⚡ HỒ SƠ VẬT LÝ 11: ĐIỀU TRA NGỤY BIỆN & CHÂN LÝ ĐIỆN TRƯỜNG
## (PHYSICS DETECTIVE 11: ELECTRIC FIELD & SOCRATIC CRITICAL THINKING ARENA)

> **Đề tài Nghiên cứu Khoa học Sư phạm & Khóa luận:**  
> *"Thiết kế và sử dụng trò chơi học tập với sự hỗ trợ của AI nhằm phát triển năng lực tư duy phản biện của học sinh trong dạy học Chương Điện trường – Vật lí 11 ở trường THPT"*  
> *(Dùng chung cho cả 3 bộ SGK Chương trình GDPT 2018: Kết nối tri thức với cuộc sống, Chân trời sáng tạo, Cánh diều).*

---

## 📖 1. ĐIỂM CỐT LÕI CỦA PHIÊN BẢN CHƯƠNG ĐIỆN TRƯỜNG (VẬT LÝ 11)

1. **Phòng Thí Nghiệm Điện Trường & Tĩnh Điện Ảo HTML5 Canvas 60 FPS:**
   - Tách biệt hoàn toàn **Lớp Vật lý chuẩn SI** ($k = 9 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$) và **Lớp Hiển thị nén Logarit** giúp các vectơ $\vec{F}, \vec{E}, \vec{v}$ luôn sắc nét, đối xứng chính xác.
   - **Lưới Trường Vectơ 60 FPS (Heatmap Vector Field Grid)** trực quan hóa tức thời cường độ và hướng điện trường vô hình.
   - **Tương tác Kéo thả Trực tiếp trên Canvas (Direct Pointer Manipulation):** Kéo hai quả cầu điện tích $q_1, q_2$ (Vụ 1), kéo điểm đặt thử $M$ (Vụ 2), rà đầu dò cảm biến $M(x, y)$ tự do trên mặt phẳng 2D săn điểm $E = 0$ (Vụ 3), kéo giãn trực tiếp bản tụ điện (Vụ 6).
   - **4 Thẻ Cảm Biến Động** và **Bảng Tham Số Động** tự động thích ứng theo từng vụ án cùng **6 môi trường điện môi chuẩn SGK** ($\varepsilon = 1; 1.0006; 2.1; 5; 6; 81$).

2. **Thử Thách Khởi Động 30 Giây (Lồng Faraday — Sét đánh ô tô):**
   - Học sinh trực tiếp bẻ gãy lời khuyên ngụy biện của AI Dr. Sophos bằng nguyên lý cân bằng tĩnh điện của Lồng Faraday ($E_{\text{trong}} = 0$).

3. **Trợ Lý Tri Thức RAG Giàn Giáo (Scaffolding Guardrail — Không Lộ Đáp Án):**
   - Chỉ cung cấp định nghĩa gốc SGK Vật lý 11, công thức LaTeX bảo chứng và **Câu hỏi gợi mở tư duy Socratic**, tuyệt đối không giải hộ để bảo toàn hiệu lực rèn luyện Tư duy Phản biện.

4. **Chống Hành Vi "Bấm Mò" & Minh Bạch Hóa Rubric Facione ($T_1 - T_4$):**
   - **Bước 2 (Bút Dạ Quang):** Khoanh đúng các cụm từ bẫy của Dr. Sophos; khoanh bừa vào câu dữ kiện trung tính sẽ bị trừ điểm chính xác $T_1$.
   - **Bước 3 (Khóa Kiểm Chứng Thực Nghiệm):** Khóa nút sang Bước 4 cho đến khi học sinh thực sự thao tác kiểm chứng biến kiểm soát trên Canvas; tự động ghi log số biến đã thử và thời gian quan sát thực nghiệm.
   - **Admin Dashboard (Mã PIN `10112026`):** Tách bạch minh bạch giữa **Chế độ Dữ liệu Thực tế (Live)** và **Chế độ Khung Mẫu Demo SPSS 26.0**, tích hợp sẵn **Bộ đề kiểm tra chẩn đoán 2 tầng (12 câu Pre-test / Post-test chuẩn PER)** và xuất thẳng file `.CSV` chạy SPSS.

---

## 🎯 2. DANH MỤC 6 ĐẠI ÁN ĐIỆN TRƯỜNG VẬT LÝ 11 (GDPT 2018)

| Vụ án | Chủ đề & Bối cảnh thực tế | Bẫy ngụy biện của Dr. Sophos | Bản chất Vật lý & Thực nghiệm 60 FPS |
| :--- | :--- | :--- | :--- |
| **Vụ án 1: Cuộc chiến "Kẻ mạnh thắng thế"** | Định luật Coulomb & Điện môi *(Phun sơn tĩnh điện)* | $q_1$ lớn gấp 10 lần $q_2$ nên $F_{12} = 10F_{21}$; nhúng nước tinh khiết lực tăng vọt. | $F_{12} = F_{21} = \frac{k|q_1q_2|}{\varepsilon r^2}$ luôn bằng nhau (Định luật III Newton). Hạt sơn bay nhanh do $m_2 \ll m_1$. Nước cất tinh khiết là điện môi $\varepsilon = 81$ làm giảm lực 81 lần. |
| **Vụ án 2: Bóng ma điện trường** | Cường độ điện trường $E = F/q$ *(Trạm cảnh báo sét sân bay)* | $q$ nằm ở mẫu số nên tăng $q$ gấp đôi thì $E$ giảm một nửa; rút bỏ $q$ thì $E = 0$. | $q$ tăng $n$ lần thì $F$ tăng $n$ lần $\implies E = F/q = \frac{k|Q|}{\varepsilon r^2}$ không đổi. Bấm **[Rút bỏ q]**: $F = 0$ nhưng lưới trường $\vec{E}$ quanh $Q$ vẫn tồn tại khách quan. |
| **Vụ án 3: Điểm mù an toàn** | Nguyên lý chồng chất điện trường *(Đặt vi mạch giữa 2 cực)* | Trung điểm $M$ giữa $+Q$ và $-Q$ có tác dụng đẩy/hút ngược nhau nên triệt tiêu $E_M = 0$. | Tại trung điểm của $(+Q, -Q)$, $\vec{E}_1 \uparrow\uparrow \vec{E}_2$ cùng chiều nên $E_M = 2E_1$. Chỉ giữa hai điện tích cùng dấu $(+Q, +Q)$ thì $\vec{E}_1 \uparrow\downarrow \vec{E}_2$ mới triệt tiêu $E_M = 0$. |
| **Vụ án 4: Đường vòng tốn sức** | Công lực điện $A = qEd$ & Lực thế *(Buồng gia tốc electron)* | Đi đường zíc-zắc dài gấp 3 tốn công gấp 3; bay ngược chiều $\vec{E}$ bị cản (công âm). | Trường tĩnh điện là trường thế: cả 3 đường cho cùng công $A = qEd$. Electron có $q < 0$ đi ngược chiều $\vec{E}$ ($d < 0$) chịu lực $\vec{F} = q\vec{E}$ cùng chiều bay $\implies A > 0$ (tăng tốc). |
| **Vụ án 5: Quỹ đạo giọt mực** | Chuyển động hạt mang điện trong $\vec{E}$ đều *(Máy in phun mực)* | Giọt mực âm bị hút về bản âm và bay nhanh nên quỹ đạo là đường thẳng xiên góc. | Hạt âm bị hút về **bản dương**, chuyển động ném ngang tĩnh điện theo nhánh cong **Parabol** với độ lệch $y = \frac{|q|U}{2md}\left(\frac{L}{v_0}\right)^2$. |
| **Vụ án 6: Năng lượng tự bốc hơi?** | Tụ điện phẳng & Bảo toàn năng lượng *(Máy sốc tim AED / Flash)* | Ngắt nguồn rồi kéo xa bản tụ $2\times$ thì $U$ không đổi, $C$ giảm nửa nên $W = \frac{1}{2}CU^2$ mất một nửa. | Ngắt nguồn $\implies Q = \text{const}$: $C$ giảm nửa làm $U = Q/C$ tăng đôi và $W = \frac{Q^2}{2C}$ **tăng gấp đôi** nhờ nhận công cơ học tay kéo thắng lực hút hai bản tụ! |

---

## 🚀 3. HƯỚNG DẪN KHỞI CHẠY

- **Cách 1 (Local Server):** Chạy `node server.js` và mở `http://localhost:3000` (Trang giáo viên: `http://localhost:3000/?mode=admin`, mã PIN: `10112026`).
- **Cách 2 (Mở trực tiếp):** Nhấp đúp tệp `index.html` trên bất kỳ trình duyệt máy tính hoặc điện thoại nào (Zero-Dependency).
