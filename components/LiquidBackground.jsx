"use client";
import React from "react";

export default function LiquidBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {/* Top-left warm saffron/orange liquid orb */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-br from-orange-300/40 via-amber-200/30 to-rose-200/30 blur-3xl animate-liquid-1" />
      {/* Center-right crimson/rose liquid orb */}
      <div className="absolute top-1/3 -right-24 w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-rose-300/35 via-orange-200/30 to-amber-100/40 blur-3xl animate-liquid-2" />
      {/* Bottom-left soft emerald/teal glass accent */}
      <div className="absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-gradient-to-tr from-amber-200/35 via-orange-100/40 to-cyan-100/30 blur-3xl animate-liquid-3" />
    </div>
  );
}
