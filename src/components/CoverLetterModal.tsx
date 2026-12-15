import { useMemo, useState } from 'react'
import {
  generateCoverLetter,
  generateShortPitch,
  type LetterInput,
  type LetterLang,
} from '../lib/coverLetter'

type Props = {
  open: boolean
  input: LetterInput | null
  onClose: () => void
}

export function CoverLetterModal({ open, input, onClose }: Props) {
  const [lang, setLang] = useState<LetterLang>('de')
  const [copied, setCopied] = useState<'full' | 'short' | null>(null)

  const full = useMemo(
    () => (input ? generateCoverLetter(input, lang) : ''),
    [input, lang],
  )
  const short = useMemo(
    () => (input ? generateShortPitch(input, lang) : ''),
    [input, lang],
  )

  if (!open || !input) return null

  async function copy(text: string, which: 'full' | 'short') {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(which)
      window.setTimeout(() => setCopied(null), 1600)
    } catch {
      // fallback: select textarea content via prompt-less alert
      window.prompt('复制以下内容：', text)
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label="动机信"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div>
            <h2>短动机信</h2>
            <p className="meta" style={{ margin: 0 }}>
              {input.company} · {input.role}
            </p>
          </div>
          <button className="btn" type="button" onClick={onClose}>
            关闭
          </button>
        </div>

        <div className="filters" style={{ marginBottom: 12 }}>
          <button
            type="button"
            className={lang === 'de' ? 'active' : ''}
            onClick={() => setLang('de')}
          >
            德文
          </button>
          <button
            type="button"
            className={lang === 'en' ? 'active' : ''}
            onClick={() => setLang('en')}
          >
            英文
          </button>
        </div>

        <div className="letter-block">
          <div className="letter-toolbar">
            <strong>完整短动机信（约半页）</strong>
            <button
              className="btn primary"
              type="button"
              onClick={() => copy(full, 'full')}
            >
              {copied === 'full' ? '已复制' : '复制'}
            </button>
          </div>
          <textarea readOnly rows={14} value={full} />
        </div>

        <div className="letter-block">
          <div className="letter-toolbar">
            <strong>超短版（邮件首段 / LinkedIn）</strong>
            <button
              className="btn primary"
              type="button"
              onClick={() => copy(short, 'short')}
            >
              {copied === 'short' ? '已复制' : '复制'}
            </button>
          </div>
          <textarea readOnly rows={4} value={short} />
        </div>

        <p className="tiny">
          基于你的档案自动生成。投递前按 JD 改 1–2 句关键词会更准。德企优先用德文版。
        </p>
      </div>
    </div>
  )
}
