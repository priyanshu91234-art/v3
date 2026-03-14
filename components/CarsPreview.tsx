import { motion } from 'framer-motion'
import Link from 'next/link'
import { cars } from './carData'
import CarCard from './CarCard'

interface Props {
  onBook: (name: string) => void
}

export default function CarsPreview({ onBook }: Props) {
  const featured = cars.slice(0, 6)

  return (
    <section id="cars" className="py-24 px-8 md:px-14" style={{ background: '#0E0E0E' }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="inline-flex items-center gap-2 mb-3" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#E10000' }}>
              <span className="h-px w-8 bg-red-600 opacity-40" />
              Our Inventory
            </p>
            <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(42px,6vw,72px)', lineHeight: 0.95 }}>
              Featured <span style={{ color: '#E10000' }}>Cars</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Link href="/cars">
              <motion.button
                whileHover={{ scale: 1.04, backgroundColor: '#A00000' }}
                whileTap={{ scale: 0.97 }}
                className="clip-skew inline-flex items-center gap-2 border-none text-white cursor-pointer"
                style={{
                  background: '#E10000', fontFamily: 'Rajdhani', fontSize: 13,
                  letterSpacing: 2, textTransform: 'uppercase', padding: '14px 28px',
                }}
              >
                View All Cars ({cars.length}) →
              </motion.button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((car, i) => (
            <CarCard key={car.id} car={car} onBook={onBook} index={i} />
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          className="mt-12 p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ background: 'linear-gradient(135deg, #141414 0%, rgba(225,0,0,0.08) 100%)', border: '1px solid rgba(225,0,0,0.2)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="absolute inset-0 grid-lines opacity-30" />
          <div className="relative">
            <p style={{ fontFamily: 'Bebas Neue', fontSize: 32 }}>
              Can&apos;t find your perfect car? <span style={{ color: '#E10000' }}>We have 50+ more!</span>
            </p>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>Browse our complete inventory or contact us directly.</p>
          </div>
          <div className="flex gap-3 relative flex-shrink-0">
            <Link href="/cars">
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="clip-skew border-none text-white cursor-pointer"
                style={{ background: '#E10000', fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', padding: '12px 24px' }}
              >
                Browse All
              </motion.button>
            </Link>
            <motion.a
              href="tel:+918128624071"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="clip-skew inline-flex items-center border text-white cursor-pointer no-underline"
              style={{
                borderColor: 'rgba(255,255,255,0.2)', background: 'transparent',
                fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2,
                textTransform: 'uppercase', padding: '12px 24px',
              }}
            >
              📞 Call Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
