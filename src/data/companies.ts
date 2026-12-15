export type Company = {
  id: string
  name: string
  category: string
  careers: string
  priority: 'A' | 'B' | 'C'
  why: string
}

export const companies: Company[] = [
  // —— 德企 / 汽车（你点名优先）——
  {
    id: 'siemens',
    name: 'Siemens',
    category: '德企',
    careers: 'https://jobs.siemens.com/',
    priority: 'A',
    why: '你点名优先；筛 Berlin + Vollzeit，避开 Student',
  },
  {
    id: 'mbition',
    name: 'MBition (Mercedes)',
    category: '汽车软件',
    careers: 'https://mbition.io/career/',
    priority: 'A',
    why: '奔驰柏林软件；等全职空缺，目前学生岗多',
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz Group',
    category: '汽车',
    careers: 'https://group.mercedes-benz.com/careers/',
    priority: 'A',
    why: '含 Tech Innovation / MB.io 等入口',
  },
  {
    id: 'cariad',
    name: 'CARIAD (VW)',
    category: '汽车软件',
    careers: 'https://jobs.volkswagen-group.com/cariad/',
    priority: 'A',
    why: '大众集团软件；筛 Full-time / Professionals',
  },

  // —— 中资企业（德国 / 欧洲，可投全职）——
  {
    id: 'bytedance',
    name: 'ByteDance / TikTok',
    category: '中资 · 互联网',
    careers: 'https://joinbytedance.com/',
    priority: 'A',
    why: '柏林有办公室；中英优势明显；筛 Berlin + Engineering / Full-time（勿投实习）',
  },
  {
    id: 'huawei',
    name: 'Huawei Research Center Germany',
    category: '中资 · 科技',
    careers: 'https://huaweiresearchcentergermanyaustria.teamtailor.com/',
    priority: 'A',
    why: '德国研发中心（慕尼黑/德累斯顿等居多）；AI/软件全职可关注',
  },
  {
    id: 'huawei-global',
    name: 'Huawei Careers (全球门户)',
    category: '中资 · 科技',
    careers: 'https://career.huawei.com/',
    priority: 'B',
    why: '全球岗位入口；再筛 Germany / Europe',
  },
  {
    id: 'nio',
    name: 'NIO',
    category: '中资 · 汽车',
    careers: 'https://www.nio.com/careers',
    priority: 'A',
    why: '德国含 Berlin 地点；优先筛 Digital / Software / Full-time',
  },
  {
    id: 'byd',
    name: 'BYD Europe',
    category: '中资 · 汽车 / 新能源',
    careers: 'https://careers.bydeurope.com/',
    priority: 'A',
    why: '柏林有业务；IT 岗相对少，有软件/数字化岗就投',
  },
  {
    id: 'alibaba',
    name: 'Alibaba Group',
    category: '中资 · 互联网',
    careers: 'https://careers.alibaba.com/',
    priority: 'B',
    why: '欧洲岗位不定期；筛 Europe / Germany',
  },
  {
    id: 'shein',
    name: 'SHEIN',
    category: '中资 · 电商',
    careers: 'https://www.sheingroup.com/careers',
    priority: 'B',
    why: '欧洲扩张中；核柏林/远程工程岗',
  },
  {
    id: 'lenovo',
    name: 'Lenovo',
    category: '中资 · 硬件 / IT',
    careers: 'https://jobs.lenovo.com/',
    priority: 'B',
    why: '德国有业务；筛 Software / Germany',
  },
  {
    id: 'xiaomi',
    name: 'Xiaomi',
    category: '中资 · 消费电子',
    careers: 'https://www.mi.com/global/about/career',
    priority: 'C',
    why: '欧洲岗以商务为主，工程岗出现时再投',
  },

  // —— 研究所 ——
  {
    id: 'fokus',
    name: 'Fraunhofer FOKUS',
    category: '研究所',
    careers: 'https://jobs.fraunhofer.de/',
    priority: 'A',
    why: '论文导师机构；只投全职科研岗',
  },
  {
    id: 'hhi',
    name: 'Fraunhofer HHI',
    category: '研究所',
    careers: 'https://jobs.fraunhofer.de/',
    priority: 'A',
    why: '语音/音频/通信',
  },
  {
    id: 'dfki',
    name: 'DFKI Berlin',
    category: '研究所',
    careers: 'https://www.dfki.de/en/web/career',
    priority: 'A',
    why: '语音与语言技术',
  },

  // —— 大厂 / Scaleup / 咨询 ——
  {
    id: 'amazon',
    name: 'Amazon Berlin',
    category: '大厂',
    careers: 'https://www.amazon.jobs/',
    priority: 'A',
    why: '校招窗口要核毕业时间；SDE 2026 可能不符',
  },
  {
    id: 'microsoft',
    name: 'Microsoft Berlin',
    category: '大厂',
    careers: 'https://careers.microsoft.com/',
    priority: 'A',
    why: '柏林有办公室',
  },
  {
    id: 'sap',
    name: 'SAP',
    category: '德企',
    careers: 'https://jobs.sap.com/',
    priority: 'A',
    why: '毕业生项目；德语加分',
  },
  {
    id: 'zalando',
    name: 'Zalando',
    category: 'Scaleup',
    careers: 'https://jobs.zalando.com/',
    priority: 'A',
    why: '英语工程团队常见',
  },
  {
    id: 'deliveryhero',
    name: 'Delivery Hero',
    category: 'Scaleup',
    careers: 'https://careers.deliveryhero.com/',
    priority: 'A',
    why: '英语工程；已有 Security 全职可投',
  },
  {
    id: 'reply',
    name: 'Reply / ML Reply',
    category: '咨询 / AI',
    careers: 'https://www.reply.com/en/careers',
    priority: 'A',
    why: 'Junior AI 全职入口较明确',
  },
]
