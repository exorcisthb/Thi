import { useState } from 'react';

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

interface PEGuideProps {
  onBack: () => void;
}

export default function PEGuide({ onBack }: PEGuideProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Record<string, string>>({});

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
              Hướng dẫn chi tiết từng loại câu hỏi: cách làm, lấy dữ liệu từ đề, từ khóa ghi điểm cao, và mẫu bài làm.
            </p>
            {/* Quick nav */}
            <div className="flex flex-wrap gap-2 mt-4">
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
          </div>
        </div>
      </div>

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
                    { id: 'data', label: '🔍 Lấy dữ liệu' },
                    { id: 'keywords', label: '🔑 Từ khóa' },
                    ...(section.formula ? [{ id: 'formula', label: '🧮 Công thức' }] : []),
                    ...(section.template ? [{ id: 'template', label: '📄 Mẫu bài' }] : []),
                    { id: 'tips', label: '💡 Tips' },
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
                </div>
              </div>
            )}
          </div>
        );
      })}

      {/* Footer */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm text-center">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          💪 Chúc bạn thi tốt! Nhớ đọc kỹ đề, trích dẫn số liệu chính xác và dùng từ khóa chuyên ngành.
        </p>
      </div>
    </div>
  );
}
