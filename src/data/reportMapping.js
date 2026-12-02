export const categories = [
  ['performance', 'Производительность'],
  ['accessibility', 'Доступность'],
  ['best-practices', 'Техническое качество'],
  ['seo', 'SEO'],
]

export const metrics = [
  ['first-contentful-paint', 'FCP', 'Когда появляется первое содержимое'],
  ['largest-contentful-paint', 'LCP', 'Когда виден основной элемент'],
  ['total-blocking-time', 'TBT', 'Как долго страница не отвечает'],
  ['cumulative-layout-shift', 'CLS', 'Насколько сдвигаются элементы'],
  ['speed-index', 'SI', 'Как быстро заполняется экран'],
]

function detailTargets(items) {
  if (!Array.isArray(items)) return []
  return items.flatMap(item => {
    const target = item?.node?.selector || item?.node?.snippet || item?.url ||
      item?.source?.url || item?.selector || item?.request?.url
    return [...(typeof target === 'string' ? [target] : []), ...detailTargets(item?.subItems?.items)]
  })
}

export function mapReport(payload, { url, strategy, demo = false }) {
  const result = payload?.lighthouseResult
  if (result?.runtimeError) {
    throw new Error('Lighthouse не смог завершить проверку. Убедитесь, что страница открывается без входа, и повторите попытку.')
  }
  if (!result?.categories || !result?.audits) {
    throw new Error('PageSpeed вернул неполный отчёт. Повторите проверку позже.')
  }

  const scores = categories.map(([id, label]) => {
    const score = result.categories[id]?.score
    return { id, label, value: Number.isFinite(score) ? Math.round(score * 100) : null }
  })
  const auditIds = new Set(categories.flatMap(([id]) =>
    Array.isArray(result.categories[id]?.auditRefs)
      ? result.categories[id].auditRefs.map(audit => audit?.id).filter(Boolean)
      : []
  ))
  const findings = [...auditIds]
    .map(id => ({ id, ...result.audits[id] }))
    .filter(audit => typeof audit.title === 'string' && audit.title && Number.isFinite(audit.score) && audit.score < 0.9 &&
      !['informative', 'manual', 'notApplicable', 'error'].includes(audit.scoreDisplayMode) &&
      !metrics.some(([id]) => id === audit.id))
    .sort((left, right) => left.score - right.score)
    .map(({ id, title, score, displayValue, description, details }) => ({
      id, title, score,
      displayValue: typeof displayValue === 'string' ? displayValue : '',
      description: typeof description === 'string' ? description : '',
      targets: [...new Set(detailTargets(details?.items))],
    }))

  return {
    url: result.finalDisplayedUrl || result.finalUrl || result.requestedUrl || payload.id || url,
    requestedUrl: result.requestedUrl || url,
    date: result.fetchTime || payload.analysisUTCTimestamp,
    version: result.lighthouseVersion,
    device: (result.configSettings?.formFactor ?? result.configSettings?.emulatedFormFactor ?? strategy) === 'desktop'
      ? 'Компьютер' : 'Мобильное устройство',
    demo,
    scores,
    metrics: metrics.flatMap(([id, label, description]) => {
      const value = result.audits[id]?.displayValue
      return typeof value === 'string' && value ? [{ id, label, description, value }] : []
    }),
    findings,
    fieldData: Object.entries(payload.loadingExperience?.metrics ?? {})
      .filter(([, metric]) => Number.isFinite(metric?.percentile) && metric.percentile >= 0)
      .flatMap(([id, metric]) => {
        const labels = {
          FIRST_CONTENTFUL_PAINT_MS: 'FCP',
          LARGEST_CONTENTFUL_PAINT_MS: 'LCP',
          INTERACTION_TO_NEXT_PAINT: 'INP',
          EXPERIMENTAL_TIME_TO_FIRST_BYTE: 'TTFB',
          CUMULATIVE_LAYOUT_SHIFT_SCORE: 'CLS',
          FIRST_INPUT_DELAY_MS: 'FID',
        }
        if (!labels[id]) return []
        const value = id === 'CUMULATIVE_LAYOUT_SHIFT_SCORE' ? String(metric.percentile / 100) : `${metric.percentile} мс`
        return [{ id, label: labels[id], value }]
      }),
  }
}
