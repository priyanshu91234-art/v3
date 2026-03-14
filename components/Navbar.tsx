import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Browse Cars', href: '/cars' },
  { label: 'About', href: '/#about' },
  { label: 'Booking', href: '/#booking' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href: string) => {
    setMenuOpen(false)
    document.body.style.overflow = ''
    if (href.startsWith('/#')) {
      if (router.pathname !== '/') {
        router.push(href)
      } else {
        const id = href.replace('/#', '')
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-300 border-b`}
        style={{
          padding: scrolled ? '12px 60px' : '18px 60px',
          background: scrolled ? 'rgba(10,10,10,0.97)' : 'rgba(10,10,10,0.85)',
          backdropFilter: 'blur(20px)',
          borderColor: 'rgba(225,0,0,0.18)',
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none no-underline group">
          <motion.span
            style={{ fontFamily: 'Bebas Neue', fontSize: 24, letterSpacing: 2, color: '#fff' }}
            whileHover={{ color: '#E10000' }}
            transition={{ duration: 0.2 }}
          >
            JAY ALKHDHANI
          </motion.span>
          <span style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 5, color: '#E10000', textTransform: 'uppercase' }}>
            Car World · Jetpur
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {links.map((l, i) => {
            const isActive = router.pathname === l.href || (l.href === '/cars' && router.pathname === '/cars')
            return (
              <motion.li
                key={l.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i + 0.3 }}
              >
                {l.href.startsWith('/#') ? (
                  <button
                    onClick={() => handleNav(l.href)}
                    className="relative bg-transparent border-none cursor-pointer transition-colors duration-200 group"
                    style={{
                      fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2,
                      textTransform: 'uppercase', color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
                    }}
                  >
                    {l.label}
                    <motion.span
                      className="absolute -bottom-1 left-0 h-px bg-red-600"
                      initial={{ width: 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.25 }}
                    />
                  </button>
                ) : (
                  <Link href={l.href} style={{ textDecoration: 'none' }}>
                    <span
                      className="relative cursor-pointer transition-colors duration-200"
                      style={{
                        fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2,
                        textTransform: 'uppercase', color: isActive ? '#E10000' : 'rgba(255,255,255,0.55)',
                      }}
                    >
                      {l.label}
                      {isActive && (
                        <motion.span layoutId="activeUnderline" className="absolute -bottom-1 left-0 h-px w-full bg-red-600" />
                      )}
                    </span>
                  </Link>
                )}
              </motion.li>
            )
          })}
        </ul>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="hidden md:block"
        >
          <Link href="/#booking" onClick={() => handleNav('/#booking')}>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#A00000' }}
              whileTap={{ scale: 0.97 }}
              className="clip-skew border-none cursor-pointer text-white"
              style={{
                background: '#E10000', fontFamily: 'Rajdhani', fontSize: 13,
                letterSpacing: 2, padding: '10px 24px', textTransform: 'uppercase',
              }}
            >
              Book Now
            </motion.button>
          </Link>
        </motion.div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1"
          onClick={toggleMenu} aria-label="Menu"
        >
          <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }} className="block w-6 h-0.5 bg-white" />
          <motion.span animate={{ opacity: menuOpen ? 0 : 1 }} className="block w-6 h-0.5 bg-white" />
          <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }} className="block w-6 h-0.5 bg-white" />
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(10,10,10,0.98)', backdropFilter: 'blur(24px)' }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ delay: i * 0.07 }}
              >
                {l.href.startsWith('/#') ? (
                  <button
                    onClick={() => handleNav(l.href)}
                    className="bg-transparent border-none cursor-pointer text-white hover:text-red-500 transition-colors"
                    style={{ fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 4, textTransform: 'uppercase' }}
                  >
                    {l.label}
                  </button>
                ) : (
                  <Link href={l.href} onClick={() => { setMenuOpen(false); document.body.style.overflow = '' }}>
                    <span className="text-white hover:text-red-500 transition-colors cursor-pointer"
                      style={{ fontFamily: 'Bebas Neue', fontSize: 42, letterSpacing: 4, textTransform: 'uppercase' }}>
                      {l.label}
                    </span>
                  </Link>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
