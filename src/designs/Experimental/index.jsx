import { Brand } from '../../components/Icons.jsx'
import { Orbit } from '../../components/Artwork.jsx'
import CheckForm from '../../components/CheckForm.jsx'
import { Findings, FullReport, Metrics, ReportMeta, Scores } from '../../components/Report.jsx'
import { Offers } from '../../components/Offers.jsx'
import './style.css'

export default function Experimental({ check, report, offers, switcher, reportRef }) {
  return <div className="design experimental">
    <header className="exp-head wrap"><Brand />{switcher}</header>
    <main id="main" className="wrap">
      <section className="exp-stage">
        <figure className="exp-graphic"><Orbit /><figcaption>СХЕМА / ПОЛЕ СКАНИРОВАНИЯ</figcaption></figure>
        <div className="exp-intro"><h1>Сайт под<br />сканером.</h1><p>Проверьте сайт по четырём направлениям. От загрузки страницы до поисковой оптимизации.</p></div>
        <div className="exp-console"><span>ВХОД / URL</span><CheckForm check={check} /></div>
      </section>
      {report && <section className="report exp-report" ref={reportRef} tabIndex={-1} aria-label="Бесплатный отчёт">
        <header><h2>Сигнал получен.</h2><ReportMeta report={report} /></header>
        <Scores scores={report.scores} /><Findings items={report.findings} /><Metrics metrics={report.metrics} />
      </section>}
      {report && <FullReport report={report} onOpen={offers.onSoon} />}
      <Offers onAudit={offers.onAudit} />
    </main>
    <footer className="wrap site-foot"><span>Срез / Creative Tech</span><span>Google PageSpeed Insights</span></footer>
  </div>
}
