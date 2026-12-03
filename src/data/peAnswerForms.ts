export interface PEAnswerForm {
  id: string;
  title: string;
  frequency: string;
  whenToUse: string;
  template: string;
  tips: string[];
}

export const PE_EXAM_TOPIC_SUMMARY = [
  { topic: 'Project Charter & constraints', count: 8, note: 'Project name, purpose, scope, time, budget, quality, exclusions' },
  { topic: 'Risk Register & responses', count: 7, note: 'Risk cause/event/impact, mitigation and contingency' },
  { topic: 'SMART objectives', count: 5, note: 'Measurable objectives, success criteria, measurement method' },
  { topic: 'RACI chart', count: 5, note: 'Roles, tasks, Responsible/Accountable/Consulted/Informed' },
  { topic: 'Cost & budget plan', count: 4, note: 'Cost items, estimate, estimation method, owner' },
  { topic: 'Milestones & activity sequencing', count: 4, note: 'Milestones, 10+ activities, predecessors and dependencies' },
  { topic: 'Communication plan', count: 3, note: 'Stakeholder, information, purpose, frequency, method, owner' },
  { topic: 'Stakeholder identification / analysis', count: 1, note: 'Stakeholder, role, interest, influence, expectation' },
  { topic: 'WBS', count: 1, note: 'Hierarchical 3–5 levels and work packages' },
  { topic: 'Organization structure', count: 1, note: 'Current vs recommended functional/matrix/projectized structure' },
  { topic: 'Critical Path & schedule compression', count: 1, note: 'CPM, all paths, critical path, shorten schedule' },
  { topic: 'Earned Value Management (EVM)', count: 1, note: 'EV, SV, CV, CPI, SPI and status interpretation' },
];

