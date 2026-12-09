import { motion, useReducedMotion } from 'motion/react'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

const QUICK_LINKS = [
  { label: 'Our Story', href: '#our-story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Visit Us', href: '#visit-us' },
]

const SOCIAL_LINKS = [
  { label: 'Instagram' },
  { label: 'Pinterest' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const columnVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
}

export function Footer() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <footer
      aria-label="Site footer"
      className="border-t border-olive/35 bg-espresso text-cream"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <motion.div
          variants={containerVariants}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="grid grid-cols-1 gap-12 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-12 lg:gap-8 lg:py-28 xl:gap-10"
        >
          {/* Brand Area */}
          <motion.div
            variants={columnVariants}
            className="sm:col-span-2 lg:col-span-5 lg:pr-6"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#C4C8AA]">
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-olive"
              />
              <span>Neighbourhood Café</span>
            </div>

            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.2vw,3.35rem)] font-medium leading-[1.04] tracking-[0.06em] uppercase text-cream">
              THE SLOW POUR
            </h2>

            <p className="mt-4 font-serif text-xl italic leading-relaxed text-cream/90 sm:text-2xl">
              Good coffee. Slow mornings.
            </p>

            <p className="mt-4 max-w-[38ch] text-sm leading-[1.8] text-cream/75 sm:text-[15px]">
              A little pause in your day, thoughtfully brewed.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.nav
            variants={columnVariants}
            aria-label="Footer quick links"
            className="lg:col-span-2 lg:col-start-6"
          >
            <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C4C8AA]">
              Quick Links
            </h3>
            <ul className="mt-6 space-y-3.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="group inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-sm text-cream/85 transition-colors duration-200 hover:border-olive hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-[#C4C8AA] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    >
                      &rarr;
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Contact */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-3 lg:col-start-8"
          >
            <h3 className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C4C8AA]">
              Contact
            </h3>
            <div className="mt-6 space-y-3 text-sm leading-[1.7] text-cream/85">
              <address className="not-italic">
                24 Olive Street, Nashik
              </address>
              <div>
                <a
                  href="mailto:hello@theslowpour.example"
                  className="inline-block border-b border-cream/20 pb-0.5 transition-colors duration-200 hover:border-olive hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                >
                  hello@theslowpour.example
                </a>
              </div>
              <div>
                <a
                  href="tel:+919876543210"
                  className="inline-block border-b border-transparent pb-0.5 tabular-nums transition-colors duration-200 hover:border-olive hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                >
                  +91 98765 43210
                </a>
              </div>
              <p className="pt-1 text-xs text-cream/60">
                Fictional portfolio demo details
              </p>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={columnVariants}
            className="lg:col-span-2 lg:col-start-11"
          >
            <h3
              id="footer-social-heading"
              className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C4C8AA]"
            >
              Social
            </h3>
            <ul
              aria-labelledby="footer-social-heading"
              className="mt-6 space-y-3.5"
            >
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <motion.a
                    href="#footer-social-heading"
                    onClick={(event) => event.preventDefault()}
                    aria-label={`${item.label} (placeholder demo link)`}
                    whileHover={shouldReduceMotion ? undefined : { x: 3 }}
                    transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                    className="group inline-flex items-baseline gap-2 border-b border-transparent pb-0.5 text-sm text-cream/85 transition-colors duration-200 hover:border-olive hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] tracking-[0.12em] uppercase text-cream/60">
                      (Demo)
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-cream/60">
              Placeholder demo links
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom Divider & Copyright Bar */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, delay: 0.15, ease: EASE_EDITORIAL }}
          className="flex flex-col items-start justify-between gap-4 border-t border-cream/15 py-8 text-xs text-cream/70 sm:flex-row sm:items-center"
        >
          <p>&copy; 2026 The Slow Pour. Made with care.</p>

          <a
            href="#top"
            className="group inline-flex items-center gap-2 tracking-[0.16em] uppercase text-cream/75 transition-colors duration-200 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:-translate-y-0.5"
            >
              &uarr;
            </span>
          </a>
        </motion.div>
      </div>
    </footer>
  )
}
