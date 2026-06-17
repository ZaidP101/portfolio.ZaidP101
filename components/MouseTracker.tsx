"use client";

import { useMousePosition } from "@/hooks/use-mouse-position";
import { motion } from "framer-motion";

export function MouseTracker() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-50"
      style={{ x, y }}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="relative w-full h-full">
        <div
          className="absolute -top-2 -left-2 w-4 h-4 rounded-full border-2 border-primary/60 bg-primary/10 transition-all duration-300"
          style={{
            transform: `translate(${x}px, ${y}px)`,
          }}
        />
        <div
          className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-primary/40"
          style={{
            transform: `translate(${x}px, ${y}px)`,
          }}
        />
      </div>
    </motion.div>
  );
}