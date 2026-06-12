const items = [
  '🥇  48 MEDALS THIS YEAR',
  '⚡  300+ PERSONAL BESTS',
  '🏊  120+ ACTIVE SWIMMERS',
  '🏆  REGIONAL CHAMPIONS 2025',
  '📅  10 YEARS OF EXCELLENCE',
  '🌊  3 SWIM GROUPS',
  '👨‍🏫  USA SWIMMING CERTIFIED COACHES',
  '🎯  FREE FIRST SESSION',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="bg-teal overflow-hidden py-4 relative">
      <div className="flex marquee-track gap-0 w-max">
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-4 px-8 font-display text-ink text-lg tracking-widest whitespace-nowrap"
          >
            <span>{item}</span>
            <span className="text-ink/30 text-xl">◆</span>
          </div>
        ))}
      </div>
    </div>
  )
}
