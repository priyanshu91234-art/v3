import { motion } from 'framer-motion'
import Link from 'next/link'

const stats = [
  { num: '50+', label: 'Cars in Stock' },
  { num: '10+', label: 'Brands' },
  { num: '100%', label: 'Verified' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}
const itemVariants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  const handleScroll = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated BG */}
      <motion.div
        className="absolute inset-0 animate-hero-zoom"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1.04, opacity: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        style={{
          backgroundImage: `
            linear-gradient(120deg, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.72) 50%, rgba(10,10,10,0.92) 100%),
            url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800&q=85')
          `,
          backgroundSize: 'cover', backgroundPosition: 'center',
        }}
      />

      {/* Gradient left sweep */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #0A0A0A 0%, transparent 60%)' }} />

      {/* Grid */}
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="noise-overlay" />

      {/* Floating decorative ring */}
      <motion.div
        className="absolute right-[8%] top-1/2 -translate-y-1/2 hidden lg:block"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
      >
        <div className="relative w-[420px] h-[420px] animate-float">
          <div className="animate-rotate-ring absolute inset-0 rounded-full"
            style={{ border: '1px solid rgba(225,0,0,0.15)' }} />
          <div className="animate-rotate-ring absolute inset-8 rounded-full"
            style={{ border: '1px dashed rgba(225,0,0,0.1)', animationDirection: 'reverse' }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div style={{ fontFamily: 'Bebas Neue', fontSize: 90, color: 'rgba(225,0,0,0.12)', lineHeight: 1 }}>JAC</div>
              <div style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 6, color: 'rgba(255,255,255,0.1)', textTransform: 'uppercase' }}>Car World</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-red-600"
          style={{ left: `${10 + i * 11}%`, bottom: '20%', opacity: 0.6 }}
          animate={{ y: [-0, -120], opacity: [0.6, 0], scale: [1, 0] }}
          transition={{ duration: 3 + i * 0.5, delay: i * 0.8, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      {/* Content */}
      <motion.div
        className="relative z-10 px-8 md:px-14 max-w-3xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span
            className="inline-flex items-center gap-2"
            style={{
              background: 'rgba(225,0,0,0.12)', border: '1px solid rgba(225,0,0,0.4)',
              padding: '7px 18px', fontFamily: 'Rajdhani', fontSize: 12,
              letterSpacing: 3, textTransform: 'uppercase', color: '#E10000',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse-dot" />
            Jetpur, Gujarat · Trusted Since Day One
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          style={{
            fontFamily: 'Bebas Neue',
            fontSize: 'clamp(64px, 9vw, 120px)',
            lineHeight: 0.9, letterSpacing: 2, marginBottom: 16,
          }}
        >
          Find Your<br />
          <span className="red-glow-text" style={{ color: '#E10000' }}>Dream</span><br />
          Car Today
        </motion.h1>

        {/* Animated underline */}
        <motion.div
          className="h-px mb-6"
          style={{ background: 'linear-gradient(90deg, #E10000, transparent)' }}
          initial={{ width: 0 }}
          animate={{ width: '60%' }}
          transition={{ delay: 0.9, duration: 0.8, ease: 'easeOut' }}
        />

        {/* Sub */}
        <motion.p variants={itemVariants} style={{ fontFamily: 'Rajdhani', fontSize: 20, letterSpacing: 3, color: '#C9A84C', textTransform: 'uppercase', marginBottom: 16 }}>
          Buy &amp; Sell Premium Used Cars
        </motion.p>

        {/* Desc */}
        <motion.p variants={itemVariants} className="text-sm leading-relaxed max-w-md mb-10" style={{ color: 'rgba(255,255,255,0.55)' }}>
          Experience the finest selection of multi-brand premium used cars at unbeatable prices.
          Transparent deals, trusted quality — Jay Alkhdhani Car World, Jetpur.
        </motion.p>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <Link href="/cars">
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 50px rgba(225,0,0,0.5)' }}
              whileTap={{ scale: 0.97 }}
              className="clip-skew inline-flex items-center gap-2 bg-red-600 border-none text-white cursor-pointer"
              style={{
                fontFamily: 'Rajdhani', fontSize: 15, letterSpacing: 2,
                textTransform: 'uppercase', padding: '16px 36px',
                boxShadow: '0 0 30px rgba(225,0,0,0.35)',
              }}
            >
              🚘 Browse Cars
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ borderColor: '#E10000', color: '#E10000' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => handleScroll('booking')}
            className="clip-skew inline-flex items-center gap-2 bg-transparent text-white cursor-pointer border"
            style={{
              fontFamily: 'Rajdhani', fontSize: 15, letterSpacing: 2,
              textTransform: 'uppercase', padding: '14px 34px',
              borderColor: 'rgba(255,255,255,0.25)',
            }}
          >
            📆 Book a Car
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Stats */}
      <motion.div
        className="absolute bottom-12 right-8 md:right-14 flex gap-8 z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + i * 0.15 }}
          >
            <div className="shimmer-text" style={{ fontFamily: 'Bebas Neue', fontSize: 48, lineHeight: 1 }}>{s.num}</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll line */}
      <div className="hidden md:flex absolute bottom-12 left-14 flex-col items-center gap-2 z-10">
        <div className="w-px h-16 bg-gradient-to-b from-red-600 to-transparent animate-scroll-line" />
        <span style={{ fontFamily: 'Rajdhani', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', writingMode: 'vertical-rl' }}>Scroll</span>
      </div>
    </section>
  )
}
