import React from "react";

export function ConferenceCrest({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ICRAIE 2020 Official Conference Seal"
    >
      <circle cx="32" cy="32" r="30" fill="#071426" stroke="#D4A853" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="25" stroke="#B81D48" strokeWidth="1.2" strokeDasharray="3 2" />
      <path d="M32 12 L46 46 L32 38 L18 46 Z" stroke="#FFFFFF" strokeWidth="1.6" fill="none" strokeLinejoin="round" />
      <circle cx="32" cy="27" r="5" fill="#B81D48" stroke="#D4A853" strokeWidth="1.5" />
      <line x1="32" y1="9" x2="32" y2="15" stroke="#D4A853" strokeWidth="1.5" />
      <line x1="13" y1="32" x2="19" y2="32" stroke="#D4A853" strokeWidth="1.5" />
      <line x1="45" y1="32" x2="51" y2="32" stroke="#D4A853" strokeWidth="1.5" />
      <path d="M15 42 C18 50, 25 54, 32 54 C39 54, 46 50, 49 42" stroke="#D4A853" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

interface SpeakerPlateProps {
  initials: string;
  institutionCode: string;
  accentTone: "navy" | "crimson" | "slate" | "ochre";
  disciplinePattern: "kinematics" | "control" | "perception" | "ethics";
}

export function SpeakerMonographPlate({
  initials,
  institutionCode,
  accentTone,
  disciplinePattern,
}: SpeakerPlateProps) {
  const palette = {
    navy: { bg: "#0D213F", block: "#13315C", ring: "#6395D9", gold: "#E5C07B" },
    crimson: { bg: "#2E0916", block: "#4C1024", ring: "#E05A7F", gold: "#E5C07B" },
    slate: { bg: "#0B242E", block: "#123A4A", ring: "#58B5D1", gold: "#E5C07B" },
    ochre: { bg: "#21190D", block: "#382A14", ring: "#D4A853", gold: "#F3D999" },
  }[accentTone];

  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden border-b-2 border-[#D4A853]/40"
      style={{ backgroundColor: palette.bg }}
    >
      <svg
        viewBox="0 0 360 270"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${initials}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.75" />
          </pattern>
        </defs>

        <rect width="360" height="270" fill={palette.bg} />
        <polygon points="180,0 360,0 360,270 120,270" fill={palette.block} />
        <rect width="360" height="270" fill={`url(#grid-${initials})`} />

        {disciplinePattern === "kinematics" && (
          <g stroke={palette.ring} strokeOpacity="0.8" strokeWidth="1.5">
            <circle cx="275" cy="75" r="95" />
            <circle cx="275" cy="75" r="62" strokeDasharray="4 4" />
            <line x1="150" y1="220" x2="275" y2="75" />
            <circle cx="275" cy="75" r="6" fill={palette.gold} />
          </g>
        )}
        {disciplinePattern === "control" && (
          <g stroke={palette.ring} strokeOpacity="0.8" strokeWidth="1.5">
            <path d="M15 195 Q 95 55, 180 140 T 345 90" />
            <path d="M15 220 Q 110 95, 195 160 T 345 115" strokeDasharray="3 3" />
            <line x1="15" y1="145" x2="345" y2="145" strokeOpacity="0.35" />
          </g>
        )}
        {disciplinePattern === "perception" && (
          <g stroke={palette.ring} strokeOpacity="0.8" strokeWidth="1.5">
            <polygon points="180,32 308,135 180,238 52,135" />
            <polygon points="180,62 268,135 180,208 92,135" strokeDasharray="4 3" />
            <circle cx="180" cy="135" r="30" />
          </g>
        )}
        {disciplinePattern === "ethics" && (
          <g stroke={palette.ring} strokeOpacity="0.8" strokeWidth="1.5">
            <circle cx="140" cy="135" r="70" />
            <circle cx="220" cy="135" r="70" />
            <line x1="180" y1="35" x2="180" y2="235" strokeDasharray="3 3" />
          </g>
        )}

        {/* Central Flat Medallion */}
        <circle cx="180" cy="132" r="50" fill="#071426" stroke={palette.gold} strokeWidth="2" />
        <circle cx="180" cy="132" r="43" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="0.75" />
        <text
          x="180"
          y="142"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Georgia, serif"
          fontSize="28"
          fontWeight="600"
          letterSpacing="2"
        >
          {initials}
        </text>

        {/* Institution Stamp */}
        <rect x="18" y="18" width="102" height="24" rx="2" fill="#071426" stroke={palette.gold} strokeWidth="1" />
        <text
          x="69"
          y="34"
          textAnchor="middle"
          fill={palette.gold}
          fontFamily="monospace"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="1.5"
        >
          {institutionCode}
        </text>
      </svg>
    </div>
  );
}
