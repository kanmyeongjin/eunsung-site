// 스프링클러 배관 계통 개념도 (첫 화면 그림)
const BRANCHES = [150, 240, 330, 420]
const HEAD_Y = [140, 195]

type Labels = { crossMain: string; alarmValve: string; head: string; pumpRoom: string }

export default function PipingDiagram({ labels, title }: { labels: Labels; title: string }) {
  return (
    <svg
      viewBox="0 0 500 340"
      className="h-auto w-full"
      role="img"
      aria-labelledby="piping-title"
    >
      <title id="piping-title">{title}</title>

      {/* 치수선 */}
      <g stroke="#9aa4ab" strokeWidth="1" fill="none">
        <path d="M70 40 H450" />
        <path d="M70 34 V46 M450 34 V46" />
      </g>
      <text x="260" y="30" textAnchor="middle" fontSize="11" fill="#5b6770">{labels.crossMain}</text>

      {/* 주배관·입상관·가지배관 */}
      <g stroke="#1f2a33" strokeWidth="3" fill="none" strokeLinecap="round">
        <path className="pipe-draw" d="M70 300 V80 H450" />
        {BRANCHES.map((x) => (
          <path key={x} className="pipe-draw" d={`M${x} 80 V220`} />
        ))}
      </g>

      {/* 알람밸브 */}
      <g className="pipe-head" stroke="#1f2a33" strokeWidth="2" fill="#ffffff">
        <path d="M58 236 L82 252 L82 236 L58 252 Z" />
      </g>
      <text className="pipe-head" x="92" y="249" fontSize="11" fill="#5b6770">{labels.alarmValve}</text>

      {/* 헤드 */}
      <g className="pipe-head">
        {BRANCHES.flatMap((x) =>
          HEAD_Y.map((y) => (
            <g key={`${x}-${y}`}>
              <path d={`M${x} ${y} H${x + 14}`} stroke="#1f2a33" strokeWidth="2" />
              <circle cx={x + 20} cy={y} r="5" fill="#c4161c" />
            </g>
          )),
        )}
      </g>
      <text className="pipe-head" x="472" y="199" fontSize="11" fill="#5b6770">{labels.head}</text>

      {/* 바닥선 */}
      <path d="M30 300 H470" stroke="#9aa4ab" strokeWidth="1" strokeDasharray="4 4" />
      <text x="30" y="322" fontSize="11" fill="#5b6770">{labels.pumpRoom}</text>
    </svg>
  )
}
