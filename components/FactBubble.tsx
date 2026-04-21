"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ZoneFact } from "@/data/facts";

interface FactBubbleProps {
  zone: ZoneFact | null;
  onClose: () => void;
}

export default function FactBubble({ zone, onClose }: FactBubbleProps) {
  return (
    <AnimatePresence>
      {zone && (
        <motion.div
          key={zone.id}
          initial={{ scale: 0.3, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.3, opacity: 0, y: 30 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="relative w-full max-w-lg mx-auto"
        >
          <div
            className="rounded-3xl p-6 shadow-2xl border-4 relative overflow-hidden"
            style={{
              backgroundColor: "white",
              borderColor: zone.color,
            }}
          >
            {/* Decorative circles */}
            <div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-15"
              style={{ backgroundColor: zone.color }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full opacity-10"
              style={{ backgroundColor: zone.color }}
            />

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{zone.emoji}</span>
              <h2
                className="text-xl sm:text-2xl font-bold"
                style={{ color: zone.color }}
              >
                {zone.title}
              </h2>
            </div>

            {/* Facts list */}
            <ul className="space-y-2 relative z-10">
              {zone.facts.map((fact, i) => (
                <motion.li
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-2 text-sm sm:text-base text-gray-700"
                >
                  <span
                    className="mt-1 w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: zone.color }}
                  />
                  <span>{fact}</span>
                </motion.li>
              ))}
            </ul>

            {/* Close button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md"
              style={{ backgroundColor: zone.color }}
            >
              ×
            </motion.button>
          </div>

          {/* Speech bubble pointer */}
          <div className="flex justify-center">
            <div
              className="w-6 h-6 rotate-45 -mt-3 border-r-4 border-b-4"
              style={{
                backgroundColor: "white",
                borderColor: zone.color,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
