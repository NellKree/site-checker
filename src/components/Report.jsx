import { Icon } from './Icons.jsx'
import './report.css'

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' })

export function ReportMeta({ report }) {
  const date = Date.parse(report.date)
  return (
    <div className="report-meta">
      {report.demo && <strong className="demo-tag">Демонстрационные данные</strong>}
      <p className="report-url">{report.url}</p>
      {report.requestedUrl !== report.url && <p>Исходный адрес: {report.requestedUrl}</p>}
      <p>{Number.isFinite(date) && <time dateTime={report.date}>{dateFormat.format(date)} · </time>}{report.device}{report.version && ` · Lighthouse ${report.version}`}</p>
      <p>Источник данных — Google PageSpeed Insights</p>
      {report.demo && <p>Это сохранённый пример отчёта для {new URL(report.url).hostname}.</p>}
    </div>
  )
}

export function Scores({ scores }) {
  return (
    <dl className="scores">
      {scores.map(({ id, label, value }) => (
        <div className="score" key={id} data-band={value === null ? 'none' : value >= 90 ? 'good' : value >= 50 ? 'fair' : 'poor'}>
          <dt>{label}</dt>
          <dd>
            <svg className="score-ring" aria-hidden="true" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="28" pathLength="100" />
              <circle cx="32" cy="32" r="28" pathLength="100" strokeDasharray={`${value ?? 0} 100`} />
            </svg>
            <span>{value ?? '—'}{value !== null && <span className="sr-only"> из 100</span>}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

export function Metrics({ metrics }) {
  return <div className="metrics-panel">
    <h3>Метрики производительности</h3>
    {metrics.length ? <dl className="metrics">{metrics.map(({ id, label, description, value }) =>
      <div key={id}><dt>{label}<small>{description}</small></dt><dd>{value}</dd></div>
    )}</dl> : <p>Метрики отсутствуют в ответе PageSpeed.</p>}

  </div>
}

export function Findings({ items }) {
  return <section className="recommendations">
    <h3>Замечания <span className="finding-count">{items.length}</span></h3>
    {items.length > 0 ? <ul className="finding-list">
      {items.slice(0, 3).map(({ id, title, displayValue }) =>
        <li key={id}><strong>{title}</strong>{displayValue && <p>{displayValue}</p>}</li>
      )}
    </ul> : <p>По результатам проверки замечаний нет.</p>}
  </section>
}

function detailItems(items = []) {
  return items.flatMap(item => {
    const target = item.node?.selector || item.node?.snippet || item.url ||
      item.source?.url || item.selector || item.request?.url
    return [...(typeof target === 'string' ? [target] : []), ...detailItems(item.subItems?.items)]
  })
}

function plainDescription(text) {
  return text.replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1').replaceAll('`', '')
}

export function FullReport({ report, onOpen, chrome }) {
  const { findings, fieldData } = report
  const details = findings.flatMap(item => detailItems(item.details?.items))
  const advice = findings.filter(item => item.description)
  const sections = [
    { title: 'Расширенный перечень замечаний', entries: findings.map(item => item.title) },
    { title: 'Технические детали', entries: [...new Set(details)] },
    { title: 'Рекомендации по устранению', entries: advice.map(item => plainDescription(item.description)) },
    { title: 'Данные реальных пользователей', entries: fieldData.map(item => `${item.label} · ${item.value}`) },
  ].filter(section => section.entries.length > 0)

  return <section className="full-report" aria-labelledby="full-report-title">
    {chrome}
    <div className="full-report-inner">
      <header className="full-report-head">
        <h2 id="full-report-title">Полный отчёт</h2>
        <p>Расширенная автоматическая проверка</p>
      </header>
      {sections.length > 0 ? <div className="full-report-preview">
        {sections.map(({ title, entries }) => <section key={title} className="full-report-section">
          <h3>{title}</h3>
          <ul className="full-report-lines" aria-hidden="true">
            {entries.map((entry, index) => <li key={index}>{entry}</li>)}
          </ul>
        </section>)}
      </div> : <p className="full-report-empty">Для этой страницы дополнительных данных нет.</p>}
      <div className="full-report-action">
        <span className="full-report-lock"><Icon name="lock" size={23} /></span>
        <div><strong>Расширенные результаты</strong><p>Покупка пока недоступна.</p></div>
        <button className="action" type="button" onClick={onOpen}>Открыть полный отчёт — 3 990 ₽</button>
      </div>
    </div>
  </section>
}
