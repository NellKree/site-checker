import { Brand } from '../../components/Icons.jsx'
import CheckForm from '../../components/CheckForm.jsx'
import Directions from '../../components/Directions.jsx'
import { CheckResults } from '../../components/Report.jsx'
import { Offers } from '../../components/Offers.jsx'
import './style.css'

export default function Minimal({ check, offers, switcher, reportRef }) {
  return <div className="design minimal">
    <header className="minimal-head wrap"><Brand />{switcher}</header>
    <main id="main" className="wrap">
      <section className="minimal-hero">
        <h1>Независимая<br />проверка сайта</h1>
        <p>Проверьте сайт вашей компании и узнайте, на что обратить внимание перед приёмкой работы подрядчика.</p>
        <CheckForm check={check} />
      </section>
      <Directions />
      {check.hasResults && <CheckResults run={check.run} reportRef={reportRef} onOpen={offers.onSoon} />}
      <Offers onAudit={offers.onAudit} />
    </main>
    <footer className="wrap site-foot"><span>Срез</span><span>Проверка сайта перед приёмкой</span></footer>
  </div>
}
