import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { jobs } from '../data/jobs'
import { companies } from '../data/companies'
import type { Application } from '../hooks/useApplications'

type Props = { applications: Application[] }

export function Home({ applications }: Props) {
  const active = applications.filter(
    (a) => !['rejected', 'ghosted'].includes(a.status),
  ).length
  const topJobs = jobs.filter((j) => j.fit === 'A').slice(0, 4)

  return (
    <section>
      <h1 className="page-title">Berlin IT Job Hunter</h1>
      <p className="page-lead">
        {profile.name} · {profile.city} · 只要全职、计算机相关即可（开发 /
        产品 / 人事招聘 / 对接均可）。西门子·奔驰·大众优先；中资、大厂、初创也可。
      </p>

      <div className="grid-3" style={{ marginBottom: 18 }}>
        <div className="panel">
          <p className="stat">{jobs.length}</p>
          <div className="stat-label">已收录全职岗位</div>
        </div>
        <div className="panel">
          <p className="stat">{companies.length}</p>
          <div className="stat-label">目标公司</div>
        </div>
        <div className="panel">
          <p className="stat">{active}</p>
          <div className="stat-label">进行中的投递</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h2>硬约束</h2>
          <ul className="checklist">
            <li>{profile.constraints.employment}</li>
            <li>{profile.constraints.avoid}</li>
            <li>{profile.constraints.location}</li>
            <li>{profile.constraints.picky}</li>
          </ul>
          <div style={{ marginTop: 14 }}>
            <Link className="btn primary" to="/tracker">
              打开投递看板
            </Link>
          </div>
        </div>

        <div className="panel">
          <h2>本周优先全职</h2>
          <div className="list">
            {topJobs.map((job) => (
              <div key={job.id}>
                <strong>{job.title}</strong>
                <div className="meta">
                  {job.company} · {job.location}
                </div>
                <a href={job.url} target="_blank" rel="noreferrer">
                  打开 JD
                </a>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14 }}>
            <Link className="btn" to="/jobs">
              查看全部职位
            </Link>
          </div>
        </div>
      </div>

      <div className="panel" style={{ marginTop: 14 }}>
        <h2>档案摘要</h2>
        <p className="meta" style={{ marginTop: 0 }}>
          {profile.school} · 成绩 {profile.grade}
        </p>
        <p style={{ margin: '8px 0' }}>{profile.thesis}</p>
        <div className="filters" style={{ marginBottom: 0 }}>
          {profile.skills.map((s) => (
            <span className="pill" key={s}>
              {s}
            </span>
          ))}
          {profile.languages.map((l) => (
            <span className="pill a" key={l.name}>
              {l.name} {l.level}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
