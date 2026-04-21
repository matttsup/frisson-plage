"use client";

import { motion } from "framer-motion";
import type { ZoneId } from "@/data/facts";

interface FrissonSVGProps {
  onZoneClick: (zone: ZoneId) => void;
  activeZone: ZoneId | null;
}

function HitZone({
  id,
  d,
  onZoneClick,
  activeZone,
}: {
  id: ZoneId;
  d: string;
  onZoneClick: (zone: ZoneId) => void;
  activeZone: ZoneId | null;
}) {
  const isActive = activeZone === id;
  return (
    <motion.path
      d={d}
      fill="transparent"
      stroke="transparent"
      strokeWidth={2}
      className="cursor-pointer"
      whileHover={{ scale: 1.05, opacity: 1 }}
      onClick={(e) => {
        e.stopPropagation();
        onZoneClick(id);
      }}
      style={{ filter: isActive ? "url(#glow)" : "none" }}
    />
  );
}

export default function FrissonSVG({
  onZoneClick,
  activeZone,
}: FrissonSVGProps) {
  return (
    <motion.svg
      viewBox="0 0 500 600"
      className="w-full max-w-[420px] h-auto drop-shadow-2xl select-none"
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="bodyGrad" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#C0813D" />
          <stop offset="100%" stopColor="#8B5E2B" />
        </radialGradient>
        <radialGradient id="bellyGrad" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#F5DEB3" />
          <stop offset="100%" stopColor="#DEB887" />
        </radialGradient>
        <radialGradient id="headGrad" cx="50%" cy="35%">
          <stop offset="0%" stopColor="#D4944A" />
          <stop offset="100%" stopColor="#A0682A" />
        </radialGradient>
      </defs>

      {/* === QUEUE (tail) === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ rotate: [0, 8, -8, 0] }}
        transition={{ duration: 0.5 }}
        onClick={() => onZoneClick("queue")}
      >
        <path
          d="M 370 280 Q 440 180 420 100 Q 400 40 350 60 Q 300 80 330 140 Q 360 200 340 260"
          fill="url(#bodyGrad)"
          stroke="#6B4226"
          strokeWidth={2}
        />
        {/* Tail stripes */}
        <path
          d="M 380 240 Q 420 180 410 120"
          fill="none"
          stroke="#A0682A"
          strokeWidth={6}
          opacity={0.4}
        />
        {activeZone === "queue" && (
          <circle cx="400" cy="90" r="18" fill="#EC4899" opacity={0.3} />
        )}
      </motion.g>

      {/* === BODY === */}
      <ellipse
        cx="250"
        cy="340"
        rx="105"
        ry="130"
        fill="url(#bodyGrad)"
        stroke="#6B4226"
        strokeWidth={2}
      />

      {/* === BELLY (ventre) === */}
      <motion.ellipse
        cx="250"
        cy="355"
        rx="70"
        ry="90"
        fill="url(#bellyGrad)"
        stroke="#A0682A"
        strokeWidth={1.5}
        className="cursor-pointer"
        whileHover={{ scale: 1.03 }}
        onClick={() => onZoneClick("ventre")}
        style={{
          filter: activeZone === "ventre" ? "url(#glow)" : "none",
        }}
      />

      {/* === LEFT ARM (main gauche) === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ rotate: -10, x: -5 }}
        onClick={() => onZoneClick("mainGauche")}
        style={{ transformOrigin: "170px 310px" }}
      >
        <path
          d="M 170 310 Q 100 340 80 380 Q 70 400 90 405 Q 110 400 120 385 L 150 350"
          fill="url(#bodyGrad)"
          stroke="#6B4226"
          strokeWidth={2}
        />
        {/* Paw */}
        <circle cx="88" cy="395" r="12" fill="#DEB887" stroke="#6B4226" strokeWidth={1.5} />
        {activeZone === "mainGauche" && (
          <circle cx="88" cy="395" r="16" fill="#A78BFA" opacity={0.4} />
        )}
      </motion.g>

      {/* === RIGHT ARM (main droite) === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ rotate: 10, x: 5 }}
        onClick={() => onZoneClick("mainDroite")}
        style={{ transformOrigin: "330px 310px" }}
      >
        <path
          d="M 330 310 Q 400 340 420 380 Q 430 400 410 405 Q 390 400 380 385 L 350 350"
          fill="url(#bodyGrad)"
          stroke="#6B4226"
          strokeWidth={2}
        />
        {/* Paw */}
        <circle cx="412" cy="395" r="12" fill="#DEB887" stroke="#6B4226" strokeWidth={1.5} />
        {activeZone === "mainDroite" && (
          <circle cx="412" cy="395" r="16" fill="#F97316" opacity={0.4} />
        )}
      </motion.g>

      {/* === FEET (pieds) === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ y: 3 }}
        onClick={() => onZoneClick("pieds")}
      >
        {/* Left foot */}
        <ellipse cx="210" cy="475" rx="30" ry="15" fill="#A0682A" stroke="#6B4226" strokeWidth={2} />
        <ellipse cx="195" cy="472" rx="8" ry="6" fill="#DEB887" />
        <ellipse cx="210" cy="470" rx="8" ry="6" fill="#DEB887" />
        <ellipse cx="225" cy="472" rx="8" ry="6" fill="#DEB887" />
        {/* Right foot */}
        <ellipse cx="290" cy="475" rx="30" ry="15" fill="#A0682A" stroke="#6B4226" strokeWidth={2} />
        <ellipse cx="275" cy="472" rx="8" ry="6" fill="#DEB887" />
        <ellipse cx="290" cy="470" rx="8" ry="6" fill="#DEB887" />
        <ellipse cx="305" cy="472" rx="8" ry="6" fill="#DEB887" />
        {/* Legs */}
        <rect x="200" y="440" width="25" height="35" rx="10" fill="url(#bodyGrad)" stroke="#6B4226" strokeWidth={1.5} />
        <rect x="278" y="440" width="25" height="35" rx="10" fill="url(#bodyGrad)" stroke="#6B4226" strokeWidth={1.5} />
        {activeZone === "pieds" && (
          <>
            <circle cx="210" cy="475" r="20" fill="#06B6D4" opacity={0.3} />
            <circle cx="290" cy="475" r="20" fill="#06B6D4" opacity={0.3} />
          </>
        )}
      </motion.g>

      {/* === HEAD === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ y: -5 }}
        onClick={() => onZoneClick("tete")}
      >
        {/* Head shape */}
        <ellipse
          cx="250"
          cy="190"
          rx="80"
          ry="75"
          fill="url(#headGrad)"
          stroke="#6B4226"
          strokeWidth={2}
          style={{
            filter: activeZone === "tete" ? "url(#glow)" : "none",
          }}
        />
        {/* Cheeks */}
        <ellipse cx="195" cy="210" rx="22" ry="18" fill="#E8B87A" opacity={0.6} />
        <ellipse cx="305" cy="210" rx="22" ry="18" fill="#E8B87A" opacity={0.6} />
        {/* Ears */}
        <ellipse cx="190" cy="140" rx="22" ry="30" fill="#C0813D" stroke="#6B4226" strokeWidth={2} />
        <ellipse cx="190" cy="140" rx="12" ry="18" fill="#F5DEB3" />
        <ellipse cx="310" cy="140" rx="22" ry="30" fill="#C0813D" stroke="#6B4226" strokeWidth={2} />
        <ellipse cx="310" cy="140" rx="12" ry="18" fill="#F5DEB3" />
        {/* Inner face fur */}
        <ellipse cx="250" cy="200" rx="50" ry="45" fill="#F5DEB3" opacity={0.5} />
      </motion.g>

      {/* === EYES + SUNGLASSES (yeux) === */}
      <motion.g
        className="cursor-pointer"
        whileHover={{ scale: 1.08 }}
        onClick={() => onZoneClick("yeux")}
        style={{ transformOrigin: "250px 190px" }}
      >
        {/* Sunglasses frame */}
        <rect x="195" y="172" width="48" height="36" rx="16" fill="#1a1a2e" stroke="#333" strokeWidth={2} />
        <rect x="257" y="172" width="48" height="36" rx="16" fill="#1a1a2e" stroke="#333" strokeWidth={2} />
        {/* Bridge */}
        <path d="M 243 190 Q 250 185 257 190" fill="none" stroke="#333" strokeWidth={2.5} />
        {/* Arms of sunglasses */}
        <line x1="195" y1="185" x2="172" y2="178" stroke="#333" strokeWidth={2.5} />
        <line x1="305" y1="185" x2="328" y2="178" stroke="#333" strokeWidth={2.5} />
        {/* Lens reflection */}
        <ellipse cx="216" cy="186" rx="6" ry="4" fill="#4ECDC4" opacity={0.3} transform="rotate(-15 216 186)" />
        <ellipse cx="278" cy="186" rx="6" ry="4" fill="#4ECDC4" opacity={0.3} transform="rotate(-15 278 186)" />
        {activeZone === "yeux" && (
          <rect x="190" y="168" width="120" height="44" rx="18" fill="#4ECDC4" opacity={0.2} />
        )}
      </motion.g>

      {/* Nose */}
      <ellipse cx="250" cy="218" rx="8" ry="6" fill="#5C3A1E" />

      {/* Mouth (big goofy smile) */}
      <path
        d="M 230 232 Q 250 250 270 232"
        fill="none"
        stroke="#5C3A1E"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Teeth */}
      <rect x="243" y="232" width="7" height="10" rx="2" fill="white" stroke="#5C3A1E" strokeWidth={1} />
      <rect x="251" y="232" width="7" height="10" rx="2" fill="white" stroke="#5C3A1E" strokeWidth={1} />

      {/* Beach hat */}
      <motion.g
        animate={{ rotate: [0, 2, -2, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        style={{ transformOrigin: "250px 130px" }}
      >
        <ellipse cx="250" cy="132" rx="95" ry="16" fill="#FFD93D" stroke="#E8A317" strokeWidth={2} />
        <path
          d="M 195 135 Q 195 80 250 75 Q 305 80 305 135"
          fill="#FFD93D"
          stroke="#E8A317"
          strokeWidth={2}
        />
        <rect x="195" y="120" width="110" height="14" rx="4" fill="#FF6B6B" />
        <circle cx="310" cy="110" r="12" fill="#FF6B6B" />
        <circle cx="305" cy="100" r="8" fill="#FF6B6B" />
      </motion.g>

      {/* Instruction text */}
      <motion.text
        x="250"
        y="540"
        textAnchor="middle"
        fontSize="16"
        fill="#6B4226"
        fontWeight="bold"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        👆 Clique sur moi pour découvrir des faits !
      </motion.text>
    </motion.svg>
  );
}
