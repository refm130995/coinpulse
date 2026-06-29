import { memo } from 'react'
import { LineChart, Line, YAxis, ResponsiveContainer } from 'recharts'

interface Props {
  prices: number[]
  positive: boolean
}

// Mini gráfico de 7 días. memo: solo re-renderiza si cambian sus props.
export const Sparkline = memo(function Sparkline({ prices, positive }: Props) {
  if (!prices?.length) return <div className="spark spark--empty" />

  const data = prices.map((p, i) => ({ i, p }))
  const color = positive ? '#34d399' : '#f87171'
  const min = Math.min(...prices)
  const max = Math.max(...prices)

  return (
    <div className="spark">
      <ResponsiveContainer width="100%" height={42}>
        <LineChart data={data} margin={{ top: 4, bottom: 4, left: 0, right: 0 }}>
          <YAxis domain={[min, max]} hide />
          <Line
            type="monotone"
            dataKey="p"
            stroke={color}
            strokeWidth={1.6}
            dot={false}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
})
