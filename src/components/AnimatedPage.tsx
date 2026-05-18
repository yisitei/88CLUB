import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";

export default function AnimatedPage({ children }: PropsWithChildren) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.main
      id="main-content"
      className="page"
      tabIndex={-1}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
