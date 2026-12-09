import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import cappuccinoImg from '../assets/menu-cappuccino.jpg'
import flatWhiteImg from '../assets/menu-flat-white.jpg'
import icedVanillaImg from '../assets/menu-iced-vanilla.jpg'
import slowPourLatteImg from '../assets/menu-slow-pour-latte.jpg'

const EASE_EDITORIAL = [0.22, 1, 0.36, 1]

const MENU_ITEMS = [
  {
    number: '01',
    name: 'Signature Flat White',
    description: 'Rich espresso softened with silky microfoam.',
    price: '₹160',
    image: flatWhiteImg,
    alt: 'Signature Flat White in a speckled stoneware cup with glossy microfoam on travertine',
  },
  {
    number: '02',
    name: 'Slow Pour Latte',
    description: 'Smooth, balanced and beautifully comforting.',
    price: '₹190',
    image: slowPourLatteImg,
    alt: 'Slow Pour Latte in a handmade ceramic cup with delicate rosetta foam on pale oak',
  },
  {
    number: '03',
    name: 'Classic Cappuccino',
    description: 'A bold espresso with a cloud of velvety foam.',
    price: '₹170',
    image: cappuccinoImg,
    alt: 'Classic Cappuccino on a ceramic saucer with thick velvety foam in morning light',
  },
  {
    number: '04',
    name: 'Iced Vanilla Brew',
    description: 'Chilled coffee with delicate vanilla sweetness.',
    price: '₹210',
    image: icedVanillaImg,
    alt: 'Iced Vanilla Brew in a clear glass tumbler with amber coffee swirling through cold cream over ice',
  },
]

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

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
}

export function SignatureMenu() {
  const [menuNoteOpen, setMenuNoteOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="scroll-mt-20 bg-cream"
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
                A TASTE OF THE SLOW POUR
              </motion.p>

              <motion.h2
                id="menu-heading"
                variants={fadeUpVariants}
                className="mt-6 font-serif text-[clamp(2.4rem,4.8vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-espresso sm:mt-7"
              >
                Made to be{' '}
                <span className="font-normal italic">savoured.</span>
              </motion.h2>
            </div>

            <motion.div
              variants={fadeUpVariants}
              className="lg:col-span-5 lg:col-start-8"
            >
              <p className="max-w-[42ch] text-base leading-[1.75] text-espresso-soft sm:text-[17px]">
                From familiar favourites to thoughtful little discoveries, every
                cup has its own story.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  aria-expanded={menuNoteOpen}
                  aria-controls="full-menu-placeholder-note"
                  onClick={() => setMenuNoteOpen((prev) => !prev)}
                  className="group inline-flex cursor-pointer items-center gap-3 border-b border-espresso/30 pb-1.5 text-xs font-medium tracking-[0.18em] uppercase text-espresso transition-colors duration-200 hover:border-olive hover:text-olive-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-olive"
                >
                  <span>Full menu coming soon</span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] tracking-[0.14em] text-olive-ink"
                  >
                    {menuNoteOpen ? '−' : '+'}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {menuNoteOpen && (
                    <motion.p
                      id="full-menu-placeholder-note"
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -4 }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0.01 : 0.25,
                        ease: EASE_EDITORIAL,
                      }}
                      className="mt-3 max-w-[40ch] border-l border-olive/50 pl-3 text-xs leading-[1.65] text-espresso-soft"
                    >
                      Placeholder preview — our full seasonal beverage and
                      pastry menu is being curated for launch.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>

          {/* Editorial 4-Item Menu Showcase */}
          <motion.ul
            variants={gridVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-x-8 xl:gap-x-10"
          >
            {MENU_ITEMS.map((item) => (
              <motion.li key={item.name} variants={itemVariants}>
                <article className="group flex h-full flex-col">
                  <div className="overflow-hidden bg-cream-deep">
                    <motion.div
                      whileHover={
                        shouldReduceMotion ? undefined : { scale: 1.04 }
                      }
                      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                      className="aspect-[4/5] w-full overflow-hidden"
                    >
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="h-full w-full object-cover object-center"
                        loading="lazy"
                        decoding="async"
                      />
                    </motion.div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col border-t border-espresso/15 pt-4">
                    <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.16em] text-olive-ink">
                      <span>{item.number}</span>
                      <span className="h-px w-6 bg-olive/50" aria-hidden="true" />
                    </div>

                    <div className="mt-3 flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-[25px] font-medium leading-[1.15] tracking-[-0.01em] text-espresso transition-colors duration-200 group-hover:text-olive-ink">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-sans text-sm font-medium tracking-[0.04em] text-espresso tabular-nums">
                        {item.price}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-[1.65] text-espresso-soft">
                      {item.description}
                    </p>
                  </div>
                </article>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
