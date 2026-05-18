import { motion, useReducedMotion } from "framer-motion";
import type { PropsWithChildren } from "react";

type RevealerProps = PropsWithChildren<{
  className?: string;
  delay?: number;
}>;

export default function Revealer({ children, className, delay = 0 }: RevealerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
