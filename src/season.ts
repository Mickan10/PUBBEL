export type Season = 'christmas' | 'newyear' | null

function seasonFromUrl(): Season | undefined {
  const param = new URLSearchParams(window.location.search).get('season')
  if (param === 'christmas' || param === 'newyear') return param
  if (param === 'none') return null
  return undefined
}

export function getSeason(date = new Date()): Season {
  const forced = seasonFromUrl()
  if (forced !== undefined) return forced
  const month = date.getMonth()
  const day = date.getDate()
  if (month === 11 && day <= 29) return 'christmas'
  if ((month === 11 && day >= 30) || (month === 0 && day === 1)) return 'newyear'
  return null
}
