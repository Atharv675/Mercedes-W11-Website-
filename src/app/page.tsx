"use client";

import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import W11ScrollCanvas from "@/components/W11ScrollCanvas";
import W11Experience from "@/components/W11Experience";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setProgress(latest);
  });

  return (
    <>
      <main ref={containerRef} className="relative h-[600vh] bg-mercedes-black">
        <Navbar />

        {/* Sticky Viewport */}
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center">

          {/* Canvas Layer - Z-0 */}
          <div className="absolute inset-0 z-0">
            <W11ScrollCanvas progress={progress} />
          </div>

          {/* HUD Experience Layer - Z-10 */}
          <W11Experience progress={progress} />

          {/* Global Grain/Noise Overlay (Optional cinematic feel) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-20 mix-blend-overlay"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
          />

        </div>

      </main>

      <footer className="relative z-30 bg-mercedes-black border-t border-white/10 py-24 px-8 md:px-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <h2 className="font-[family-name:var(--font-orbitron)] text-3xl mb-4 text-white">TECHNICAL SPECIFICATIONS</h2>
            <div className="grid grid-cols-2 gap-x-12 gap-y-4 font-[family-name:var(--font-rajdhani)] text-gray-400">
              <div>Chassis</div><div className="text-white">Carbon Fibre Monocoque</div>
              <div>Power Unit</div><div className="text-white">Mercedes-AMG F1 M11 EQ Performance</div>
              <div>Displacement</div><div className="text-white">1.6L V6 Turbo</div>
              <div>Max RPM</div><div className="text-white">15,000</div>
            </div>
          </div>
          <div className="text-right">
            <div className="font-[family-name:var(--font-orbitron)] text-mercedes-teal text-xl mb-2">MERCEDES-AMG PETRONAS</div>
            <p className="text-gray-500 font-[family-name:var(--font-rajdhani)]">© 2026 Formula One World Championship</p>
          </div>
        </div>
      </footer>
    </>
  );
}
