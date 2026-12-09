import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const NAV_LINKS = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Visit Us', href: '#visit-us' },
]

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pendingTargetRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        pendingTargetRef.current = null
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const handleMobileNavClick = (event, href) => {
    event.preventDefault()
    pendingTargetRef.current = href
    setMobileMenuOpen(false)
  }

  const handleDrawerExitComplete = () => {
    const targetHref = pendingTargetRef.current
    if (!targetHref) return
    pendingTargetRef.current = null

    const targetEl = document.querySelector(targetHref)
    if (targetEl) {
      targetEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
      window.history.replaceState(null, '', targetHref)
    }
  }

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
      className="sticky top-0 z-40 border-b border-espresso/12 bg-cream/95 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-6 sm:px-10 lg:px-14">
        <a
          href="#top"
          className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-olive transition-transform duration-300 group-hover:scale-125"
          />
          <span className="font-serif text-lg font-medium tracking-[0.22em] uppercase sm:text-xl">
            THE SLOW POUR
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-10 lg:flex lg:gap-12"
        >
          <ul className="flex items-center gap-8 lg:gap-10">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group relative whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.14em] uppercase text-espresso/85 transition-colors duration-200 hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-olive transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>

          <motion.a
            href="#visit-us"
            whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap border border-espresso/30 bg-transparent px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-espresso transition-colors duration-200 hover:border-espresso hover:bg-espresso hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
          >
            Find Your Table
          </motion.a>
        </nav>

        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => {
            pendingTargetRef.current = null
            setMobileMenuOpen((prev) => !prev)
          }}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-espresso/20 text-espresso transition-colors hover:border-espresso/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive lg:hidden"
        >
          <span className="sr-only">
            {mobileMenuOpen ? 'Close menu' : 'Open menu'}
          </span>
          <span className="flex w-5 flex-col items-end gap-1.5" aria-hidden="true">
            <span
              className={`block h-px bg-espresso transition-all duration-300 ${
                mobileMenuOpen ? 'w-5 translate-y-[3.5px] rotate-45' : 'w-5'
              }`}
            />
            <span
              className={`block h-px bg-espresso transition-all duration-300 ${
                mobileMenuOpen ? 'w-5 -translate-y-[3.5px] -rotate-45' : 'w-3.5'
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence
        initial={false}
        onExitComplete={handleDrawerExitComplete}
      >
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            animate={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }
            }
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.3,
              ease: EASE_EDITORIAL,
            }}
            className="overflow-hidden border-t border-espresso/10 bg-cream lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-[1360px] flex-col px-6 py-7 sm:px-10"
            >
              <ul className="flex flex-col divide-y divide-espresso/10">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(event) => handleMobileNavClick(event, item.href)}
                      className="flex items-center justify-between py-4 font-serif text-2xl font-normal tracking-wide text-espresso transition-colors hover:text-olive-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-sm tracking-normal text-olive-ink"
                      >
                        &rarr;
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="pt-6">
                <a
                  href="#visit-us"
                  onClick={(event) => handleMobileNavClick(event, '#visit-us')}
                  className="flex w-full items-center justify-center bg-espresso px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-cream transition-colors hover:bg-espresso-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                >
                  Find Your Table
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
