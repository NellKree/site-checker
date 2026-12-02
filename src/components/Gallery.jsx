import { Brand, Icon, Mark } from './Icons.jsx'
import './gallery.css'

function PreviewForm() {
  return <div className="mini-input"><span>example.com</span><b>Проверить сайт ↗</b></div>
}

const previews = {
  minimal: <div className="mini-minimal"><strong>Независимая<br />проверка сайта</strong><PreviewForm /></div>,
  desktop: <div className="mini-desktop"><div className="mini-window"><small>⊞ &nbsp; Проверка сайта</small><div><strong>Независимая<br />проверка сайта</strong><PreviewForm /></div></div><div className="mini-dock"><Icon name="scan" /><Icon name="file" /><Icon name="person" /></div></div>,
}

export default function Gallery({ designs }) {
  return <div className="gallery">
    <header className="gallery-top wrap"><Brand /></header>
    <main id="main" className="wrap">
      <section className="gallery-intro">
        <h1>Проверка сайта<br />перед приёмкой</h1>
        <p>Выберите интерфейс, чтобы проверить сайт вашей компании и сравнить результаты для телефона и компьютера.</p>
      </section>
      <section aria-labelledby="gallery-title">
        <div className="gallery-section"><h2 id="gallery-title">Варианты интерфейса</h2></div>
        <div className="gallery-grid">{designs.map(({ id, number, name, type, description }) =>
          <a className="gallery-card" href={`#/${id}`} key={id} aria-label={`Открыть ${name} — ${description}`}>
            <div className={`preview preview-${id}`} aria-hidden="true">
              <div className="preview-bar"><span><Mark size={13} /> Срез</span><span>{type}</span></div>
              {previews[id]}
            </div>
            <div className="gallery-card-body">
              <span className="card-index">{number}</span>
              <div><h3>{name}</h3><p>{description}</p></div>
              <span className="card-arrow"><Icon name="diagonal" size={19} /></span>
            </div>
          </a>
        )}</div>
      </section>
    </main>
    <footer className="gallery-foot wrap"><span>Срез</span></footer>
  </div>
}
