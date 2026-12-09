import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import craftImg from '../assets/space-craft.jpg'
import interiorImg from '../assets/space-interior.jpg'
import seatingImg from '../assets/space-seating.jpg'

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

export function SpaceBetweenSips() {
  const sectionRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const interiorY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [18, -22]
  )
  const craftY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [28, -28]
  )
  const seatingY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [14, -18]
  )

  return (
    <section
      ref={sectionRef}
      id="space"
      aria-labelledby="space-heading"
      className="scroll-mt-20 overflow-hidden bg-cream"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-espresso/12" />

        <div className="py-20 sm:py-28 lg:py-32 xl:py-36">
          {/* Editorial Section Header */}
          <motion.div
            variants={headerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-6">
              <motion.p
                variants={fadeUpVariants}
                className="inline-flex items-center gap-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-olive-ink sm:text-xs"
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 bg-olive"
                />
                THE SPACE BETWEEN SIPS
              </motion.p>

              <motion.h2
                id="space-heading"
                variants={fadeUpVariants}
                className="mt-6 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-espresso sm:mt-7"
              >
                Come for the coffee.
                <span className="block font-normal italic">
                  Stay for the feeling.
                </span>
              </motion.h2>
            </div>

            <motion.div
              variants={fadeUpVariants}
              className="lg:col-span-5 lg:col-start-8"
            >
              <p className="max-w-[46ch] text-base leading-[1.8] text-espresso-soft sm:text-[17px]">
                A sunlit corner, your favourite cup and nowhere else you need
                to be. The Slow Pour is a neighbourhood space made for
                unhurried mornings and meaningful little moments.
              </p>

              <div className="mt-6 flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] uppercase text-olive-ink">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-olive"
                />
                <span>Sunlit interiors · Quiet corners · Warm pace</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Asymmetric Editorial Atmosphere Gallery */}
          <div className="mt-14 grid grid-cols-1 gap-y-12 sm:mt-16 md:grid-cols-12 md:gap-x-8 md:gap-y-14 lg:mt-20 lg:gap-x-10 lg:gap-y-12">
            {/* 01: Large Minimalist Café Interior */}
            <motion.figure
              style={{ y: interiorY }}
              className="md:col-span-12 lg:col-span-7"
            >
              <div className="relative">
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
                  className="pointer-events-none absolute -top-3 -left-3 right-6 bottom-6 hidden border border-olive/35 sm:block lg:-top-4 lg:-left-4"
                />

                <motion.div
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
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <motion.img
                      src={interiorImg}
                      alt="Warm minimalist interior of The Slow Pour with sunlit plaster walls, travertine coffee bar, oak tables and an olive tree"
                      initial={shouldReduceMotion ? false : { scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 1.3, ease: EASE_EDITORIAL }}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </motion.div>
              </div>

              <figcaption className="mt-4 flex items-center justify-between border-t border-espresso/12 pt-3 text-[11px] tracking-[0.16em] uppercase text-olive-ink">
                <span>01 / The Sunlit Room</span>
                <span className="text-espresso-soft">Morning Light</span>
              </figcaption>
            </motion.figure>

            {/* 02: Supporting Photograph — Coffee Preparation */}
            <motion.figure
              style={{ y: craftY }}
              className="md:col-span-6 lg:col-span-4 lg:col-start-9 lg:mt-16"
            >
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }
                }
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 1.0,
                  delay: 0.14,
                  ease: EASE_EDITORIAL,
                }}
                className="overflow-hidden bg-cream-deep"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <motion.img
                    src={craftImg}
                    alt="Golden espresso crema pulling into a speckled stoneware cup on the travertine bar"
                    initial={shouldReduceMotion ? false : { scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 1.25,
                      delay: 0.14,
                      ease: EASE_EDITORIAL,
                    }}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.div>

              <figcaption className="mt-4 flex items-center justify-between border-t border-espresso/12 pt-3 text-[11px] tracking-[0.16em] uppercase text-olive-ink">
                <span>02 / At The Bar</span>
                <span className="text-espresso-soft">Espresso Craft</span>
              </figcaption>
            </motion.figure>

            {/* 03: Supporting Photograph — Cosy Seating */}
            <motion.figure
              style={{ y: seatingY }}
              className="md:col-span-6 md:mt-10 lg:col-span-5 lg:col-start-3 lg:mt-6"
            >
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }
                }
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 1.0,
                  delay: 0.18,
                  ease: EASE_EDITORIAL,
                }}
                className="overflow-hidden bg-cream-deep"
              >
                <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4]">
                  <motion.img
                    src={seatingImg}
                    alt="Cosy sunlit corner bench with linen cushion, travertine table, an open book and stoneware coffee cup"
                    initial={shouldReduceMotion ? false : { scale: 1.08 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 1.25,
                      delay: 0.18,
                      ease: EASE_EDITORIAL,
                    }}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </motion.div>

              <figcaption className="mt-4 flex items-center justify-between border-t border-espresso/12 pt-3 text-[11px] tracking-[0.16em] uppercase text-olive-ink">
                <span>03 / Window Nook</span>
                <span className="text-espresso-soft">Unhurried Seating</span>
              </figcaption>
            </motion.figure>

            {/* Editorial Olive Accent & Quiet Note */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASE_EDITORIAL }}
              className="flex flex-col justify-end md:col-span-12 lg:col-span-3 lg:col-start-9 lg:pb-10"
            >
              <div className="border-l border-olive/50 pl-5">
                <p className="font-serif text-xl italic leading-[1.45] text-espresso">
                  &ldquo;Light through linen, the hum of quiet conversation, and
                  time left intentionally unscheduled.&rdquo;
                </p>
                <p className="mt-4 text-[11px] font-medium tracking-[0.18em] uppercase text-olive-ink">
                  The Slow Pour — Neighbourhood Room
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
