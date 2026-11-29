"use client";

import React from "react";
import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";

const orbits = [
  {
    // Inner Ring: Facebook, Gemini, Google Sheets (18s duration)
    size: "w-[440px] h-[440px] md:w-[720px] md:h-[720px]",
    duration: 18,
    icons: [
      { src: "/icons/facebook.svg", alt: "Facebook", angle: -60 },
      { src: "/icons/gemini.svg", alt: "gemini", angle: 0 },
      { src: "/icons/sheets.svg", alt: "Google Sheets", angle: 60 },
    ],
  },
  {
    // Middle Ring: WhatsApp, ChatGPT (24s duration)
    size: "w-[600px] h-[600px] md:w-[880px] md:h-[880px]",
    duration: 24,
    icons: [
      { src: "/icons/whatsapp.svg", alt: "WhatsApp", angle: 0 },
      { src: "/icons/chatgpt.svg", alt: "ChatGPT", angle: -90 },
    ],
  },
  {
    // Outer Ring: Claude, Firecrawl, Instagram (30s duration)
    size: "w-[720px] h-[720px] md:w-[1060px] md:h-[1060px]",
    duration: 30,
    icons: [
      { src: "/icons/claude.svg", alt: "Claude", angle: -60 },
      { src: "/icons/firecrawl.svg", alt: "Firecrawl", angle: 0 },
      { src: "/icons/instagram.svg", alt: "Instagram", angle: 60 },
    ],
  },
];

export default function OrbitingCirclesGlobe() {
  return (
    <div className="relative w-full h-[400px] sm:h-[480px] md:h-[620px] overflow-hidden flex justify-center pointer-events-none select-none">
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)) }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(var(--start-angle)) }
          to   { transform: rotate(calc(var(--start-angle) - 360deg)) }
        }
        @keyframes counter-cw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)) }
        }
        @keyframes counter-ccw {
          from { transform: rotate(var(--counter-offset, 0deg)) }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)) }
        }
      `}</style>

      {/* Center particle globe — half submerged at bottom horizon */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 aspect-square pointer-events-none w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[580px] md:h-[580px] z-10">
        <ParticleSphereAnimation />
      </div>

      {/* Orbiting rings — concentric arches rising over the globe */}
      {orbits.map((orbit, index) => {
        const isCW = index % 2 === 0;
        const orbitAnim = isCW ? "orbit-cw" : "orbit-ccw";
        const counterAnim = isCW ? "counter-cw" : "counter-ccw";

        const allIcons = [
          ...orbit.icons,
          ...orbit.icons.map((ic) => ({
            ...ic,
            angle: ic.angle + 180,
            alt: `${ic.alt}-mirror`,
          })),
        ];

        return (
          <div
            key={index}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-stone-200/50 dark:border-white/15 ${orbit.size}`}
          >
            {allIcons.map((iconData, iconIndex) => (
              <div
                key={iconIndex}
                className="absolute top-0 left-1/2 h-1/2 w-12 md:w-14 -ml-6 md:-ml-7 origin-bottom flex flex-col justify-start items-center"
                style={
                  {
                    "--start-angle": `${iconData.angle}deg`,
                    animation: `${orbitAnim} ${orbit.duration}s linear infinite`,
                  } as React.CSSProperties
                }
              >
                <div
                  className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center shrink-0 border border-stone-200/80 dark:border-white/20 rounded-full bg-white dark:bg-[#0c0a1a] shadow-[0_4px_25px_rgba(0,0,0,0.4)] -mt-6 md:-mt-7 relative z-10"
                  style={
                    {
                      "--counter-offset": `${-iconData.angle}deg`,
                      animation: `${counterAnim} ${orbit.duration}s linear infinite`,
                    } as React.CSSProperties
                  }
                >
                  <img
                    src={iconData.src}
                    alt={iconData.alt}
                    width={32}
                    height={32}
                    className="w-6 h-6 md:w-7 md:h-7 shrink-0 object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
