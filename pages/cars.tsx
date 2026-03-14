import { useState, useMemo } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { cars, brands, fuelTypes, carTypes, Car } from '@/components/carData'
import toast from 'react-hot-toast'

// ── Booking Modal ──────────────────────────────────────────────────────────
function BookingModal({ car, onClose }: { car: Car; onClose: () => void }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [msg, setMsg] = useState('')
  const [done, setDone] = useState(false)
  const today = new Date().toISOString().split('T')[0]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) { toast.error('Name & phone required.'); return }
    setDone(true)
    toast.success('Booking request sent!')
  }

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)' }} />

      <motion.div
        className="relative w-full max-w-lg overflow-hidden"
        style={{ background: '#141414', border: '1px solid rgba(225,0,0,0.3)', maxHeight: '90vh', overflowY: 'auto' }}
        initial={{ scale: 0.85, y: 60 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.85, y: 60 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Top red bar */}
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg,#E10000,#A00000,transparent)' }} />

        {/* Car image strip */}
        <div className="relative h-40 overflow-hidden">
          <Image src={car.image} alt={car.name} fill style={{ objectFit: 'cover' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #141414 0%, rgba(20,20,20,0.4) 100%)' }} />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center cursor-pointer border-none"
            style={{ background: 'rgba(0,0,0,0.6)', color: '#fff', fontSize: 18, backdropFilter: 'blur(6px)' }}
          >✕</button>
          <div className="absolute bottom-4 left-5">
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 28, lineHeight: 1 }}>{car.name}</div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 20, color: '#E10000' }}>{car.price}</div>
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 className="mb-5 uppercase" style={{ fontFamily: 'Rajdhani', fontSize: 18, letterSpacing: 2 }}>
                  Book This Car
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Name *</label>
                    <input type="text" className="form-input" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
                  </div>
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Phone *</label>
                    <input type="tel" className="form-input" placeholder="+91 XXXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block mb-1.5" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Preferred Date</label>
                  <input type="date" className="form-input" min={today} value={date} onChange={e => setDate(e.target.value)} />
                </div>
                <div className="mb-5">
                  <label className="block mb-1.5" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Message</label>
                  <textarea className="form-input resize-none" rows={3} placeholder="Any questions or requirements..." value={msg} onChange={e => setMsg(e.target.value)} />
                </div>
                <motion.button
                  type="submit"
                  className="w-full py-3.5 border-none text-white cursor-pointer"
                  style={{ background: '#E10000', fontFamily: 'Rajdhani', fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}
                  whileHover={{ backgroundColor: '#A00000', boxShadow: '0 0 30px rgba(225,0,0,0.4)' }}
                  whileTap={{ scale: 0.98 }}
                >
                  🚀 Confirm Booking Request
                </motion.button>
                <p className="text-center mt-3" style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', fontFamily: 'Rajdhani', letterSpacing: 1 }}>
                  🚫 No loan facility • Cash transactions only
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring' }}
              >
                <motion.div
                  className="text-5xl mb-3"
                  animate={{ rotate: [0, -10, 10, -5, 0], scale: [1, 1.3, 1] }}
                  transition={{ duration: 0.5 }}
                >✅</motion.div>
                <h3 style={{ fontFamily: 'Rajdhani', fontSize: 22, color: '#E10000', marginBottom: 10 }}>Request Sent!</h3>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.5)', lineHeight: 1.7 }}>
                  Your booking for <strong style={{ color: '#fff' }}>{car.name}</strong> is confirmed, <strong style={{ color: '#fff' }}>{name}</strong>.<br />
                  We&apos;ll call <strong style={{ color: '#fff' }}>{phone}</strong> shortly.
                </p>
                <motion.button
                  onClick={onClose}
                  className="px-6 py-2.5 cursor-pointer border"
                  style={{ background: 'transparent', borderColor: 'rgba(225,0,0,0.4)', color: '#E10000', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}
                  whileHover={{ background: 'rgba(225,0,0,0.1)' }}
                >
                  Close
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Car Detail Modal ───────────────────────────────────────────────────────
function CarDetailModal({ car, onClose, onBook }: { car: Car; onClose: () => void; onBook: (c: Car) => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[190] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(16px)' }} />
      <motion.div
        className="relative w-full max-w-2xl overflow-hidden"
        style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.1)', maxHeight: '90vh', overflowY: 'auto' }}
        initial={{ scale: 0.88, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.88, y: 50 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="h-0.5" style={{ background: 'linear-gradient(90deg,#E10000,#A00000,transparent)' }} />

        {/* Image */}
        <div className="relative" style={{ aspectRatio: '16/7' }}>
          <Image src={car.image} alt={car.name} fill style={{ objectFit: 'cover' }} />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #141414 5%, transparent 60%)' }} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center cursor-pointer border-none"
            style={{ background: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: 18, backdropFilter: 'blur(8px)', borderRadius: 0 }}
          >✕</button>
          <div
            className="absolute top-4 left-4 clip-tag"
            style={{ background: car.tagColor, color: '#fff', fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', padding: '4px 14px' }}
          >{car.tag}</div>
        </div>

        <div className="p-7">
          <div className="flex justify-between items-start mb-4 flex-wrap gap-3">
            <div>
              <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 38, lineHeight: 1 }}>{car.name}</h2>
              <p style={{ fontFamily: 'Rajdhani', fontSize: 13, color: 'rgba(255,255,255,0.45)', letterSpacing: 2, textTransform: 'uppercase' }}>
                {car.brand} · {car.type}
              </p>
            </div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 40, color: '#E10000', lineHeight: 1 }}>{car.price}</div>
          </div>

          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.5)' }}>{car.description}</p>

          {/* Specs grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: 'Year', value: String(car.year) },
              { label: 'Fuel', value: car.fuel },
              { label: 'Transmission', value: car.transmission },
              { label: 'Mileage', value: car.km },
              { label: 'Type', value: car.type },
              { label: 'Brand', value: car.brand },
            ].map(s => (
              <div key={s.label} className="flex flex-col p-3" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <span style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 2 }}>{s.label}</span>
                <span style={{ fontFamily: 'Rajdhani', fontSize: 16, fontWeight: 600 }}>{s.value}</span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="mb-6">
            <p style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: 10 }}>Key Features</p>
            <div className="flex flex-wrap gap-2">
              {car.features.map(f => (
                <span key={f} style={{
                  fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 1,
                  background: 'rgba(225,0,0,0.08)', border: '1px solid rgba(225,0,0,0.25)',
                  color: '#E10000', padding: '4px 12px',
                }}>✓ {f}</span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <motion.button
              onClick={() => { onClose(); onBook(car) }}
              className="flex-1 py-3.5 border-none text-white cursor-pointer"
              style={{ background: '#E10000', fontFamily: 'Rajdhani', fontSize: 14, letterSpacing: 2, textTransform: 'uppercase' }}
              whileHover={{ backgroundColor: '#A00000', boxShadow: '0 0 30px rgba(225,0,0,0.35)' }}
              whileTap={{ scale: 0.98 }}
            >
              📅 Book This Car
            </motion.button>
            <motion.a
              href={`https://wa.me/918128624071?text=Hi%2C%20I'm%20interested%20in%20${encodeURIComponent(car.name)}%20at%20${encodeURIComponent(car.price)}`}
              target="_blank" rel="noopener noreferrer"
              className="px-5 py-3.5 flex items-center gap-2 no-underline"
              style={{ background: '#25D366', color: '#fff', fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}
              whileHover={{ filter: 'brightness(1.1)' }}
              whileTap={{ scale: 0.98 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ── Filter Pill ────────────────────────────────────────────────────────────
function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      className="border cursor-pointer whitespace-nowrap"
      style={{
        fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase',
        padding: '7px 16px',
        background: active ? '#E10000' : 'transparent',
        borderColor: active ? '#E10000' : 'rgba(255,255,255,0.12)',
        color: active ? '#fff' : 'rgba(255,255,255,0.5)',
      }}
      whileHover={{ borderColor: '#E10000', color: active ? '#fff' : '#E10000' }}
      whileTap={{ scale: 0.96 }}
      layout
    >
      {label}
    </motion.button>
  )
}

// ── Main Page ──────────────────────────────────────────────────────────────
export default function CarsPage() {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [activeBrand, setActiveBrand] = useState('All')
  const [activeFuel, setActiveFuel] = useState('All')
  const [activeType, setActiveType] = useState('All')
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'year'>('default')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [detailCar, setDetailCar] = useState<Car | null>(null)
  const [bookingCar, setBookingCar] = useState<Car | null>(null)

  const filtered = useMemo(() => {
    let result = [...cars]
    if (search.trim()) result = result.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.brand.toLowerCase().includes(search.toLowerCase()))
    if (activeBrand !== 'All') result = result.filter(c => c.brand === activeBrand)
    if (activeFuel !== 'All') result = result.filter(c => c.fuel.includes(activeFuel))
    if (activeType !== 'All') result = result.filter(c => c.type === activeType)
    if (sortBy === 'price-asc') result.sort((a, b) => a.priceNum - b.priceNum)
    else if (sortBy === 'price-desc') result.sort((a, b) => b.priceNum - a.priceNum)
    else if (sortBy === 'year') result.sort((a, b) => b.year - a.year)
    return result
  }, [search, activeBrand, activeFuel, activeType, sortBy])

  const clearFilters = () => { setSearch(''); setActiveBrand('All'); setActiveFuel('All'); setActiveType('All'); setSortBy('default') }
  const hasFilters = search || activeBrand !== 'All' || activeFuel !== 'All' || activeType !== 'All' || sortBy !== 'default'

  return (
    <>
      <Head>
        <title>Browse Cars | Jay Alkhdhani Car World – Jetpur, Gujarat</title>
      </Head>
      <Navbar />

      {/* Hero Banner */}
      <div className="relative pt-24 pb-16 px-8 md:px-14 overflow-hidden" style={{ background: '#0A0A0A' }}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80')`,
            backgroundSize: 'cover', backgroundPosition: 'center',
            filter: 'blur(2px)',
          }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.8) 100%)' }} />
        <div className="absolute inset-0 grid-lines opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <motion.div
            className="flex items-center gap-2 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="no-underline hover:text-red-500 transition-colors" style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)' }}>Home</Link>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>›</span>
            <span style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', color: '#E10000' }}>Browse Cars</span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
              <p className="mb-2" style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 4, textTransform: 'uppercase', color: '#E10000' }}>
                Full Inventory
              </p>
              <h1 style={{ fontFamily: 'Bebas Neue', fontSize: 'clamp(48px,7vw,90px)', lineHeight: 0.9 }}>
                Browse All <span style={{ color: '#E10000' }}>Cars</span>
              </h1>
              <p className="mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {filtered.length} of {cars.length} vehicles available in Jetpur, Gujarat
              </p>
            </motion.div>

            {/* Search bar */}
            <motion.div
              className="relative w-full md:w-80"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <input
                type="text"
                placeholder="Search by name or brand..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="form-input pr-10"
                style={{ border: '1px solid rgba(225,0,0,0.3)' }}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-base" style={{ color: 'rgba(255,255,255,0.3)' }}>🔍</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-[58px] z-30 px-8 md:px-14 py-4 border-b" style={{ background: 'rgba(14,14,14,0.97)', backdropFilter: 'blur(16px)', borderColor: 'rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-x-8 gap-y-3 items-center">

            {/* Brand filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>Brand:</span>
              <div className="flex gap-1.5 flex-wrap">
                {brands.map(b => (
                  <FilterPill key={b} label={b} active={activeBrand === b} onClick={() => setActiveBrand(b)} />
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 items-center mt-3">
            {/* Fuel filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>Fuel:</span>
              <div className="flex gap-1.5 flex-wrap">
                {fuelTypes.map(f => (
                  <FilterPill key={f} label={f} active={activeFuel === f} onClick={() => setActiveFuel(f)} />
                ))}
              </div>
            </div>

            {/* Type filter */}
            <div className="flex items-center gap-2 flex-wrap">
              <span style={{ fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>Type:</span>
              <div className="flex gap-1.5 flex-wrap">
                {carTypes.map(t => (
                  <FilterPill key={t} label={t} active={activeType === t} onClick={() => setActiveType(t)} />
                ))}
              </div>
            </div>

            {/* Sort & View */}
            <div className="flex items-center gap-3 ml-auto flex-wrap">
              <select
                className="form-input"
                style={{ width: 'auto', padding: '6px 12px', fontSize: 12, borderColor: 'rgba(255,255,255,0.1)' }}
                value={sortBy}
                onChange={e => setSortBy(e.target.value as typeof sortBy)}
              >
                <option value="default">Sort: Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year">Newest First</option>
              </select>

              {/* View toggle */}
              <div className="flex border" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                <button
                  onClick={() => setViewMode('grid')}
                  className="px-3 py-2 cursor-pointer border-none"
                  style={{ background: viewMode === 'grid' ? '#E10000' : 'transparent', color: '#fff', fontSize: 14 }}
                >⊞</button>
                <button
                  onClick={() => setViewMode('list')}
                  className="px-3 py-2 cursor-pointer border-none"
                  style={{ background: viewMode === 'list' ? '#E10000' : 'transparent', color: '#fff', fontSize: 14 }}
                >☰</button>
              </div>

              {hasFilters && (
                <motion.button
                  onClick={clearFilters}
                  className="border cursor-pointer"
                  style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', padding: '6px 14px', background: 'transparent', borderColor: 'rgba(225,0,0,0.4)', color: '#E10000' }}
                  whileHover={{ background: 'rgba(225,0,0,0.1)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  ✕ Clear
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Cars Grid / List */}
      <main className="py-12 px-8 md:px-14" style={{ background: '#0A0A0A', minHeight: '60vh' }}>
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                className="text-center py-24"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-6xl mb-4">🚗</div>
                <h3 style={{ fontFamily: 'Bebas Neue', fontSize: 36, marginBottom: 10 }}>No Cars Found</h3>
                <p className="text-sm mb-6" style={{ color: 'rgba(255,255,255,0.4)' }}>Try adjusting your filters or search term.</p>
                <motion.button
                  onClick={clearFilters}
                  className="border cursor-pointer px-6 py-3"
                  style={{ fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase', background: 'transparent', borderColor: 'rgba(225,0,0,0.4)', color: '#E10000' }}
                  whileHover={{ background: 'rgba(225,0,0,0.1)' }}
                >
                  Clear All Filters
                </motion.button>
              </motion.div>
            ) : viewMode === 'grid' ? (
              <motion.div
                key="grid"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filtered.map((car, i) => (
                  <motion.div
                    key={car.id}
                    className="group relative overflow-hidden"
                    style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer' }}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.4), ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6, borderColor: 'rgba(225,0,0,0.45)', boxShadow: '0 20px 56px rgba(225,0,0,0.12)' }}
                    onClick={() => setDetailCar(car)}
                  >
                    <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                      <motion.div className="absolute inset-0" whileHover={{ scale: 1.06 }} transition={{ duration: 0.55 }}>
                        <Image src={car.image} alt={car.name} fill style={{ objectFit: 'cover' }} sizes="(max-width:768px) 100vw, 33vw" />
                      </motion.div>
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(20,20,20,0.65) 0%, transparent 55%)' }} />
                      <div className="clip-tag absolute top-3 left-3 z-10" style={{ background: car.tagColor, color: '#fff', fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', padding: '4px 12px' }}>{car.tag}</div>
                      <div className="absolute bottom-3 right-3 z-10" style={{ background: 'rgba(10,10,10,0.75)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.08)', fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', padding: '3px 10px', color: 'rgba(255,255,255,0.65)' }}>{car.brand}</div>
                      {/* View detail hint */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: 'rgba(0,0,0,0.3)' }}
                      >
                        <span style={{ fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', background: 'rgba(0,0,0,0.7)', padding: '8px 16px', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                          View Details
                        </span>
                      </motion.div>
                    </div>

                    <div className="p-5" onClick={e => e.stopPropagation()}>
                      <div className="flex justify-between items-start mb-1">
                        <div style={{ fontFamily: 'Rajdhani', fontSize: 20, fontWeight: 700, letterSpacing: 1 }}>{car.name}</div>
                      </div>
                      <div style={{ fontFamily: 'Bebas Neue', fontSize: 28, color: '#E10000', lineHeight: 1, marginBottom: 12 }}>{car.price}</div>
                      <div className="flex flex-wrap gap-3 mb-4 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                        {[{ i: '📅', t: String(car.year) }, { i: '⛽', t: car.fuel }, { i: '🚗', t: car.type }, { i: '📍', t: car.km }].map(s => (
                          <div key={s.t} className="flex items-center gap-1">
                            <span style={{ fontSize: 11 }}>{s.i}</span>
                            <span style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 1, color: 'rgba(255,255,255,0.45)' }}>{s.t}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <motion.button
                          onClick={() => setBookingCar(car)}
                          className="flex-1 py-2.5 border cursor-pointer clip-skew-sm"
                          style={{ background: 'transparent', borderColor: 'rgba(225,0,0,0.35)', color: '#E10000', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase' }}
                          whileHover={{ background: '#E10000', color: '#fff', borderColor: '#E10000' }}
                          whileTap={{ scale: 0.97 }}
                        >
                          Book
                        </motion.button>
                        <motion.button
                          onClick={() => setDetailCar(car)}
                          className="px-4 py-2.5 border cursor-pointer"
                          style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' }}
                          whileHover={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}
                          whileTap={{ scale: 0.97 }}
                        >
                          Details
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* LIST VIEW */
              <motion.div
                key="list"
                className="flex flex-col gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filtered.map((car, i) => (
                  <motion.div
                    key={car.id}
                    className="flex flex-col sm:flex-row gap-0 overflow-hidden cursor-pointer group"
                    style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.06)' }}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                    whileHover={{ borderColor: 'rgba(225,0,0,0.4)', x: 4 }}
                    onClick={() => setDetailCar(car)}
                  >
                    <div className="relative flex-shrink-0 overflow-hidden" style={{ width: '100%', maxWidth: 240, aspectRatio: '4/3' }}>
                      <Image src={car.image} alt={car.name} fill style={{ objectFit: 'cover' }} />
                      <div className="clip-tag absolute top-3 left-3" style={{ background: car.tagColor, color: '#fff', fontFamily: 'Rajdhani', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', padding: '3px 10px' }}>{car.tag}</div>
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between" onClick={e => e.stopPropagation()}>
                      <div>
                        <div className="flex justify-between items-start mb-1 flex-wrap gap-2">
                          <div style={{ fontFamily: 'Rajdhani', fontSize: 22, fontWeight: 700 }}>{car.name}</div>
                          <div style={{ fontFamily: 'Bebas Neue', fontSize: 28, color: '#E10000' }}>{car.price}</div>
                        </div>
                        <p className="text-xs mb-3 line-clamp-2" style={{ color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{car.description}</p>
                        <div className="flex flex-wrap gap-3 mb-3">
                          {[{ i: '📅', t: String(car.year) }, { i: '⛽', t: car.fuel }, { i: '🚗', t: car.type }, { i: '📍', t: car.km }, { i: '⚙️', t: car.transmission }].map(s => (
                            <div key={s.t} className="flex items-center gap-1">
                              <span style={{ fontSize: 11 }}>{s.i}</span>
                              <span style={{ fontFamily: 'Rajdhani', fontSize: 11, letterSpacing: 1, color: 'rgba(255,255,255,0.45)' }}>{s.t}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 flex-wrap">
                        <motion.button
                          onClick={() => setBookingCar(car)}
                          className="border cursor-pointer clip-skew-sm"
                          style={{ background: 'transparent', borderColor: 'rgba(225,0,0,0.35)', color: '#E10000', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', padding: '8px 20px' }}
                          whileHover={{ background: '#E10000', color: '#fff', borderColor: '#E10000' }}
                          whileTap={{ scale: 0.97 }}
                        >
                          📅 Book
                        </motion.button>
                        <motion.button
                          onClick={() => setDetailCar(car)}
                          className="border cursor-pointer"
                          style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.5)', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', padding: '8px 20px' }}
                          whileHover={{ borderColor: 'rgba(255,255,255,0.35)', color: '#fff' }}
                        >
                          Details
                        </motion.button>
                        <motion.a
                          href={`https://wa.me/918128624071?text=Hi%2C+interested+in+${encodeURIComponent(car.name)}`}
                          target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 no-underline border cursor-pointer"
                          style={{ background: 'transparent', borderColor: '#25D366', color: '#25D366', fontFamily: 'Rajdhani', fontSize: 12, letterSpacing: 1, textTransform: 'uppercase', padding: '8px 16px' }}
                          whileHover={{ background: 'rgba(37,211,102,0.1)' }}
                          whileTap={{ scale: 0.97 }}
                        >
                          💬 WhatsApp
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* CTA Strip */}
      <div className="px-8 md:px-14 py-12" style={{ background: '#0E0E0E', borderTop: '1px solid rgba(225,0,0,0.12)' }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p style={{ fontFamily: 'Bebas Neue', fontSize: 28 }}>Can&apos;t find what you&apos;re looking for?</p>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>Call us directly — we may have it in our extended stock.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <motion.a
              href="tel:+918128624071"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="clip-skew inline-flex items-center gap-2 no-underline"
              style={{ background: '#E10000', color: '#fff', padding: '13px 24px', fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}
            >
              📞 Call Now
            </motion.a>
            <motion.a
              href="https://wa.me/918128624071"
              target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
              className="clip-skew inline-flex items-center gap-2 no-underline"
              style={{ background: '#25D366', color: '#fff', padding: '13px 24px', fontFamily: 'Rajdhani', fontSize: 13, letterSpacing: 2, textTransform: 'uppercase' }}
            >
              💬 WhatsApp
            </motion.a>
          </div>
        </div>
      </div>

      <Footer />

      {/* Modals */}
      <AnimatePresence>
        {detailCar && (
          <CarDetailModal
            car={detailCar}
            onClose={() => setDetailCar(null)}
            onBook={(c) => setBookingCar(c)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {bookingCar && (
          <BookingModal
            car={bookingCar}
            onClose={() => setBookingCar(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
