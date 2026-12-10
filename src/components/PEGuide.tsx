import { useState } from 'react';
import { JOBREADY_OPEN_EXAM_BLOCKS } from '../data/jobReadyPETemplate';
import { PE_WORKED_EXAMPLES } from '../data/peWorkedExamples';
import { PE_ANSWER_FORMS_BILINGUAL, PE_EXAM_SCENARIO_TOPICS, PE_EXAM_TOPIC_SUMMARY } from '../data/peAnswerForms';

// =====================================================
// DATA: Hướng dẫn từng loại câu hỏi PE PMG201c
// =====================================================

interface Section {
  id: string;
  icon: string;
  title: string;
  weight: string;
  color: string;
  whatIsIt: string;
  dataSource: string[];
  steps: string[];
  criteria?: string[];
  keywords: string[];
  template?: string;
  tips: string[];
  formula?: string[];
}

const PE_SECTIONS: Section[] = [
  {
    id: 'charter',
    icon: '📋',
    title: 'Project Charter',
    weight: '20–25%',
    color: 'blue',
    whatIsIt:
      'Tài liệu chính thức phê duyệt dự án. Thường yêu cầu viết 5–7 mục theo kịch bản.',
    dataSource: [
      'Tên tổ chức / thương hiệu trong kịch bản',
      'Mục tiêu kinh doanh được nêu (tăng doanh thu, mở rộng thị trường...)',
      'Số liệu ngân sách, timeline được cho sẵn',
      'Danh sách stakeholders được đề cập',
      'KPI / success criteria nếu có',
    ],
    steps: [
      '1. Project Name: Đặt tên theo "Dự án [hành động] [đối tượng] [phạm vi]"',
      '2. Justification: Nêu 3–4 lý do dựa vào lợi ích kinh doanh (doanh thu, thương hiệu, thị trường)',
      '3. Scope: Nêu rõ IN SCOPE (những gì làm) và OUT OF SCOPE (những gì không làm)',
      '4. Constraints: Phân loại theo 4 ràng buộc: Scope / Time / Cost / Quality',
      '5. Objectives: Dùng công thức SMART (Specific – Measurable – Achievable – Relevant – Time-bound)',
      '6. Stakeholders: Liệt kê tên + vai trò + ảnh hưởng (nội bộ / ngoại bộ)',
      '7. Deliverables: Sản phẩm cụ thể bàn giao (không phải hoạt động)',
      '8. Assumptions: Các giả định (điều kiện được coi là đúng mà không cần chứng minh)',
      '9. Risks: Rủi ro tiềm năng (high-level)',
    ],
    criteria: [
      'Đặt tên dự án đúng trọng tâm (phản ánh hành động + sản phẩm/dịch vụ trong kịch bản)',
      'Nêu rõ Purpose (mục đích tổng thể) VÀ ít nhất 2 Reasons (lý do kinh doanh/xã hội thuyết phục)',
      'Đủ cả 4 ràng buộc Constraints: Scope (có In-scope & Out-of-scope), Time (mốc/thời hạn), Cost (đúng con số ngân sách), Quality (đúng KPI/tiêu chuẩn đề cho)',
      'Số liệu, tên tổ chức, chỉ số phải khớp 100% với kịch bản đề bài (không tự bịa mâu thuẫn với đề)',
    ],
    keywords: [
      'Business justification', 'Strategic alignment', 'SMART objectives',
      'In-scope / Out-of-scope', 'Constraints (Scope/Time/Cost/Quality)',
      'Deliverables', 'Assumptions', 'Key stakeholders',
      'Success criteria', 'High-level risks',
    ],
    template: `**Project Name:** [Tên dự án]
**Project Manager:** [Tên PM]
**Sponsor:** [Tên Sponsor]
**Start Date:** [dd/mm/yyyy]  **End Date:** [dd/mm/yyyy]
**Budget:** [Số tiền]

**Justification:** [Lý do kinh doanh – tại sao làm dự án này]

**Objectives:**
- [Mục tiêu 1 – viết theo SMART]
- [Mục tiêu 2]

**Scope:**
- In-scope: [Danh sách việc làm]
- Out-of-scope: [Danh sách việc không làm]

**Deliverables:** [Sản phẩm bàn giao]

**Constraints:**
- Scope: ...  - Time: ...  - Cost: ...  - Quality: ...

**Assumptions:** [Giả định]
**High-level Risks:** [Rủi ro cấp cao]`,
    tips: [
      '✅ Viết Objectives theo SMART: "Tăng X% trong Y tháng" thay vì "tăng doanh thu"',
      '✅ Constraints phải có đủ 4 loại: Scope / Time / Cost / Quality',
      '✅ Deliverables là danh từ (sản phẩm), không phải động từ (hoạt động)',
      '✅ Assumptions: điều bạn giả định là đúng (nhà cung cấp đáng tin cậy, ngân sách được phê duyệt...)',
      '❌ Tránh viết Objectives chung chung không đo lường được',
    ],
  },
  {
    id: 'wbs',
    icon: '🌳',
    title: 'WBS – Work Breakdown Structure',
    weight: '15–20%',
    color: 'green',
    whatIsIt:
      'Phân rã công việc từ trên xuống dưới theo cấu trúc cây. Level 1 = Project, Level 2 = Phase/Deliverable, Level 3+ = Work Package.',
    dataSource: [
      'Scope / Deliverables trong kịch bản',
      'Các giai đoạn được nhắc đến (khảo sát, thiết kế, thi công, marketing...)',
      'Các phòng ban / nhóm chịu trách nhiệm',
    ],
    steps: [
      '1. Level 1: Tên dự án (gốc cây)',
      '2. Level 2: Phân theo Phase (Giai đoạn) hoặc Deliverable (Sản phẩm)',
      '3. Level 3: Work Package – công việc nhỏ nhất có thể giao, ước tính chi phí/thời gian',
      '4. Đặt mã WBS: 1.0 / 1.1 / 1.1.1 / 1.1.2...',
      '5. 100% Rule: Tổng công việc Level 3 = 100% công việc Level 2 cha',
    ],
    criteria: [
      'Đảm bảo đủ số cấp (thường 3–5 levels) và đánh số phân cấp chuẩn (1.0, 1.1, 1.1.1...)',
      'Áp dụng 100% Rule: bao phủ toàn bộ In-scope của đề bài, không bỏ sót phần việc nào và không thêm việc Out-of-scope',
      'Dùng danh từ / cụm danh từ chỉ sản phẩm bàn giao (Deliverable-oriented), không viết dạng câu động từ',
      'Có nhánh Project Management (lập kế hoạch, theo dõi, tổng kết) để cấu trúc hoàn chỉnh',
    ],
    keywords: [
      '100% Rule', 'Work package', 'Decomposition', 'Deliverable-oriented',
      'WBS Dictionary', 'Control account', 'Level of effort',
      'Rolling wave planning',
    ],
    template: `**1.0 Dự án [Tên]**
  1.1 [Phase/Deliverable 1]
    1.1.1 [Work Package]
    1.1.2 [Work Package]
  1.2 [Phase/Deliverable 2]
    1.2.1 [Work Package]
    1.2.2 [Work Package]
  1.3 Project Management
    1.3.1 Project planning
    1.3.2 Status reporting`,
    tips: [
      '✅ Level cuối cùng (Work Package) phải đủ nhỏ để ước tính và giao được',
      '✅ Luôn thêm "Project Management" như 1 nhánh riêng',
      '✅ Áp dụng 100% Rule: không thiếu, không thừa công việc',
      '❌ Không liệt kê hoạt động (activities) – WBS chỉ liệt kê sản phẩm/kết quả',
      '❌ Không dùng động từ ("Viết báo cáo") – dùng danh từ ("Báo cáo tiến độ")',
    ],
  },
  {
    id: 'network',
    icon: '📊',
    title: 'Network Diagram & CPM',
    weight: '20–25%',
    color: 'purple',
    whatIsIt:
      'Vẽ sơ đồ mạng lưới hoạt động, tính thời gian sớm/muộn và xác định đường găng (Critical Path).',
    dataSource: [
      'Bảng activities với Duration và Predecessors cho sẵn trong đề',
      'Chú ý "Finish-to-Start" là mặc định nếu không ghi gì',
      'Lag/Lead nếu có ghi thêm (FS+2 = phải chờ thêm 2 ngày)',
    ],
    steps: [
      '1. Vẽ node theo thứ tự, kết nối theo Predecessors',
      '2. Forward Pass (trái → phải): ES của task đầu = 0, EF = ES + Duration',
      '   - Nếu nhiều predecessors: ES = MAX(EF của tất cả predecessors)',
      '3. Backward Pass (phải → trái): LF của task cuối = EF của task cuối',
      '   - LF = MIN(LS của tất cả successors), LS = LF – Duration',
      '4. Float/Slack = LF – EF = LS – ES',
      '5. Critical Path = chuỗi các tasks có Float = 0',
      '6. Project Duration = EF của task cuối cùng',
    ],
    criteria: [
      'Liệt kê ĐẦY ĐỦ tất cả các đường (paths) từ Start đến End kèm tổng thời gian của từng đường',
      'Xác định chính xác Critical Path (đường dài nhất) và Minimum Project Duration',
      'Tính đúng ES, EF, LS, LF và Total Float (= LS - ES) cho từng hoạt động, chỉ ra đúng task có Float lớn nhất (linh hoạt nhất)',
      'Khi đề hỏi rút ngắn tiến độ (Crashing / Fast-tracking): phải rút trên Critical Path VÀ kiểm tra lại các đường gần găng để không bị đường khác vượt thành đường găng mới',
    ],
    formula: [
      'EF = ES + Duration',
      'ES (task A) = MAX(EF của tất cả predecessors của A)',
      'LS = LF – Duration',
      'LF (task B) = MIN(LS của tất cả successors của B)',
      'Float = LS – ES = LF – EF',
      'Critical Path: Float = 0',
    ],
    keywords: [
      'Forward Pass', 'Backward Pass', 'Early Start (ES)', 'Early Finish (EF)',
      'Late Start (LS)', 'Late Finish (LF)', 'Float / Slack',
      'Critical Path', 'Total Float', 'Free Float',
      'Finish-to-Start (FS)', 'Lag', 'Lead',
    ],
    template: `| Task | Duration | Predecessors | ES | EF | LS | LF | Float |
|------|----------|-------------|----|----|----|----|-------|
| A    | 3        | –           | 0  | 3  | 0  | 3  | 0     |
| B    | 4        | A           | 3  | 7  | 3  | 7  | 0     |
| C    | 2        | A           | 3  | 5  | 5  | 7  | 2     |
| D    | 5        | B, C        | 7  | 12 | 7  | 12 | 0     |

**Critical Path: A → B → D (Duration = 12 ngày)**`,
    tips: [
      '✅ ES luôn = 0 cho task không có predecessor',
      '✅ Nếu task có nhiều predecessors → ES = MAX(EF của tất cả)',
      '✅ LF của task cuối = EF của task cuối (project end)',
      '✅ Nếu task có nhiều successors → LF = MIN(LS của tất cả)',
      '❌ Không nhầm Float âm – nếu ra âm là tính sai Backward Pass',
      '❌ Không bỏ sót bước kiểm tra: tổng float các task trên critical path = 0',
    ],
  },
  {
    id: 'raci',
    icon: '👥',
    title: 'RACI Matrix',
    weight: '10–15%',
    color: 'orange',
    whatIsIt:
      'Ma trận phân công trách nhiệm: ai Responsible, Accountable, Consulted, Informed với từng công việc.',
    dataSource: [
      'Danh sách Work Packages từ WBS',
      'Danh sách stakeholders / roles trong kịch bản',
      'Mô tả vai trò của từng người trong đề bài',
    ],
    steps: [
      '1. Cột ngang (header): liệt kê roles/người (PM, Sponsor, Team, Client...)',
      '2. Cột dọc (rows): liệt kê tasks / deliverables',
      '3. Điền R (Responsible): người trực tiếp làm – mỗi task phải có ít nhất 1R',
      '4. Điền A (Accountable): người chịu trách nhiệm cuối – MỖI TASK CHỈ CÓ 1A',
      '5. Điền C (Consulted): người được hỏi ý kiến trước khi quyết định (2-way)',
      '6. Điền I (Informed): người được thông báo sau khi quyết định (1-way)',
      '7. Kiểm tra: mỗi hàng phải có 1A và ít nhất 1R',
    ],
    criteria: [
      'Đủ số lượng Roles (thường ≥ 4 roles) và số lượng Tasks (thường ≥ 10 tasks bám sát kịch bản đề)',
      'Quy tắc vàng: MỖI HÀNG CHỈ CÓ DUY NHẤT 1 CHỮ A (Accountable) và ÍT NHẤT 1 CHỮ R (Responsible)',
      'Phân công hợp lý theo đúng chức năng vai trò trong đề (PM/Sponsor giữ A cho quyết định tổng; đội chuyên môn giữ R)',
      'Sử dụng hợp lý cả C (Consulted) và I (Informed) để thể hiện sự phối hợp giữa các bên liên quan',
    ],
    keywords: [
      'Responsible (R)', 'Accountable (A)', 'Consulted (C)', 'Informed (I)',
      'One A per task', 'Role assignment', 'Responsibility Assignment Matrix (RAM)',
    ],
    template: `| Task / Work Package      | PM | Sponsor | Design Team | HR Team | Marketing | Supplier |
|--------------------------|----|---------| ------------|---------|-----------|----------|
| Site Survey              | A  | I       | R           | –       | I         | C        |
| Interior Design          | A  | C       | R           | –       | C         | –        |
| Staff Recruitment        | C  | I       | –           | A/R     | –         | –        |
| Supply Chain Setup       | A  | I       | –           | –       | –         | R        |
| Marketing Campaign       | C  | I       | –           | –       | A/R       | –        |`,
    tips: [
      '✅ Mỗi task chỉ có DUY NHẤT 1 chữ A (Accountable)',
      '✅ Mỗi task phải có ít nhất 1 chữ R (Responsible)',
      '✅ PM thường là A cho hầu hết tasks; Sponsor là A cho các quyết định cấp cao',
      '✅ Supplier/Vendor thường là R cho tasks liên quan đến họ, C cho tasks khác',
      '❌ Không để A và R cho 2 người khác nhau khi không cần thiết – dễ gây nhầm lẫn',
      '❌ Không để ô trống quá nhiều – phải thể hiện sự tham gia của tất cả roles',
    ],
  },
  {
    id: 'evm',
    icon: '💰',
    title: 'EVM – Earned Value Management',
    weight: '20–25%',
    color: 'red',
    whatIsIt:
      'Phân tích hiệu suất dự án bằng cách so sánh công việc đã làm vs kế hoạch vs chi phí thực tế.',
    dataSource: [
      'BAC (Budget at Completion): ngân sách tổng được cho trong đề',
      '% Complete tại thời điểm báo cáo (ví dụ: "dự án hoàn thành 40%")',
      'PV (Planned Value): % kế hoạch × BAC',
      'AC (Actual Cost): chi phí thực tế đã chi',
      'EV (Earned Value): % thực tế hoàn thành × BAC',
    ],
    steps: [
      '1. Xác định BAC từ đề bài (tổng ngân sách)',
      '2. Tính EV = % Complete thực tế × BAC',
      '3. Xác định PV từ đề (thường cho trực tiếp hoặc = % kế hoạch × BAC)',
      '4. Xác định AC từ đề (chi phí đã chi thực tế)',
      '5. CV = EV – AC (âm = vượt ngân sách)',
      '6. SV = EV – PV (âm = chậm tiến độ)',
      '7. CPI = EV / AC (< 1: kém hiệu quả chi phí)',
      '8. SPI = EV / PV (< 1: chậm tiến độ)',
      '9. EAC = BAC / CPI (ước tính tổng chi phí khi kết thúc)',
      '10. ETC = EAC – AC (cần thêm bao nhiêu tiền)',
      '11. VAC = BAC – EAC (dự kiến vượt/thừa ngân sách)',
      '12. TCPI = (BAC – EV) / (BAC – AC): hiệu suất cần đạt để về đúng ngân sách',
    ],
    criteria: [
      'Xác định đúng 4 biến gốc từ đề: BAC, EV, PV, AC (không nhầm giữa EV và AC)',
      'Trình bày rõ: Công thức → Thay số → Kết quả kèm đơn vị ($ hoặc VND)',
      'Tính đúng CV, SV, CPI, SPI và kết luận đúng trạng thái (Over/Under Budget, Behind/Ahead of Schedule)',
      'Tính đúng các chỉ số dự báo (EAC, ETC, VAC, TCPI, Estimated Duration) và đưa ra khuyến nghị khắc phục phù hợp',
    ],
    formula: [
      'EV = % Complete × BAC',
      'PV = % Planned × BAC',
      'CV = EV – AC   (< 0: over budget)',
      'SV = EV – PV   (< 0: behind schedule)',
      'CPI = EV / AC  (< 1: over budget)',
      'SPI = EV / PV  (< 1: behind schedule)',
      'EAC = BAC / CPI',
      'ETC = EAC – AC',
      'VAC = BAC – EAC  (< 0: over budget at completion)',
      'TCPI = (BAC – EV) / (BAC – AC)',
    ],
    keywords: [
      'BAC', 'EV (Earned Value)', 'PV (Planned Value)', 'AC (Actual Cost)',
      'CV (Cost Variance)', 'SV (Schedule Variance)',
      'CPI (Cost Performance Index)', 'SPI (Schedule Performance Index)',
      'EAC (Estimate at Completion)', 'ETC (Estimate to Complete)',
      'VAC (Variance at Completion)', 'TCPI',
      'Over budget', 'Under budget', 'Behind schedule', 'Ahead of schedule',
    ],
    template: `| Metric | Formula          | Value    | Interpretation          |
|--------|------------------|----------|-------------------------|
| BAC    | Given            | 8.5 tỷ   | Tổng ngân sách          |
| EV     | 40% × 8.5 tỷ    | 3.4 tỷ   | Giá trị công việc đã làm|
| PV     | 50% × 8.5 tỷ    | 4.25 tỷ  | Kế hoạch phải đạt       |
| AC     | Given            | 4.0 tỷ   | Chi phí thực tế         |
| CV     | EV – AC          | –0.6 tỷ  | ⚠️ Over budget          |
| SV     | EV – PV          | –0.85 tỷ | ⚠️ Behind schedule      |
| CPI    | EV / AC          | 0.85     | Chi 1đ chỉ được 0.85đ   |
| SPI    | EV / PV          | 0.80     | Chậm hơn kế hoạch 20%   |
| EAC    | BAC / CPI        | 10.0 tỷ  | Dự kiến tổng chi phí    |
| ETC    | EAC – AC         | 6.0 tỷ   | Cần thêm                |
| VAC    | BAC – EAC        | –1.5 tỷ  | Vượt ngân sách 1.5 tỷ   |`,
    tips: [
      '✅ Luôn tính EV trước (% thực tế × BAC) – đây là giá trị trung tâm',
      '✅ CPI < 1 = over budget; SPI < 1 = behind schedule',
      '✅ Phân tích ý nghĩa sau mỗi con số ("dự án đang vượt ngân sách...")',
      '✅ TCPI > 1 = phải làm việc hiệu quả hơn hiện tại để về đúng kế hoạch',
      '❌ Không nhầm AC với EV – AC là tiền đã chi, EV là giá trị công việc đã xong',
      '❌ Không bỏ qua bước diễn giải – giáo viên chấm theo lý giải, không chỉ con số',
    ],
  },
  {
    id: 'risk',
    icon: '⚠️',
    title: 'Risk Register',
    weight: '10–15%',
    color: 'yellow',
    whatIsIt:
      'Bảng danh sách rủi ro: nhận diện, đánh giá xác suất/tác động, và lên kế hoạch ứng phó.',
    dataSource: [
      'Các vấn đề được đề cập trong kịch bản (nhân sự, nhà cung cấp, thị trường...)',
      'Constraints → rủi ro tiềm ẩn khi vi phạm',
      'Assumptions → rủi ro khi giả định sai',
    ],
    steps: [
      '1. Risk ID: đánh số R001, R002...',
      '2. Risk Description: mô tả rõ sự kiện rủi ro (nếu X xảy ra thì Y xảy ra)',
      '3. Category: Technical / External / Organizational / Project Management',
      '4. Probability: thang 1–5 hoặc Low/Medium/High',
      '5. Impact: thang 1–5 hoặc Low/Medium/High',
      '6. Risk Score = Probability × Impact',
      '7. Response Strategy: Avoid / Transfer / Mitigate / Accept',
      '8. Response Plan: hành động cụ thể',
      '9. Risk Owner: ai chịu trách nhiệm theo dõi',
    ],
    criteria: [
      'Đủ số lượng rủi ro đề yêu cầu (thường 3–4 rủi ro) và gắn trực tiếp với bối cảnh dự án (không viết chung chung)',
      'Đánh giá rõ xác suất (Probability) và tác động (Impact) cụ thể lên Scope/Quality, Time và Cost',
      'Phân biệt rõ và viết đủ 2 kế hoạch: Mitigation (phòng ngừa TRƯỚC khi xảy ra) và Contingency (xử lý SAU khi đã xảy ra)',
      'Chọn đúng chiến lược ứng phó (Avoid / Transfer / Mitigate / Accept) và có Risk Owner rõ ràng',
    ],
    keywords: [
      'Risk identification', 'Probability', 'Impact', 'Risk score',
      'Avoid (Eliminate)', 'Transfer (Insurance/Contract)', 'Mitigate (Reduce)',
      'Accept (Active/Passive)', 'Contingency plan', 'Risk owner',
      'Risk category', 'Residual risk', 'Secondary risk',
    ],
    template: `| ID   | Risk Description                     | Category | Prob | Impact | Score | Strategy | Response Plan                    | Owner |
|------|--------------------------------------|----------|------|--------|-------|----------|----------------------------------|-------|
| R001 | Supplier delays materials            | External | 3    | 4      | 12    | Mitigate | Identify backup suppliers        | PM    |
| R002 | Key staff resignation                | Org      | 2    | 5      | 10    | Mitigate | Cross-train team members         | HR    |
| R003 | Budget overrun >10%                  | PM       | 2    | 4      | 8     | Avoid    | Weekly cost tracking             | PM    |
| R004 | Local market demand lower than est.  | External | 3    | 3      | 9     | Accept   | Monitor KPIs, adjust if needed   | Mgr   |`,
    tips: [
      '✅ Viết Risk theo dạng: "Nếu [nguyên nhân] xảy ra, thì [hậu quả]"',
      '✅ Mỗi rủi ro phải có Risk Owner cụ thể',
      '✅ Response Strategy phải match với loại rủi ro: không thể Avoid rủi ro bên ngoài',
      '✅ Thêm contingency/fallback nếu rủi ro xảy ra dù đã có biện pháp',
      '❌ Không viết rủi ro chung chung như "dự án thất bại" – phải cụ thể',
      '❌ Không dùng Avoid cho tất cả – phải phân loại đúng',
    ],
  },
  {
    id: 'stakeholder',
    icon: '🤝',
    title: 'Stakeholder Analysis',
    weight: '5–10%',
    color: 'teal',
    whatIsIt:
      'Phân tích và quản lý các bên liên quan: xác định, phân loại theo interest/power, lên kế hoạch giao tiếp.',
    dataSource: [
      'Tất cả người/tổ chức được nhắc đến trong kịch bản',
      'Vai trò của họ trong mô tả dự án',
      'Mức độ ảnh hưởng: ai phê duyệt ngân sách, ai sử dụng sản phẩm, ai bị ảnh hưởng',
    ],
    steps: [
      '1. Identify: liệt kê tất cả stakeholders (nội bộ + ngoại bộ)',
      '2. Classify: Power/Interest Grid (High Power High Interest = Manage Closely...)',
      '3. Engagement Level: Unaware / Resistant / Neutral / Supportive / Leading',
      '4. Communication Plan: frequency, channel, message type',
      '5. Desired Level: mức engagement mong muốn vs hiện tại',
    ],
    criteria: [
      'Nhận diện đủ cả Internal (PM, Sponsor, Team) và External stakeholders (Khách hàng, Đối tác, Chính quyền...)',
      'Phân tích đúng ảnh hưởng (Power/Interest) của từng bên đối với thành công dự án',
      'Gán đúng chiến lược quản lý theo Power/Interest Grid (Manage Closely, Keep Satisfied, Keep Informed, Monitor)',
      'Đề xuất cách tương tác/giao tiếp cụ thể (tần suất, kênh) tương ứng với mức độ ảnh hưởng',
    ],
    keywords: [
      'Power/Interest Grid', 'Manage Closely', 'Keep Satisfied', 'Keep Informed',
      'Monitor', 'Engagement level', 'Stakeholder register',
      'Internal / External stakeholders', 'Communication plan',
    ],
    template: `| Stakeholder      | Role       | Power | Interest | Strategy        | Engagement | Communication          |
|-----------------|------------|-------|----------|-----------------|------------|------------------------|
| CEO/Sponsor     | Funder     | High  | High     | Manage Closely  | Leading    | Weekly status report   |
| Project Manager | PM         | High  | High     | Manage Closely  | Leading    | Daily                  |
| Local Govt      | Regulator  | High  | Low      | Keep Satisfied  | Neutral    | Monthly permit updates |
| End Customers   | Users      | Low   | High     | Keep Informed   | Supportive | Launch announcement    |
| Suppliers       | Vendor     | Low   | Medium   | Monitor         | Neutral    | Quarterly review       |`,
    tips: [
      '✅ Phân loại đúng theo Power/Interest: 4 ô (Manage Closely / Keep Satisfied / Keep Informed / Monitor)',
      '✅ Identify BOTH internal (PM, team, sponsor) AND external (customer, supplier, government)',
      '✅ Mô tả communication plan phải cụ thể (frequency + channel)',
      '❌ Không bỏ sót Sponsor – luôn là High Power High Interest',
    ],
  },
  {
    id: 'cost',
    icon: '💵',
    title: 'Cost & Budget Plan',
    weight: '20–25%',
    color: 'green',
    whatIsIt:
      'Lập kế hoạch chi phí gồm ít nhất 5 hạng mục chính, ước tính số tiền, phương pháp ước tính và người phụ trách.',
    dataSource: [
      'Tổng ngân sách trần (Budget limit) được cho trong đề',
      'Các công việc tốn tiền trong đề (thuê địa điểm, xin phép, xây dựng/thiết kế, nhân sự, marketing, vận hành)',
      'Các khoản loại trừ (ví dụ: excluding manufacturing cost) để không tính nhầm',
    ],
    steps: [
      '1. Lọc các nhóm công việc chính từ kịch bản để tạo 5–6 hạng mục chi phí (nên có 1 mục Contingency Reserve ~5–10%)',
      '2. Phân bổ số tiền cho từng hạng mục sao cho TỔNG CỘNG ≤ Ngân sách đề cho',
      '3. Với mỗi hạng mục, ghi rõ: Name, Description, Estimated Amount',
      '4. Chọn phương pháp ước tính chuẩn PMBOK: Analogous / Parametric / Bottom-up / Expert Judgment + giải thích cơ sở',
      '5. Gán Person in Charge cụ thể (PM, Logistics Lead, HR Lead, Marketing Lead...)',
    ],
    criteria: [
      'Đủ số lượng tối thiểu (≥ 5 hạng mục chi phí chính) và bám sát đúng công việc của kịch bản',
      'Tổng cộng các hạng mục KHÔNG ĐƯỢC VƯỢT QUÁ trần ngân sách (Budget limit) đề bài quy định',
      'Mỗi hạng mục phải có đủ thông tin: Name, Description, Amount, Estimation Method + Basis, Person in Charge',
      'Chọn đúng phương pháp ước tính PMBOK (Bottom-up cho vật tư chi tiết, Parametric cho đơn giá × số lượng, Analogous cho tham khảo sự kiện cũ)',
    ],
    keywords: [
      'Bottom-up Estimating', 'Parametric Estimating', 'Analogous Estimating',
      'Expert Judgment', 'Contingency Reserve', 'Budget Baseline',
      'Cost Breakdown', 'Person in Charge',
    ],
    template: `| STT | Cost Item | Description | Amount | Estimation Method & Basis | Person in Charge |
|-----|-----------|-------------|--------|---------------------------|------------------|
| 1 | Venue & Permits | Thuê địa điểm, xin phép | 450$ | Analogous (tham khảo sự kiện trước) | PM |
| 2 | Setup & Display | Dựng quầy, vật tư | 300$ | Bottom-up (tổng hợp báo giá từng hạng mục) | Operations Lead |
| 3 | Staff & Training | Lương & đào tạo nhân viên | 450$ | Parametric (số giờ × đơn giá/giờ) | HR Lead |
| 4 | Marketing | In ấn, quảng bá | 200$ | Expert Judgment | Marketing Lead |
| 5 | Contingency Reserve | Dự phòng phát sinh | 100$ | % of Budget (~6.7%) | PM |`,
    tips: [
      '✅ Luôn cộng kiểm tra lại cột Amount để chắc chắn tổng ≤ Ngân sách đề bài',
      '✅ Thêm dòng Contingency Reserve (5–10%) để thể hiện tư duy quản trị rủi ro chi phí',
      '❌ Không ghi chung chung "tự ước lượng" ở cột phương pháp – phải gọi tên chuẩn PMBOK',
    ],
  },
  {
    id: 'comm',
    icon: '📢',
    title: 'Communication Plan',
    weight: '25–30%',
    color: 'blue',
    whatIsIt:
      'Xác định 3 nhóm bên liên quan (project-internal, organisation-internal, external) và lập kế hoạch truyền thông đủ 5 cột.',
    dataSource: [
      'Project-internal: người làm trực tiếp trong team dự án (PM, Dev/QA, Sales Staff, Support Centre...)',
      'Organisation-internal: cấp trên / phòng ban trong công ty/trường (Sponsor, Ban Giám hiệu, Phòng Tài chính...)',
      'External: đối tác bên ngoài, nhà cung cấp, cơ quan cấp phép, khách hàng',
    ],
    steps: [
      '1. Định nghĩa rõ 3 stakeholders thuộc đúng 3 nhóm đề yêu cầu (project-internal, organisation-internal, external)',
      '2. Kẻ bảng 5 cột bắt buộc: Information, Purpose, Frequency, Method/Format, Responsible',
      '3. Điền thông tin cần gửi phù hợp với quyền hạn và mối quan tâm của từng bên',
      '4. Tần suất phải cụ thể (Daily stand-up, Weekly, Monthly, At milestones...)',
    ],
    criteria: [
      'Phân loại CHÍNH XÁC đủ 3 nhóm: 1 Project-internal, 1 Organisation-internal, 1 External',
      'Bảng kế hoạch phải có ĐỦ 5 thành phần đề yêu cầu: Information, Purpose, Frequency, Method/Format, Responsible',
      'Nội dung thông tin (Information) và Mục đích (Purpose) phải khớp với vai trò thực tế của stakeholder đó trong kịch bản',
      'Tần suất (Frequency) và Kênh truyền thông (Method/Format) hợp lý (ví dụ: Team họp Daily/Weekly, Sponsor báo cáo Monthly/Milestone)',
    ],
    keywords: [
      'Project-internal', 'Organisation-internal', 'External stakeholder',
      'Information', 'Purpose', 'Frequency', 'Method / Format', 'Responsible',
      'Status Report', 'Kick-off Meeting',
    ],
    template: `| Stakeholder (Nhóm) | Information | Purpose | Frequency | Method / Format | Responsible |
|---|---|---|---|---|---|
| Team / Staff (Project-internal) | Tiến độ task, quy trình | Phối hợp & xử lý lỗi | Daily / Weekly | Stand-up / Zalo / Slack | PM |
| Sponsor / Board (Org-internal) | Báo cáo ngân sách, KPI | Giám sát & phê duyệt | Monthly / Milestone | Email PDF + Họp review | PM |
| Partners / Authority (External) | Hồ sơ phép, lịch phối hợp | Đảm bảo đúng hẹn & pháp lý | Trước sự kiện / Theo mốc | Văn bản / Email / Họp online | PM / PR Lead |`,
    tips: [
      '✅ Đọc kỹ tránh nhầm giữa Project-internal (team dự án) và Organisation-internal (sếp/phòng ban khác trong cùng tổ chức)',
      '✅ Cột Responsible thường là PM hoặc trưởng bộ phận liên quan',
      '❌ Không bỏ sót bất kỳ cột nào trong 5 cột đề bài liệt kê',
    ],
  },
  {
    id: 'milestones',
    icon: '🏁',
    title: 'Milestones & Sequencing (FS/SS/SF/FF)',
    weight: '20–30%',
    color: 'purple',
    whatIsIt:
      'Xác định ≥ 3 cột mốc chính, chọn 1 cột mốc để phân rã thành ≥ 10 hoạt động và gắn quan hệ trình tự FS, SS, FF, SF.',
    dataSource: [
      'Các giai đoạn lớn trong đề (Chuẩn bị pháp lý → Tuyển chọn/Thi công → Khai trương/Tổng kết) để đặt 3 Milestones',
      'Các động từ hành động trong kịch bản (securing permits, designing, recruiting, training, building, testing...) để phân rã thành 10 Activities',
      'Các mốc thời gian bắt buộc trong đề (ví dụ: hoàn thành trước 4 tháng, Workshop 1 trước Tuần 3)',
    ],
    steps: [
      '1. Đặt 3 Milestones lớn theo trình tự thời gian (Khởi động/Pháp lý → Chuẩn bị xong/Sẵn sàng → Thực thi/Nghiệm thu)',
      '2. Chọn 1 Milestone bạn nắm rõ nhất (thường là Milestone Chuẩn bị/Triển khai)',
      '3. Chia Milestone đó thành 10 bước tuần tự (A1 → A10) dựa theo khung: Kế hoạch → Xin phép → Tuyển/Mua → Thi công/Code → Đào tạo → Test → Nghiệm thu → Bàn giao',
      '4. Mặc định đặt FS (Finish-to-Start) cho các việc phải đợi việc trước xong hẳn mới làm được',
      '5. Đặt 1–2 cặp SS (Start-to-Start) cho các việc có thể chạy song song ngay khi việc trước bắt đầu',
      '6. Đặt 1 cặp FF (Finish-to-Finish) cho việc kiểm tra/nghiệm thu kết thúc cùng việc thi công/chạy thử',
      '7. Chỉ dùng SF (Start-to-Finish) khi có bàn giao ca trực hoặc chuyển hệ thống cũ → mới',
    ],
    criteria: [
      'Đủ số lượng: ≥ 3 Milestones chính (là điểm mốc/trạng thái hoàn thành, không phải hoạt động kéo dài) và ≥ 10 Activities cho Milestone đã chọn',
      'Thứ tự logic thực tế: A1 đến A10 phải đi theo đúng quy trình làm thật (không để Testing trước Coding hay Khai trương trước Xin phép)',
      'Đặt đúng bản chất quan hệ: FS (nối tiếp bắt buộc), SS (song song để rút ngắn lịch), FF (kiểm tra/nghiệm thu kết thúc cùng), SF (chỉ dùng khi bàn giao liên tục)',
      'Có giải thích ngắn gọn lý do vì sao chọn FS/SS/FF/SF cho từng bước để chứng minh tư duy logic với người chấm',
    ],
    keywords: [
      'Project Milestone', 'Activity Sequencing', 'Preceding Activity',
      'Finish-to-Start (FS)', 'Start-to-Start (SS)',
      'Finish-to-Finish (FF)', 'Start-to-Finish (SF)',
      'Lead / Lag', 'Parallel execution',
    ],
    template: `| ID | Activity | Preceding | Relationship | Giải thích |
|---|---|---|---|---|
| A1 | Phê duyệt kế hoạch & thiết kế | – | – | Khởi đầu |
| A2 | Nộp hồ sơ xin giấy phép | A1 | FS | Phải có thiết kế mới xin phép |
| A3 | Truyền thông & tuyển nhân sự/đối tác | A1 | SS | Làm song song để tiết kiệm thời gian |
| A4 | Ký hợp đồng & mua sắm vật tư | A2, A3 | FS | Có phép & chốt đối tác mới ký |
| A5 | Thi công / Xây dựng hạ tầng chính | A4 | FS | Có vật tư mới thi công |
| A6 | Lắp đặt trang trí / Tích hợp phụ | A5 | SS (+2d) | Gối đầu khi khung chính đã dựng |
| A7 | Đào tạo nhân sự vận hành | A3 | FS | Tuyển xong mới đào tạo |
| A8 | Chạy thử / Kiểm thử (Dry run / UAT) | A6, A7 | FS | Lắp xong & đào tạo xong mới chạy thử |
| A9 | Kiểm tra an toàn & Nghiệm thu | A8 | FF | Nghiệm thu kết thúc cùng lúc hoàn tất chạy thử |
| A10 | Bàn giao vận hành / Ca trực mới | A9 | FS (hoặc SF) | Bàn giao chính thức |`,
    tips: [
      '✅ Đừng nhầm Milestone với Activity: Milestone là "Hoàn tất X" (duration = 0), Activity là hành động thực hiện',
      '✅ Đề ghi "FS, SS, SF, or FF where appropriate" → không bắt buộc phải ép dùng SF nếu không hợp ngữ cảnh',
      '❌ Tránh ghi 100% là FS – nên có ít nhất 1–2 SS và 1 FF để tối ưu tiến độ',
    ],
  },
];

