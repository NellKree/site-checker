import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icons.jsx'

export function Offers({ onAudit }) {
  return <section className="offers" id="expert-audit" tabIndex={-1} aria-labelledby="audit-title">
    <div><h2 id="audit-title">Экспертный аудит</h2>
      <p>Специалист изучит ваш сайт, разберёт замечания и объяснит, что стоит уточнить у подрядчика перед приёмкой.</p></div>
    <button className="secondary" type="button" onClick={onAudit}>Заказать аудит <Icon name="diagonal" size={15} /></button>
  </section>
}

export function OfferModal({ kind, url, close }) {
  const dialog = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])

  return <dialog ref={dialog} className="modal" onClose={close} aria-labelledby="offer-title">
    <button type="button" className="modal-close" aria-label="Закрыть" onClick={() => dialog.current.close()}><Icon name="cross" /></button>
    {kind === 'soon' ? <>
      <h2 id="offer-title">Полный отчёт за&nbsp;3&nbsp;990&nbsp;₽</h2>
      <p>Расширенная автоматическая проверка покажет полный список замечаний, доступные технические детали и рекомендации по исправлению.</p>
      <p><strong>Покупка пока недоступна.</strong></p>
    </> : <>
      <h2 id="offer-title">Экспертный аудит</h2>
      <p>Демонстрационная форма. Заявки пока не отправляются.</p>
      <form onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
        <label>Имя<input name="name" autoComplete="name" required /></label>
        <label>Email или телефон<input name="contact" required /></label>
        <label>Ссылка на сайт<input name="url" inputMode="url" autoComplete="url" defaultValue={url} required /></label>
        <label>Комментарий<textarea name="comment" rows="3" /></label>
        <button className="action" type="submit">Попробовать форму <Icon name="arrow" /></button>
        {submitted && <p role="status">Демо завершено. Данные остались в этой форме.</p>}
      </form>
    </>}
  </dialog>
}
