"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Button for features that are not live yet: on click it shows a small "Coming soon" note below it.
export default function ComingSoonButton({
  children,
  className,
  animated = false,
}: {
  children: ReactNode;
  className?: string;
  animated?: boolean;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(t);
  }, [show]);

  return (
    <span className="relative inline-flex">
      <motion.button
        type="button"
        onClick={() => setShow(true)}
        whileHover={animated ? { scale: 1.05 } : undefined}
        whileTap={animated ? { scale: 0.96 } : undefined}
        className={`cursor-pointer ${className ?? ""}`}
      >
        {children}
      </motion.button>
      <AnimatePresence>
        {show && (
          <motion.span
            role="status"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-primary"
          >
            Coming soon
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
