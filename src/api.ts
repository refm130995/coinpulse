import type { Coin } from './types'

const URL =
  'https://api.coingecko.com/api/v3/coins/markets' +
  '?vs_currency=usd&order=market_cap_desc&per_page=25&page=1' +
  '&sparkline=true&price_change_percentage=24h'

export async function fetchMarkets(signal?: AbortSignal): Promise<Coin[]> {
  const res = await fetch(URL, { signal, headers: { Accept: 'application/json' } })
  if (res.status === 429) throw new Error('Rate limit reached — retrying shortly.')
  if (!res.ok) throw new Error(`Request failed (${res.status}).`)
  return res.json() as Promise<Coin[]>
}