export const PE_ANSWER_FORMS: PEAnswerForm[] = [
  {
    id: 'charter',
    title: 'Project Charter & Constraints',
    frequency: '8/10 đề',
    whenToUse: 'Khi đề yêu cầu project charter, narrative charter, project characteristics hoặc ràng buộc dự án.',
    template: `Project Name: [Project name describing the action and outcome]

Purpose: The purpose of this project is to [main outcome] for [target users/organization] by [key approach].

Justification:
1. The project addresses [problem/need] by [response].
2. It creates [business, educational, cultural, or social benefit].
3. It supports [strategy/opportunity] while reducing [risk/cost/gap].

Scope:
- In scope: [activities and deliverables explicitly included in the scenario].
- Out of scope: [activities explicitly excluded; do not invent exclusions].

Constraints:
- Scope: The project will deliver [included items] and will not include [excluded items].
- Time: The project must [finish/open/go live] by [date or duration]. [Milestone] must occur by [deadline].
- Cost: The total budget is [amount]; spending must not exceed [amount]. Funding comes from [source].
- Quality: The project must achieve [KPI/standard], measured by [method/time].

Key deliverables: [noun phrases naming products/results].
Assumptions: [conditions treated as true, if the task asks for them].`,
    tips: [
      'Copy the scenario figures exactly. If a value is not given, label it as an assumption or proposal.',
      'Keep Scope, Time, Cost, and Quality separate; put exclusions under Scope.',
      'Justification explains why the project is worthwhile; objectives state measurable results.',
    ],
  },
  {
    id: 'smart',
    title: 'SMART Objectives & Success Criteria',
    frequency: '5/10 đề',
    whenToUse: 'Khi đề hỏi measurable objectives, SMART goals, success criteria hoặc cách đo từng mục tiêu.',
    template: `Objective 1: By [deadline], [project/team] will [specific action/result] for [target group], achieving [number/percentage] measured by [data source].

Success criteria:
- Indicator: [what is measured].
- Target: [exact value from the prompt or a clearly stated proposed value].
- Measurement method: [survey, attendance log, platform analytics, acceptance test, financial report].
- Owner and timing: [who measures] at [when/how often].

This objective is Specific because [scope/group/result]; Measurable because [metric]; Achievable because [resources/approach]; Relevant because [project purpose]; and Time-bound because [deadline].

Repeat for Objective 2: [outcome] + [metric] + [target] + [measurement method] + [deadline].`,
    tips: [
      'Write an outcome, not just an activity. Pair every target with a way to measure it.',
      'Distinguish an output (12 videos published) from an outcome (audience reach or reading time increased).',
      'When inventing a target because the prompt gives none, state that it is a proposed target.',
    ],
  },
  {
    id: 'cost',
    title: 'Cost & Budget Plan',
    frequency: '4/10 đề',
    whenToUse: 'Khi đề yêu cầu 5+ hạng mục chi phí, estimate, cách ước tính và người phụ trách.',
    template: `| Cost item | Description | Estimate | Estimation method/basis | Owner |
| [item 1] | [what the cost covers and quantity] | [amount] | [method + calculation/source] | [role] |

Suggested phrasing:
- The estimate is based on [vendor quotations / historical cost / quantity × unit rate / detailed work-item estimates].
- Parametric estimate: [quantity] × [unit cost] = [total].
- Bottom-up estimate: [sub-item A] + [sub-item B] + [sub-item C] = [total].
- Contingency reserve: [amount or percentage] for [identified uncertainty].

Total estimated cost: [sum].
The total [is/is not] within the approved budget of [amount].`,
    tips: [
      'Check that all line items add up and fit the budget cap. Show units and currency.',
      'Use Analogous for similar past work, Parametric for quantity × rate, Bottom-up for detailed components, and Expert Judgment for specialist estimates.',
      'Include contingency only if appropriate and explain what it covers.',
    ],
  },
  {
    id: 'risk',
    title: 'Risk Register: wording for impacts and responses',
    frequency: '7/10 đề',
    whenToUse: 'Khi đề yêu cầu risk title, description, impacts, mitigation và contingency.',
    template: `Risk: Because [cause], [uncertain event] may occur, resulting in [effect on objective].

Possible impacts:
- Scope: [deliverable/activity affected].
- Time: [delay/milestone affected].
- Cost: [extra cost/revenue or budget effect].
- Quality: [standard/KPI/customer effect].

Mitigation (before the risk occurs): [preventive action that reduces probability or impact].
Contingency (if the risk occurs): If [trigger], then [specific response], owned by [role].

Example sentence:
Because [supplier approval may be delayed], [materials may arrive after the planned date], resulting in [a delayed launch and additional rental costs].`,
    tips: [
      'Write a cause → uncertain event → consequence. A problem that has already happened is an issue, not a risk.',
      'Mitigation is preventive; contingency is the Plan B activated by a trigger.',
      'Relate impacts to the scenario constraints and KPIs. Avoid generic “project may fail.”',
    ],
  },
  {
    id: 'communication',
    title: 'Communication Plan',
    frequency: '3/10 đề',
    whenToUse: 'Khi đề hỏi stakeholder communication plan và các trường information, purpose, frequency, method, responsible.',
    template: `| Stakeholder (category) | Information | Purpose | Frequency | Method/format | Responsible |
| [role/group] ([project-internal / organization-internal / external]) | [what they need to know] | To [decision, coordination, approval, or awareness] | [when/how often] | [meeting/email/report/dashboard] | [role] |

Opening:
The project has the following key stakeholders: [one project-internal], [one organization-internal], and [one external stakeholder].

For each communication, specify what is sent, why it is sent, when it is sent, how it is sent, and who owns it.`,
    tips: [
      'Match the information to stakeholder interests and authority.',
      'Use specific cadence such as weekly, before each milestone, monthly, or when a risk is triggered.',
      'Do not confuse the sender/responsible role with the recipient stakeholder.',
    ],
  },
  {
    id: 'stakeholders',
    title: 'Stakeholder Identification & Analysis',
    frequency: '1/10 đề hỏi riêng',
    whenToUse: 'Khi đề yêu cầu identify key stakeholders, their roles, interests, influence or expectations.',
    template: `| Stakeholder | Category | Role/interest | Influence/expectation | Engagement |
| [person/group] | [project-internal / organization-internal / external] | [responsibility or concern] | [high/medium/low + reason] | [how to involve or communicate] |

[Stakeholder] is a key stakeholder because [how they affect or are affected by the project]. They are responsible for / concerned with [role or interest]. Their influence is [level] because [reason]. The project should engage them by [action].`,
    tips: [
      'Include the categories named in the prompt. Project-internal means on the project team; organization-internal means in the parent organization but outside that team; external means outside it.',
      'Use evidence from the scenario for authority and interests.',
    ],
  },
  {
    id: 'raci',
    title: 'RACI Chart',
    frequency: '5/10 đề',
    whenToUse: 'Khi đề yêu cầu define roles, list 10+ tasks/deliverables, and assign RACI responsibilities.',
    template: `Roles:
- [Role 1]: [main responsibility].
- [Role 2]: [main responsibility].
- [Role 3]: [main responsibility].

| Task/deliverable | Role 1 | Role 2 | Role 3 |
|---|---|---|---|
| [verb + deliverable 1] | A | R | C |
| [verb + deliverable 2] | C | A/R | I |

R = performs the work; A = ultimately accountable/approves; C = consulted before action; I = kept informed.`,
    tips: [
      'List at least the number of tasks requested and use concrete deliverables/actions.',
      'Use exactly one A per task; include at least one R per task.',
      'Assign C and I only where the role actually needs input or updates.',
    ],
  },
  {
    id: 'milestones',
    title: 'Milestones & Activity Sequencing',
    frequency: '4/10 đề',
    whenToUse: 'Khi đề hỏi 3+ milestones rồi chọn 1 mốc và phân rã 10+ activities với dependencies.',
    template: `Milestones:
1. [milestone/deliverable completed] — [acceptance evidence/date].
2. [milestone/deliverable completed] — [acceptance evidence/date].
3. [milestone/deliverable completed] — [acceptance evidence/date].

Selected milestone: [name].

| ID | Activity | Duration | Predecessor | Relationship |
|---|---|---:|---|---|
| A1 | [action + output] | [days] | — | — |
| A2 | [action + output] | [days] | A1 | FS |

FS: successor starts after predecessor finishes.
SS: successor starts after predecessor starts.
FF: successor finishes after predecessor finishes.
SF: successor finishes after predecessor starts.`,
    tips: [
      'A milestone is a zero-duration checkpoint/result; activities are pieces of work and may have duration.',
      'Give at least the requested number of activities and explain non-obvious dependencies.',
      'Use relationships that make logical sense; do not label every link FS if overlap is explicitly intended.',
    ],
  },
  {
    id: 'wbs',
    title: 'Work Breakdown Structure (WBS)',
    frequency: '1/10 đề',
    whenToUse: 'Khi đề yêu cầu WBS theo 3–5 cấp, thường trình bày bullet phân cấp.',
    template: `1.0 [Project name]
  1.1 [Phase or major deliverable]
    1.1.1 [Sub-deliverable]
      1.1.1.1 [Work package]
  1.2 [Phase or major deliverable]
    1.2.1 [Sub-deliverable]
      1.2.1.1 [Work package]

Apply the 100% rule: child items cover all of the parent scope, with no omitted or out-of-scope work.`,
    tips: [
      'Use a deliverable-oriented hierarchy and stable numbering.',
      'Reach the number of levels requested; lowest-level work packages should be estimable and assignable.',
      'Include project management, delivery, testing/acceptance, deployment, and closure if they are in scope.',
    ],
  },
  {
    id: 'organization',
    title: 'Organization Structure',
    frequency: '1/10 đề',
    whenToUse: 'Khi đề hỏi current organization type and a recommended type with reasons.',
    template: `Current structure: [functional / weak matrix / balanced matrix / strong matrix / projectized].
Evidence from the scenario: [who controls staff, budget, decisions, and reporting].
Effect on the project: [decision speed, resource access, PM authority, coordination].

Recommended structure: [type].
This is suitable because (1) [reason tied to project deadline/coordination], (2) [resource/authority benefit], and (3) [trade-off or functional expertise retained].`,
    tips: [
      'Identify the current structure from evidence; do not infer it only from the project title.',
      'Tie each recommendation to this project’s size, urgency, cross-functional needs, and resource constraints.',
    ],
  },
  {
    id: 'cpm-evm',
    title: 'Critical Path, Schedule Compression & EVM',
    frequency: 'CPM/EVM: 1/10 đề',
    whenToUse: 'Khi đề cho activity network/duration và yêu cầu CPM, compression, or earned value calculations.',
    template: `CPM:
Forward pass: ES = max(EF of predecessors); EF = ES + duration.
Backward pass: LF = min(LS of successors); LS = LF - duration.
Float = LS - ES. Critical activities have zero float.
Path [A-B-C]: [duration sum] = [total duration]. Therefore, the critical path is [path] and project duration is [weeks].

Compression:
To reach [target duration], shorten [critical activity/activities] by [amount]. Recheck all paths because another path may become critical. Crashing adds resources/cost; fast-tracking overlaps work and increases rework risk.

EVM:
EV = [given/derive from CV + AC].
CV = EV - AC; SV = EV - PV.
CPI = EV / AC; SPI = EV / PV.
CV < 0 or CPI < 1 means over budget. SV < 0 or SPI < 1 means behind schedule.
State the calculation, result, interpretation, and one corrective action.`,
    tips: [
      'Show formulas, substitution, result, units, and interpretation.',
      'For compression, recheck near-critical paths after shortening the original critical path.',
      'Only calculate EVM values supported by the data provided; state any forecast assumptions.',
    ],
  },
];

export const PE_EXAM_SCENARIO_TOPICS = [
  { topic: 'Digital media, reading and student engagement', examples: 'FPTU Connect; Read Every Day; Campus Pulse', count: 3 },
  { topic: 'Education technology / online learning', examples: 'SmartCampus LMS; FPT Online Learning (FOL)', count: 2 },
  { topic: 'Food and culture festival/event', examples: 'Flavours of Vietnam (two exam sets)', count: 2 },
  { topic: 'Retail market validation', examples: 'Temporary pop-up store for a niche product', count: 1 },
  { topic: 'Cafe chain expansion', examples: 'Coi Cafe in five Central provinces', count: 1 },
  { topic: 'Student career guidance', examples: 'The Compass at NEU', count: 1 },
];
