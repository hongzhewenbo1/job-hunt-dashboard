import { useMemo, useState, type FormEvent } from 'react'
import { jobs, type JobTrack } from '../data/jobs'
import { CoverLetterModal } from '../components/CoverLetterModal'
import {
  guessTrack,
  type LetterInput,
} from '../lib/coverLetter'

export function Letter() {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('Berlin')
  const [track, setTrack] = useState<JobTrack | 'auto'>('auto')
  const [note, setNote] = useState('')
  const [url, setUrl] = useState('')
  const [draft, setDraft] = useState<LetterInput | null>(null)
  const [open, setOpen] = useState(false)

  const fromLibrary = useMemo(() => jobs, [])

  function openCustom(e: FormEvent) {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return
    const resolvedTrack =
      track === 'auto' ? guessTrack(role, note) : track
    setDraft({
      company: company.trim(),
      role: role.trim(),
      location: location.trim() || 'Berlin',
      track: resolvedTrack,
      note: note.trim(),
      url: url.trim(),
    })
    setOpen(true)
  }

  function openJob(jobId: string) {
    const job = jobs.find((j) => j.id === jobId)
    if (!job) return
    setDraft({
      company: job.company,
      role: job.title,
      location: job.location,
      track: job.track,
      note: job.note,
      url: job.url,
    })
    setOpen(true)
  }

  return (
    <section>
      <h1 className="page-title">一键动机信</h1>
      <p className="page-lead">
        从岗位库点选，或手动填公司/职位，生成德文/英文短动机信并复制投递。
      </p>

      <div className="grid-2">
        <form className="panel form" onSubmit={openCustom}>
          <h2>自定义职位</h2>
          <input
            placeholder="公司 *"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <input
            placeholder="岗位名称 *"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <input
            placeholder="地点"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as JobTrack | 'auto')}
          >
            <option value="auto">方向：自动判断</option>
            <option value="product">产品</option>
            <option value="hr">人事 / 招聘</option>
            <option value="biztech">对接 / 售前 / 项目</option>
            <option value="ai">AI / LLM</option>
            <option value="security">网络安全</option>
            <option value="software">软件开发</option>
            <option value="research">研究所</option>
          </select>
          <input
            placeholder="JD 链接（可选）"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <textarea
            placeholder="JD 关键词 / 备注（可选，帮助选对侧重点）"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button className="btn primary" type="submit">
            生成动机信
          </button>
        </form>

        <div className="panel">
          <h2>从岗位库一键生成</h2>
          <div className="list">
            {fromLibrary.map((job) => (
              <div className="row" key={job.id} style={{ gridTemplateColumns: '1fr auto' }}>
                <div>
                  <h3>{job.title}</h3>
                  <div className="meta">
                    {job.company} · 匹配 {job.fit}
                  </div>
                </div>
                <div className="actions">
                  <button
                    className="btn primary"
                    type="button"
                    onClick={() => openJob(job.id)}
                  >
                    生成
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CoverLetterModal
        open={open}
        input={draft}
        onClose={() => setOpen(false)}
      />
    </section>
  )
}
