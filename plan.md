# Plan: Hero Section Modernization — Approach 1 (Approved)

## 1. Objective & Decision
Refactor the Hero section on branch `feature/hero-globe-layout` using **Approach 1: The "Horizon Framing" Layout**:
1. **Remove Logo Symbol from Hero Body**: Eliminate the redundant square GTMSip symbol box above the eyebrow, relying on the prominent navbar logo and reclaiming ~90–100px of valuable vertical viewport space.
2. **Top Half (Clean Messaging & High-Conversion Action Deck)**:
   - Eyebrow pill: `AI FOR SALES & SOCIAL · FIRECRAWL · CLAUDE MCP` with glowing Zap icon.
   - Animated Headline: `Find leads with AI. Close deals in one workspace.` (large, impactful, confident typography).
   - Crisp 2-line Subcopy description.
   - High-visibility CTA cluster:
     - `Join the waitlist →` (primary glow button with magnetic hover & shimmer)
     - `See how it works` (secondary glass button)
   - Special Offer & Spots Tracker Badge (`Special Offer: First 100 users get 50% lifetime discount (1/100 spots)`).
3. **Bottom Half (Unobstructed 3D Half-Globe Stage)**:
   - From below the CTA buttons to the bottom edge, the 3D particle sphere and concentric orbiting rings rise cleanly as a planetary horizon.
   - The globe remains **100% unobstructed, crisp, and cinematic** without text or button clutter over the particles.
   - Concentric orbital rings with tool logos (Facebook, Gemini, Sheets, WhatsApp, ChatGPT, Claude, Firecrawl, Instagram) rotate around the dome, pointing visual attention upward into the CTA buttons.

---

## 2. Layout Architecture & Wireframe

```
┌────────────────────────────────────────────────────────────┐
│ [Navbar: GTMSip Logo | Navigation Links | Join Waitlist]  │
├────────────────────────────────────────────────────────────┤
│                                                            │
│               [⚡ AI FOR SALES & SOCIAL...]                 │
│                                                            │
│                  Find leads with AI.                       │
│             Close deals in one workspace.                  │
│                                                            │
│     GTMSip is the AI-driven sales and social platform.     │
│     Firecrawl scrapes lead lists, Google plugins sync...   │
│                                                            │
│        [Join the waitlist →]     [See how it works]        │
│                                                            │
│       • Special Offer: First 100 users get 50% discount    │
│                                                            │
├────────────────────────────────────────────────────────────┤
│             UNOBSTRUCTED 3D HALF-GLOBE STAGE               │
│                                                            │
│                    ╭───────────────╮                       │
│            ◯       │   ORBIT RINGS │       ◯               │
│                    │   SWEEP UP    │                       │
│        ◯           ╰───────────────╯           ◯           │
│                                                            │
│      ╭───────────────────────────────────────────╮         │
│      │         3D PARTICLE SPHERE DOME           │         │
│──────┴───────────────────────────────────────────┴─────────│
└────────────────────────────────────────────────────────────┘
```

---

## 3. Technical Implementation Details

### A. `src/sections/Hero.tsx` Layout Restructuring
- Remove logo symbol markup (`lines 172-195`).
- Container `#hero`:
  ```tsx
  className="relative flex flex-col justify-between items-center min-h-[calc(100svh-4rem)] overflow-hidden border-b border-white/10 bg-transparent pt-6 sm:pt-8 md:pt-10 pb-0"
  ```
- Upper content stack (`max-w-4xl text-center px-4 z-10`):
  - Eyebrow
  - Animated title with balanced line-height
  - Subcopy
  - CTA button row
  - Special offer pill
- Globe stage anchored at bottom:
  ```tsx
  <div aria-hidden="true" className="pointer-events-none relative w-full overflow-hidden flex justify-center items-end mt-4 sm:mt-6">
    <OrbitingCirclesGlobe />
  </div>
  ```

### B. `src/components/ui/orbiting-circles-02.tsx` Calibration
- Set container height responsively: `h-[260px] sm:h-[320px] md:h-[400px] lg:h-[480px]` with `overflow-hidden`.
- Ensure center particle sphere and orbiting rings are anchored at `bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2` so exactly 50% of the sphere (the top hemisphere dome) rises into the viewport.
- Maintain the 3 orbital rings with exact brand icons:
  - Inner (18s): Facebook, Gemini, Google Sheets
  - Middle (24s): WhatsApp, ChatGPT
  - Outer (30s): Claude, Firecrawl, Instagram

### C. GSAP Scroll Physics
- Non-pinning smooth scrub (`start: "top top"`, `end: "bottom top"`, `scrub: 0.6`):
  - Smoothly fades and subtly offsets the hero as the user scrolls into `FeaturePillars` without any layout jumps.

---

## 4. Multi-Viewport Testing Matrix
- **Desktop**: 1440 × 900
- **Laptop**: 1280 × 800
- **Mobile**: 390 × 844
- Run `npm run build` to verify clean build and static pre-rendering.
