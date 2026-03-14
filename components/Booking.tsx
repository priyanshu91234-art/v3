import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cars } from './carData'
import toast from 'react-hot-toast'

interface Props {
  selectedCar: string
  setSelectedCar: (car: string) => void
}

const infoItems = [
  { icon: '📆', title: 'Advance Booking', desc: 'Reserve before visiting — secure your dream car today.' },
  { icon: '📞', title: 'Direct Contact', desc: '+91 81286 24071' },
  { icon: '📍', title: 'Visit Us', desc: 'Jetpur, Gujarat, India' },
]

export default function Booking({ selectedCar, setSelectedCar }: Props) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [today, setToday] = useState('')

  useEffect(() => { setToday(new Date().toISOString().split('T')[0]) }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedCar || !name.trim() || !phone.trim()) {
      toast.error('Please fill car, name & phone.')
      return
    }
    setSubmitted(true)
    toast.success('🎉 Booking request received!')
  }

  return (
    <section id="booking" className="py-24 px-8 md:px-14 relative overflow-hidden" style={{ background: '#0A0A0A' }}>
      <div className="absolute inset-0 grid-lines opacity-40" />
      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-start">

        {/* Left */}
        <motion.div
          className="flex flex-col gap-6"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="inline-flex items-center gap-2 mb-3" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#E10000' }}>
              <span className="h-px w-8 bg-red-600 opacity-40" />Reserve Now
            </p>
            <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(42px,6vw,72px)', lineHeight: 0.95, marginBottom: 16 }}>
              Advance <span style={{ color: '#E10000' }}>Booking</span>
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Fill out the form and our team will contact you within 24 hours to confirm.
            </p>
          </div>

          {infoItems.map((item, i) => (
            <motion.div
              key={item.title}
              className="flex items-start gap-4 p-5"
              style={{ background: '#141414', borderLeft: '3px solid #E10000' }}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i + 0.3 }}
              whileHover={{ x: 4 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <div>
                <strong style={{ display: 'block', fontFamily: 'Rajdhani', fontSize: 16, marginBottom: 4 }}>{item.title}</strong>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{item.desc}</span>
              </div>
            </motion.div>
          ))}

          <motion.div
            className="p-4 flex items-start gap-3"
            style={{ background: 'rgba(225,0,0,0.08)', border: '1px solid rgba(225,0,0,0.3)' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <span className="text-xl flex-shrink-0">🚫</span>
            <p style={{ fontFamily: 'Rajdhani', fontSize: 13, color: '#E10000', letterSpacing: 1 }}>
              NOTE: We do not provide loan facility. All transactions are direct cash-based.
            </p>
          </motion.div>
        </motion.div>

        {/* Right form */}
        <motion.div
          className="relative p-8 md:p-10"
          style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)' }}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: 'linear-gradient(90deg, #E10000, #A00000, transparent)' }} />

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
                <h3 className="mb-6 uppercase" style={{ fontFamily: 'Rajdhani', fontSize: 22, letterSpacing: 2 }}>Book a Car</h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-5">
                    <label className="block mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>Select Car</label>
                    <select className="form-input" value={selectedCar} onChange={e => setSelectedCar(e.target.value)}>
                      <option value="">— Choose a Car —</option>
                      {cars.map(c => <option key={c.id} value={c.name}>{c.name} – {c.price}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
                    <div>
                      <label className="block mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>Your Name</label>
                      <input type="text" className="form-input" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
                    </div>
                    <div>
                      <label className="block mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>Phone</label>
                      <input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
                    </div>
                  </div>
                  <div className="mb-5">
                    <label className="block mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>Preferred Date</label>
                    <input type="date" className="form-input" min={today} value={date} onChange={e => setDate(e.target.value)} />
                  </div>
                  <div className="mb-6">
                    <label className="block mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}>Message (Optional)</label>
                    <textarea className="form-input resize-y" style={{ minHeight: 90 }} placeholder="Any requirements..." value={message} onChange={e => setMessage(e.target.value)} />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full py-4 text-white border-none cursor-pointer"
                    style={{ background: '#E10000', fontFamily: 'Rajdhani', fontSize: 15, letterSpacing: 2, textTransform: 'uppercase' }}
                    whileHover={{ backgroundColor: '#A00000', boxShadow: '0 0 40px rgba(225,0,0,0.4)', y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    🚀 Send Booking Request
                  </motion.button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                className="text-center py-12"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
              >
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ rotate: [0, -10, 10, -5, 5, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.6 }}
                >✅</motion.div>
                <h3 style={{ fontFamily: 'Rajdhani', fontSize: 26, color: '#E10000', marginBottom: 12 }}>Booking Request Sent!</h3>
                <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.55)' }}>
                  Your request for <strong style={{ color: '#fff' }}>{selectedCar}</strong> has been received, <strong style={{ color: '#fff' }}>{name}</strong>.<br />
                  We&apos;ll call you at <strong style={{ color: '#fff' }}>{phone}</strong> shortly.
                </p>
                <motion.button
                  onClick={() => { setSubmitted(false); setName(''); setPhone(''); setDate(''); setMessage(''); setSelectedCar('') }}
                  className="px-6 py-3 cursor-pointer border"
                  style={{ background: 'transparent', borderColor: 'rgba(225,0,0,0.4)', color: '#E10000', fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}
                  whileHover={{ background: 'rgba(225,0,0,0.1)' }}
                >
                  Make Another Booking
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
