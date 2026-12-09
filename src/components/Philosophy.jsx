import { motion, useReducedMotion } from 'motion/react'
import philosophyImg from '../assets/philosophy-slow-pour.jpg'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Thoughtfully Sourced',
    description: 'Carefully selected beans from responsible growers.',
  },
  {
    number: '02',
    title: 'Slowly Crafted',
    description: 'Every cup prepared with care and attention.',
  },
  {
    number: '03',
    title: 'Made for Moments',
    description: 'A welcoming space to pause, connect and unwind.',
  },
]

const textGroupVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_EDITORIAL },
  },
}

const highlightsContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
}

const highlightItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_EDITORIAL },
  },
}

export function Philosophy() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="our-story"
      aria-labelledby="philosophy-heading"
      className="scroll-mt-20 bg-cream"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        {/* Editorial section separator */}
        <div className="border-t border-espresso/12" />

        <div className="py-20 sm:py-28 lg:py-32 xl:py-36">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            {/* Left Asymmetric Image Column */}
            <div className="order-2 lg:order-1 lg:col-span-5 lg:pt-4">
              <div className="relative mx-auto max-w-[520px] lg:mx-0 lg:max-w-none">
                {/* Small decorative olive corner accent */}
                <motion.div
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.9, delay: 0.25, ease: EASE_EDITORIAL }}
                  className="pointer-events-none absolute -bottom-3 -left-3 top-3 right-3 hidden border border-olive/40 sm:block lg:-bottom-4 lg:-left-4 lg:top-4 lg:right-4"
                />

                <motion.figure
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }
                  }
                  whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
                  className="relative overflow-hidden bg-cream-deep"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <motion.img
                      src={philosophyImg}
                      alt="Hands slowly pouring water from a gooseneck kettle into a ceramic pour-over dripper on a sunlit coffee bar"
                      initial={shouldReduceMotion ? false : { scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 1.3, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </motion.figure>

                {/* Quiet editorial caption with decorative olive leaf mark */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.7, delay: 0.2, ease: EASE_EDITORIAL }}
                  className="mt-5 flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-olive-ink"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 shrink-0 text-olive"
                  >
                    <path
                      d="M5 19C9.5 19 14.5 16 17.5 10.5C18.4 8.8 19 6.8 19 5C17.2 5 15.2 5.6 13.5 6.5C8 9.5 5 14.5 5 19Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5 19C8.5 15.5 12 12 15.5 8.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span>Small-batch pour-over, brewed to order</span>
                </motion.div>
              </div>
            </div>

            {/* Right Editorial Narrative + Highlights Column */}
            <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
              <motion.div
                variants={textGroupVariants}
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
                  OUR PHILOSOPHY
                </motion.p>

                <motion.h2
                  id="philosophy-heading"
                  variants={fadeUpVariants}
                  className="mt-6 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-espresso sm:mt-7"
                >
                  A little more than{' '}
                  <span className="font-normal italic">just coffee.</span>
                </motion.h2>

                <motion.p
                  variants={fadeUpVariants}
                  className="mt-7 max-w-[48ch] text-base leading-[1.8] text-espresso-soft sm:mt-8 sm:text-[17px]"
                >
                  We believe the best moments aren&apos;t rushed. They&apos;re
                  found in the first sip of your morning coffee, conversations
                  that last a little longer, and the comfort of a place that
                  feels like yours.
                </motion.p>
              </motion.div>

              {/* Editorial Highlights List (open layout with hairline rules, no boxed cards) */}
              <motion.dl
                variants={highlightsContainerVariants}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                className="mt-12 divide-y divide-espresso/12 border-t border-b border-espresso/12 sm:mt-14"
              >
                {HIGHLIGHTS.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={highlightItemVariants}
                    className="group grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
                  >
                    <dt className="flex items-baseline gap-3.5 sm:col-span-5">
                      <span
                        aria-hidden="true"
                        className="font-sans text-[11px] font-medium tracking-[0.16em] text-olive-ink"
                      >
                        {item.number}
                      </span>
                      <span className="font-serif text-2xl font-medium tracking-[-0.01em] text-espresso transition-colors duration-200 group-hover:text-olive-ink">
                        {item.title}
                      </span>
                    </dt>
                    <dd className="pl-7 text-sm leading-[1.7] text-espresso-soft sm:col-span-7 sm:pl-0 sm:text-[15px]">
                      {item.description}
                    </dd>
                  </motion.div>
                ))}
              </motion.dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
