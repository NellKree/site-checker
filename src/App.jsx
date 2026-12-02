import { useEffect, useRef, useState } from 'react'
import { designs } from './designs/index.js'
import { profiles } from './data/checkProfiles.js'
import { normalizeUrl, runPageSpeed } from './services/pagespeed.js'
import Gallery from './components/Gallery.jsx'
import { Icon } from './components/Icons.jsx'
import { OfferModal } from './components/Offers.jsx'

function currentDesign() {
  return designs.find(design => window.location.hash === `#/${design.id}`)
}

function DesignSwitcher({ selected }) {
  return <nav className="design-switch" aria-label="Концепции">
    <a href="#/" aria-label="Все концепции" title="Все концепции"><Icon name="grid" size={16} /></a>
    <label>
      <span className="sr-only">Переключить концепцию</span>
      <select value={selected} onChange={event => { window.location.hash = `#/${event.target.value}` }}>
        {designs.map(({ id, number, name }) => <option key={id} value={id}>{number} / {name}</option>)}
      </select>
      <Icon name="chevron" size={13} />
    </label>
  </nav>
}

export default function App() {
  const [design, setDesign] = useState(currentDesign)
  const [url, setUrl] = useState('')
  const [fieldError, setFieldError] = useState('')
  const [run, setRun] = useState(null)
  const [modal, setModal] = useState(null)
  const reportRef = useRef(null)
  const busy = run?.profiles.some(profile => profile.status === 'pending') ?? false
  const hasResults = run?.profiles.some(profile => profile.status === 'done') ?? false

  useEffect(() => {
    function changeDesign() {
      setDesign(currentDesign())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', changeDesign)
    return () => window.removeEventListener('hashchange', changeDesign)
  }, [])

  useEffect(() => {
    document.title = design ? `Срез — ${design.name}` : 'Срез — варианты интерфейса'
  }, [design])

  useEffect(() => {
    if (busy || !hasResults || document.querySelector('dialog[open]')) return
    reportRef.current?.focus({ preventScroll: true })
    reportRef.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    })
  }, [busy, hasResults])

  function submit(event) {
    event.preventDefault()
    if (busy) return

    let normalized
    try {
      normalized = normalizeUrl(url)
    } catch (failure) {
      setFieldError(failure.message)
      return
    }

    setFieldError('')
    setRun({
      url: normalized,
      startedAt: new Date().toISOString(),
      profiles: profiles.map(profile => ({ ...profile, status: 'pending' })),
    })

    function settle(id, result) {
      setRun(current => ({
        ...current,
        profiles: current.profiles.map(profile => profile.id === id ? { ...profile, ...result } : profile),
      }))
    }

    for (const { id } of profiles) {
      runPageSpeed(normalized, id).then(
        report => settle(id, { status: 'done', report }),
        failure => settle(id, { status: 'error', error: failure.message || 'Повторите попытку позже.' }),
      )
    }
  }

  const check = {
    url, run, busy, hasResults, fieldError, submit,
    setUrl: value => { setUrl(value); setFieldError('') },
  }
  const offers = { onSoon: () => setModal('soon'), onAudit: () => setModal('audit') }
  const Design = design?.Component

  return <>
    {Design ? <Design check={check} reportRef={reportRef} offers={offers}
      switcher={<DesignSwitcher selected={design.id} />} /> : <Gallery designs={designs} />}
    {modal && <OfferModal key={modal} kind={modal} url={url} close={() => setModal(null)} />}
  </>
}
