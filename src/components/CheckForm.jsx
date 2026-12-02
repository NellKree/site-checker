import { Icon } from './Icons.jsx'

const statusLabels = { pending: 'Проверяем…', done: 'Готово', error: 'Ошибка' }

export default function CheckForm({ check }) {
  const { url, setUrl, run, busy, hasResults, fieldError, submit } = check

  return (
    <form className="check" noValidate onSubmit={submit}>
      <label className="field-label" htmlFor="check-url">Адрес сайта</label>
      <div className="check-entry">
        <div className="check-input">
          <Icon name="globe" />
          <input id="check-url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false}
            placeholder="example.com" readOnly={busy} value={url} onChange={event => setUrl(event.target.value)}
            aria-invalid={Boolean(fieldError) || undefined} aria-describedby={fieldError ? 'check-error' : 'check-hint'} />
        </div>
        <button className="action" type="submit" disabled={busy}>
          {busy ? 'Проверяем…' : 'Проверить сайт'}
          {busy ? <span className="spinner" aria-hidden="true" /> : <Icon name="arrow" />}
        </button>
      </div>
      {fieldError && <p className="check-error" id="check-error" role="alert">{fieldError}</p>}
      <p className="check-hint" id="check-hint">Проверим мобильную и компьютерную версии.</p>
      <div className="check-progress" role="status" aria-atomic="true">
        {run && (busy || !hasResults) && <>
          <p>{busy ? 'Обычно проверка занимает до двух минут.' : 'Проверку завершить не удалось.'}</p>
          <ul>{run.profiles.map(({ id, label, status, error }) => <li key={id} data-status={status}>
            <strong>{label}</strong> <span>{statusLabels[status]}</span>
            {error && <small>{error}</small>}
          </li>)}</ul>
        </>}
      </div>
    </form>
  )
}
