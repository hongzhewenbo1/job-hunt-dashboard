import { companies } from '../data/companies'

export function Companies() {
  return (
    <section>
      <h1 className="page-title">目标公司</h1>
      <p className="page-lead">
        西门子 / 奔驰 / 大众优先。进入 careers 后筛 Vollzeit / Professionals /
        Graduates，跳过 Student。
      </p>

      <div className="list">
        {companies.map((c) => (
          <article className="row" key={c.id}>
            <div>
              <div style={{ marginBottom: 6 }}>
                <span className={`pill ${c.priority.toLowerCase()}`}>
                  优先级 {c.priority}
                </span>{' '}
                <span className="pill">{c.category}</span>
              </div>
              <h3>{c.name}</h3>
              <p className="meta" style={{ margin: '6px 0 0' }}>
                {c.why}
              </p>
            </div>
            <div className="actions">
              <a
                className="btn primary"
                href={c.careers}
                target="_blank"
                rel="noreferrer"
              >
                Careers
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
