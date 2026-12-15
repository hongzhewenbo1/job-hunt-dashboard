import { useMemo, useState } from 'react'
import { jobs, trackLabel, type JobTrack } from '../data/jobs'
import type { AppStatus } from '../hooks/useApplications'
import { CoverLetterModal } from '../components/CoverLetterModal'
import type { LetterInput } from '../lib/coverLetter'

type Props = {
  onTrack: (input: {
    company: string
    role: string
    url: string
    status: AppStatus
    note: string
  }) => void
}

const filters: Array<{ id: 'all' | JobTrack; label: string }> = [
  { id: 'all', label: '全部全职' },
  { id: 'product', label: '产品' },
  { id: 'hr', label: '人事/招聘' },
  { id: 'biztech', label: '对接/售前' },
  { id: 'ai', label: 'AI / LLM' },
  { id: 'security', label: '网络安全' },
  { id: 'software', label: '软件开发' },
  { id: 'research', label: '研究所' },
]

export function Jobs({ onTrack }: Props) {
  const [filter, setFilter] = useState<'all' | JobTrack>('all')
  const [letter, setLetter] = useState<LetterInput | null>(null)
  const [open, setOpen] = useState(false)

  const visible = useMemo(
    () => (filter === 'all' ? jobs : jobs.filter((j) => j.track === filter)),
    [filter],
  )

  function openLetter(job: (typeof jobs)[number]) {
    setLetter({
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
      <h1 className="page-title">全职岗位库</h1>
      <p className="page-lead">
        只收录 Vollzeit。不限纯开发：产品、人事、对接等计算机相关岗也可。可一键生成动机信。
      </p>

      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.id}
            className={filter === f.id ? 'active' : ''}
            onClick={() => setFilter(f.id)}
            type="button"
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="list">
        {visible.map((job) => (
          <article className="row" key={job.id}>
            <div>
              <div style={{ marginBottom: 6 }}>
                <span className={`pill ${job.fit.toLowerCase()}`}>
                  匹配 {job.fit}
                </span>{' '}
                <span className="pill">{trackLabel[job.track]}</span>
              </div>
              <h3>{job.title}</h3>
              <div className="meta">
                {job.company} · {job.location} · 收录 {job.sourceDate}
              </div>
              <p style={{ margin: '8px 0 0', color: 'var(--muted)' }}>
                {job.note}
              </p>
            </div>
            <div className="actions">
              <a className="btn" href={job.url} target="_blank" rel="noreferrer">
                打开 JD
              </a>
              <button
                className="btn"
                type="button"
                onClick={() => openLetter(job)}
              >
                生成动机信
              </button>
              <button
                className="btn primary"
                type="button"
                onClick={() =>
                  onTrack({
                    company: job.company,
                    role: job.title,
                    url: job.url,
                    status: 'wishlist',
                    note: job.note,
                  })
                }
              >
                加入看板
              </button>
            </div>
          </article>
        ))}
      </div>

      <CoverLetterModal
        open={open}
        input={letter}
        onClose={() => setOpen(false)}
      />
    </section>
  )
}
