export type JobFit = 'A' | 'B' | 'C'
export type JobTrack =
  | 'ai'
  | 'security'
  | 'software'
  | 'research'
  | 'product'
  | 'hr'
  | 'biztech'
  | 'other'

export type Job = {
  id: string
  company: string
  title: string
  location: string
  track: JobTrack
  fit: JobFit
  type: 'fulltime'
  url: string
  note: string
  sourceDate: string
}

/** 仅收录全职；投前请打开链接核对是否仍开放 */
export const jobs: Job[] = [
  // —— 工程 ——
  {
    id: 'reply-ai-app',
    company: 'Machine Learning Reply',
    title: 'Junior AI Application Engineer – LLM & RAG',
    location: 'Berlin / München',
    track: 'ai',
    fit: 'A',
    type: 'fulltime',
    url: 'https://machinelearningreply.recruitee.com/o/junior-ai-application-engineer-ai-products-llm-rag-mfd-4',
    note: '贴合论文与 LLM 应用；需德英',
    sourceDate: '2026-11-16',
  },
  {
    id: 'flex-ai',
    company: 'FLEX Capital',
    title: 'Junior AI Engineer',
    location: 'Berlin',
    track: 'ai',
    fit: 'A',
    type: 'fulltime',
    url: 'https://www.stepstone.de/stellenangebote--Junior-AI-Engineer-w-m-d-Berlin-FLEX-Capital-Management-GmbH--14632875-inline.html',
    note: 'LLM / RAG / Agent；Master + 德英 C1',
    sourceDate: '2026-11',
  },
  {
    id: 'reply-fde',
    company: 'Reply',
    title: 'Junior Forward Deployed Engineer – Applied AI',
    location: 'Berlin / München',
    track: 'ai',
    fit: 'A',
    type: 'fulltime',
    url: 'https://portal.jobwunder-karrieremesse.de/events/jobwunder-tub-2026/jobs/a0479c5f-331a-400f-9d86-29d20b480f87',
    note: 'Applied AI 交付；德 C1',
    sourceDate: '2026-11',
  },
  {
    id: 'seniovo-fs',
    company: 'Seniovo (HORNBACH)',
    title: 'Junior Full Stack Developer',
    location: 'Berlin',
    track: 'software',
    fit: 'A',
    type: 'fulltime',
    url: 'https://nextmoveto.com/job/7e7eb513-5804-486d-9b55-22f1208bf6ef',
    note: 'Python/JS + LLM agents',
    sourceDate: '2026-10',
  },
  {
    id: 'dh-sec',
    company: 'Delivery Hero',
    title: 'Security Engineer, Product Security',
    location: 'Berlin',
    track: 'security',
    fit: 'A',
    type: 'fulltime',
    url: 'https://getwork.space/jobs/security-engineer-product-security-team-6ad152aab5654820aeb36c41',
    note: 'Entry-level AppSec；英语团队',
    sourceDate: '2026-11',
  },
  {
    id: 'qza-sec',
    company: 'QZA 推荐雇主',
    title: 'Junior Cyber Security Analyst',
    location: 'Berlin · Hybrid',
    track: 'security',
    fit: 'A',
    type: 'fulltime',
    url: 'https://qza-akademie.de/it-job-qza-it-003/',
    note: '€46–59k；可接受应届',
    sourceDate: '2026-11',
  },
  {
    id: 'fokus-genai',
    company: 'Fraunhofer FOKUS',
    title: 'Wissenschaftliche*r Mitarbeiter*in generative KI',
    location: 'Berlin',
    track: 'research',
    fit: 'B',
    type: 'fulltime',
    url: 'https://www.arbeitsagentur.de/jobsuche/jobdetail/15861-44523330-1021-S',
    note: '投前确认是否专项招聘',
    sourceDate: '2026-11',
  },

  // —— 产品 / 人事 / 对接（非纯开发，但计算机相关）——
  {
    id: 'a11-jpm',
    company: 'A11 (Project A)',
    title: 'Junior Product Manager',
    location: 'Berlin',
    track: 'product',
    fit: 'A',
    type: 'fulltime',
    url: 'https://job-boards.greenhouse.io/projectaservicesgmbhcokg/jobs/8852067002-9',
    note: '0–2 年可；AI 原型 + 产品；德英 C1 — 很贴你画像',
    sourceDate: '2026-11',
  },
  {
    id: 'raisin-jpm',
    company: 'Raisin',
    title: 'Junior Product Manager',
    location: 'Berlin',
    track: 'product',
    fit: 'B',
    type: 'fulltime',
    url: 'https://jobs.joinimagine.com/companies/raisin/jobs/70355937-junior-product-manager-f-m-d',
    note: 'JD 写约 2 年经验；CS 背景可冲，强调分析与跨部门沟通',
    sourceDate: '2026-03',
  },
  {
    id: 'holoplot-recruiter',
    company: 'HOLOPLOT',
    title: 'In-house Technical Recruiter',
    location: 'Berlin',
    track: 'hr',
    fit: 'B',
    type: 'fulltime',
    url: 'https://fuchsjobs.de/de-de/job/stellenangebote--in-house-technical-recruiter-berlin-holoplot-gmbh-18de71',
    note: '技术招聘；CS 能读懂工程岗；经验要求可能偏高，可试',
    sourceDate: '2026-11',
  },
  {
    id: 'netbird-ta',
    company: 'NetBird',
    title: 'Talent Acquisition',
    location: 'Berlin',
    track: 'hr',
    fit: 'B',
    type: 'fulltime',
    url: 'https://jobs.ashbyhq.com/netbird/f6e2a5fb-40ae-4898-afa8-51808b6136c4/application',
    note: '工程招聘为主；强调 CS + 双语；经验可能要 2–5 年',
    sourceDate: '2026-11',
  },
]

export const trackLabel: Record<JobTrack, string> = {
  ai: 'AI / LLM',
  security: '网络安全',
  software: '软件开发',
  research: '研究所',
  product: '产品',
  hr: '人事 / 招聘',
  biztech: '对接 / 售前 / 项目',
  other: '其他相关',
}
