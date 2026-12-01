export interface WorkedExample {
  prompt: string;
  answer: string;
  explanation: string;
}

export const PE_WORKED_EXAMPLES: Record<string, WorkedExample> = {
  charter: {
    prompt: `Request 1 (20%): Develop a narrative charter statement for the "Flavours of Vietnam" 3-day food & culture festival at Hoan Kiem Lake (budget: 3.2 billion VND, prep time: 4 months, 200 food booths, 3 stages, no online sales, target ≥ 50,000 visitors, 0 food safety incidents).`,
    answer: `PROJECT CHARTER STATEMENT
1. Project Name: "Flavours of Vietnam" Local Food and Culture Festival

2. Purpose & Justifications:
• Purpose: To organize a 3-day cultural and culinary festival at Hoan Kiem Lake celebrating traditional dishes from 63 Vietnamese provinces.
• Reason 1 (Economic/Tourism): Boost domestic tourism and attract international visitors during the low season, increasing revenue for local restaurants, hotels, and transport services.
• Reason 2 (Cultural): Preserve and promote traditional Vietnamese cuisine and folk art to young generations and foreign tourists.

3. Project Constraints:
• Scope:
  - In-scope: 200 food booths, 3 folk art stages, handicraft experience zone, photo check-in area, and trade fair.
  - Out-of-scope: Online sales or e-commerce delivery activities.
• Time: 4 months of preparation (permits, vendor selection, booth setup) prior to the 3-day event (Friday to Sunday).
• Cost/Budget: Strictly capped at 3.2 billion VND (2.0B VND from District budget + 1.2B VND from corporate sponsorship).
• Quality: Minimum 50,000 visitors over 3 days; 0 food safety or public security incidents; vendor satisfaction ≥ 4.0/5.0.`,
    explanation: `Cách làm: Nhặt đúng số liệu từ đề (3.2 tỷ, 4 tháng, 200 gian hàng, 50.000 khách...) ghép vào 3 phần lớn: Tên + Lý do (Purpose + 2 Reasons) + 4 Ràng buộc (Scope có In/Out, Time, Cost, Quality). Không tự bịa số liệu trái đề.`,
  },

  raci: {
    prompt: `Request 3 (30%): Describe the RACI chart for a Campus News Channel project ("Campus Pulse"): define 4 roles and at least 8–10 tasks with R, A, C, I.`,
    answer: `1. Roles Definition:
• PM (Project Manager): Leads the project schedule, budget, and coordination.
• Content Lead: Plans topics, writes scripts, and edits weekly episodes.
• Media/Tech Lead: Handles filming, audio recording, video editing, and uploading.
• Sponsor (Student Affairs Dept): Approves charter, budget, and official publication.

2. RACI Matrix:
| Task / Deliverable | PM | Content Lead | Media Lead | Sponsor |
|---|---|---|---|---|
| 1. Define Project Charter & Budget | R | C | I | A |
| 2. Plan 12-week Content Calendar | A | R | C | I |
| 3. Recruit Student Hosts & Guests | A | R | I | I |
| 4. Set up Studio & Audio Equipment | A | I | R | I |
| 5. Write Episode Scripts | I | R | C | A |
| 6. Record & Edit Weekly Videos | A | C | R | I |
| 7. Review Content Quality & Policy | C | R | I | A |
| 8. Publish on YouTube/TikTok | A | C | R | I |
| 9. Promote on Campus Channels | A | R | C | I |
| 10. Evaluate Monthly Engagement | R | C | C | A |`,
    explanation: `Quy tắc ăn điểm tuyệt đối: (1) Có giải thích ngắn từng vai trò trước khi kẻ bảng; (2) Mỗi hàng CHỈ CÓ ĐÚNG 1 chữ A (Accountable) và ít nhất 1 chữ R (Responsible). Trong EOS, bạn có thể kẻ bảng bằng dấu | hoặc tab cho thẳng hàng.`,
  },

  risk: {
    prompt: `Request 3 (25%): Identify 3 significant risks for a Cafe Chain Expansion project (opening 5 new branches in 6 months, budget 5 billion VND). Include title, description, impacts (scope/quality, time, cost), and mitigation + contingency plans.`,
    answer: `1. Risk 1: Delay in Store Renovation & Construction Permits
• Description: Local authorities take longer than expected to approve business/fire-safety permits, or contractors delay interior decoration.
• Possible Impacts:
  - Time: Delays store opening beyond the 6-month schedule.
  - Cost: Extra rent paid while stores remain closed (lost revenue).
• Risk Response Plan:
  - Mitigation: Submit permit applications in Month 1 and sign penalty clauses with contractors for late handover.
  - Contingency: Launch soft-opening with take-away kiosk or shift resources to prioritize ready branches first.

2. Risk 2: Construction & Equipment Cost Overrun
• Description: Prices of coffee machines, furniture, or raw materials increase due to inflation.
• Possible Impacts:
  - Cost: Exceeds the strict 5 billion VND budget.
  - Scope/Quality: Forced to cut decor quality or reduce branch seating capacity.
• Risk Response Plan:
  - Mitigation: Lock fixed-price contracts with suppliers early and reserve 10% contingency budget.
  - Contingency: Lease expensive coffee machines instead of buying upfront or simplify non-essential interior decor.

3. Risk 3: Shortage of Trained Baristas at New Locations
• Description: High turnover or difficulty recruiting skilled staff in new provinces before launch.
• Possible Impacts:
  - Quality: Inconsistent drink quality and slow service, lowering customer satisfaction.
• Risk Response Plan:
  - Mitigation: Start recruiting and training 2 months before launch using senior baristas from Hanoi/HCMC.
  - Contingency: Temporarily rotate experienced staff from existing branches during the first 2 opening weeks.`,
    explanation: `Mẹo nhớ nhanh: Đề hỏi Risk Register luôn có 4 ý cho mỗi rủi ro: (1) Tên + Mô tả, (2) Impact lên Time / Cost / Quality-Scope, (3) Mitigation (phòng ngừa TRƯỚC khi xảy ra), (4) Contingency (chữa cháy KHI ĐÃ xảy ra).`,
  },

  cost: {
    prompt: `Request 2 (20%): Provide at least 5 main cost/budget items for a Student Management System (SMS) web project (total budget: 100M VND). Include name, description, estimated amount, estimation method, and person in charge.`,
    answer: `Total Budget: 100,000,000 VND

| No. | Cost Item Name | Description | Estimated Amount | Estimation Method / Basis | Person in Charge |
|---|---|---|---|---|---|
| 1 | Software Development Labor | Salaries/allowances for 3 developers and 1 UI/UX designer over 12 weeks. | 55,000,000 VND | Bottom-up Estimating (man-hours x hourly rate per role). | Project Manager |
| 2 | Cloud Server & Database Hosting | VPS hosting, PostgreSQL database, SSL certificate, and domain for 1 year. | 12,000,000 VND | Vendor Quote / Analogous (based on AWS/VPS pricing plans). | Tech Lead / DevOps |
| 3 | QA Testing & Security Audit | Manual testing, automated test scripts, and vulnerability scanning before go-live. | 13,000,000 VND | Bottom-up Estimating (estimated 65 testing hours x 200k/hr). | QA Lead |
| 4 | User Training & Documentation | Creating user manuals, video tutorials, and conducting 2 training workshops for staff. | 10,000,000 VND | Analogous Estimating (compared with previous IT department rollouts). | Business Analyst |
| 5 | Contingency Reserve (10%) | Buffer fund for unexpected scope adjustments or extra server load. | 10,000,000 VND | Reserve Analysis (10% of total 100M VND project budget). | Project Manager |`,
    explanation: `Điểm cộng lớn: Đừng chỉ ghi con số ước tính, hãy ghi rõ "Estimation Method" bằng thuật ngữ PMBOK (Bottom-up, Analogous, Parametric, Vendor Quote, Reserve Analysis) và đảm bảo tổng các dòng cộng lại khớp đúng tổng ngân sách đề cho!`,
  },

  milestones: {
    prompt: `Request 4 (30%): Provide 3 main project milestones for an E-Commerce Website project. Select 1 milestone and list 10 activities with sequences (FS, SS, FF, SF).`,
    answer: `1. Three Main Project Milestones:
• Milestone 1 (Week 3): Project Initiation & Planning Completed (Charter, SRS, UI/UX Mockups approved).
• Milestone 2 (Week 9): Core Platform Development Completed (Catalog, Cart, Payment, Admin ready).
• Milestone 3 (Week 12): Testing, Deployment & Official Launch Completed (UAT passed, live on production).

2. Selected Milestone: Milestone 2 — Core Platform Development (10 Activities):
| ID | Activity Name | Predecessor | Relationship |
|---|---|---|---|
| A1 | Set up Git repo, backend server & PostgreSQL DB | - | Start |
| A2 | Design & migrate database tables (Users, Products, Orders) | A1 | FS (Finish-to-Start) |
| A3 | Build Frontend UI layout & components (React) | A1 | SS (Start-to-Start) |
| A4 | Implement User Registration & JWT Authentication | A2 | FS (Finish-to-Start) |
| A5 | Build Product Catalog & Search/Filter APIs | A2 | SS (Start-to-Start) |
| A6 | Develop Shopping Cart & Checkout UI | A3, A5 | FS (Finish-to-Start) |
| A7 | Integrate Payment Gateway (VNPay/PayOS) | A4, A6 | FS (Finish-to-Start) |
| A8 | Build Seller/Admin Order Management Dashboard | A5 | FS (Finish-to-Start) |
| A9 | Sync email order confirmation with checkout completion | A7 | FF (Finish-to-Finish) |
| A10 | Conduct Integration Testing & fix critical bugs | A7, A8, A9 | FS (Finish-to-Start) |`,
    explanation: `Cách làm nhanh: Chia 3 milestones theo đúng 3 giai đoạn lớn (1: Chuẩn bị/Thiết kế → 2: Xây dựng/Thi công → 3: Kiểm thử/Ra mắt). Chọn Milestone 2 (dễ nghĩ nhất), liệt kê 10 bước từ dựng khung → làm tính năng → ghép thanh toán → test. Dùng chủ yếu FS và chèn 2–3 chỗ SS/FF cho chuẩn yêu cầu.`,
  },

  comm: {
    prompt: `Request 3 (30%): Develop a Communication Plan for a National "Read Every Day" Campaign: define 3 stakeholder types and a communication matrix.`,
    answer: `1. Three Stakeholder Types:
• Project-Internal Stakeholder: Campaign Project Manager & Core Organizing Team (Content, PR, Event).
• Organisation-Internal Stakeholder: Department of Publishing, Printing & Distribution Leadership (Sponsor).
• External Stakeholder: Partner Bookstores, Schools/Universities, Media Press & General Public.

2. Communication Plan Matrix:
| Stakeholder | Information to Communicate | Purpose | Frequency | Channel / Method | Responsible (Sender) |
|---|---|---|---|---|---|
| Core Organizing Team | Task progress, content deadlines, budget status, blockers | Keep team aligned and resolve issues quickly | Twice a week (Mon & Thu) | Online meeting (Zoom/Meet) & Trello | Project Manager |
| Department Leadership (Sponsor) | Milestone report, budget spent, KPIs reached, major risks | Obtain approvals and strategic guidance | Bi-weekly (every 2 weeks) | Formal Slide Report & Face-to-face Meeting | Project Manager |
| Partner Bookstores & Schools | Event schedule, booth guidelines, promotional materials | Ensure smooth coordination during campaign events | Weekly during prep; Daily during event | Email, Zalo Group & Official Dispatch | PR / Partnership Lead |
| Media & General Public | Press releases, reading challenges, event highlights | Raise awareness and drive public participation | 3 times/week | Fanpage, TikTok, Press Releases & Website | Media / Marketing Lead |`,
    explanation: `Cấu trúc ăn trọn điểm: Luôn chia đúng 3 nhóm Stakeholder (Project-Internal, Org-Internal, External) rồi lập bảng 6 cột (Stakeholder, Information, Purpose, Frequency, Channel/Format, Responsible).`,
  },

  network: {
    prompt: `Request 4 (20%): Given tasks: Start(0), A(Start,4), B(A,3), C(Start,5), D(C,4), E(B,D,2), End(E,0) in weeks. Find all paths, critical path, project duration, ES/EF/LS/LF/Float, and 2 ways to shorten by 2 weeks.`,
    answer: `1. All Paths & Durations:
• Path 1: Start -> A -> B -> E -> End = 0 + 4 + 3 + 2 + 0 = 9 weeks
• Path 2: Start -> C -> D -> E -> End = 0 + 5 + 4 + 2 + 0 = 11 weeks

2. Critical Path & Duration:
• Critical Path: Start -> C -> D -> E -> End (longest path)
• Minimum Project Duration: 11 weeks

3. Schedule Table (using ES=0 convention):
| Activity | Duration | ES | EF | LS | LF | Total Float (LS - ES) |
|---|---|---|---|---|---|---|
| Start | 0 | 0 | 0 | 0 | 0 | 0 |
| A | 4 | 0 | 4 | 2 | 6 | 2 |
| B | 3 | 4 | 7 | 6 | 9 | 2 |
| C | 5 | 0 | 5 | 0 | 5 | 0 (Critical) |
| D | 4 | 5 | 9 | 5 | 9 | 0 (Critical) |
| E | 2 | 9 | 11 | 9 | 11 | 0 (Critical) |
| End | 0 | 11 | 11 | 11 | 11 | 0 |

4. Two Solutions to Shorten Schedule by 2 Weeks (focus on Critical Path C, D, E):
• Solution 1 (Crashing): Add 2 extra staff or overtime to Activity C (5w -> 3w) or D (4w -> 2w). Impact: Increases labor cost and requires extra supervision.
• Solution 2 (Fast-tracking): Overlap Activity C and Activity D so D starts 2 weeks before C finishes (SS/lag). Impact: Increases rework risk if C's output changes.`,
    explanation: `Mẹo không bao giờ sai: (1) Liệt kê đủ TẤT CẢ các đường từ Start đến End trước; (2) Đường dài nhất là Critical Path (Float = 0); (3) Khi đề bắt rút ngắn tiến độ, CHỈ ĐƯỢC chọn rút ngắn các task nằm trên Critical Path (ở đây là C, D hoặc E), không rút task ngoài đường găng!`,
  },

  evm: {
    prompt: `Request 5 (20%): A project has BAC = $120,000 for 12 months. After 2 months: PV = $22,000, EV = $20,000, AC = $25,000. Compute CV, SV, CPI, SPI, EAC, ETC and comment on status & actions.`,
    answer: `1. Calculations:
• Cost Variance (CV) = EV - AC = 20,000 - 25,000 = -$5,000 (< 0: Over budget)
• Schedule Variance (SV) = EV - PV = 20,000 - 22,000 = -$2,000 (< 0: Behind schedule)
• Cost Performance Index (CPI) = EV / AC = 20,000 / 25,000 = 0.80 (< 1)
• Schedule Performance Index (SPI) = EV / PV = 20,000 / 22,000 = 0.91 (< 1)
• Estimate at Completion (EAC) = BAC / CPI = 120,000 / 0.80 = $150,000
• Estimate to Complete (ETC) = EAC - AC = 150,000 - 25,000 = $125,000
• Estimated Total Duration = Planned Time / SPI = 12 / 0.91 = 13.19 months

2. Current Status & Forecast:
• Cost: The project is OVER BUDGET (CV = -$5,000, CPI = 0.80 — only getting $0.80 of value per $1 spent). If current performance continues, final cost will reach $150,000 (exceeding BAC by $30,000).
• Schedule: The project is BEHIND SCHEDULE (SV = -$2,000, SPI = 0.91). At this pace, it will take ~13.2 months instead of 12 months.

3. Recommended Adjustments:
• Review and cut unnecessary expenses or renegotiate vendor rates to improve CPI.
• Apply Fast-tracking on critical path tasks to recover the schedule without spiking costs further.`,
    explanation: `Quy tắc vàng EVM: Luôn viết Công thức → Thay số → Kết quả kèm đơn vị ($/VND/tháng). Nhớ nhanh: EV luôn đứng trước (CV = EV - AC, SV = EV - PV, CPI = EV/AC, SPI = EV/PV). Âm hoặc < 1 là XẤU (trễ / vượt tiền).`,
  },

  wbs: {
    prompt: `Request 1 (25%): Develop a WBS (3–4 levels) for a New HR Web Application (NHRS) including both project management and engineering works.`,
    answer: `1. New HR Web Application (NHRS)
  1.1. Project Management (Initiating, Planning, M&C, Closing)
    1.1.1. Project Charter & Stakeholder Register
    1.1.2. Project Management Plan (Schedule, Budget, Risk)
    1.1.3. Weekly Progress Tracking & Status Reports
    1.1.4. Final Project Handover & Lessons Learned
  1.2. Requirements & System Design
    1.2.1. Gather HR Requirements & Write SRS
    1.2.2. Design UI/UX Wireframes (Figma)
    1.2.3. Design Database Schema & System Architecture
  1.3. Software Development (Engineering)
    1.3.1. User Registration & Password Reset Module
    1.3.2. CV Import Integration (TopCV & LinkedIn)
    1.3.3. Job Posting & Job Application Module
    1.3.4. Interview Scheduling & Management Module
  1.4. Testing & Deployment
    1.4.1. Unit Testing & API Integration Testing
    1.4.2. User Acceptance Testing (UAT) with HR Team
    1.4.3. Production Deployment & HR Staff Training`,
    explanation: `Lưu ý ăn điểm WBS: Dùng danh từ/cụm sản phẩm bàn giao (deliverables), đánh số phân cấp rõ ràng (1. → 1.1 → 1.1.1), và phải bao gồm CẢ phần Quản lý dự án (1.1) lẫn phần Kỹ thuật/Sản phẩm (1.2–1.4).`,
  },

  stakeholder: {
    prompt: `Request 2 (20%): Identify 3 stakeholders for an Online Learning Platform project, classify Power/Interest & Engagement level, and define management strategy.`,
    answer: `1. University Board of Directors (Project Sponsor)
• Power/Interest: High Power – High Interest (Approves $50,000 budget and strategic direction).
• Engagement Level: Supportive.
• Strategy (Manage Closely): Hold bi-weekly milestone review meetings, provide clear ROI/budget reports, and seek formal sign-off before major releases.

2. Software Development Team (Engineers & UI/UX)
• Power/Interest: High Power – High Interest (Directly builds the system; technical issues impact timeline).
• Engagement Level: Leading / Supportive.
• Strategy (Manage Closely): Conduct daily/bi-weekly stand-ups, maintain clear RACI responsibilities, and resolve technical blockers immediately.

3. University Students (End-Users)
• Power/Interest: Low Power – High Interest (Directly affected by system usability, but no budget authority).
• Engagement Level: Neutral (may resist switching from old system).
• Strategy (Keep Informed): Run beta testing surveys, publish video user guides, and collect feedback to increase adoption.`,
    explanation: `Mẹo làm câu Stakeholder: Mỗi stakeholder phải đủ 4 ý: (1) Tên/Vai trò + Lý do, (2) High/Low Power & High/Low Interest, (3) Engagement (Unaware / Resistant / Neutral / Supportive / Leading), (4) Strategy theo lưới Power/Interest (Manage Closely / Keep Satisfied / Keep Informed / Monitor).`,
  },
};
