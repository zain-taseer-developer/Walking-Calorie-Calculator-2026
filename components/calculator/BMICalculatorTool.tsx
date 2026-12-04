"use client";

import React, { useMemo, useState } from "react";

export function BMICalculatorTool() {
  const [unit, setUnit] = useState<"imperial" | "metric">("imperial");
  const [age, setAge] = useState<number>(30);
  const [feet, setFeet] = useState<number>(5);
  const [inches, setInches] = useState<number>(7);
  const [cm, setCm] = useState<number>(170);
  const [weightLbs, setWeightLbs] = useState<number>(150);
  const [weightKg, setWeightKg] = useState<number>(68);
  const [bodyFat, setBodyFat] = useState<string>("22");
  const [isAsianStandard, setIsAsianStandard] = useState(false);

  // Convert values when changing measurement units.
  const changeUnit = (nextUnit: "imperial" | "metric") => {
    if (nextUnit === unit) return;

    if (nextUnit === "metric") {
      const totalInches = feet * 12 + inches;
      setCm(Math.round(totalInches * 2.54 * 10) / 10);
      setWeightKg(Math.round(weightLbs * 0.45359237 * 10) / 10);
    } else {
      const totalInches = cm / 2.54;
      setFeet(Math.floor(totalInches / 12));
      setInches(Math.round(totalInches % 12));
      setWeightLbs(Math.round(weightKg * 2.20462 * 10) / 10);
    }

    setUnit(nextUnit);
  };

  const heightM =
    unit === "imperial" ? (feet * 12 + inches) * 0.0254 : cm / 100;

  const finalWeightKg = unit === "imperial" ? weightLbs * 0.45359237 : weightKg;

  const validAge = Number.isFinite(age) && age >= 2 && age <= 120;
  const validHeight =
    Number.isFinite(heightM) && heightM >= 0.9 && heightM <= 2.4;
  const validWeight =
    Number.isFinite(finalWeightKg) &&
    finalWeightKg >= 20 &&
    finalWeightKg <= 250;

  const validInputs = validAge && validHeight && validWeight;

  const bmi = validInputs
    ? +(finalWeightKg / (heightM * heightM)).toFixed(1)
    : null;

  // Standard adult healthy-weight reference range.
  const minHealthyKg = validHeight ? 18.5 * heightM * heightM : null;
  const maxHealthyKg = validHeight ? 24.9 * heightM * heightM : null;

  const minHealthyLbs =
    minHealthyKg !== null ? Math.round(minHealthyKg * 2.20462) : null;
  const maxHealthyLbs =
    maxHealthyKg !== null ? Math.round(maxHealthyKg * 2.20462) : null;

  // Adult BMI interpretation.
  const isAdult = age >= 20;

  let category = "Enter valid measurements";
  let colorClass = "text-slate-300";
  let bgClass = "bg-slate-500";

  if (bmi !== null && isAdult) {
    if (bmi < 18.5) {
      category = "Underweight";
      colorClass = "text-amber-400";
      bgClass = "bg-amber-500";
    } else if (bmi < 25) {
      category = "Normal weight";
      colorClass = "text-emerald-400";
      bgClass = "bg-emerald-500";
    } else if (bmi < 30) {
      category = "Overweight";
      colorClass = "text-orange-400";
      bgClass = "bg-orange-500";
    } else if (bmi < 35) {
      category = "Obesity (Class 1)";
      colorClass = "text-rose-400";
      bgClass = "bg-rose-500";
    } else if (bmi < 40) {
      category = "Obesity (Class 2)";
      colorClass = "text-rose-400";
      bgClass = "bg-rose-600";
    } else {
      category = "Obesity (Class 3)";
      colorClass = "text-rose-400";
      bgClass = "bg-rose-700";
    }
  }

  // FFMI calculation from estimated fat-free mass.
  const bfNum = Number(bodyFat);
  const validBodyFat =
    bodyFat.trim() !== "" &&
    Number.isFinite(bfNum) &&
    bfNum >= 4 &&
    bfNum <= 60;

  const ffmiResult = useMemo(() => {
    if (!validInputs || !validBodyFat || !isAdult) {
      return { ffmi: null, normalized: null };
    }

    const fatFreeMass = finalWeightKg * (1 - bfNum / 100);
    const ffmi = fatFreeMass / (heightM * heightM);

    // Height-adjusted FFMI formula described by Kouri et al. (1995).
    const normalized = ffmi + 6.1 * (1.8 - heightM);

    return {
      ffmi: +ffmi.toFixed(1),
      normalized: +normalized.toFixed(1),
    };
  }, [validInputs, validBodyFat, isAdult, finalWeightKg, bfNum, heightM]);

  const formatHealthyRange = () => {
    if (minHealthyKg === null || maxHealthyKg === null) return "—";

    return unit === "imperial"
      ? `${minHealthyLbs}–${maxHealthyLbs} lbs`
      : `${minHealthyKg.toFixed(1)}–${maxHealthyKg.toFixed(1)} kg`;
  };

  const asianInterpretation =
    bmi === null
      ? ""
      : bmi < 18.5
        ? "Below the standard adult BMI reference range."
        : bmi < 23
          ? "Below the WHO Asian public-health action point of 23."
          : bmi < 27.5
            ? "At or above the WHO Asian public-health action point of 23."
            : "At or above the WHO Asian public-health action point of 27.5.";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
      {/* Calculator header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Body Mass Index & FFMI Calculator
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Calculate adult BMI, reference weight range, and fat-free mass
            index.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAsianStandard(!isAsianStandard)}
            aria-pressed={isAsianStandard}
            className={`rounded-lg border px-3 py-2 text-xs font-medium ${
              isAsianStandard
                ? "border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-300"
                : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-400"
            }`}
          >
            {isAsianStandard
              ? "Asian action points: On"
              : "Asian action points: Off"}
          </button>

          <div className="flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 text-xs font-semibold dark:border-slate-800 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => changeUnit("imperial")}
              aria-pressed={unit === "imperial"}
              className={`rounded-md px-3 py-2 ${
                unit === "imperial"
                  ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-400"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Imperial
            </button>
            <button
              type="button"
              onClick={() => changeUnit("metric")}
              aria-pressed={unit === "metric"}
              className={`rounded-md px-3 py-2 ${
                unit === "metric"
                  ? "bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-400"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              Metric
            </button>
          </div>
        </div>
      </div>

      {/* Input fields */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Age */}
        <div>
          <label
            htmlFor="bmi-age"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
          >
            Age
          </label>
          <div className="mt-2 flex items-center gap-2">
            <input
              id="bmi-age"
              aria-label="Age in years"
              type="number"
              min="2"
              max="120"
              step="1"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <span className="text-xs text-slate-600 dark:text-slate-400">
              years
            </span>
          </div>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
            Adult BMI interpretation starts at age 20.
          </p>
        </div>

        {/* Height */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Height
          </label>

          {unit === "imperial" ? (
            <div className="mt-2 flex gap-2">
              <div className="flex-1">
                <input
                  aria-label="Height in feet"
                  type="number"
                  min="3"
                  max="7"
                  step="1"
                  value={feet}
                  onChange={(e) => setFeet(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  feet
                </span>
              </div>
              <div className="flex-1">
                <input
                  aria-label="Additional height in inches"
                  type="number"
                  min="0"
                  max="11"
                  step="1"
                  value={inches}
                  onChange={(e) => setInches(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  inches
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-2">
              <input
                aria-label="Height in centimeters"
                type="number"
                min="90"
                max="240"
                step="0.1"
                value={cm}
                onChange={(e) => setCm(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                centimeters
              </span>
            </div>
          )}
        </div>

        {/* Weight */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Weight
          </label>

          {unit === "imperial" ? (
            <div className="mt-2">
              <input
                aria-label="Body weight in pounds"
                type="number"
                min="40"
                max="550"
                step="0.1"
                value={weightLbs}
                onChange={(e) => setWeightLbs(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                lbs ({finalWeightKg.toFixed(1)} kg)
              </span>
            </div>
          ) : (
            <div className="mt-2">
              <input
                aria-label="Body weight in kilograms"
                type="number"
                min="20"
                max="250"
                step="0.1"
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
              <span className="text-[10px] text-slate-500 dark:text-slate-400">
                kg ({(weightKg * 2.20462).toFixed(1)} lbs)
              </span>
            </div>
          )}
        </div>

        {/* Body fat */}
        <div>
          <label
            htmlFor="bmi-body-fat"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400"
          >
            Body Fat % (Optional)
          </label>
          <div className="mt-2 flex items-center">
            <input
              id="bmi-body-fat"
              aria-label="Body fat percentage"
              type="number"
              step="0.1"
              min="4"
              max="60"
              value={bodyFat}
              onChange={(e) => setBodyFat(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-lg font-bold text-slate-900 outline-none focus:border-emerald-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              placeholder="e.g. 20"
            />
            <span className="ml-2 text-sm font-bold text-slate-600 dark:text-slate-400">
              %
            </span>
          </div>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
            Enter a body-fat estimate to calculate FFMI.
          </p>
        </div>
      </div>

      {/* Validation messages */}
      {!validInputs && (
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
          Please enter valid age, height, and weight values within the stated
          input ranges.
        </div>
      )}

      {validInputs && !isAdult && (
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
          This calculator uses adult BMI categories, which are intended for
          people aged 20 and older. For ages 2–19, BMI should be interpreted
          using age- and sex-specific growth percentiles.
        </div>
      )}

      {validInputs && isAdult && bodyFat.trim() !== "" && !validBodyFat && (
        <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
          Enter a body-fat percentage between 4% and 60% to calculate FFMI.
        </div>
      )}

      {/* Results */}
      <div className="mt-8 rounded-xl bg-slate-900 p-6 text-white dark:bg-slate-950">
        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Body Mass Index (BMI)
            </span>
            <div className="mt-2 text-5xl font-black text-emerald-400">
              {bmi !== null ? bmi.toFixed(1) : "—"}
            </div>
            <div className={`mt-1 text-sm font-bold ${colorClass}`}>
              {!validInputs
                ? "Check your measurements"
                : !isAdult
                  ? "Adult categories not applicable"
                  : category}
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Standard Healthy-Weight Reference
            </span>
            <div className="mt-2 text-lg font-bold text-slate-100">
              {formatHealthyRange()}
            </div>
            <p className="mt-1 text-xs text-slate-300">
              Based on the adult BMI range of 18.5–24.9. This is a screening
              reference, not an individualized target.
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Fat-Free Mass Index (FFMI)
            </span>
            <div className="mt-2 text-lg font-bold text-teal-300">
              {ffmiResult.ffmi !== null ? ffmiResult.ffmi.toFixed(1) : "—"}
            </div>
            <p className="mt-1 text-xs text-slate-300">
              {ffmiResult.normalized !== null
                ? `Height-normalized FFMI: ${ffmiResult.normalized.toFixed(1)}`
                : "Enter a valid body-fat percentage to estimate FFMI."}
            </p>
          </div>
        </div>

        {/* Asian public-health action points */}
        {isAsianStandard && bmi !== null && isAdult && (
          <div className="mt-5 rounded-lg border border-teal-800 bg-teal-950/60 p-4">
            <p className="text-sm font-semibold text-teal-300">
              WHO Asian BMI action points
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-200">
              {asianInterpretation} The values 23 and 27.5 are public-health
              action points used to identify increased risk in some Asian
              populations. They are not separate universal BMI diagnoses.
            </p>
          </div>
        )}

        {/* Standard BMI gauge */}
        {bmi !== null && isAdult && (
          <div className="mt-6">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full ${bgClass} transition-all duration-300`}
                style={{
                  width: `${Math.min(Math.max((bmi / 40) * 100, 2), 100)}%`,
                }}
              />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-slate-300 sm:grid-cols-4">
              <span>Below 18.5: Underweight</span>
              <span>18.5–24.9: Normal</span>
              <span>25–29.9: Overweight</span>
              <span>30 or above: Obesity</span>
            </div>
            <p className="mt-3 text-[10px] text-slate-400">
              The gauge shows standard adult BMI categories. The Asian action
              points provide additional context and do not change this scale.
            </p>
          </div>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        BMI is a screening measure based on height and weight. It does not
        directly measure body fat or distinguish fat from muscle. FFMI is an
        estimate based on the body-fat percentage entered and should not be
        treated as a medical diagnosis.
      </p>
    </div>
  );
}
