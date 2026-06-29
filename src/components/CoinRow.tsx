import type { Coin } from '../types'
import { formatPrice, formatCap, formatPct } from '../format'
import { Sparkline } from './Sparkline'

export function CoinRow({ coin, rank }: { coin: Coin; rank: number }) {
  const change = coin.price_change_percentage_24h
  const up = (change ?? 0) >= 0

  return (
    <tr className="row">
      <td className="row__rank">{rank}</td>
      <td className="row__coin">
        <img src={coin.image} alt="" width={26} height={26} loading="lazy" />
        <div className="row__id">
          <span className="row__name">{coin.name}</span>
          <span className="row__sym">{coin.symbol.toUpperCase()}</span>
        </div>
      </td>
      <td className="row__price num">{formatPrice(coin.current_price)}</td>
      <td className={`row__chg num ${up ? 'up' : 'down'}`}>{formatPct(change)}</td>
      <td className="row__cap num">{formatCap(coin.market_cap)}</td>
      <td className="row__spark">
        <Sparkline prices={coin.sparkline_in_7d?.price ?? []} positive={up} />
      </td>
    </tr>
  )
}
