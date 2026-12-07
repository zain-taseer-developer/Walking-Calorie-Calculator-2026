"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CalculationResult, CalculatorInputs, UnitSystem } from "@/lib/types";
import { Check, Copy, Info, Printer, RotateCcw, Share2, TrendingDown } from "lucide-react";

interface WeightLossProjectionProps {
  result: CalculationResult;
  inputs: CalculatorInputs;
  unitSystem: UnitSystem;
  onReset: () => void;
}

export function WeightLossProjection({ result, inputs, unitSystem, onReset }: WeightLossProjectionProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const isImperial = unitSystem === "imperial";
  const { projections } = result;

  const days3 = isImperial ? `${projections.days3PerWeekLbs} lbs` : `${projections.days3PerWeekKg} kg`;
  const days5 = isImperial ? `${projections.days5PerWeekLbs} lbs` : `${projections.days5PerWeekKg} kg`;
  const days7 = isImperial ? `${projections.days7PerWeekLbs} lbs` : `${projections.days7PerWeekKg} kg`;

  const handleCopy = () => {
    const text = `Walking Calorie Burn: ${result.caloriesToDisplay} kcal (${
      inputs.showNetCalories ? "Net" : "Gross"
    }) in ${result.durationTotalMinutes} min over ${
      unitSystem === "imperial"
        ? `${result.distanceMiles} miles`
        : `${result.distanceKm} km`
    } (~${result.steps.toLocaleString()} steps) via WalkingCalorieCalc.com`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    params.set("mode", inputs.mode);
    params.set("units", inputs.unitSystem);
    if (inputs.unitSystem === "imperial") {
      params.set("weight", inputs.weightLbs.toString());
      params.set("speed", inputs.speedMph.toString());
    } else {
      params.set("weight", inputs.weightKg.toString());
      params.set("speed", inputs.speedKmh.toString());
    }
    params.set("mins", result.durationTotalMinutes.toString());
    if (inputs.inclinePercent > 0) params.set("incline", inputs.inclinePercent.toString());
    if (inputs.showNetCalories) params.set("net", "1");

    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <>
    <div className="w-full bg-gradient-to-br from-brand-50/70 to-emerald-50/40 dark:from-slate-900/80 dark:to-brand-950/30 rounded-xl p-4 sm:p-5 border border-brand-200/60 dark:border-brand-900/40">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-lg bg-brand-700 text-white shadow-xs">
          <TrendingDown className="w-4 h-4" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Estimated Monthly Weight-Loss Projections
        </h3>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
        Assuming your current dietary intake remains at maintenance calories:
      </p>

      <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
        <div className="bg-white/80 dark:bg-slate-800/80 p-2.5 rounded-xl border border-brand-100 dark:border-slate-700/60 shadow-xs">
          <span className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
            3 Days / Week
          </span>
          <span className="block text-base sm:text-lg font-bold text-brand-700 dark:text-brand-300 font-mono mt-0.5">
            ~{days3}
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400">per month</span>
        </div>

        <div className="bg-white/90 dark:bg-slate-800/90 p-2.5 rounded-xl border-2 border-brand-500 dark:border-brand-500/70 shadow-sm relative">
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-1.5 py-0.2 bg-brand-700 text-[9px] text-white font-semibold rounded-full uppercase tracking-wider">
            Popular
          </span>
          <span className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
            5 Days / Week
          </span>
          <span className="block text-base sm:text-lg font-bold text-brand-700 dark:text-brand-400 font-mono mt-0.5">
            ~{days5}
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400">per month</span>
        </div>

        <div className="bg-white/80 dark:bg-slate-800/80 p-2.5 rounded-xl border border-brand-100 dark:border-slate-700/60 shadow-xs">
          <span className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Every Day (7x)
          </span>
          <span className="block text-base sm:text-lg font-bold text-brand-700 dark:text-brand-300 font-mono mt-0.5">
            ~{days7}
          </span>
          <span className="text-[10px] text-slate-600 dark:text-slate-400">per month</span>
        </div>
      </div>

      <div className="flex items-start gap-1.5 mt-3 text-[11px] text-slate-600 dark:text-slate-400 leading-tight">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-brand-700 dark:text-brand-400" />
        <span>
          Based on net (active) calories and the ~3,500 kcal per lb (~7,700 kcal per kg) rule of thumb. Individual metabolic adaptation, appetite compensation, and water retention will vary.
        </span>
      </div>
    </div>

    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-2 text-xs dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-brand-700" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied!" : "Copy Result"}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            {shared ? <Check className="w-3.5 h-3.5 text-brand-700" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{shared ? "Link Copied!" : "Share Link"}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

    <div className="mt-2 text-center text-[11px] text-slate-600 dark:text-slate-400">
        Walking MET estimates use the 2024 Adult Compendium.{" "}
        <Link href="/medical-disclaimer" className="underline hover:text-brand-700">
          Medical Disclaimer
        </Link>
      </div>
    </>
  );
}
