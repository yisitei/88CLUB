import { motion } from "framer-motion";
import { images } from "../content/assets";

export default function LoadingScreen() {
  return (
    <motion.main
      className="loading-screen"
      role="status"
      aria-label="88Club loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="loading-logo-orbit"
        initial={{ opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.img
          className="loading-logo solo"
          src={images.logo88club}
          alt="88club logo"
          animate={{
            y: [0, -8, 0],
            scale: [1, 1.055, 1],
            rotate: [0, -1.5, 1.5, 0]
          }}
          transition={{
            duration: 1.2,
            ease: "easeInOut",
            repeat: Infinity
          }}
        />
      </motion.div>
      <span className="sr-only">Loading 88Club</span>
    </motion.main>
  );
}
