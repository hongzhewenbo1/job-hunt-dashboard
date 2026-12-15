import { useState, type FormEvent } from 'react'
import {
  statusLabel,
  statusOrder,
  type Application,
  type AppStatus,
} from '../hooks/useApplications'
import { CoverLetterModal } from '../components/CoverLetterModal'
import { guessTrack, type LetterInput } from '../lib/coverLetter'

type Props = {
  items: Application[]
  onAdd: (input: {
    company: string
    role: string
    url: string
    status: AppStatus
    note: string
  }) => void
  onStatus: (id: string, status: AppStatus) => void
  onRemove: (id: string) => void
}

const boardStatuses: AppStatus[] = [
  'wishlist',
  'applied',
  'screening',
  'interview',
]

export function Tracker({ items, onAdd, onStatus, onRemove }: Props) {
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [url, setUrl] = useState('')
  const [note, setNote] = useState('')
  const [letter, setLetter] = useState<LetterInput | null>(null)
  const [letterOpen, setLetterOpen] = useState(false)

  function openLetter(item: Application) {
    setLetter({
      company: item.company,
      role: item.role,
      location: 'Berlin',
      track: guessTrack(item.role, item.note),
      note: item.note,
      url: item.url,
    })
    setLetterOpen(true)
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return
    onAdd({
      company: company.trim(),
      role: role.trim(),
      url: url.trim(),
      status: 'wishlist',
      note: note.trim(),
    })
    setCompany('')
    setRole('')
    setUrl('')
    setNote('')
  }

  return (
    <section>
      <h1 className="page-title">投递看板</h1>
      <p className="page-lead">
        数据保存在浏览器 localStorage。同一公司岗位先搜索再加，避免重复投。
      </p>

      <div className="grid-2" style={{ marginBottom: 18 }}>
        <form className="panel form" onSubmit={submit}>
          <h2>新增投递</h2>
          <input
            placeholder="公司"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
          <input
            placeholder="岗位"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />
          <input
            placeholder="JD 链接"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <textarea
            placeholder="备注"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button className="btn primary" type="submit">
            加入想投
          </button>
        </form>

        <div className="panel">
          <h2>状态说明</h2>
          <ul className="checklist">
            <li>想投 → 已整理但还没提交</li>
            <li>已投 → 官网 / LinkedIn 已提交</li>
            <li>HR沟通 / 面试中 → 推进中</li>
            <li>拒绝 / 无回复 → 复盘用，可删除</li>
          </ul>
        </div>
      </div>

      <div className="kanban">
        {boardStatuses.map((status) => (
          <div className="column" key={status}>
            <h3>
              {statusLabel[status]} (
              {items.filter((i) => i.status === status).length})
            </h3>
            {items
              .filter((i) => i.status === status)
              .map((item) => (
                <div className="card" key={item.id}>
                  <strong>{item.role}</strong>
                  <div className="tiny">{item.company}</div>
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noreferrer">
                      JD
                    </a>
                  ) : null}
                  <div style={{ marginTop: 8 }}>
                    <select
                      value={item.status}
                      onChange={(e) =>
                        onStatus(item.id, e.target.value as AppStatus)
                      }
                    >
                      {statusOrder.map((s) => (
                        <option key={s} value={s}>
                          {statusLabel[s]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    className="btn primary"
                    type="button"
                    style={{ marginTop: 8, width: '100%' }}
                    onClick={() => openLetter(item)}
                  >
                    动机信
                  </button>
                  <button
                    className="btn"
                    type="button"
                    style={{ marginTop: 8 }}
                    onClick={() => onRemove(item.id)}
                  >
                    删除
                  </button>
                </div>
              ))}
          </div>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 18 }}>
        <h2>全部记录</h2>
        <div className="list">
          {items.length === 0 ? (
            <p className="meta">还没有投递记录。</p>
          ) : (
            items.map((item) => (
              <div className="row" key={item.id}>
                <div>
                  <h3>
                    {item.company} · {item.role}
                  </h3>
                  <div className="meta">
                    {statusLabel[item.status]} · 更新{' '}
                    {new Date(item.updatedAt).toLocaleString()}
                  </div>
                  {item.note ? <p className="tiny">{item.note}</p> : null}
                </div>
                <div className="actions">
                  <button
                    className="btn"
                    type="button"
                    onClick={() => openLetter(item)}
                  >
                    动机信
                  </button>
                  {item.url ? (
                    <a className="btn" href={item.url} target="_blank" rel="noreferrer">
                      打开
                    </a>
                  ) : null}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <CoverLetterModal
        open={letterOpen}
        input={letter}
        onClose={() => setLetterOpen(false)}
      />
    </section>
  )
}
