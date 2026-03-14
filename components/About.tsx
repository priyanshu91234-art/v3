import Image from 'next/image'
import { motion } from 'framer-motion'

const features = [
  { icon: '✅', title: 'Multi-Brand Stock',      desc: 'All major Indian & international brands' },
  { icon: '💎', title: 'Premium Quality',        desc: 'Thoroughly inspected vehicles only' },
  { icon: '📋', title: 'Transparent Pricing',    desc: 'Zero hidden charges, ever' },
  { icon: '📆', title: 'Advance Booking',        desc: 'Reserve your dream car today' },
]

export default function About() {
  return (
    <section id="about" className="py-28 px-8 md:px-14 overflow-hidden" style={{ background: '#0A0A0A' }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* Images */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Red vertical bar */}
          <motion.div
            className="absolute top-8 -left-2 w-1 rounded-full"
            style={{ background: 'linear-gradient(to bottom, #E10000, transparent)', height: '60%', boxShadow: '0 0 20px rgba(225,0,0,0.4)' }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
          />
          <div className="w-full relative overflow-hidden clip-card">
            <div style={{ aspectRatio: '4/3', position: 'relative' }}>
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85"
                alt="Jay Alkhdhani Car World Showroom"
                fill style={{ objectFit: 'cover' }}
              />
              {/* Scan line */}
              <div className="absolute inset-0 scan-effect overflow-hidden pointer-events-none" />
            </div>
          </div>
          {/* Accent image */}
          <motion.div
            className="absolute -bottom-10 -right-8 w-2/5 border-2 border-red-600 overflow-hidden hidden md:block"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 8% 100%, 0 90%)' }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <div style={{ aspectRatio: '1', position: 'relative' }}>
              <Image
                src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=400&q=85"
                alt="Premium Car"
                fill style={{ objectFit: 'cover' }}
              />
            </div>
          </motion.div>
          {/* Corner label */}
          <motion.div
            className="absolute -top-3 right-4 hidden md:block"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
          >
            <span style={{
              fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
              background: '#E10000', color: '#fff', padding: '4px 12px',
              clipPath: 'polygon(0 0, 100% 0, calc(100% - 6px) 100%, 0 100%)',
            }}>
              Jetpur's #1 Choice
            </span>
          </motion.div>
        </motion.div>

        {/* Content */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="inline-flex items-center gap-2 mb-4" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#E10000' }}>
              <span className="h-px w-8 bg-red-600 opacity-40" />
              Our Story
              <span className="h-px w-8 bg-red-600 opacity-40" />
            </p>
            <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(42px,6vw,72px)', lineHeight: 0.95, marginBottom: 20 }}>
              About <span style={{ color: '#E10000' }}>Us</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Jay Alkhdhani Car World is Jetpur&apos;s most trusted name in premium pre-owned automobiles.
            Rooted in Gujarat&apos;s vibrant automotive culture, we bring together an exceptional collection
            of multi-brand used cars with a commitment to transparency, quality, and customer delight.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
            Whether you&apos;re searching for a rugged SUV, a refined sedan, or a family MPV — our curated
            inventory spans every segment and budget. Every vehicle passes a thorough inspection so you
            drive home with total confidence.
          </p>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-3 mt-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="flex items-start gap-3 p-4"
                style={{ background: '#141414', borderLeft: '2px solid #E10000' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                whileHover={{ background: 'rgba(225,0,0,0.08)', x: 3 }}
              >
                <span className="text-xl flex-shrink-0">{f.icon}</span>
                <div>
                  <strong className="block mb-0.5" style={{ fontFamily: 'Rajdhani', fontSize: 14, letterSpacing: 1 }}>{f.title}</strong>
                  <span className="text-xs" style={{ color: 'rgba(255,255,255,0.45)' }}>{f.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