// =====================================================
// COMPONENT
// =====================================================

const COLOR_CLASSES: Record<string, { bg: string; border: string; badge: string; text: string; icon: string }> = {
  blue:   { bg: 'bg-blue-50 dark:bg-blue-900/20',   border: 'border-blue-200 dark:border-blue-700',   badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',   text: 'text-blue-700 dark:text-blue-300',   icon: 'bg-blue-100 dark:bg-blue-900/40' },
  green:  { bg: 'bg-green-50 dark:bg-green-900/20', border: 'border-green-200 dark:border-green-700', badge: 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300', text: 'text-green-700 dark:text-green-300', icon: 'bg-green-100 dark:bg-green-900/40' },
  purple: { bg: 'bg-purple-50 dark:bg-purple-900/20', border: 'border-purple-200 dark:border-purple-700', badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300', text: 'text-purple-700 dark:text-purple-300', icon: 'bg-purple-100 dark:bg-purple-900/40' },
  orange: { bg: 'bg-orange-50 dark:bg-orange-900/20', border: 'border-orange-200 dark:border-orange-700', badge: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300', text: 'text-orange-700 dark:text-orange-300', icon: 'bg-orange-100 dark:bg-orange-900/40' },
  red:    { bg: 'bg-red-50 dark:bg-red-900/20',     border: 'border-red-200 dark:border-red-700',     badge: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',     text: 'text-red-700 dark:text-red-300',     icon: 'bg-red-100 dark:bg-red-900/40' },
  yellow: { bg: 'bg-yellow-50 dark:bg-yellow-900/20', border: 'border-yellow-200 dark:border-yellow-700', badge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300', text: 'text-yellow-700 dark:text-yellow-300', icon: 'bg-yellow-100 dark:bg-yellow-900/40' },
  teal:   { bg: 'bg-teal-50 dark:bg-teal-900/20',   border: 'border-teal-200 dark:border-teal-700',   badge: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',   text: 'text-teal-700 dark:text-teal-300',   icon: 'bg-teal-100 dark:bg-teal-900/40' },
};

interface RoadmapStep {
  id: string;
  title: string;
  desc: string;
  tag: string;
  sectionId?: string;
}

interface RoadmapStage {
  id: string;
  stage: string;
  title: string;
  goal: string;
  color: string;
  steps: RoadmapStep[];
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1',
    stage: 'Chặng 1 • Ngày 1',
    title: 'Nắm khung đề & Project Charter',
    goal: 'Biết cách đọc đề không sót ý và làm chắc câu mở đầu (ra 60% đề 2025–2026).',
    color: 'blue',
    steps: [
      {
        id: 'r-1-1',
        title: 'Cách đọc đề PE để xác định đúng task',
        desc: 'Đọc tiêu đề Request → Gạch chân động từ/danh từ hành động → Chốt đủ số lượng đề yêu cầu (VD: 3 risks, 5 cost items, 10 activities).',
        tag: 'Nền tảng',
      },
      {
        id: 'r-1-2',
        title: 'Chuẩn bị sẵn 1 kịch bản "tủ" mảng CNTT / Đại học',
        desc: 'Hơn 50% đề là đề mở hoặc bối cảnh trường ĐH/phần mềm. Chuẩn bị sẵn 1 dự án (VD: Web/App quản lý sinh viên) để tái sử dụng cho mọi đề mở.',
        tag: 'Mẹo đề mở',
      },
      {
        id: 'r-1-3',
        title: 'Project Charter (Narrative Charter Statement)',
        desc: 'Thuộc khung: Tên dự án, Justification (Purpose + ≥2 Reasons), In-scope / Out-of-scope, và 4 Constraints (Scope, Time, Cost, Quality).',
        tag: 'Ra 60% đề',
        sectionId: 'charter',
      },
    ],
  },
  {
    id: 'stage-2',
    stage: 'Chặng 2 • Ngày 2–3',
    title: 'Bộ ba "Tủ cứng" Lập kế hoạch',
    goal: 'Phủ 70–80% điểm ở các đề PE chuẩn mới (SU25–SU26).',
    color: 'red',
    steps: [
      {
        id: 'r-2-1',
        title: 'Risk Register (Quản lý rủi ro)',
        desc: 'Viết 3–4 rủi ro sát kịch bản: Tên rủi ro, Mô tả, Tác động (Scope/Quality, Time, Cost), và kế hoạch ứng phó (Mitigation + Contingency).',
        tag: 'Ra 60% đề',
        sectionId: 'risk',
      },
      {
        id: 'r-2-2',
        title: 'RACI Chart (Ma trận trách nhiệm)',
        desc: 'Định nghĩa 3–5 vai trò + bảng ~10 tasks. Quy tắc vàng: mỗi hàng có đúng 1 chữ A và ít nhất 1 chữ R.',
        tag: 'Ra 40% đề',
        sectionId: 'raci',
      },
      {
        id: 'r-2-3',
        title: 'Cost & Budget Plan (Kế hoạch chi phí)',
        desc: 'Liệt kê ≥5 hạng mục chi phí: Name, Description, Estimated Amount, Phương pháp ước tính (Bottom-up/Analogous...), và Người phụ trách.',
        tag: 'Ra 33% đề',
        sectionId: 'cost',
      },
    ],
  },
  {
    id: 'stage-3',
    stage: 'Chặng 3 • Ngày 4',
    title: 'Tiến độ (Milestones) & Giao tiếp',
    goal: 'Làm chủ 2 dạng thường xuyên xuất hiện ở Câu 2–4 của đề 2025–2026.',
    color: 'purple',
    steps: [
      {
        id: 'r-3-1',
        title: 'Milestones & Activity Sequencing (FS/SS/FF/SF)',
        desc: 'Chia 3 Milestones chính (Khởi động – Chuẩn bị – Triển khai). Chọn 1 milestone viết ≥10 hoạt động kèm quan hệ FS, SS, FF, SF.',
        tag: 'Hot FA25–SU26',
        sectionId: 'milestones',
      },
      {
        id: 'r-3-2',
        title: 'Communication Plan (Kế hoạch truyền thông)',
        desc: 'Xác định 3 nhóm Stakeholder (Project-Internal, Org-Internal, External) + bảng: Thông tin, Mục đích, Tần suất, Kênh/Format, Người gửi/duyệt.',
        tag: 'Ra 20% đề',
        sectionId: 'comm',
      },
    ],
  },
  {
    id: 'stage-4',
    stage: 'Chặng 4 • Ngày 5',
    title: 'Dạng tính toán gỡ điểm (CPM & EVM)',
    goal: 'Ăn trọn điểm tuyệt đối nếu đề rơi vào dạng tính toán.',
    color: 'orange',
    steps: [
      {
        id: 'r-4-1',
        title: 'Network Diagram & Critical Path (CPM)',
        desc: 'Liệt kê tất cả các path, tìm đường găng (Critical Path), tính ES/EF/LS/LF, Float, và nêu 2–3 giải pháp rút ngắn tiến độ (Crashing / Fast-tracking).',
        tag: 'Tính toán',
        sectionId: 'network',
      },
      {
        id: 'r-4-2',
        title: 'Earned Value Management (EVM)',
        desc: 'Thuộc công thức PV, EV, AC, CV, SV, CPI, SPI, EAC, ETC và mẫu câu nhận xét trạng thái (trễ tiến độ / vượt ngân sách) + đề xuất xử lý.',
        tag: 'Tính toán',
        sectionId: 'evm',
      },
    ],
  },
  {
    id: 'stage-5',
    stage: 'Chặng 5 • Ngày 6–7',
    title: 'Dạng phụ, Luyện đề PE & Ôn FE',
    goal: 'Tổng duyệt 120 phút làm bài PE và quét trắc nghiệm FE.',
    color: 'green',
    steps: [
      {
        id: 'r-5-1',
        title: 'Xem nhanh Stakeholders & WBS (dạng phụ)',
        desc: 'Nắm lưới Power/Interest của Stakeholders và cấu trúc cây 3–4 cấp của WBS để không bỡ ngỡ nếu gặp đề lạ.',
        tag: 'Bổ sung',
        sectionId: 'stakeholder',
      },
      {
        id: 'r-5-2',
        title: 'Thực hành 3–4 đề PE mẫu 2025–2026 trên web',
        desc: 'Tự viết khung bài rồi mở tab "Đáp án PE" trong các đề SU26 / SP26 / FA25 trên web để đối chiếu bảng biểu và tiêu chí chấm.',
        tag: 'Thực chiến',
      },
      {
        id: 'r-5-3',
        title: 'Quét trắc nghiệm FE (35 bộ đề PMG201c)',
        desc: 'Làm các bộ đề FE trên web để nhớ thuật ngữ PMBOK/Coursera cho phần thi trắc nghiệm.',
        tag: 'Ôn FE',
      },
    ],
  },
];

interface PEGuideProps {
  onBack: () => void;
}

export default function PEGuide({ onBack }: PEGuideProps) {
  const [mainView, setMainView] = useState<'roadmap' | 'open-exam' | 'guide' | 'forms'>('roadmap');
  const [copiedBlockId, setCopiedBlockId] = useState<string | null>(null);
  const [copiedFormId, setCopiedFormId] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('pmg-study-roadmap-progress');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Record<string, string>>({});

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem('pmg-study-roadmap-progress', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const totalRoadmapSteps = ROADMAP_STAGES.reduce((sum, st) => sum + st.steps.length, 0);
  const doneRoadmapSteps = ROADMAP_STAGES.reduce(
    (sum, st) => sum + st.steps.filter((s) => completedSteps[s.id]).length,
    0
  );
  const progressPct = Math.round((doneRoadmapSteps / totalRoadmapSteps) * 100);

  const openSectionFromRoadmap = (sectionId: string) => {
    setMainView('guide');
    setActiveSection(sectionId);
    setTimeout(() => {
      document.getElementById(`section-${sectionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const getTab = (id: string) => activeTab[id] || 'steps';
  const setTab = (id: string, tab: string) =>
    setActiveTab((prev) => ({ ...prev, [id]: tab }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6">
        <div className="flex items-start gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors mt-1"
          >
            <svg className="w-5 h-5 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-3xl">📝</span>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Hướng dẫn làm bài PE – PMG201c
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Lộ trình ôn thi và khung làm bài tập trung vào các đề PE PMG201c gần nhất (FA25–FA26).
            </p>

            {/* Main View Switcher */}
            <div className="flex flex-wrap gap-2 mt-4">
              <button
                onClick={() => setMainView('roadmap')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  mainView === 'roadmap'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                🗺️ Lộ trình Đề Đóng ({doneRoadmapSteps}/{totalRoadmapSteps})
              </button>
              <button
                onClick={() => setMainView('open-exam')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  mainView === 'open-exam'
                    ? 'bg-amber-600 text-white shadow-md'
                    : 'bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40'
                }`}
              >
                🎯 Tủ Đề Mở (JobReady AI)
              </button>
              <button
                onClick={() => setMainView('guide')}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  mainView === 'guide'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                📖 Chi tiết từng dạng bài
              </button>
              <button
                onClick={() => setMainView('forms')}
                className={mainView === 'forms' ? 'px-4 py-2 rounded-xl text-sm font-semibold bg-sky-600 text-white shadow-md' : 'px-4 py-2 rounded-xl text-sm font-semibold bg-sky-50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300 hover:bg-sky-100 dark:hover:bg-sky-900/40'}
              >
                🧩 Form làm bài theo từng phần
              </button>
            </div>

            {/* Quick nav (only in guide mode) */}
            {mainView === 'guide' && (
              <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700">
                {PE_SECTIONS.map((s) => {
                  const c = COLOR_CLASSES[s.color];
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setActiveSection(s.id);
                        document.getElementById(`section-${s.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${c.badge} hover:opacity-80`}
                    >
                      {s.icon} {s.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ===================================================== */}
      {/* VIEW 1: LỘ TRÌNH HỌC TỪNG PHẦN */}
      {/* ===================================================== */}
      {mainView === 'roadmap' && (
        <div className="space-y-5">
          {/* Progress Banner */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div>
                <h3 className="font-bold text-lg">🎯 Tiến độ lộ trình ôn PMG201c (5 Chặng)</h3>
                <p className="text-sm text-emerald-50">
                  Tập trung vào 7 dạng ra nhiều nhất (2025–2026) &amp; kịch bản mảng CNTT/Đại học — tránh ôn lan man.
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-2xl font-extrabold">{progressPct}%</span>
                <p className="text-xs text-emerald-100">{doneRoadmapSteps}/{totalRoadmapSteps} bước hoàn thành</p>
              </div>
            </div>
            <div className="w-full h-2.5 bg-white/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Stages */}
          {ROADMAP_STAGES.map((stage) => {
            const c = COLOR_CLASSES[stage.color] || COLOR_CLASSES.blue;
            const stageDone = stage.steps.filter((s) => completedSteps[s.id]).length;

            return (
              <div
                key={stage.id}
                className={`bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border-l-4 ${c.border}`}
              >
                <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold mb-1.5 ${c.badge}`}>
                      {stage.stage}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{stage.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{stage.goal}</p>
                  </div>
                  <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-lg self-start sm:self-center">
                    ✅ {stageDone}/{stage.steps.length} xong
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  {stage.steps.map((step) => {
                    const checked = !!completedSteps[step.id];
                    return (
                      <div
                        key={step.id}
                        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border transition-all ${
                          checked
                            ? 'bg-emerald-50/70 dark:bg-emerald-900/15 border-emerald-200 dark:border-emerald-800'
                            : 'bg-gray-50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700'
                        }`}
                      >
                        <label className="flex items-start gap-3 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleStep(step.id)}
                            className="mt-1 w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer flex-shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span
                                className={`font-semibold text-sm ${
                                  checked
                                    ? 'line-through text-gray-400 dark:text-gray-500'
                                    : 'text-gray-900 dark:text-white'
                                }`}
                              >
                                {step.title}
                              </span>
                              <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${c.badge}`}>
                                {step.tag}
                              </span>
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">
                              {step.desc}
                            </p>
                          </div>
                        </label>

                        {step.sectionId && (
                          <button
                            onClick={() => openSectionFromRoadmap(step.sectionId!)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors self-start sm:self-center flex-shrink-0"
                          >
                            📖 Xem hướng dẫn →
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================== */}
      {/* VIEW 2: TỦ ĐỀ MỞ - JOBREADY AI (EXE201) */}
      {/* ===================================================== */}
      {mainView === 'open-exam' && (
        <div className="space-y-5">
          {/* Banner */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-5 text-white shadow-lg">
            <h3 className="font-bold text-lg mb-1">🎯 Bản Học Tủ Đề Mở: Dự án JobReady AI (EXE201)</h3>
            <p className="text-sm text-amber-50 leading-relaxed">
              Nếu đề thi cho <strong>tự chọn dự án của bạn</strong> (hoặc nói &quot;Select one project in your studying fields at FU&quot;), chỉ cần áp nguyên bộ bài giải chuẩn PMBOK dưới đây cho mọi dạng câu hỏi (Charter, SMART, RACI, Cost, Risk, Milestones, Communication, Stakeholders, QA/QC).
            </p>
          </div>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2">
            {JOBREADY_OPEN_EXAM_BLOCKS.map((b) => (
              <button
                key={b.id}
                onClick={() => document.getElementById(`open-exam-${b.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 dark:bg-amber-900/25 text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
              >
                {b.badge}
              </button>
            ))}
          </div>

          {/* Blocks */}
          {JOBREADY_OPEN_EXAM_BLOCKS.map((block) => {
            const isCopied = copiedBlockId === block.id;
            return (
              <div
                key={block.id}
                id={`open-exam-${block.id}`}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border-l-4 border-amber-500"
              >
                <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 mb-1.5">
                      {block.badge}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{block.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{block.subtitle}</p>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(block.content);
                      setCopiedBlockId(block.id);
                      setTimeout(() => setCopiedBlockId((prev) => (prev === block.id ? null : prev)), 2000);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all self-start sm:self-center flex-shrink-0 ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {isCopied ? '✅ Đã copy!' : '📋 Copy mẫu'}
                  </button>
                </div>
                <div className="p-5">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-700 dark:text-gray-200 leading-relaxed bg-gray-50 dark:bg-gray-900/60 p-4 rounded-xl border border-gray-100 dark:border-gray-700 overflow-x-auto">
                    {block.content}
                  </pre>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ===================================================== */}
      {/* VIEW 3: CHI TIẾT TỪNG DẠNG BÀI */}
      {/* ===================================================== */}
      {mainView === 'guide' && (
        <>
          {/* Quick Tips Banner */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl p-5 text-white shadow-lg">
        <h3 className="font-bold text-lg mb-3">⚡ Chiến thuật chung khi làm bài PE</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {[
            ['📖', 'Đọc kỹ kịch bản 2 lần trước khi làm. Gạch chân số liệu, tên người, budget, timeline.'],
            ['🎯', 'Làm phần biết chắc trước (EVM, CPM có công thức rõ). Phần viết tự luận làm sau.'],
            ['💡', 'Luôn trích dẫn số liệu từ đề vào bài làm – không tự bịa. Giáo viên kiểm tra nguồn.'],
            ['✍️', 'Dùng từ khóa chuyên ngành (tiếng Anh) đúng vị trí – ghi điểm phân loại học sinh.'],
            ['📊', 'Với bảng tính: trình bày công thức trước, thay số sau, kết quả có đơn vị.'],
            ['⏱️', 'Phân bổ thời gian theo % điểm. 25% = ~30 phút trong 2 tiếng.'],
          ].map(([icon, text], i) => (
            <div key={i} className="flex gap-2 items-start bg-white/10 rounded-lg p-2">
              <span className="text-lg flex-shrink-0">{icon}</span>
              <span className="opacity-90">{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sections */}
      {PE_SECTIONS.map((section) => {
        const c = COLOR_CLASSES[section.color];
        const isOpen = activeSection === section.id;
        const tab = getTab(section.id);

        return (
          <div
            key={section.id}
            id={`section-${section.id}`}
            className={`bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border-l-4 ${c.border}`}
          >
            {/* Section Header */}
            <button
              onClick={() => setActiveSection(isOpen ? null : section.id)}
              className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className={`w-12 h-12 rounded-xl ${c.icon} flex items-center justify-center text-2xl flex-shrink-0`}>
                {section.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{section.title}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${c.badge}`}>
                    {section.weight}
                  </span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{section.whatIsIt}</p>
              </div>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Section Content */}
            {isOpen && (
              <div className="border-t border-gray-100 dark:border-gray-700">
                {/* Tab Nav */}
                <div className="flex border-b border-gray-100 dark:border-gray-700 px-5 overflow-x-auto">
                  {[
                    { id: 'steps', label: '📋 Cách làm' },
                    ...(PE_WORKED_EXAMPLES[section.id] ? [{ id: 'example', label: '✍️ Ví dụ thực tế' }] : []),
                    { id: 'data', label: '🔍 Lấy dữ liệu' },
                    { id: 'keywords', label: '🔑 Từ khóa' },
                    ...(section.formula ? [{ id: 'formula', label: '🧮 Công thức' }] : []),
                    ...(section.template ? [{ id: 'template', label: '📄 Mẫu bài' }] : []),
                    { id: 'tips', label: '💡 Tips' },
                    ...(section.criteria ? [{ id: 'criteria', label: '📊 Tiêu chí chấm' }] : []),
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTab(section.id, t.id)}
                      className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px ${
                        tab === t.id
                          ? `${c.text} border-current`
                          : 'text-gray-500 dark:text-gray-400 border-transparent hover:text-gray-700 dark:hover:text-gray-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="p-5">
                  {/* Cách làm */}
                  {tab === 'steps' && (
                    <ol className="space-y-2">
                      {section.steps.map((step, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <span className={`flex-shrink-0 w-6 h-6 rounded-full ${c.icon} ${c.text} text-xs font-bold flex items-center justify-center mt-0.5`}>
                            {i + 1}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{step}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {/* Lấy dữ liệu */}
                  {tab === 'data' && (
                    <div className={`${c.bg} rounded-xl p-4`}>
                      <h4 className={`font-semibold ${c.text} mb-3 text-sm`}>📌 Dữ liệu cần tìm trong đề bài:</h4>
                      <ul className="space-y-2">
                        {section.dataSource.map((d, i) => (
                          <li key={i} className="flex gap-2 items-start text-sm text-gray-700 dark:text-gray-300">
                            <span className="text-green-500 font-bold flex-shrink-0 mt-0.5">→</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Từ khóa */}
                  {tab === 'keywords' && (
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        Dùng những từ này trong bài làm để ghi điểm phân loại:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {section.keywords.map((kw, i) => (
                          <span key={i} className={`px-3 py-1.5 rounded-lg text-sm font-medium ${c.badge}`}>
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Công thức */}
                  {tab === 'formula' && section.formula && (
                    <div className="space-y-2">
                      {section.formula.map((f, i) => (
                        <div key={i} className="bg-gray-50 dark:bg-gray-900 rounded-lg px-4 py-3">
                          <code className="text-sm font-mono text-gray-800 dark:text-gray-200">{f}</code>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Mẫu bài */}
                  {tab === 'template' && section.template && (
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                        Mẫu trình bày bài làm (thay dữ liệu từ đề vào chỗ trong ngoặc vuông):
                      </p>
                      <pre className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-sm text-gray-800 dark:text-gray-200 overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
                        {section.template}
                      </pre>
                    </div>
                  )}

                  {/* Tips */}
                  {tab === 'tips' && (
                    <div className="space-y-2">
                      {section.tips.map((tip, i) => (
                        <div
                          key={i}
                          className={`px-4 py-3 rounded-lg text-sm ${
                            tip.startsWith('✅')
                              ? 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-300'
                              : 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-300'
                          }`}
                        >
                          {tip}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tiêu chí chấm điểm */}
                  {tab === 'criteria' && section.criteria && (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                        📌 Giáo viên chấm bài dựa trên các tiêu chí sau — mỗi tiêu chí tương ứng một mức điểm:
                      </p>
                      {section.criteria.map((cr, i) => (
                        <div key={i} className={`flex gap-3 items-start px-4 py-3 rounded-lg ${c.bg}`}>
                          <span className={`flex-shrink-0 font-bold text-sm mt-0.5 ${c.text}`}>{i + 1}.</span>
                          <span className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{cr}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Ví dụ bài làm thực tế */}
                  {tab === 'example' && PE_WORKED_EXAMPLES[section.id] && (
                    <div className="space-y-4">
                      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                        <h4 className="font-bold text-sm text-blue-800 dark:text-blue-300 mb-1.5">
                          📝 Đề bài mẫu (giống đề thi thật trên EOS):
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                          {PE_WORKED_EXAMPLES[section.id].prompt}
                        </p>
                      </div>

                      <div className="bg-emerald-50/70 dark:bg-emerald-900/15 border border-emerald-200 dark:border-emerald-800 rounded-xl p-4">
                        <h4 className="font-bold text-sm text-emerald-800 dark:text-emerald-300 mb-2">
                          ✅ Bài làm mẫu hoàn chỉnh (cách trình bày khi đi thi):
                        </h4>
                        <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-gray-800 dark:text-gray-100 bg-white dark:bg-gray-900 p-4 rounded-lg border border-emerald-100 dark:border-gray-700 overflow-x-auto leading-relaxed">
                          {PE_WORKED_EXAMPLES[section.id].answer}
                        </pre>
                      </div>

                      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                        <h4 className="font-bold text-sm text-amber-800 dark:text-amber-300 mb-1">
                          💡 Giải thích cách làm &amp; mẹo ăn điểm:
                        </h4>
                        <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                          {PE_WORKED_EXAMPLES[section.id].explanation}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
        </>
      )}

      {mainView === 'forms' && (
        <div className="space-y-5">
          <div className="bg-gradient-to-r from-sky-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg">
            <h3 className="font-bold text-lg mb-2">🧩 Form làm bài theo từng phần</h3>
            <p className="text-sm text-sky-50 leading-relaxed">
              Đã đối chiếu 10 bộ đề PE PMG201c từ FA25 đến FA26 (FA25, SP26, SU26, FA26). Mỗi request có khung tiếng Anh để điền dữ kiện khi thi và bản tiếng Việt tương ứng để hiểu đúng ý câu. Dùng số liệu trong đề; nếu tự đề xuất mục tiêu, hãy ghi rõ đó là đề xuất.
            </p>
            <p className="text-xs text-sky-100 mt-2">
              Các request được nhóm theo dạng bài; một đề có thể có nhiều dạng. Chỉ tính các bộ mang tên PMG201c, không gộp bộ PMG202c.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">📊 Request trong 10 đề FA25–FA26</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Số đề có dạng yêu cầu này; một đề có thể tính vào nhiều dạng.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PE_EXAM_TOPIC_SUMMARY.map((item) => (
                <div key={item.topic} className="rounded-xl bg-gray-50 dark:bg-gray-900/60 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-gray-800 dark:text-gray-100">{item.topic}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.note}</p>
                    </div>
                    <span className="shrink-0 rounded-lg bg-indigo-100 dark:bg-indigo-900/40 px-2 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">{item.count}/10</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 mt-2 overflow-hidden">
                    <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(item.count / 10) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5">
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">🗂️ Topic kịch bản dự án</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Đề đổi bối cảnh nhưng vẫn dùng cùng khung quản trị dự án.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PE_EXAM_SCENARIO_TOPICS.map((item) => (
                <div key={item.topic} className="rounded-xl border border-gray-200 dark:border-gray-700 p-3">
                  <div className="flex justify-between gap-2">
                    <p className="font-semibold text-sm text-gray-800 dark:text-gray-100">{item.topic}</p>
                    <span className="text-xs font-bold text-sky-700 dark:text-sky-300">{item.count} đề</span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.examples}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {PE_ANSWER_FORMS_BILINGUAL.map((form) => {
              const isCopied = copiedFormId === form.id;
              return (
                <section key={form.id} id={`answer-form-${form.id}`} className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden border-l-4 border-sky-500">
                  <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{form.title}</h3>
                        <span className="rounded-full bg-sky-100 dark:bg-sky-900/40 px-2.5 py-0.5 text-xs font-semibold text-sky-800 dark:text-sky-200">{form.frequency}</span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{form.whenToUse}</p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard?.writeText(form.template);
                        setCopiedFormId(form.id);
                        setTimeout(() => setCopiedFormId((prev) => (prev === form.id ? null : prev)), 2000);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all self-start sm:self-center flex-shrink-0 ${isCopied ? 'bg-emerald-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'}`}
                    >
                      {isCopied ? '✅ Đã copy!' : '📋 Copy khung tiếng Anh'}
                    </button>
                  </div>
                  <div className="p-5 space-y-4">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-bold text-indigo-700 dark:text-indigo-300 mb-2">🇬🇧 English — khung để viết bài thi</h4>
                        <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-gray-800 dark:text-gray-100 leading-relaxed bg-gray-50 dark:bg-gray-900/60 p-4 rounded-xl border border-gray-100 dark:border-gray-700 overflow-x-auto">{form.template}</pre>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-emerald-700 dark:text-emerald-300 mb-2">🇻🇳 Tiếng Việt — đối chiếu ý nghĩa</h4>
                        <pre className="whitespace-pre-wrap font-mono text-xs sm:text-sm text-gray-800 dark:text-gray-100 leading-relaxed bg-emerald-50/60 dark:bg-emerald-900/10 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/40 overflow-x-auto">{form.templateVi}</pre>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {form.tips.map((tip, i) => (
                        <li key={i} className="flex gap-2 items-start text-sm text-gray-600 dark:text-gray-300">
                          <span className="text-emerald-500 font-bold">✓</span><span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          💪 Chúc bạn thi tốt! Nhớ đọc kỹ đề, trích dẫn số liệu chính xác và dùng từ khóa chuyên ngành.
        </p>
      </div>
    </div>
  );
}
