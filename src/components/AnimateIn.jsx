"use client";

import { motion } from "framer-motion";

export default function AnimateIn({ children, delayStart = 0 }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 100 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 1, delay: delayStart }}
    >
      {children}
    </motion.div>
  );
}
