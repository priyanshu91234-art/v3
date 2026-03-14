import type { AppProps } from 'next/app'
import { useEffect, useRef } from 'react'
import { useRouter } from 'next/router'
import '../styles/globals.css'
import { Toaster } from 'react-hot-toast'

export default function App({ Component, pageProps }: AppProps) {
  const outerRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    const outer = outerRef.current
    const inner = innerRef.current
    if (!outer || !inner) return

    const move = (e: MouseEvent) => {
      outer.style.left = e.clientX + 'px'
      outer.style.top = e.clientY + 'px'
      setTimeout(() => {
        inner.style.left = e.clientX + 'px'
        inner.style.top = e.clientY + 'px'
      }, 60)
    }

    const addHover = () => outer.classList.add('hovered')
    const removeHover = () => outer.classList.remove('hovered')

    window.addEventListener('mousemove', move)
    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })

    return () => {
      window.removeEventListener('mousemove', move)
    }
  }, [router.pathname])

  return (
    <>
      <div ref={outerRef} className="cursor-outer hidden md:block" />
      <div ref={innerRef} className="cursor-inner hidden md:block" />
      <Component {...pageProps} />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#141414',
            color: '#fff',
            border: '1px solid rgba(225,0,0,0.4)',
            fontFamily: 'Rajdhani, sans-serif',
            letterSpacing: '1px',
            fontSize: '14px',
          },
        }}
      />
    </>
  )
}
