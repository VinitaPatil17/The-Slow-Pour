import { motion, useReducedMotion } from 'motion/react'
import exteriorImg from '../assets/visit-exterior.jpg'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

const headerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_EDITORIAL },
  },
}

const infoContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

const infoItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_EDITORIAL },
  },
}

const OPENING_HOURS = [
  { days: 'Monday – Friday', hours: '8:00 AM – 8:00 PM' },
  { days: 'Saturday – Sunday', hours: '9:00 AM – 9:00 PM' },
]

export function VisitUs() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="visit-us"
      aria-labelledby="visit-heading"
      className="scroll-mt-20 bg-cream"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-espresso/12" />

        <div className="py-20 sm:py-28 lg:py-32 xl:py-36">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left Column: Editorial Details, Hours & Contact */}
            <div className="lg:col-span-6">
              <motion.div
                variants={headerVariants}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
              >
                <motion.p
                  variants={fadeUpVariants}
                  className="inline-flex items-center gap-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-olive-ink sm:text-xs"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-px w-8 bg-olive"
                  />
                  VISIT US
                </motion.p>

                <motion.h2
                  id="visit-heading"
                  variants={fadeUpVariants}
                  className="mt-6 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-espresso sm:mt-7"
                >
                  Your slow morning{' '}
                  <span className="font-normal italic">starts here.</span>
                </motion.h2>

                <motion.p
                  variants={fadeUpVariants}
                  className="mt-6 max-w-[46ch] text-base leading-[1.8] text-espresso-soft sm:mt-7 sm:text-[17px]"
                >
                  Whether it&apos;s your first visit or your usual morning
                  ritual, there&apos;s always a seat waiting for you.
                </motion.p>
              </motion.div>

              {/* Structured Info Block */}
              <motion.div
                variants={infoContainerVariants}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                className="mt-12 divide-y divide-espresso/12 border-t border-b border-espresso/12 sm:mt-14"
              >
                {/* Address */}
                <motion.div
                  variants={infoItemVariants}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-olive-ink sm:col-span-4 sm:pt-1">
                    Address
                  </p>
                  <div className="sm:col-span-8">
                    <address className="not-italic font-serif text-2xl font-medium leading-[1.3] text-espresso">
                      24 Olive Street
                      <span className="block text-xl font-normal text-espresso-soft">
                        Nashik, Maharashtra
                      </span>
                    </address>
                    <p className="mt-2 text-xs text-espresso-soft">
                      Fictional portfolio demo location
                    </p>
                    <div className="mt-4">
                      <motion.a
                        href="https://maps.google.com/?q=24+Olive+Street+Nashik+Maharashtra"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Get directions to 24 Olive Street, Nashik, Maharashtra (fictional demo destination)"
                        whileHover={shouldReduceMotion ? undefined : { x: 2 }}
                        transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                        className="group inline-flex items-center gap-2.5 border-b border-espresso/30 pb-1 text-xs font-medium tracking-[0.16em] uppercase text-espresso transition-colors duration-200 hover:border-olive hover:text-olive-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                      >
                        <span>Get Directions</span>
                        <span className="text-[10px] tracking-[0.12em] text-olive-ink">
                          (Demo Destination)
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                        >
                          &rarr;
                        </span>
                      </motion.a>
                    </div>
                  </div>
                </motion.div>

                {/* Opening Hours */}
                <motion.div
                  variants={infoItemVariants}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-olive-ink sm:col-span-4 sm:pt-1">
                    Opening Hours
                  </p>
                  <dl className="space-y-2.5 sm:col-span-8">
                    {OPENING_HOURS.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex flex-col justify-between gap-0.5 text-sm sm:flex-row sm:items-baseline sm:gap-4 sm:text-[15px]"
                      >
                        <dt className="font-medium text-espresso">
                          {slot.days}
                        </dt>
                        <dd className="text-espresso-soft tabular-nums">
                          {slot.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>

                {/* Contact */}
                <motion.div
                  variants={infoItemVariants}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-olive-ink sm:col-span-4 sm:pt-1">
                    Contact
                  </p>
                  <div className="space-y-2 text-sm sm:col-span-8 sm:text-[15px]">
                    <div>
                      <a
                        href="mailto:hello@theslowpour.example"
                        className="inline-block border-b border-transparent text-espresso transition-colors duration-200 hover:border-olive hover:text-olive-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                      >
                        hello@theslowpour.example
                      </a>
                    </div>
                    <div>
                      <a
                        href="tel:+919876543210"
                        className="inline-block border-b border-transparent text-espresso-soft tabular-nums transition-colors duration-200 hover:border-olive hover:text-espresso focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                      >
                        +91 98765 43210
                      </a>
                    </div>
                    <p className="pt-1 text-xs text-espresso-soft">
                      Demo contact details for portfolio display
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Refined CTA */}
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.75,
                  delay: 0.15,
                  ease: EASE_EDITORIAL,
                }}
                className="mt-10 flex flex-wrap items-center gap-6"
              >
                <motion.a
                  href="mailto:hello@theslowpour.example"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  className="group inline-flex items-center justify-center gap-3 bg-espresso px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-cream transition-colors duration-200 hover:bg-[#46322A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                >
                  <span>Come say hello.</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </motion.a>
              </motion.div>
            </div>

            {/* Right Column: Café Entrance / Exterior Photograph */}
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative mx-auto max-w-[540px] lg:mx-0 lg:max-w-none">
                <motion.div
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.9,
                    delay: 0.22,
                    ease: EASE_EDITORIAL,
                  }}
                  className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 hidden border border-olive/35 sm:block lg:-top-4 lg:-right-4 lg:bottom-4 lg:left-4"
                />

                <motion.figure
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }
                  }
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
                  className="relative overflow-hidden bg-cream-deep"
                >
                  <motion.div
                    whileHover={
                      shouldReduceMotion ? undefined : { scale: 1.03 }
                    }
                    transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
                    className="aspect-[3/4] w-full overflow-hidden"
                  >
                    <motion.img
                      src={exteriorImg}
                      alt="Sunlit exterior entrance of The Slow Pour café with warm oak doorway, cream limewash facade and potted olive trees"
                      initial={shouldReduceMotion ? false : { scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 1.3, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </motion.div>
                </motion.figure>

                <div className="mt-4 flex items-center justify-between border-t border-espresso/12 pt-3 text-[11px] tracking-[0.16em] uppercase text-olive-ink">
                  <span>24 Olive Street</span>
                  <span className="text-espresso-soft">Nashik</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
