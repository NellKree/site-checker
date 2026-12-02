import { Brand, Icon } from '../../components/Icons.jsx'
import CheckForm from '../../components/CheckForm.jsx'
import Directions from '../../components/Directions.jsx'
import { CheckResults } from '../../components/Report.jsx'
import { Offers } from '../../components/Offers.jsx'
import './style.css'

function WindowBar({ icon, children }) {
  return <div className="desk-bar"><Icon name={icon} size={16} /><span>{children}</span></div>
}

function focusSection(id) {
  const section = document.getElementById(id)
  section?.focus({ preventScroll: true })
  section?.scrollIntoView({ block: 'start' })
}

export default function Desktop({ check, offers, switcher, reportRef }) {
  return <div className="design desktop">
    <header className="desk-top"><div className="wrap"><Brand /><span>Рабочая область</span>{switcher}</div></header>
    <main id="main" className="wrap desk-space">
      <div className="desk-stack">
        <div className="desk-window">
          <WindowBar icon="scan">Проверка сайта</WindowBar>
          <section className="desk-content">
            <h1>Независимая<br />проверка сайта</h1>
            <p>Узнайте, какие замечания есть на сайте вашей компании перед приёмкой работы подрядчика.</p>
            <CheckForm check={check} />
          </section>
        </div>
        <Directions />
        {check.hasResults && <CheckResults run={check.run} reportRef={reportRef} onOpen={offers.onSoon}
          chrome={<WindowBar icon="file">Диагностика</WindowBar>}
          fullChrome={<WindowBar icon="lock">Полный отчёт</WindowBar>} />}
        {!check.hasResults && <section id="full-report" className="desk-empty desk-window" tabIndex={-1} aria-labelledby="empty-report-title">
          <WindowBar icon="file">Полный отчёт</WindowBar>
          <div><h2 id="empty-report-title">Расширенный отчёт</h2>
            <p>{check.busy ? 'Отчёт появится здесь, когда будут доступны результаты.' : 'Запустите проверку сайта, чтобы получить отчёт.'}</p></div>
        </section>}
        <Offers onAudit={offers.onAudit} />
      </div>
      <aside className="desk-dock" aria-label="Приложения">
        <button type="button" onClick={() => document.getElementById('check-url')?.focus()}><Icon name="scan" size={24} />Проверка сайта</button>
        <button type="button" onClick={() => focusSection('full-report')}><Icon name="file" size={24} />Полный отчёт</button>
        <button type="button" onClick={() => focusSection('expert-audit')}><Icon name="person" size={24} />Экспертный аудит</button>
      </aside>
    </main>
    <footer className="wrap site-foot"><span>Срез</span><span>Рабочая область</span></footer>
  </div>
}
