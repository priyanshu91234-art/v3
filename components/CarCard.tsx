import Image from 'next/image'
import { motion } from 'framer-motion'
import { Car } from './carData'

interface Props {
  car: Car
  onBook: (name: string) => void
  index?: number
  compact?: boolean
}

export default function CarCard({ car, onBook, index = 0, compact = false }: Props) {
  return (
    <motion.div
      className="group relative overflow-hidden"
      style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{
        y: -8,
        borderColor: 'rgba(225,0,0,0.5)',
        boxShadow: '0 24px 64px rgba(225,0,0,0.14)',
        transition: { duration: 0.3 },
      }}
    >
      {/* Diagonal gradient overlay on hover */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, rgba(225,0,0,0.06) 0%, transparent 55%)' }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: compact ? '16/9' : '16/9' }}>
        <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 0.6 }}>
          <Image
            src={car.image}
            alt={car.name}
            fill
            style={{ objectFit: 'cover' }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </motion.div>

        {/* Dark gradient at bottom of image */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,20,20,0.7) 0%, transparent 60%)' }} />

        {/* Tag */}
        <div
          className="clip-tag absolute top-3 left-3 z-20"
          style={{
            background: car.tagColor, color: '#fff',
            fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2,
            textTransform: 'uppercase', padding: '4px 12px',
          }}
        >
          {car.tag}
        </div>

        {/* Brand badge */}
        <div className="absolute bottom-3 right-3 z-20"
          style={{
            background: 'rgba(10,10,10,0.8)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.1)',
            fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2,
            textTransform: 'uppercase', padding: '3px 10px', color: 'rgba(255,255,255,0.7)',
          }}
        >
          {car.brand}
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-1">
          <div style={{ fontFamily: 'Rajdhani', fontSize: 21, fontWeight: 700, letterSpacing: 1 }}>{car.name}</div>
        </div>
        <div className="flex items-baseline gap-2 mb-4">
          <span style={{ fontFamily: 'Bebas Neue', fontSize: 30, color: '#E10000', lineHeight: 1 }}>{car.price}</span>
        </div>

        {/* Specs row */}
        <div className="flex flex-wrap gap-3 mb-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          {[
            { icon: '📅', text: String(car.year) },
            { icon: '⛽', text: car.fuel },
            { icon: '🚗', text: car.type },
            { icon: '📍', text: car.km },
          ].map(s => (
            <div key={s.text} className="flex items-center gap-1">
              <span style={{ fontSize: 11 }}>{s.icon}</span>
              <span style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 1, color: 'rgba(255,255,255,0.5)' }}>{s.text}</span>
            </div>
          ))}
        </div>

        {/* Features (if not compact) */}
        {!compact && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {car.features.slice(0, 3).map(f => (
              <span key={f} style={{
                fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 1,
                background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.5)', padding: '2px 8px',
              }}>
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Book button */}
        <motion.button
          onClick={() => onBook(car.name)}
          className="clip-skew-sm w-full py-2.5 cursor-pointer border"
          style={{
            background: 'transparent', borderColor: 'rgba(225,0,0,0.35)',
            color: '#E10000', fontFamily: 'Rajdhani', fontSize: 12,
            letterSpacing: 2, textTransform: 'uppercase',
          }}
          whileHover={{ background: '#E10000', color: '#fff', boxShadow: '0 0 24px rgba(225,0,0,0.35)', borderColor: '#E10000' }}
          whileTap={{ scale: 0.97 }}
        >
          Book This Car
        </motion.button>
      </div>
    </motion.div>
  )
}
