
"use client";

import dynamic from "next/dynamic";

const ThreeScene = dynamic(
  () => import("@/components/three-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full items-center justify-center text-sm text-[#C77B35]">
        Loading 3D Globe...
      </div>
    ),
  }
);

export default function PortfolioClient() {
  return (
    <div className="relative mx-auto h-[480px] w-full sm:h-[560px] lg:h-[620px]">

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C77B35]/10 blur-[100px]" />

      {/* Interactive 3D Globe */}
      <div className="absolute inset-0 z-10 cursor-grab active:cursor-grabbing">
        <ThreeScene />
      </div>

      {/* Globe Information */}
      <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-20 flex justify-between text-[8px] tracking-[2px] text-[#D6C2A9] sm:text-[9px]">
        <span>01 / MY DIGITAL WORLD</span>
        <span>360° GLASS GLOBE</span>
      </div>

      {/* Interaction instruction */}
      <div className="pointer-events-none absolute bottom-[-22px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap text-[10px] text-[#A99A8A]">
        <span className="text-[#C77B35]">↻</span>
        DRAG TO ROTATE
      </div>

    </div>
  );
}
