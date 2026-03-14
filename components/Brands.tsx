import { motion } from 'framer-motion'

const brandItems = [
  { name: 'Ford',       color: '#0078D4' },
  { name: 'Jeep',       color: '#9B1C1C' },
  { name: 'Tata',       color: '#003B8E' },
  { name: 'Mahindra',   color: '#C00' },
  { name: 'Hyundai',    color: '#002C5F' },
  { name: 'Toyota',     color: '#EB0A1E' },
  { name: 'Maruti',     color: '#0066b1' },
  { name: 'Kia',        color: '#BB162B' },
  { name: 'Honda',      color: '#CC0000' },
  { name: 'MG',         color: '#A50034' },
  { name: 'Volkswagen', color: '#001e50' },
]

function BrandSVG({ name }: { name: string }) {
  const letter = name[0]
  return (
    <svg viewBox="0 0 70 50" className="w-14 h-10" fill="none">
      <text x="35" y="36" textAnchor="middle" fill="white" fontSize="11"
        fontFamily="Rajdhani, sans-serif" fontWeight="700" letterSpacing="2">
        {name.toUpperCase()}
      </text>
    </svg>
  )
}

export default function Brands() {
  const doubled = [...brandItems, ...brandItems]

  return (
    <div className="py-12 border-t border-b overflow-hidden" style={{ background: '#0E0E0E', borderColor: 'rgba(225,0,0,0.12)' }}>
      <motion.p
        className="text-center mb-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}
      >
        — Trusted Brands We Deal In —
      </motion.p>
      <div className="overflow-hidden relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #0E0E0E, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, #0E0E0E, transparent)' }} />

        <div className="flex animate-marquee" style={{ width: 'max-content' }}>
          {doubled.map((b, i) => (
            <motion.div
              key={i}
              className="group flex flex-col items-center justify-center gap-2 px-10 py-4 border-r border-white/5 min-w-[140px] cursor-pointer"
              whileHover={{ background: 'rgba(255,255,255,0.04)' }}
            >
              <motion.div
                className="opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <BrandSVG name={b.name} />
              </motion.div>
              <span style={{
                fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 3,
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
              }}>
                {b.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
