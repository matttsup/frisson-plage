"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FrissonSVG from "@/components/FrissonSVG";
import FactBubble from "@/components/FactBubble";
import BeachBackground from "@/components/BeachBackground";
import { zones, type ZoneId, type ZoneFact } from "@/data/facts";

export default function Home() {
  const [activeZone, setActiveZone] = useState<ZoneId | null>(null);
  const [visitedZones, setVisitedZones] = useState<Set<ZoneId>>(new Set());

  const activeData: ZoneFact | null =
    zones.find((z) => z.id === activeZone) ?? null;

  function handleZoneClick(zone: ZoneId) {
    if (activeZone === zone) {
      setActiveZone(null);
    } else {
      setActiveZone(zone);
      setVisitedZones((prev) => new Set(prev).add(zone));
    }
  }

  function handleClose() {
    setActiveZone(null);
  }

  return (
    <>
      <BeachBackground />

      <main className="relative z-10 flex flex-col items-center min-h-screen px-4 py-6">
        {/* Title */}
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-center mb-4"
        >
          <h1 className="text-3xl sm:text-5xl font-bold text-amber-900 drop-shadow-md">
            🐿️ Frisson l&apos;écureuil à la plage
          </h1>
          <p className="text-lg sm:text-xl text-amber-800 mt-2 font-medium">
            Un livre de <span className="text-pink-600 font-bold">Mélanie Watt</span>
          </p>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex gap-2 mb-4 flex-wrap justify-center"
        >
          {zones.map((z) => (
            <button
              key={z.id}
              onClick={() => handleZoneClick(z.id)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all shadow-md"
              style={{
                backgroundColor: visitedZones.has(z.id)
                  ? z.color
                  : "rgba(255,255,255,0.7)",
                color: visitedZones.has(z.id) ? "white" : "#6B4226",
                border: activeZone === z.id ? `3px solid ${z.color}` : "3px solid transparent",
                transform: activeZone === z.id ? "scale(1.1)" : "scale(1)",
              }}
            >
              <span>{z.emoji}</span>
              <span className="hidden sm:inline">{z.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Main content area */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6 w-full max-w-6xl">
          {/* Frisson SVG */}
          <div className="flex-shrink-0">
            <FrissonSVG onZoneClick={handleZoneClick} activeZone={activeZone} />
          </div>

          {/* Fact bubble */}
          <div className="flex-1 min-w-0 w-full lg:w-auto">
            <AnimatePresence mode="wait">
              {activeData ? (
                <FactBubble key={activeData.id} zone={activeData} onClose={handleClose} />
              ) : (
                <motion.div
                  key="intro"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-4 border-amber-300 text-center max-w-lg mx-auto"
                >
                  <p className="text-2xl font-bold text-amber-800 mb-2">
                    Bienvenue ! 👋
                  </p>
                  <p className="text-base text-amber-700">
                    Clique sur une partie de Frisson pour découvrir
                    des faits sur <strong>Mélanie Watt</strong> et son livre{" "}
                    <strong>Frisson l&apos;écureuil à la plage</strong> !
                  </p>
                  <p className="text-sm text-amber-600 mt-3">
                    Tu peux aussi utiliser les boutons colorés en haut. 🎨
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Visited counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 bg-white/70 backdrop-blur-sm rounded-full px-5 py-2 shadow-md"
        >
          <p className="text-sm text-amber-800 font-medium">
            {visitedZones.size === zones.length ? (
              <span className="text-green-600 font-bold">
                🎉 Bravo ! Tu as découvert tous les faits !
              </span>
            ) : (
              <>
                Faits découverts : <strong>{visitedZones.size}</strong> /{" "}
                {zones.length}
              </>
            )}
          </p>
        </motion.div>
      </main>
    </>
  );
}
