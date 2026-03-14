import { useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Brands from '@/components/Brands'
import About from '@/components/About'
import CarsPreview from '@/components/CarsPreview'
import Booking from '@/components/Booking'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const [selectedCar, setSelectedCar] = useState('')
  const router = useRouter()

  const handleBook = (carName: string) => {
    setSelectedCar(carName)
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
  }

  return (
    <>
      <Head>
        <title>Jay Alkhdhani Car World | Premium Used Cars – Jetpur, Gujarat</title>
      </Head>
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Hero />
        <Brands />
        <About />
        <CarsPreview onBook={handleBook} />
        <Booking selectedCar={selectedCar} setSelectedCar={setSelectedCar} />
        <Contact />
      </motion.main>
      <Footer />
    </>
  )
}
