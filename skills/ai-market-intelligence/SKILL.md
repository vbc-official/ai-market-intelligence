---
name: ai-market-intelligence
description: "Tổng hợp diễn biến thị trường theo ngành: phân tích PESTEL & Porter's Five Forces, theo dõi tín hiệu vĩ mô và ngành, đánh giá động lực tăng trưởng TAM/SAM, phân tích thay đổi pháp lý và hành vi tiêu dùng tại Việt Nam/Đông Nam Á kèm mức độ tin cậy và trích dẫn nguồn."
metadata:
  code: "AI-51"
  title: "AI Market Intelligence"
  group: "Có thể thu phí"
  priority: null
  score: null
  target_users: "Nhà quản lý, nhà đầu tư"
  menu_categories: ["New Skills", "Marketing", "Data & Analytics"]
  version: "1.0.0"
---

# AI Market Intelligence - Tổng hợp diễn biến thị trường theo ngành

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill cung cấp quy trình tình báo thị trường (Market Intelligence) có cấu trúc cho nhà quản lý và nhà đầu tư, tập trung vào bối cảnh Việt Nam và Đông Nam Á (SEA), kết hợp khung phân tích vĩ mô (PESTEL), cấu trúc ngành (Porter's Five Forces), quy mô thị trường (TAM/SAM) và đánh giá độ tin cậy nguồn tin.

## Khi nào kích hoạt (When to Use)

- Khi cần bản tin tổng hợp diễn biến thị trường định kỳ (tuần/tháng/quý) cho một ngành cụ thể tại Việt Nam hoặc khu vực SEA.
- Khi cần đánh giá tác động của chính sách pháp lý mới, biến động vĩ mô hoặc dịch chuyển hành vi người tiêu dùng lên mô hình kinh doanh.
- Khi cần phân tích cấu trúc hấp dẫn của ngành bằng PESTEL và Porter's Five Forces trước khi ra quyết định đầu tư hoặc mở rộng thị trường.
- Khi cần ước lượng và phân rã động lực tăng trưởng TAM/SAM/SOM từ dữ liệu thứ cấp có trích dẫn nguồn.
- Khi cần lập danh mục chỉ báo cảnh báo sớm (Watchlist) để theo dõi rủi ro ngành trong 6-12 tháng tới.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chỉ nêu tên ngành hoặc câu hỏi mở, áp dụng các mặc định sau và nêu rõ phạm vi giả định:

| Nhóm thông tin | Đầu vào kỳ vọng | Mặc định thông minh (Smart Defaults) |
|---|---|---|
| **Ngành & Phân khúc** | Tên ngành, mã ngành hoặc chuỗi giá trị quan tâm | Phân tích theo chuỗi giá trị cốt lõi (Cung ứng -> Phân phối -> Tiêu dùng cuối) |
| **Phạm vi địa lý** | Việt Nam, SEA hoặc tỉnh/thành phố trọng điểm | Việt Nam (trọng tâm TP.HCM & Hà Nội) + đối chiếu xu hướng ASEAN-6 |
| **Khung thời gian** | Kỳ theo dõi (quý hiện tại, 12 tháng tới, 3-5 năm) | Tín hiệu 3-6 tháng gần nhất & triển vọng 12-24 tháng |
| **Góc nhìn ra quyết định** | Điều hành doanh nghiệp (CEO/CMO) hoặc Đầu tư (VC/PE) | Cân bằng giữa rủi ro biên lợi nhuận, tốc độ tăng trưởng và rào cản gia nhập |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Quét tín hiệu vĩ mô & Ngành (Macro & Sector Signals)
1. Thu thập và phân nhóm các sự kiện trọng yếu trong kỳ theo 3 tầng:
   - **Vĩ mô**: Tăng trưởng GDP, lạm phát, lãi suất, tỷ giá, dòng vốn FDI, chỉ số bán lẻ hàng hóa & dịch vụ.
   - **Chính sách & Pháp lý**: Nghị định, thông tư mới, chính sách thuế, quy chuẩn ngành tại Việt Nam/SEA.
   - **Ngành & Công nghệ**: Thương vụ M&A/gọi vốn, ra mắt công nghệ mới, biến động giá nguyên vật liệu và chuỗi cung ứng.

### Bước 2: Phân tích PESTEL (Bối cảnh Việt Nam / SEA)
Đánh giá tác động (`Tích cực` / `Trung tính` / `Tiêu cực`) và mức độ ảnh hưởng (`Cao` / `Trung bình` / `Thấp`) trên 6 trụ cột:
- **P (Political)** & **L (Legal/Regulatory)**: Ổn định chính sách, ưu đãi thuế, quy định bảo vệ dữ liệu cá nhân, hóa đơn điện tử, tiêu chuẩn xanh.
- **E (Economic)**: Sức mua hộ gia đình, lãi suất vay doanh nghiệp, chi phí logistics.
- **S (Social/Consumer Shift)**: Nhân khẩu học, đô thị hóa, chuyển dịch từ offline sang social commerce/livestream, nhạy cảm giá.
- **T (Technological)**: Ứng dụng AI, thanh toán không tiền mặt (VietQR/ví điện tử), hạ tầng dữ liệu.
- **E (Environmental/ESG)**: Cam kết Net Zero, yêu cầu truy xuất nguồn gốc và bao bì bền vững.

### Bước 3: Đánh giá cấu trúc ngành theo Porter's Five Forces
Chấm điểm áp lực (1-5) và giải thích nguyên nhân cho 5 lực lượng:
1. Nguy cơ từ đối thủ mới gia nhập (rào cản vốn, giấy phép con, hiệu ứng mạng, độ phủ phân phối).
2. Quyền lực thương lượng của nhà cung cấp (mức độ phụ thuộc nguyên liệu nhập khẩu, số lượng nhà cung cấp thay thế).
3. Quyền lực thương lượng của khách hàng/kênh phân phối (chi phí chuyển đổi, độ tập trung của sàn TMĐT/chuỗi bán lẻ hiện đại).
4. Nguy cơ từ sản phẩm/dịch vụ thay thế.
5. Cường độ cạnh tranh giữa các doanh nghiệp hiện hữu (cuộc chiến giá hay cạnh tranh bằng thương hiệu/công nghệ).

### Bước 4: Đánh giá động lực tăng trưởng TAM / SAM
1. Trình bày quy mô thị trường hiện tại (TAM/SAM) theo phương pháp Top-down hoặc Bottom-up, ghi rõ năm gốc, đơn vị tiền tệ và nguồn tham chiếu.
2. Phân tách các động lực tăng trưởng chính (Growth Drivers) và lực cản (Headwinds) trong 12-24 tháng tới.
3. Mô phỏng 3 kịch bản tăng trưởng (Cơ sở / Tích cực / Thận trọng) dựa trên các biến số vĩ mô nhạy cảm nhất (lãi suất, sức mua, tốc độ số hóa).

### Bước 5: Xếp hạng độ tin cậy & Tổng hợp khuyến nghị điều hành
Gán nhãn độ tin cậy cho từng nhận định quan trọng:
- **Cao (High)**: Có số liệu từ cơ quan thống kê chính thống (GSO, Bộ ngành, Ngân hàng Thế giới, báo cáo kiểm toán/niêm yết).
- **Trung bình (Medium)**: Báo cáo nghiên cứu thị trường uy tín, khảo sát mẫu vừa, nhiều nguồn báo chí độc lập xác nhận.
- **Thấp (Low)**: Tin đồn thị trường, quan sát sơ bộ hoặc nguồn đơn lẻ chưa kiểm chứng (cần ghi chú rõ là giả thuyết).
- Gắn kèm **Checklist hành động cho Lãnh đạo / Nhà đầu tư**: những quyết định nên thực hiện ngay, những giả thuyết cần kiểm chứng thêm trước khi giải ngân.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

1. **Executive Brief (Tóm tắt điều hành)**: 3-5 thông điệp cốt lõi (So What?) kèm mức độ tin cậy và tác động chiến lược.
2. **Bảng theo dõi tín hiệu Vĩ mô & Pháp lý**: Các biến số mới nhất ảnh hưởng trực tiếp đến ngành.
3. **Ma trận PESTEL & Porter's Five Forces**: Đánh giá có chấm điểm và luận giải súc tích.
4. **Động lực TAM/SAM & Dịch chuyển hành vi tiêu dùng**: Cơ hội tăng trưởng và phân khúc đang mở rộng.
5. **Kịch bản thị trường (Cơ sở / Tích cực / Thận trọng)**: Dự phóng tác động đến doanh thu và biên lợi nhuận ngành trong 12 tháng tới.
6. **Khuyến nghị chiến lược & Danh mục theo dõi (Watchlist)**: Các chỉ báo cần tiếp tục theo dõi trong kỳ tới cùng danh sách nguồn trích dẫn.
7. **Giới hạn dữ liệu & Giả định mở (Data Limitations)**: Liệt kê rõ các mảng số liệu chưa có thống kê chính thức để đội ngũ nghiên cứu tiếp tục thu thập.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] Mọi số liệu quy mô thị trường (TAM/SAM), tăng trưởng (%) đều ghi rõ năm dữ liệu, đơn vị tiền tệ và nguồn gốc.
- [ ] Phân biệt rạch ròi giữa **sự kiện đã xác thực (Fact)**, **xu hướng suy luận (Inference)** và **dự báo (Forecast)**.
- [ ] Mỗi nhận định chiến lược đều gắn nhãn mức độ tin cậy (`Cao` / `Trung bình` / `Thấp`).
- [ ] Nội dung PESTEL và hành vi tiêu dùng phản ánh đúng đặc thù thực tế tại Việt Nam / Đông Nam Á, không dịch máy móc số liệu Âu-Mỹ.
- [ ] Không bịa đặt tên báo cáo, số hiệu văn bản pháp luật hoặc đường dẫn nguồn nếu chưa kiểm chứng.
- [ ] Đã đối chiếu đầy đủ cả 5 lực lượng cạnh tranh của Porter và chỉ ra ít nhất 2 chỉ báo cần theo dõi trong kỳ tiếp theo.
- [ ] Tuân thủ đầy đủ biểu mẫu trình bày tại [references/templates.md](./references/templates.md).

