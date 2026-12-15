import { channels, deadChannels } from '../data/channels'

export function Channels() {
  return (
    <section>
      <h1 className="page-title">招聘渠道</h1>
      <p className="page-lead">
        Tier 1 每天看。搜职位时加 Vollzeit / Full-time，排除 Werkstudent。
      </p>

      <div className="list">
        {channels.map((c) => (
          <article className="row" key={c.name}>
            <div>
              <div style={{ marginBottom: 6 }}>
                <span className="pill a">Tier {c.tier}</span>
              </div>
              <h3>{c.name}</h3>
              <p className="meta" style={{ margin: '6px 0 0' }}>
                {c.use}
              </p>
            </div>
            <div className="actions">
              <a className="btn primary" href={c.url} target="_blank" rel="noreferrer">
                打开
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="panel" style={{ marginTop: 18 }}>
        <h2>不要用</h2>
        {deadChannels.map((d) => (
          <p className="warn" key={d.name}>
            {d.name}：{d.reason}
          </p>
        ))}
      </div>
    </section>
  )
}
