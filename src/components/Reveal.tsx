import { motion, useReducedMotion } from "framer-motion";
import React from "react";

/** Fades its children in once, when they first scroll into view. */
export const Reveal: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};
