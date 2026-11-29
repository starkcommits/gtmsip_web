import React from "react";
import ParticleSphereAnimation from "@/components/ui/orbiting-circles-02-utils/particalsphear";

interface OrbitIcon {
  src: string;
  alt: string;
  angle: number;
}

interface OrbitRing {
  size: string;
  duration: number;
  icons: OrbitIcon[];
}

const orbits: OrbitRing[] = [
  {
    // Inner Ring: Facebook, Gemini, Google Sheets (18s duration)
    size: "w-110 h-110 md:w-180 md:h-180",
    duration: 18,
    icons: [
      { src: "/icons/facebook.svg", alt: "Facebook", angle: -60 },
      { src: "/icons/gemini.svg", alt: "Gemini", angle: 0 },
      { src: "/icons/sheets.svg", alt: "Google Sheets", angle: 60 },
    ],
  },
  {
    // Middle Ring: WhatsApp, ChatGPT (24s duration)
    size: "w-150 h-150 md:w-220 md:h-220",
    duration: 24,
    icons: [
      { src: "/icons/whatsapp.svg", alt: "WhatsApp", angle: 0 },
      { src: "/icons/chatgpt.svg", alt: "ChatGPT", angle: -90 },
    ],
  },
  {
    // Outer Ring: Claude, Firecrawl, Instagram (30s duration)
    size: "w-180 h-180 md:w-265 md:h-265",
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
    <div className="relative w-full h-[32rem] md:h-[42rem] lg:h-[46rem] overflow-hidden flex justify-center items-center pointer-events-none select-none">
      <style>{`
        @keyframes orbit-cw {
          from { transform: rotate(var(--start-angle)); }
          to   { transform: rotate(calc(var(--start-angle) + 360deg)); }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(var(--start-angle)); }
          to   { transform: rotate(calc(var(--start-angle) - 360deg)); }
        }
        @keyframes counter-cw {
          from { transform: rotate(var(--counter-offset, 0deg)); }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) - 360deg)); }
        }
        @keyframes counter-ccw {
          from { transform: rotate(var(--counter-offset, 0deg)); }
          to   { transform: rotate(calc(var(--counter-offset, 0deg) + 360deg)); }
        }
      `}</style>

      {/* Center particle globe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 aspect-square pointer-events-none w-75 md:w-145 z-10 opacity-80 dark:opacity-90">
        <ParticleSphereAnimation />
      </div>

      {/* Orbiting rings */}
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
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-stone-200/50 dark:border-white/10 ${orbit.size}`}
          >
            {allIcons.map((iconData, iconIndex) => (
              <div
                key={iconIndex}
                className="absolute top-0 left-1/2 h-1/2 -ml-6 md:-ml-8 origin-bottom flex flex-col justify-start items-center"
                style={
                  {
                    "--start-angle": `${iconData.angle}deg`,
                    animation: `${orbitAnim} ${orbit.duration}s linear infinite`,
                  } as React.CSSProperties
                }
              >
                <div
                  className="p-2 sm:p-3 md:p-3.5 border border-stone-200/80 dark:border-white/15 rounded-full bg-white/90 dark:bg-[#121024]/90 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_25px_rgba(139,92,246,0.25)] -mt-6 md:-mt-8 relative z-10 transition-transform duration-300"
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
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 object-contain"
                    loading="lazy"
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
