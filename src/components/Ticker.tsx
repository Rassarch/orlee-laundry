const ITEMS = ['BERSIH','WANGI','RAPIH','ANTAR JEMPUT','EKSPRESS','KILAT']
const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div className="bg-brand-500 overflow-hidden py-3" aria-hidden="true">
      <div className="ticker-track">
        {repeated.map((item, i) => (
          <span key={i} className="text-white font-jakarta font-bold text-sm px-8 flex-shrink-0 whitespace-nowrap">
            ✦ {item}
          </span>
        ))}
      </div>
    </div>
  )
}
