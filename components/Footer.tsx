import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="pt-14 pb-8 px-8 md:px-14" style={{ background: '#0A0A0A', borderTop: '1px solid rgba(225,0,0,0.15)' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 28, letterSpacing: 2, marginBottom: 4 }}>JAY ALKHDHANI</div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 4, color: '#E10000', marginBottom: 14, textTransform: 'uppercase' }}>Car World · Jetpur, Gujarat</div>
            <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)', maxWidth: 270 }}>
              Your most trusted destination for premium pre-owned cars in Saurashtra. Buy &amp; sell with confidence.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#E10000', marginBottom: 18 }}>Quick Links</div>
            <ul className="flex flex-col gap-2 list-none">
              {[['Home','/#home'],['Browse Cars','/cars'],['About','/#about'],['Booking','/#booking'],['Contact','/#contact']].map(([l, h]) => (
                <li key={h}>
                  {h.startsWith('/#') ? (
                    <button onClick={() => scrollTo(h.replace('/#',''))} className="text-xs cursor-pointer bg-transparent border-none hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Poppins', padding: 0 }}>{l}</button>
                  ) : (
                    <Link href={h} className="text-xs hover:text-white transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.4)' }}>{l}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div style={{ fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 3, textTransform: 'uppercase', color: '#E10000', marginBottom: 18 }}>Contact</div>
            <ul className="flex flex-col gap-2 list-none">
              <li><a href="tel:+918128624071" className="text-xs hover:text-white transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.4)' }}>📞 81286 24071</a></li>
              <li><a href="https://wa.me/918128624071" target="_blank" rel="noopener noreferrer" className="text-xs hover:text-white transition-colors no-underline" style={{ color: 'rgba(255,255,255,0.4)' }}>💬 WhatsApp</a></li>
              <li><span className="text-xs" style={{ color: 'rgba(255,255,255,0.4)' }}>📍 Jetpur, Gujarat</span></li>
              <li className="mt-1"><span className="text-xs" style={{ color: 'rgba(225,0,0,0.6)' }}>🚫 No Loan Facility</span></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 gap-3">
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
            © {new Date().getFullYear()} <span style={{ color: '#E10000' }}>Jay Alkhdhani Car World</span>. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>Made with ❤️ in Gujarat 🇮🇳</p>
        </div>
      </div>
    </footer>
  )
}
