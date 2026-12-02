import { categories, mapReport } from '../data/reportMapping.js'

export function normalizeUrl(value) {
  const input = value.trim()
  try {
    if (!input || /\s/.test(input) || input.includes('\\')) throw new Error()
    const hasScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(input)
    const url = new URL(hasScheme ? input : `https://${input}`)
    if (!['http:', 'https:'].includes(url.protocol) ||
        url.username || url.password || !url.hostname.includes('.') ||
        url.hostname.replace(/\.$/, '').split('.').some(label => !/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label))) {
      throw new Error()
    }
    url.hash = ''
    return url.href
  } catch {
    throw new Error('Введите корректный адрес сайта, например example.com.')
  }
}

function apiError(response, payload) {
  const error = payload?.error
  const reasons = new Set([
    ...(error?.details ?? []).map(detail => detail.reason),
    ...(error?.errors ?? []).map(detail => detail.reason),
  ])

  if (reasons.has('API_KEY_HTTP_REFERRER_BLOCKED')) {
    return 'Google отклонил запрос из-за ограничения ключа по адресу сайта. Запустите проверку на https://nellkree.online/.'
  }
  if (reasons.has('API_KEY_INVALID') || reasons.has('keyInvalid') || reasons.has('API_KEY_EXPIRED')) {
    return 'Google не принял ключ PageSpeed. Проверьте настройки сервиса.'
  }
  if (reasons.has('SERVICE_DISABLED') || reasons.has('accessNotConfigured') || reasons.has('API_KEY_SERVICE_BLOCKED')) {
    return 'Ключу недоступен PageSpeed Insights API. Проверьте настройки проекта Google Cloud.'
  }
  if (response.status === 429 || error?.status === 'RESOURCE_EXHAUSTED' ||
      ['RATE_LIMIT_EXCEEDED', 'QUOTA_EXCEEDED', 'rateLimitExceeded', 'dailyLimitExceeded', 'quotaExceeded'].some(reason => reasons.has(reason))) {
    return 'Исчерпана квота PageSpeed. Попробуйте позже.'
  }
  if (response.status === 401 || response.status === 403) {
    return 'Google ограничил доступ к PageSpeed. Проверьте настройки и ограничения ключа.'
  }
  if (response.status === 400 || response.status === 404 ||
      /FAILED_DOCUMENT_REQUEST|ERRORED_DOCUMENT_REQUEST|NO_FCP|DNS_FAILURE|net::ERR_/i.test(error?.message ?? '')) {
    return 'PageSpeed не смог проверить страницу. Проверьте, что ссылка открывается без входа.'
  }
  return 'PageSpeed временно недоступен. Повторите проверку позже.'
}

export async function runPageSpeed(url, strategy) {
  const key = import.meta.env.VITE_PAGESPEED_API_KEY?.trim()
  if (!key) throw new Error('Проверка сайта пока недоступна. Ключ PageSpeed не настроен.')

  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed')
  endpoint.search = new URLSearchParams({ url, strategy, locale: 'ru', key })
  for (const [category] of categories) endpoint.searchParams.append('category', category)

  let response
  let payload
  try {
    response = await fetch(endpoint, { signal: AbortSignal.timeout(120_000), referrerPolicy: 'strict-origin' })
    payload = await response.json()
  } catch (error) {
    if (error.name === 'TimeoutError') {
      throw new Error('PageSpeed не ответил вовремя. Повторите проверку позже.')
    }
    if (response && error.name === 'SyntaxError') {
      throw new Error('PageSpeed вернул некорректный ответ. Повторите проверку позже.')
    }
    throw new Error('Не удалось подключиться к PageSpeed. Проверьте подключение и повторите попытку.')
  }

  if (!response.ok) throw new Error(apiError(response, payload))
  return mapReport(payload, { url, strategy })
}
