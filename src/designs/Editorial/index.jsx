import { Brand } from '../../components/Icons.jsx'
import { Cut } from '../../components/Artwork.jsx'
import CheckForm from '../../components/CheckForm.jsx'
import { Findings, FullReport, Metrics, ReportMeta, Scores } from '../../components/Report.jsx'
import { Offers } from '../../components/Offers.jsx'
import './style.css'

export default function Editorial({ check, report, offers, switcher, reportRef }) {
  return <div className="design editorial">
    <header className="editorial-head wrap"><Brand /><span>Бюро проверки сайтов</span>{switcher}</header>
    <main id="main" className="wrap">
      <section className="ed-hero">
        <div className="ed-title"><div className="ed-index">01 / БЕСПЛАТНАЯ ПРОВЕРКА</div><h1>Сайт<br />на срезе.</h1></div>
        <figure className="ed-graphic"><Cut /><figcaption>РИС. 01 / СРЕЗ СТРАНИЦЫ</figcaption></figure>
        <p className="ed-intro">Технический срез сайта перед приёмкой. Показатели и замечания по одной ссылке.</p>
        <CheckForm check={check} />
      </section>
      {report && <section className="report ed-report" ref={reportRef} tabIndex={-1} aria-label="Бесплатный отчёт">
        <header><span className="ed-index">02 / РЕЗУЛЬТАТЫ</span><h2>На срезе</h2></header>
        <ReportMeta report={report} /><Scores scores={report.scores} /><Metrics metrics={report.metrics} /><Findings items={report.findings} />
      </section>}
      {report && <FullReport report={report} onOpen={offers.onSoon} />}
      <Offers onAudit={offers.onAudit} />
    </main>
    <footer className="wrap site-foot"><span>Срез / Бюро проверки сайтов</span><span>Google PageSpeed Insights</span></footer>
  </div>
}