### Nguyên tắc trích dẫn & Minh bạch nguồn tin
- Ưu tiên nguồn sơ cấp và tổ chức uy tín tại Việt Nam/khu vực (Tổng cục Thống kê GSO, Ngân hàng Nhà nước, Bộ Công Thương, World Bank, ADB, báo cáo tài chính doanh nghiệp niêm yết).
- Khi sử dụng số liệu ước tính từ nhiều nguồn có độ lệch lớn, trình bày theo khoảng giá trị (range) và giải thích sự khác biệt về phạm vi định nghĩa thị trường.
- Mọi giả định dùng để quy đổi TAM sang SAM phải nêu rõ công thức và tỷ lệ lọc.
- Ghi rõ ngày truy cập hoặc kỳ phát hành của từng tài liệu tham khảo để nhà quản lý đánh giá tính thời sự của dữ liệu.
- Đánh dấu `[Cần kiểm chứng]` đối với các tín hiệu thu thập từ mạng xã hội hoặc hội thảo ngành chưa có số liệu đối chứng độc lập.
- Lưu trữ bảng tổng hợp nguồn tin kèm đường dẫn hoặc mã báo cáo để đội ngũ phân tích có thể tái kiểm tra khi cập nhật định kỳ.
- Tránh suy diễn nguyên nhân - kết quả đơn tuyến nếu thị trường đang chịu tác động đồng thời từ nhiều biến số vĩ mô.
