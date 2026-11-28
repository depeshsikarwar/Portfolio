import type { ProjectItem } from '@/types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'interviewpilot',
    index: '01',
    name: 'InterviewPilot',
    subtitle: 'Interview Intelligence & Campus Placement Preparation Platform',
    shortDescription:
      'An interview intelligence and campus placement preparation platform designed to help students practice technical interviews, evaluate performance, and build interview readiness.',
    problem:
      'Students often get very few realistic mock interviews before campus placements, while placement cells face bandwidth constraints when trying to evaluate cohorts consistently.',
    solution:
      'InterviewPilot structures mock interview preparation into a multi-stage practice workflow covering behavioral, resume deep-dive, and live coding rounds paired with structured scorecards and cohort readiness views.',
    features: [
      'Three-stage mock interview flow: behavioral, resume deep-dive, and live DSA coding sandbox',
      'Structured scorecard breakdown across content, clarity, and pacing',
      'Placement-cell batch readiness overview with cohort segmentation and CSV export',
      'Resume upload and role-targeted practice workflows',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'Vite', 'Tailwind CSS'],
    liveUrl: 'https://fleet-magenta-idzqz83.tmp.now/',
    githubUrl: 'https://github.com/depeshsikarwar/InterveiwAI',
    status: 'Active Build',
    screenshotUrl: '',
    accent: 'violet',
  },
  {
    id: 'artha',
    index: '02',
    name: 'ARTHA',
    subtitle: 'Investment & Financial Technology Platform',
    shortDescription:
      'An investment and financial technology project focused on white-box strategy compilation, Indian statutory cost-aware backtesting, and deterministic risk validation.',
    problem:
      'Retail investment strategy tools frequently obscure how rules are compiled, omit realistic Indian statutory transaction costs, and lack independent pre-trade risk guardrails.',
    solution:
      'ARTHA introduces a white-box strategy DSL compiler, a next-bar-open backtester accounting for Indian statutory charges, and an independent fail-closed risk validation engine.',
    features: [
      'White-box Strategy DSL compiler translating structured rules into inspectable logic',
      'Cost-aware backtesting engine modeling STT, stamp duty, NSE transaction fees, SEBI fees, and GST',
      '70/30 In-Sample and Out-of-Sample validation with Sortino and Profit Factor metrics',
      'Fail-closed Risk Guardian enforcing position size, daily loss, stop-loss, and exposure limits',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic', 'Pandas', 'NumPy', 'SQLAlchemy', 'httpx'],
    liveUrl: 'https://snappy-chestnut-gwj1s2v.tmp.now/',
    githubUrl: 'https://github.com/depeshsikarwar/ARTHAInvestAI',
    status: 'Active Build',
    screenshotUrl: '',
    accent: 'cyan',
  },
];
