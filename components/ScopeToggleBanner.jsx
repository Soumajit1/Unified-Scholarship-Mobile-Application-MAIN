"use client";
import React from "react";
import { motion } from "framer-motion";

export default function ScopeToggleBanner({
  scope,
  onScopeChange,
  centralCount,
  stateCount,
  title = "Unified Scholarship Portal",
  subtitle = "Guided discovery, pre-screening, and application assistant across Central (NSP) and West Bengal State schemes.",
}) {
  return (
    <div className="mb-8 space-y-5">
      <div className="flex flex-col items-center text-center space-y-3">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          {title}
        </h1>
        <p className="text-sm md:text-base text-gray-600 max-w-3xl mx-auto">
          {subtitle}
        </p>

        {/* Top Scope Switcher: Central vs State (West Bengal) */}
        <div className="p-1.5 rounded-2xl liquid-glass inline-flex items-center gap-1.5 shadow-lg mt-2">
          <button
            type="button"
            onClick={() => onScopeChange("central")}
            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors z-10 ${
              scope === "central" ? "text-white" : "text-gray-700 hover:text-orange-700"
            }`}
          >
            {scope === "central" && (
              <motion.span
                layoutId="topScopePill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 shadow-md -z-10"
              />
            )}
            <span>Central Level (India)</span>
            {typeof centralCount === "number" && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  scope === "central" ? "bg-white/25 text-white" : "bg-orange-100 text-orange-700"
                }`}
              >
                {centralCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onScopeChange("state")}
            className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors z-10 ${
              scope === "state" ? "text-white" : "text-gray-700 hover:text-orange-700"
            }`}
          >
            {scope === "state" && (
              <motion.span
                layoutId="topScopePill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 shadow-md -z-10"
              />
            )}
            <span>State (West Bengal)</span>
            {typeof stateCount === "number" && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                  scope === "state" ? "bg-white/25 text-white" : "bg-amber-100 text-amber-800"
                }`}
              >
                {stateCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Policy Notice */}
      <motion.div
        key={scope}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto px-4 py-3.5 rounded-2xl liquid-glass border border-orange-200/70 text-xs md:text-sm text-gray-700 text-center"
      >
        {scope === "central" ? (
          <p>
            <strong className="text-orange-800">NSP 2026–27 Guideline:</strong> Students may apply for{" "}
            <strong>one Merit-Based scheme</strong> plus <strong>multiple Welfare-Based schemes</strong>{" "}
            if eligible. Official portal:{" "}
            <span className="font-semibold text-gray-900">scholarships.gov.in</span>.
          </p>
        ) : (
          <p>
            <strong className="text-orange-800">West Bengal State Rules:</strong> Most WB schemes{" "}
            (SVMCM, Nabanna, Aikyashree) prohibit holding another scholarship for the same course. Official portals:{" "}
            <span className="font-semibold text-gray-900">svmcm.wbhed.gov.in</span>,{" "}
            <span className="font-semibold text-gray-900">oasis.gov.in</span>,{" "}
            <span className="font-semibold text-gray-900">cmrf.wb.gov.in</span>.
          </p>
        )}
      </motion.div>
    </div>
  );
}
