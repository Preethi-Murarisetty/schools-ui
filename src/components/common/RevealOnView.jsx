import { motion, useReducedMotion } from 'framer-motion'

const motionElements = {
  article: motion.article,
  button: motion.button,
  div: motion.div,
  header: motion.header,
  li: motion.li,
}

function RevealOnView({
  as = 'div',
  amount = 0.16,
  children,
  className,
  delay = 0,
  hover = false,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion()
  const MotionElement = motionElements[as]

  return (
    <MotionElement
      {...props}
      className={className}
      initial={prefersReducedMotion ? false : 'hidden'}
      whileInView={prefersReducedMotion ? undefined : 'visible'}
      viewport={prefersReducedMotion ? undefined : { once: true, amount }}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.42,
        delay: prefersReducedMotion ? 0 : Math.min(delay, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={hover && !prefersReducedMotion ? { y: -3 } : undefined}
      whileTap={hover && !prefersReducedMotion ? { scale: 0.995 } : undefined}
    >
      {children}
    </MotionElement>
  )
}

export default RevealOnView
