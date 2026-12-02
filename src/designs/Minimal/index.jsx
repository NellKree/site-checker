import { Brand } from '../../components/Icons.jsx'
import CheckForm from '../../components/CheckForm.jsx'
import { Findings, FullReport, Metrics, ReportMeta, Scores } from '../../components/Report.jsx'
import { Offers } from '../../components/Offers.jsx'
import './style.css'

export default function Minimal({ check, report, offers, switcher, reportRef }) {
  return <div className="design minimal">
    <header className="minimal-head wrap"><Brand />{switcher}</header>
    <main id="main" className="wrap">
      <section className="minimal-hero">
        <div className="minimal-label"><span /> Независимая проверка сайтов</div>
        <h1>Проверьте сайт<br />перед приёмкой.</h1>
        <p>Проверьте скорость загрузки, доступность и другие технические показатели по адресу сайта.</p>
        <CheckForm check={check} />
      </section>
      <div className="minimal-strip"><span>Что проверяем</span><span>Производительность</span><span>Доступность</span><span>Лучшие практики</span><span>SEO</span></div>
      {report && <section className="report" ref={reportRef} tabIndex={-1} aria-label="Бесплатный отчёт">
        <h2>Бесплатный отчёт</h2><ReportMeta report={report} /><Scores scores={report.scores} />
        <div className="minimal-report-grid"><Metrics metrics={report.metrics} /><Findings items={report.findings} /></div>
      </section>}
      {report && <FullReport report={report} onOpen={offers.onSoon} />}
      <Offers onAudit={offers.onAudit} />
    </main>
    <footer className="wrap site-foot"><span>Срез / Бесплатная диагностика</span><span>Данные Google PageSpeed Insights</span></footer>
  </div>
}
