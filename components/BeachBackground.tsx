"use client";

import { motion } from "framer-motion";

export default function BeachBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Sky gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-sky-200 to-amber-100" />

      {/* Sun */}
      <motion.div
        className="absolute top-8 right-12 w-24 h-24 rounded-full bg-yellow-300 shadow-[0_0_60px_20px_rgba(253,224,71,0.5)]"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      />

      {/* Clouds */}
      <motion.div
        className="absolute top-16 left-[10%]"
        animate={{ x: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 20, ease: "easeInOut" }}
      >
        <Cloud />
      </motion.div>
      <motion.div
        className="absolute top-28 left-[55%] scale-75 opacity-70"
        animate={{ x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
      >
        <Cloud />
      </motion.div>

      {/* Water */}
      <div className="absolute bottom-0 left-0 right-0 h-[30%]">
        <svg
          viewBox="0 0 1440 320"
          className="absolute bottom-[90%] w-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,192C960,171,1056,149,1152,160C1248,171,1344,213,1392,234.7L1440,256L1440,320L0,320Z"
            fill="#38BDF8"
            fillOpacity="0.5"
            animate={{
              d: [
                "M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,192C960,171,1056,149,1152,160C1248,171,1344,213,1392,234.7L1440,256L1440,320L0,320Z",
                "M0,192L48,208C96,224,192,256,288,250.7C384,245,480,203,576,186.7C672,171,768,181,864,197.3C960,213,1056,235,1152,229.3C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z",
                "M0,224L48,213.3C96,203,192,181,288,186.7C384,192,480,224,576,229.3C672,235,768,213,864,192C960,171,1056,149,1152,160C1248,171,1344,213,1392,234.7L1440,256L1440,320L0,320Z",
              ],
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/60 to-blue-400/80" />
      </div>

      {/* Sand */}
      <div className="absolute bottom-0 left-0 right-0 h-[18%] bg-gradient-to-b from-amber-200 to-amber-300">
        <svg viewBox="0 0 1440 80" className="absolute -top-[30px] w-full" preserveAspectRatio="none">
          <path
            d="M0,40 Q360,0 720,30 Q1080,60 1440,20 L1440,80 L0,80 Z"
            fill="#FDE68A"
          />
        </svg>
      </div>

      {/* Beach items */}
      <div className="absolute bottom-[8%] left-[8%] text-5xl opacity-70 select-none">🐚</div>
      <div className="absolute bottom-[10%] right-[12%] text-4xl opacity-60 select-none">⭐</div>
      <div className="absolute bottom-[6%] left-[60%] text-3xl opacity-50 select-none">🏖️</div>
      <div className="absolute bottom-[12%] left-[30%] text-3xl opacity-40 select-none">🌴</div>
    </div>
  );
}

function Cloud() {
  return (
    <div className="relative">
      <div className="w-20 h-8 bg-white rounded-full" />
      <div className="absolute -top-3 left-4 w-12 h-12 bg-white rounded-full" />
      <div className="absolute -top-1 left-12 w-10 h-10 bg-white rounded-full" />
    </div>
  );
}
