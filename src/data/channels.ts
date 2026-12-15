export type Channel = {
  name: string
  url: string
  tier: 1 | 2 | 3
  use: string
}

export const channels: Channel[] = [
  {
    name: 'LinkedIn Jobs',
    url: 'https://www.linkedin.com/jobs/',
    tier: 1,
    use: '主战场：搜全职 + 找员工内推',
  },
  {
    name: 'GermanTechJobs',
    url: 'https://germantechjobs.de/',
    tier: 1,
    use: '英语技术岗多，滤 Berlin',
  },
  {
    name: 'Arbeitnow',
    url: 'https://www.arbeitnow.com/',
    tier: 1,
    use: '英语 / 签证友好筛选',
  },
  {
    name: 'StepStone',
    url: 'https://www.stepstone.de/',
    tier: 1,
    use: '德企全职多；搜时排除 Werkstudent',
  },
  {
    name: 'TU Stellenticket',
    url: 'https://www.tu.berlin/en/careerservice/services/job-portal',
    tier: 1,
    use: '应届与科研；筛 English / Vollzeit',
  },
  {
    name: 'Fraunhofer Jobs',
    url: 'https://jobs.fraunhofer.de/',
    tier: 1,
    use: '研究所全职',
  },
  {
    name: 'Indeed DE',
    url: 'https://de.indeed.com/',
    tier: 2,
    use: '发现岗位后回官网投',
  },
  {
    name: 'XING',
    url: 'https://www.xing.com/jobs',
    tier: 2,
    use: '德企 HR 常用',
  },
  {
    name: 'Wellfound',
    url: 'https://wellfound.com/',
    tier: 2,
    use: '初创全职',
  },
  {
    name: 'Berlin Startup Jobs',
    url: 'https://berlinstartupjobs.com/',
    tier: 2,
    use: '柏林创业',
  },
  {
    name: 'get in IT',
    url: 'https://www.get-in-it.de/',
    tier: 2,
    use: 'CS 毕业生导向',
  },
  {
    name: 'academics.de',
    url: 'https://www.academics.de/',
    tier: 2,
    use: '研究所 / 高校全职',
  },
]

export const deadChannels = [
  {
    name: 'Honeypot.io',
    reason: '2025-01-01 起已关停，不要再投时间',
  },
]
