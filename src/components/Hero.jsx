import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import heroCoffeeImg from '../assets/hero-slow-pour.jpg'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
}

const lineRevealVariants = {
  hidden: { opacity: 0, y: '105%' },
  visible: {
    opacity: 1,
    y: '0%',
    transition: { duration: 0.85, ease: EASE_EDITORIAL },
  },
}

export function Hero() {
  const heroRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -36]
  )

  return (
    <section
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-cream"
    >
      <div className="mx-auto max-w-[1360px] px-6 pt-10 pb-16 sm:px-10 sm:pt-14 sm:pb-24 lg:px-14 lg:pt-16 lg:pb-24 xl:pt-20 xl:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Editorial Copy Column */}
          <motion.div
            variants={containerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 lg:pr-4 xl:pr-10"
          >
            <motion.p
              variants={fadeUpVariants}
              className="inline-flex items-center gap-3.5 text-[11px] font-medium tracking-[0.22em] uppercase text-olive-ink sm:text-xs"
            >
              <span
                aria-hidden="true"
                className="inline-block h-px w-8 bg-olive"
              />
              YOUR NEIGHBOURHOOD COFFEE RITUAL
            </motion.p>

            <h1
              id="hero-heading"
              className="mt-6 font-serif text-[clamp(3.15rem,7.2vw,5.75rem)] font-medium leading-[0.96] tracking-[-0.025em] text-espresso sm:mt-8"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={lineRevealVariants}
                  className="block"
                >
                  Good coffee.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  variants={lineRevealVariants}
                  className="block font-normal italic text-espresso"
                >
                  Slow mornings.
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={fadeUpVariants}
              className="mt-6 max-w-[44ch] text-base leading-[1.75] text-espresso-soft sm:mt-8 sm:text-[17px]"
            >
              A little pause in your day. Thoughtfully brewed coffee, warm
              conversations and moments worth slowing down for.
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="mt-9 flex flex-col items-stretch gap-4 sm:mt-11 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <motion.a
                href="#menu"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="group inline-flex items-center justify-center gap-3 bg-espresso px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-cream transition-colors duration-200 hover:bg-[#46322A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
              >
                <span>Explore Our Menu</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </motion.a>

              <motion.a
                href="#our-story"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                className="inline-flex items-center justify-center border border-espresso/30 bg-transparent px-7 py-4 text-xs font-medium tracking-[0.18em] uppercase text-espresso transition-colors duration-200 hover:border-olive hover:text-olive-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
              >
                Discover Our Story
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Editorial Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] lg:ml-auto lg:mr-0 lg:max-w-none">
              {/* Architectural hairline offset accent */}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.1, delay: 0.35, ease: EASE_EDITORIAL }}
                className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 hidden border border-olive/35 sm:block lg:-top-4 lg:-right-4 lg:bottom-4 lg:left-4"
              />

              <motion.figure
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }
                }
                animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{
                  duration: 1.05,
                  delay: 0.16,
                  ease: EASE_EDITORIAL,
                }}
                className="relative overflow-hidden bg-cream-deep"
              >
                <motion.div
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { y: [0, -5, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : {
                          duration: 8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  style={{ y: imageParallaxY }}
                  className="aspect-[4/5] w-full overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5]"
                >
                  <motion.img
                    src={heroCoffeeImg}
                    alt="Handcrafted ceramic pour-over coffee carafe and cup bathed in warm morning sunlight beside an olive branch"
                    initial={shouldReduceMotion ? false : { scale: 1.08 }}
                    animate={{ scale: 1.03 }}
                    transition={{
                      duration: 1.35,
                      delay: 0.16,
                      ease: EASE_EDITORIAL,
                    }}
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                  />
                </motion.div>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
