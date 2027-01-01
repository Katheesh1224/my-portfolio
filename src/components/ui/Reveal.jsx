import { motion, useReducedMotion } from 'framer-motion';
export function finishRevealOnFocus(event) {
  event.currentTarget.setAttribute('data-rx-revealed', 'true');
}

export default function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div onFocusCapture={finishRevealOnFocus} className={className} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={reduced ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: .65, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}
