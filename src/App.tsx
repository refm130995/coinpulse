import { useEffect, useMemo, useState, useCallback } from 'react'
import { fetchMarkets } from './api'
import { CoinRow } from './components/CoinRow'
import type { Async, Coin } from './types'

const REFRESH_MS = 60_000

export default function App() {
  const [state, setState] = useState<Async<Coin[]>>({ status: 'loading' })
  const [query, setQuery] = useState('')
  const [updatedAt, setUpdatedAt] = useState<string>('')

  const load = useCallback((signal?: AbortSignal) => {
    fetchMarkets(signal)
      .then((data) => {
        setState({ status: 'success', data })
        setUpdatedAt(new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date()))
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setState((prev) =>
          prev.status === 'success'
            ? prev // keep showing last good data on a failed refresh
            : { status: 'error', message: err instanceof Error ? err.message : 'Error' },
        )
      })
  }, [])

  // Carga inicial + auto-refresh cada minuto.
  useEffect(() => {
    const ctrl = new AbortController()
    load(ctrl.signal)
    const id = window.setInterval(() => load(), REFRESH_MS)
    return () => {
      ctrl.abort()
      window.clearInterval(id)
    }
  }, [load])

  const coins = useMemo(() => {
    if (state.status !== 'success') return []
    const q = query.trim().toLowerCase()
    if (!q) return state.data
    return state.data.filter(
      (c) => c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q),
    )
  }, [state, query])

  return (
    <div className="app">
      <header className="head">
        <div className="head__title">
          <span className="head__mark">◎</span>
          <h1>CoinPulse</h1>
          {updatedAt && <span className="head__time">updated {updatedAt}</span>}
        </div>
        <input
          className="head__search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter by name or symbol…"
          aria-label="Filter coins"
        />
      </header>

      <main className="wrap">
        {state.status === 'loading' && <p className="msg">Loading market data…</p>}
        {state.status === 'error' && <p className="msg msg--err">⚠ {state.message}</p>}

        {state.status === 'success' && (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Coin</th>
                <th className="num">Price</th>
                <th className="num">24h</th>
                <th className="num">Market cap</th>
                <th className="num">Last 7 days</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((c, i) => (
                <CoinRow key={c.id} coin={c} rank={i + 1} />
              ))}
              {coins.length === 0 && (
                <tr>
                  <td colSpan={6} className="msg">
                    No coins match “{query}”.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </main>

      <footer className="foot">
        Auto-refreshes every minute · data from the CoinGecko API · React + TypeScript
      </footer>
    </div>
  )
}
