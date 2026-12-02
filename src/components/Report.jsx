import { categories, metrics } from '../data/reportMapping.js'
import { Icon } from './Icons.jsx'
import ReportBoundary from './ReportBoundary.jsx'
import './report.css'

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeStyle: 'short' })

function collectFindings(profiles) {
  const findings = profiles.flatMap(profile => profile.report?.findings ?? [])
    .sort((left, right) => left.score - right.score)
  const unique = new Map()
  for (const item of findings) {
    if (!unique.has(item.id)) unique.set(item.id, item)
  }
  return [...unique.values()]
}

function ReportMeta({ run, findingsCount }) {
  const ready = run.profiles.filter(profile => profile.status === 'done')
  const failed = run.profiles.filter(profile => profile.status === 'error')
  const pending = run.profiles.some(profile => profile.status === 'pending')
  const status = pending ? 'Проверка продолжается' : failed.length ? 'Проверка завершена частично' : 'Проверка завершена'

  return <div className="report-meta">
    <p className="report-url">{run.url}</p>
    <div className="report-context">
      <time dateTime={run.startedAt}>{dateFormat.format(new Date(run.startedAt))}</time>
      <span className="report-status" data-status={pending ? 'pending' : failed.length ? 'error' : 'done'}>{status}</span>
    </div>
    <p className="report-summary">
      {ready.length === 2 ? 'Получены результаты для обеих версий сайта.' : `Получены результаты для ${ready[0].id === 'mobile' ? 'мобильной' : 'компьютерной'} версии сайта.`}
      {findingsCount > 0 ? ' Ниже приведены основные замечания по доступным результатам.' : ' В доступных результатах замечаний нет.'}
    </p>
    {ready.filter(({ report }) => report.url !== run.url).map(({ id, label, report }) =>
      <p key={id}>{label}: проверена страница {report.url}</p>)}
    {failed.map(({ id, label, error }) => <p className="report-error" key={id}>{label}: {error}</p>)}
    <p>Источник данных — Google PageSpeed Insights</p>
  </div>
}

function Comparison({ profiles, rows, caption, render }) {
  return <table className="comparison">
    <caption className="sr-only">{caption}</caption>
    <colgroup><col /><col /><col /></colgroup>
    <thead><tr>
      <th scope="col">{caption}</th>
      {profiles.map(({ id, column }) => <th scope="col" key={id}>{column}</th>)}
    </tr></thead>
    <tbody>{rows.map(([id, label, description]) => <tr key={id}>
      <th scope="row">{label}{description && <small>{description}</small>}</th>
      {profiles.map(profile => <td key={profile.id}>{render(profile.report, id)}</td>)}
    </tr>)}</tbody>
  </table>
}

function MissingValue() {
  return <span className="missing-value" title="Нет данных"><span aria-hidden="true">—</span><span className="sr-only">Нет данных</span></span>
}

function scoreCell(report, id) {
  const value = report?.scores.find(score => score.id === id)?.value
  if (value == null) return <MissingValue />
  const band = value >= 90 ? 'good' : value >= 50 ? 'fair' : 'poor'
  return <span className="score-value" data-band={band}>{value}<span className="sr-only"> из 100</span></span>
}

function metricCell(report, id) {
  return report?.metrics.find(metric => metric.id === id)?.value ?? <MissingValue />
}

const scoreRows = categories.map(([id, label]) => [id, label, id === 'best-practices' ? 'Категория Best Practices в PageSpeed' : ''])

function Findings({ items, profiles }) {
  return <section className="recommendations">
    <h3>Выявленные замечания <span className="finding-count">{items.length}</span></h3>
    {items.length > 0 && <ul className="finding-list">
      {items.slice(0, 3).map(({ id, title, displayValue }) =>
        <li key={id}>
          <div><strong>{title}</strong>{displayValue && <p>{displayValue}</p>}</div>
          <small>{profiles.filter(profile => profile.report?.findings.some(item => item.id === id))
            .map(({ column }) => column).join(' и ')}</small>
        </li>
      )}
    </ul>}
  </section>
}

