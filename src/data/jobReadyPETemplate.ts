export interface OpenExamBlock {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  content: string;
}

export const JOBREADY_OPEN_EXAM_BLOCKS: OpenExamBlock[] = [
  {
    id: 'scenario',
    badge: 'Phần 0 • Bối cảnh',
    title: 'Tóm tắt Dự án Tủ: JobReady AI (EXE201)',
    subtitle: 'Dùng để dẫn nhập nhanh hoặc trả lời câu Project Name & Key Characteristics',
    content: `• Tên dự án: JobReady AI – Nền tảng AI Luyện Phỏng Vấn & Tạo CV Chuẩn ATS
• Bối cảnh / Tổ chức thực hiện: Nhóm sinh viên khởi nghiệp (5 thành viên) thuộc môn EXE201 – Trường Đại học FPT (FPTU), hướng tới sinh viên năm 3–4 và người mới tốt nghiệp ngành CNTT/Kinh tế tại Việt Nam.
• Thời gian thực hiện: 14 tuần (1 học kỳ, từ Tuần 1 đến Tuần 14).
• Ngân sách dự kiến: 50.000.000 VNĐ (hoặc $2,000 nếu đề dùng USD).
• Sản phẩm & Tính năng cốt lõi:
  1. AI CV Builder & ATS Scanner: Tạo/chỉnh sửa CV, quét CV PDF/ảnh (OCR) và chấm điểm chuẩn ATS, xuất PDF.
  2. AI Mock Interview (Phỏng vấn thử bằng giọng nói & text): Tích hợp nhận diện giọng nói (VAD) và Google Gemini AI đóng vai HR/Tech Lead, chấm điểm và trả về nhận xét chi tiết.
  3. Ngân hàng câu hỏi phỏng vấn theo vị trí (Web, Mobile, BA, Marketing...) & Cộng đồng nhóm học tập.
  4. Hệ thống tài khoản (Clerk Auth), lưu trữ file (AWS S3) & Thanh toán gói Pro tự động (PayOS).
• Chỉ số thành công mục tiêu: Ra mắt MVP đúng hạn tuần 14, đạt ≥ 500 người dùng đăng ký, ≥ 80% người dùng hài lòng (≥ 4.0/5.0), không vượt quá 50.000.000 VNĐ, uptime ≥ 99%.`,
  },
  {
    id: 'charter',
    badge: 'Tủ 1 • Ra 60% đề',
    title: 'Project Charter (Narrative Charter Statement)',
    subtitle: 'Khớp 100% cấu trúc Request 1 của các đề SU25–SU26',
    content: `1. Project Name:
Phát triển Nền tảng Web "JobReady AI" – Hệ thống Luyện Phỏng Vấn AI & Tạo CV Chuẩn ATS cho Sinh viên.

2. Project Purpose & Justifications:
• Purpose: Xây dựng một nền tảng web ứng dụng AI giúp sinh viên chuẩn bị hồ sơ (CV chuẩn ATS) và luyện tập phỏng vấn thực tế mọi lúc mọi nơi, rút ngắn khoảng cách từ giảng đường đến doanh nghiệp.
• Justification 1 (Nhu cầu thị trường & Sinh viên): Phần lớn sinh viên năm cuối thiếu kỹ năng viết CV vượt qua bộ lọc ATS và lúng túng khi phỏng vấn thật. JobReady AI giải quyết trực tiếp nỗi đau này với chi phí rẻ hơn nhiều so với thuê mentor 1-1.
• Justification 2 (Tính khả thi & Thương mại hóa): Dự án tận dụng hạ tầng AI sẵn có (Google Gemini API), thanh toán tự động qua PayOS và triển khai mô hình Freemium (miễn phí tính năng cơ bản, thu phí gói Pro) giúp tạo doanh thu bền vững cho nhóm khởi nghiệp EXE201.

3. Project Scope:
• In-scope:
  - Xây dựng Web App Responsive (React + TypeScript + Express + PostgreSQL).
  - Module Tạo & Xuất CV PDF chuẩn ATS + Quét OCR CV có sẵn.
  - Module Phỏng vấn thử AI (Voice + Text) với các persona (HR, Technical Lead) và chấm điểm kết quả.
  - Module Đăng nhập (Clerk), Lưu trữ (AWS S3), Thanh toán PayOS và Admin Dashboard.
• Out-of-scope:
  - Không phát triển ứng dụng Mobile Native (iOS/Android) riêng biệt trong giai đoạn 1.
  - Không trực tiếp kết nối tuyển dụng hay đảm bảo cam kết việc làm 100% với doanh nghiệp.
  - Không hỗ trợ đa ngôn ngữ ngoài Tiếng Việt và Tiếng Anh.

4. Project Constraints:
• Scope: Hoàn thành đầy đủ 4 module cốt lõi (CV Builder, AI Interview, Auth/Payment, Admin) đúng danh sách In-scope; không tự ý thêm tính năng Mobile app.
• Time: Tổng thời gian thực hiện là 14 tuần (từ Tuần 1 đến Tuần 14); hoàn thành bản Beta vào Tuần 11 để kịp kiểm thử và ra mắt chính thức ở Tuần 14.
• Cost/Budget: Tổng ngân sách cố định không vượt quá 50.000.000 VNĐ (bao gồm chi phí nhân sự nội bộ quy đổi, API AI, cloud hosting/S3, tên miền và marketing thử nghiệm).
• Quality: Hệ thống đạt độ ổn định Uptime ≥ 99%, thời gian phản hồi AI phỏng vấn < 3 giây, không có lỗi nghiêm trọng (Critical bugs) khi golive, và đạt mức hài lòng người dùng ≥ 4.0/5.0.

5. High-level Assumptions & Risks:
• Assumptions: Đội ngũ 5 thành viên làm việc ổn định 15–20 giờ/tuần; Google Gemini API và PayOS hoạt động ổn định trong suốt quá trình triển khai.
• High-level Risks: Chi phí gọi Gemini API tăng đột biến khi nhiều người dùng thử; độ trễ micro/VAD trên một số trình duyệt cũ; trễ tiến độ tích hợp thanh toán.`,
  },
  {
    id: 'objectives',
    badge: 'Tủ 2 • Ra 53% đề',
    title: 'Project Objectives & Success Criteria (SMART)',
    subtitle: 'Đầy đủ 2–3 mục tiêu SMART + Bảng đo lường (Indicator, Who, When, Method)',
    content: `Mục tiêu 1 (Tiến độ & Sản phẩm - Time/Scope):
Hoàn thiện và ra mắt phiên bản MVP của nền tảng JobReady AI với đầy đủ 4 tính năng cốt lõi (CV Builder, AI Mock Interview, Auth/PayOS, Admin Dashboard) trong vòng 14 tuần với ngân sách không quá 50.000.000 VNĐ.
• Indicator (Chỉ số): 100% tính năng In-scope vượt qua UAT; tổng chi phí thực tế ≤ 50.000.000 VNĐ; hoàn thành trước ngày kết thúc Tuần 14.
• Who will measure: Project Manager (PM) & QA Lead.
• When: Cuối mỗi Sprint (2 tuần/lần) và tại mốc Release Tuần 14.
• Method: Kiểm tra Checklist tính năng trên Jira/Trello, đối chiếu hóa đơn chi phí thực tế và biên bản nghiệm thu UAT.

Mục tiêu 2 (Tăng trưởng & Mức độ sử dụng - Adoption):
Thu hút tối thiểu 500 sinh viên đăng ký tài khoản và hoàn thành ít nhất 300 lượt phỏng vấn thử AI hoặc tạo CV trong vòng 4 tuần đầu sau khi ra mắt.
• Indicator (Chỉ số): Số lượng user đăng ký mới (≥ 500) và số phiên phỏng vấn/CV được tạo (≥ 300).
• Who will measure: Marketing Lead & Backend Developer.
• When: Hàng tuần trong giai đoạn Launch (Tuần 12–14 và 4 tuần sau golive).
• Method: Theo dõi số liệu trực tiếp trên Admin Dashboard & Google Analytics / PostgreSQL logs.

Mục tiêu 3 (Chất lượng & Hài lòng người dùng - Quality):
Đạt điểm đánh giá mức độ hài lòng của người dùng từ 4.0/5.0 trở lên và tỷ lệ lỗi nghiêm trọng (Critical bugs) bằng 0 khi vận hành chính thức.
• Indicator (Chỉ số): Điểm khảo sát trung bình ≥ 4.0/5.0; số lượng Critical bugs = 0.
• Who will measure: QA Lead & Product Owner / PM.
• When: Sau đợt Beta Test (Tuần 12) và cuối Tuần 14.
• Method: Gửi Google Form khảo sát người dùng sau buổi phỏng vấn AI + thống kê bug từ hệ thống log server.`,
  },
  {
    id: 'raci',
    badge: 'Tủ 3 • Ra 40% đề',
    title: 'RACI Chart (Ma trận phân quyền 10 Tasks)',
    subtitle: '4–5 vai trò chuẩn đội dự án phần mềm + đúng 1 A mỗi hàng',
    content: `1. Định nghĩa các vai trò (Roles):
• PM (Project Manager): Quản lý tiến độ, ngân sách, rủi ro và điều phối chung.
• BA / UI-UX (Business Analyst & Designer): Phân tích yêu cầu, thiết kế giao diện Figma (CV Builder, Interview UI).
• Dev (Fullstack & AI Developer): Lập trình Frontend (React), Backend (Express/PostgreSQL), tích hợp Gemini AI & PayOS.
• QA (Quality Assurance / Tester): Viết test case, kiểm thử chức năng, test giọng nói VAD và hiệu năng.
• Sponsor / Mentor (Giảng viên hướng dẫn EXE201): Phê duyệt định hướng, ngân sách và nghiệm thu sản phẩm cuối kỳ.

2. Bảng RACI Chart (Quy tắc: Mỗi hàng đúng 1 A, ≥ 1 R):
| STT | Work Package / Task | PM | BA/UX | Dev | QA | Sponsor |
|---|---|---|---|---|---|---|
| 1 | Lập Project Charter & Xác định phạm vi | A | C | C | I | R |
| 2 | Khảo sát nhu cầu sinh viên & Viết SRS | A | R | C | I | I |
| 3 | Thiết kế UI/UX (CV Builder & Interview Room) | I | R | C | C | A |
| 4 | Thiết kế Database Schema (PostgreSQL) & API | I | C | R | I | A* (hoặc PM=A) |
| 5 | Phát triển Module AI CV Builder & OCR PDF | A | C | R | I | I |
| 6 | Phát triển Module AI Mock Interview (Gemini + VAD) | A | C | R | I | I |
| 7 | Tích hợp Clerk Auth, AWS S3 & Thanh toán PayOS | A | I | R | C | I |
| 8 | Kiểm thử hệ thống (Unit Test, Voice Test, UAT) | A | C | C | R | I |
| 9 | Triển khai Production (Deploy) & Cấu hình bảo mật | A | I | R | C | I |
| 10 | Truyền thông ra mắt & Thu thập phản hồi người dùng | R | C | I | I | A |

*(Lưu ý khi điền thi: Ở hàng 4 nên để PM = A, Dev = R, BA/UX = C, QA = I, Sponsor = I để đồng nhất PM chịu trách nhiệm thực thi kỹ thuật; Sponsor chỉ A ở các mốc phê duyệt/nghiệm thu lớn như Charter hoặc Release).*`,
  },
  {
    id: 'cost',
    badge: 'Tủ 4 • Ra 33% đề',
    title: 'Cost & Budget Plan (Tổng ngân sách: 50.000.000 VNĐ)',
    subtitle: '6 hạng mục chi phí thực tế của JobReady AI kèm phương pháp ước tính',
    content: `| STT | Hạng mục chi phí (Cost Item) | Mô tả (Description) | Ước tính (VNĐ) | Phương pháp ước tính (Method/Basis) | Người phụ trách (PIC) |
|---|---|---|---|---|---|
| 1 | Phát triển phần mềm (Development Effort) | Chi phí nhân công quy đổi cho Frontend (React), Backend (Express), Database & tích hợp tính năng trong 14 tuần. | 25.000.000 | Bottom-up Estimating (ước tính theo số man-hours của từng module x đơn giá sinh viên/part-time). | PM & Tech Lead |
| 2 | Hạ tầng Cloud, Lưu trữ & Tên miền | Thuê VPS/Server deploy backend, PostgreSQL, AWS S3 lưu file CV/Audio và tên miền jobready.ai. | 5.000.000 | Analogous / Vendor Quote (dựa trên bảng giá AWS S3, Render/Vercel & nhà cung cấp domain). | DevOps / Backend Dev |
| 3 | Chi phí AI API (Google Gemini & OCR) | Phí gọi API Gemini tạo câu hỏi, chấm điểm phỏng vấn và phân tích CV trong giai đoạn test & launch. | 6.000.000 | Parametric Estimating (ước tính số token trung bình/phiên phỏng vấn x 1.000 phiên dự kiến). | AI Developer |
| 4 | Thiết kế UI/UX & Kiểm thử (Design & QA) | Thiết kế giao diện Figma, mua icon/asset bản quyền và kiểm thử đa trình duyệt/thiết bị. | 5.000.000 | Bottom-up Estimating (công thiết kế màn hình + công viết và chạy test case). | BA/UI-UX & QA Lead |
| 5 | Marketing & Ra mắt sản phẩm (Launch) | Chạy quảng cáo mạng xã hội, thiết kế ấn phẩm truyền thông trong cộng đồng sinh viên FPTU và tổ chức minigame. | 4.000.000 | Analogous Estimating (tham khảo chi phí chiến dịch ra mắt của các nhóm EXE201 khóa trước). | Marketing Lead |
| 6 | Dự phòng rủi ro (Contingency Reserve - 10%) | Khoản dự phòng nếu phát sinh tăng lưu lượng API AI đột biến hoặc cần thuê thêm server. | 5.000.000 | Reserve Analysis (10% tổng ngân sách 50.000.000 VNĐ). | Project Manager (PM) |
| | TỔNG CỘNG | | 50.000.000 | | |`,
  },
  {
    id: 'risk',
    badge: 'Tủ 5 • Ra 60% đề',
    title: 'Risk Register (4 Rủi ro sát thực tế JobReady AI)',
    subtitle: 'Đầy đủ Title, Description, Impacts (Scope/Quality, Time, Cost) & Mitigation/Contingency',
    content: `| STT | Tên rủi ro (Risk Title) | Mô tả (Description) | Tác động (Possible Impacts) | Kế hoạch ứng phó (Mitigation & Contingency Plan) |
|---|---|---|---|---|
| 1 | Quá tải hoặc tăng chi phí Google Gemini API | Khi nhiều sinh viên vào luyện phỏng vấn cùng lúc, lượng request vượt quota miễn phí/dự toán hoặc API phản hồi chậm (>5s). | • Quality: Trải nghiệm phỏng vấn bị gián đoạn, lag.<br>• Cost: Vượt ngân sách 6.000.000 VNĐ cho API. | • Mitigation: Giới hạn số lượt phỏng vấn miễn phí/ngày (rate-limit), tối ưu prompt ngắn gọn và cache bộ câu hỏi tĩnh.<br>• Contingency: Kích hoạt quỹ dự phòng 5 triệu VNĐ để nâng cấp hạn mức API hoặc chuyển sang model nhẹ hơn (Gemini Flash) cho luồng cơ bản. |
| 2 | Lỗi nhận diện giọng nói (VAD/Mic) trên một số trình duyệt | Người dùng bật mic nhưng trình duyệt (Safari/thiết bị cũ) chặn quyền hoặc môi trường ồn làm VAD ngắt câu sai. | • Quality: Chấm điểm AI thiếu chính xác, điểm hài lòng < 4.0/5.0.<br>• Scope: Phải sửa lại luồng thu âm. | • Mitigation: Kiểm thử sớm trên Chrome, Edge, Safari từ Tuần 9; bổ sung hướng dẫn cấp quyền mic và chế độ gõ text dự phòng.<br>• Contingency: Tự động bật fallback cho phép ứng viên nhập câu trả lời bằng text nếu không nhận được tín hiệu mic sau 5 giây. |
| 3 | Lỗ hổng bảo mật CV người dùng hoặc lỗi Webhook PayOS | Dữ liệu CV chứa thông tin cá nhân bị truy cập trái phép hoặc thanh toán PayOS thành công nhưng hệ thống chưa nâng cấp gói Pro. | • Quality/Scope: Mất uy tín, vi phạm cam kết bảo mật.<br>• Time: Mất thời gian xử lý sự cố thủ công. | • Mitigation: Dùng Presigned URL của AWS S3, xác thực qua Clerk JWT, kiểm tra chữ ký Webhook PayOS và log giao dịch đầy đủ.<br>• Contingency: Tạm khóa endpoint bị ảnh hưởng, đối soát giao dịch PayOS và kích hoạt gói Pro thủ công cho user trong vòng 30 phút. |
| 4 | Trễ tiến độ tích hợp ở Tuần 10–12 (gần deadline EXE201) | Thành viên bận lịch thi môn khác hoặc phát sinh nhiều bug khi ghép Frontend – Backend – AI cùng lúc. | • Time: Trễ mốc Beta Tuần 11 và Golive Tuần 14.<br>• Scope: Không kịp hoàn thiện tính năng phụ. | • Mitigation: Chia Sprint 2 tuần rõ ràng, họp stand-up 2 lần/tuần để phát hiện sớm task chậm; chốt feature freeze ở cuối Tuần 11.<br>• Contingency: Áp dụng Fast-tracking (test song song từng module đã xong) hoặc cắt giảm tính năng phụ (nhóm cộng đồng) để ưu tiên 100% cho CV Builder & AI Interview. |`,
  },
  {
    id: 'milestones',
    badge: 'Tủ 6 • Hot FA25–SU26',
    title: 'Milestones & Activity Sequencing (10 Activities + FS/SS/FF/SF)',
    subtitle: '3 Milestones chính + 10 hoạt động của Giai đoạn Triển khai (Execution)',
    content: `1. Ba Milestones chính của dự án JobReady AI:
• Milestone 1 (Tuần 2): Hoàn thành Khởi động & Phân tích (Chốt Project Charter, SRS, Thiết kế Database & UI/UX Figma).
• Milestone 2 (Tuần 10): Hoàn thành Phát triển sản phẩm cốt lõi MVP (Xong CV Builder, AI Mock Interview, Clerk Auth & PayOS).
• Milestone 3 (Tuần 14): Hoàn thành Kiểm thử, Ra mắt & Nghiệm thu (Hoàn tất UAT, Deploy Production, đạt 500 user đầu tiên).

2. Chọn Milestone 2 (Phát triển MVP) — Danh sách 10 hoạt động & Trình tự (Sequencing):
| STT | Mã | Tên hoạt động (Activity) | Phụ thuộc (Predecessor) | Quan hệ (Dependency) | Giải thích ngắn |
|---|---|---|---|---|---|
| 1 | A1 | Khởi tạo Repo, cấu hình Server Express & PostgreSQL | - | Start | Bắt đầu phát triển |
| 2 | A2 | Thiết kế & chạy Migration Database Schema | A1 | FS (Finish-to-Start) | Có DB mới tạo bảng và kết nối API |
| 3 | A3 | Xây dựng UI khung Frontend (React + Tailwind) | A1 | SS (Start-to-Start) | Team FE dựng UI song song khi BE dựng DB |
| 4 | A4 | Tích hợp Clerk Auth & phân quyền User/Admin | A2 | FS (Finish-to-Start) | Cần bảng Users trong DB hoàn chỉnh |
| 5 | A5 | Phát triển Module AI CV Builder & Export PDF | A3, A4 | FS (Finish-to-Start) | Cần có UI khung và Auth để lưu CV theo user |
| 6 | A6 | Phát triển Module AI Mock Interview (Gemini + VAD) | A4 | SS (Start-to-Start) | Làm song song với A5 sau khi xong Auth |
| 7 | A7 | Tích hợp lưu trữ file CV/Audio lên AWS S3 | A5 | FF (Finish-to-Finish) | Cần hoàn thành cùng lúc với lưu CV để đồng bộ |
| 8 | A8 | Tích hợp cổng thanh toán PayOS & Gói Pro | A5, A6 | FS (Finish-to-Start) | Cần xong 2 tính năng lõi mới gắn paywall Pro |
| 9 | A9 | Viết & chạy Test (Unit Test, API Test, Voice Test) | A8 | FS (Finish-to-Start) | Đủ luồng mới test tích hợp toàn hệ thống |
| 10 | A10 | Sửa lỗi (Bug fixing) & Đóng gói bản Beta | A9 | SF/FS (hoặc FS) | Nghiệm thu dứt điểm bug trước khi qua Milestone 3 |

*(Gợi ý: Trong bài thi, bạn có thể dùng chủ yếu FS và lồng 2–3 chỗ SS/FF để ăn trọn điểm phân biệt các loại quan hệ mà vẫn logic 100%.)*`,
  },
  {
    id: 'comm',
    badge: 'Tủ 7 • Ra 20% đề',
    title: 'Communication Plan (Kế hoạch truyền thông)',
    subtitle: '3 nhóm Stakeholder + Bảng thông tin đầy đủ 6 cột',
    content: `1. Phân loại 3 nhóm bên liên quan (Stakeholders):
• Project-Internal Stakeholder: Đội ngũ phát triển (PM, BA/UI-UX, Developers, QA).
• Organisation-Internal Stakeholder: Giảng viên hướng dẫn EXE201 / Hội đồng đánh giá bộ môn Khởi nghiệp FPTU.
• External Stakeholder: Sinh viên dùng thử (End-users) & Nhà cung cấp dịch vụ bên thứ ba (PayOS, AWS, Google Cloud).

2. Bảng Communication Plan:
| Bên liên quan | Thông tin cần truyền đạt | Mục đích | Tần suất | Kênh / Phương thức | Người phụ trách |
|---|---|---|---|---|---|
| Đội ngũ phát triển (Team 5 người) | Tiến độ task Sprint, blocker kỹ thuật, thay đổi API/UI. | Đồng bộ công việc, giải quyết vướng mắc kịp thời. | 2 lần/tuần (Thứ 3 & Thứ 6) | Họp online Google Meet / Discord + Trello/Jira | Project Manager (PM) |
| Giảng viên hướng dẫn (Mentor EXE201) | Báo cáo tiến độ Milestone, demo sản phẩm, ngân sách & rủi ro lớn. | Xin phê duyệt định hướng và nhận góp ý cải tiến. | 2 tuần/lần (Cuối mỗi Sprint) | Họp trực tiếp tại lớp / Google Meet + Slide PDF | PM & BA |
| Sinh viên dùng thử (End-users) | Hướng dẫn dùng tính năng mới, thông báo bảo trì, khảo sát góp ý. | Thu hút người dùng và cải thiện chất lượng AI/CV. | Hàng tuần / Khi ra tính năng mới | Fanpage, Group sinh viên FPTU, Email & In-app Notification | Marketing Lead |
| Đối tác kỹ thuật (PayOS / Cloud) | Yêu cầu duyệt tài khoản doanh nghiệp, xử lý sự cố API/Webhook. | Đảm bảo thanh toán và hạ tầng vận hành ổn định. | Khi phát sinh sự cố / Cần xác minh | Email hỗ trợ kỹ thuật / Ticket Portal | Backend Developer |`,
  },
  {
    id: 'stakeholders_qa',
    badge: 'Tủ 8 • Dạng phụ',
    title: 'Stakeholders (Power/Interest) & QA/QC Activities',
    subtitle: 'Phòng trường hợp đề hỏi riêng Stakeholders hoặc 5 hoạt động QA/QC',
    content: `A. Phân tích 4 Stakeholders chính (Nếu đề hỏi Power/Interest & Engagement):
1. Giảng viên hướng dẫn / Hội đồng EXE201: High Power – High Interest | Engagement: Supportive | Strategy: Manage Closely (Báo cáo định kỳ 2 tuần/lần, demo sớm để lấy feedback).
2. Nhóm phát triển (Developers & UI/UX): High Power – High Interest | Engagement: Leading/Supportive | Strategy: Manage Closely (Giao tiếp hàng ngày qua Discord/Meet, phân công RACI rõ ràng).
3. Sinh viên sử dụng nền tảng (End-users): Low Power – High Interest | Engagement: Neutral/Supportive | Strategy: Keep Informed (Tạo form feedback, gửi thông báo tính năng mới).
4. Nhà cung cấp hạ tầng (Google Gemini, PayOS, AWS): High Power – Low Interest | Engagement: Neutral | Strategy: Keep Satisfied (Tuân thủ đúng điều khoản API, thanh toán đúng hạn).

B. 5 Hoạt động QA/QC (Nếu đề hỏi riêng Quality Assurance & Quality Control):
1. [QA] Code Review & ESLint/Prettier Check: Kiểm tra chéo pull request trước khi merge để đảm bảo code sạch, không lỗi cú pháp (Thực hiện: Trước mỗi lần merge vào nhánh main).
2. [QA] Xây dựng Checklist & Test Plan chuẩn: Chuẩn hóa quy trình viết test case cho CV Builder, PayOS và luồng phỏng vấn (Thực hiện: Giai đoạn Planning - Tuần 4).
3. [QC] Kiểm thử chức năng & Tích hợp API (Integration Testing): Test thực tế luồng tạo CV, xuất PDF, thanh toán PayOS sandbox/production (Thực hiện: Cuối mỗi Sprint).
4. [QC] Kiểm thử giọng nói & độ trễ AI (Voice/VAD & Performance Testing): Đo thời gian phản hồi Gemini API (<3s) và độ nhạy mic trên Chrome/Safari/Edge (Thực hiện: Tuần 10–12).
5. [QC] User Acceptance Testing (UAT): Mời 20–30 sinh viên dùng thử thực tế và điền khảo sát lỗi/mức độ hài lòng (Thực hiện: Tuần 12–13 trước khi Golive).`,
  },
];