function plainDescription(text) {
  return text.replace(/\[([^\]]+)\]\(https?:\/\/[^\s)]+\)/g, '$1').replaceAll('`', '')
}

function FullReport({ run, findings, onOpen, chrome }) {
  const details = run.profiles.flatMap(profile => profile.report?.findings.flatMap(item => item.targets) ?? [])
  const advice = findings.filter(item => item.description)
  const fieldData = run.profiles.flatMap(profile => profile.report?.fieldData
    .map(item => `${profile.column} · ${item.label} · ${item.value}`) ?? [])
  const sections = [
    { title: 'Расширенный перечень замечаний', entries: findings.map(item => item.title) },
    { title: 'Технические детали', entries: [...new Set(details)] },
    { title: 'Рекомендации по устранению', entries: advice.map(item => plainDescription(item.description)) },
    { title: 'Данные реальных пользователей', entries: fieldData },
  ].filter(section => section.entries.length > 0)

  return <section className="full-report" id="full-report" tabIndex={-1} aria-labelledby="full-report-title">
    {chrome}
    <div className="full-report-inner">
      <header className="full-report-head">
        <h2 id="full-report-title">Расширенный отчёт</h2>
        <p>Подробные результаты проверки и рекомендации по устранению замечаний.</p>
      </header>
      {sections.length > 0 ? <div className="full-report-preview">
        {sections.map(({ title, entries }) => <section key={title} className="full-report-section">
          <h3>{title}</h3>
          <ul className="full-report-lines" aria-hidden="true">
            {entries.slice(0, 2).map((entry, index) => <li key={index}>{entry}</li>)}
          </ul>
        </section>)}
      </div> : <p className="full-report-empty">Дополнительных данных по доступным результатам нет.</p>}
      <div className="full-report-action">
        <span className="full-report-lock"><Icon name="lock" size={20} /></span>
        <div><strong>Подробная автоматическая проверка</strong><p>Покупка пока недоступна.</p></div>
        <button className="action" type="button" onClick={onOpen}>Получить полный отчёт — 3 990 ₽</button>
      </div>
      <div className="full-report-plans">
        <h3>В планах расширенной проверки</h3>
        <ul><li>Проверка функциональных требований</li><li>Проверка бизнес-требований</li><li>Юридические аспекты</li>
          <li>Маркетинг и конверсия</li><li>Соответствие техническому заданию</li></ul>
      </div>
    </div>
  </section>
}

function BasicReport({ run, findings, reportRef, chrome }) {
  return <section className="report" id="check-results" ref={reportRef} tabIndex={-1} aria-labelledby="check-results-title">
    {chrome}
    <div className="report-inner">
      <p className="report-level">Базовая проверка · Бесплатно</p>
      <h2 id="check-results-title">Результаты проверки</h2>
      <ReportMeta run={run} findingsCount={findings.length} />
      <Comparison profiles={run.profiles} rows={scoreRows} caption="Оценка из 100" render={scoreCell} />
      <Findings items={findings} profiles={run.profiles} />
      <details className="metrics-panel">
        <summary>Скорость и стабильность сайта <Icon name="chevron" size={16} /></summary>
        <Comparison profiles={run.profiles} rows={metrics} caption="Метрика" render={metricCell} />
      </details>
    </div>
  </section>
}

function Reports({ run, reportRef, onOpen, chrome, fullChrome }) {
  const findings = collectFindings(run.profiles)
  return <>
    <BasicReport run={run} findings={findings} reportRef={reportRef} chrome={chrome} />
    <ReportBoundary id="full-report">
      <FullReport run={run} findings={findings} onOpen={onOpen} chrome={fullChrome} />
    </ReportBoundary>
  </>
}

export function CheckResults(props) {
  return <ReportBoundary key={props.run.startedAt}>
    <Reports {...props} />
  </ReportBoundary>
}
