import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/site.config";
import { constructMetadata, generateWebApplicationSchema } from "@/lib/seo";
import { calculateWalkingCalories } from "@/lib/calc";
import { CalculatorInputs } from "@/lib/types";
import { WalkingCalculator } from "@/components/calculator/WalkingCalculator";
import { TableOfContents, TocItem } from "@/components/content/TableOfContents";
import { KeyTakeaways } from "@/components/content/KeyTakeaways";
import { Callout } from "@/components/content/Callout";
import { DataTable } from "@/components/content/DataTable";
import { FAQSection, FAQItem } from "@/components/content/FAQSection";
import { AuthorBox } from "@/components/content/AuthorBox";
import { RelatedTools } from "@/components/content/RelatedTools";
import { AdSlot } from "@/components/ads/AdSlot";
import { BlogCard } from "@/components/blog/BlogCard";
import { getAllPosts } from "@/lib/blog";
import {
  Flame,
  CheckCircle2,
  TrendingUp,
  Activity,
  Footprints,
  BookOpen,
  Scale,
  Sparkles,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = constructMetadata({
  title: "Walking Calorie Calculator: Instant Calories, Steps & Pace",
  description:
    "Calculate calories burned walking with our Free walking calorie calculator. Track steps, distance, pace, speed, and incline using 2024 Adult Compendium MET data.",
  canonicalPath: "/",
  keywords: ["walking calorie calculator"],
});

export default function HomePage() {
  const tocItems: TocItem[] = [
    { id: "calculator", label: "Interactive Walking Calorie Calculator" },
    {
      id: "how-it-works",
      label: "How the Walking Calorie Calculator Works (The Science & Math)",
    },
    {
      id: "key-factors",
      label: "Factors That Influence Calories Burned While Walking",
    },
    {
      id: "gross-vs-net",
      label: "Gross vs. Net Calories: Why the Difference Matters",
    },
    {
      id: "walking-for-weight-loss",
      label: "Walking for Weight Loss: Realistic Caloric Deficits",
    },
    {
      id: "accuracy",
      label: "Accuracy of Our Walking Calorie Estimates",
    },
    { id: "latest-guides", label: "Latest Walking & Fitness Guides" },
    { id: "faq", label: "Frequently Asked Questions" },
    { id: "references", label: "Sources, Methodology & Disclaimer" },
  ];

  const latestPosts = getAllPosts().slice(0, 4);

  // Precompute 30 min and 60 min walking charts using pure lib/calc
  const weightsLb = [120, 140, 160, 180, 200, 220, 250];
  const speedsMph = [2.0, 2.5, 3.0, 3.5, 4.0, 4.5];

  const chart30MinRows = weightsLb.map((wt) => {
    const row: (string | number)[] = [
      `${wt} lbs (${Math.round(wt * 0.4536)} kg)`,
    ];
    speedsMph.forEach((spd) => {
      const res = calculateWalkingCalories({
        unitSystem: "imperial",
        mode: "time-speed",
        weightLbs: wt,
        weightKg: wt * 0.45359237,
        heightFt: 5,
        heightIn: 9,
        heightCm: 175,
        durationHours: 0,
        durationMinutes: 30,
        speedMph: spd,
        speedKmh: spd * 1.609344,
        distanceMiles: (spd * 30) / 60,
        distanceKm: ((spd * 30) / 60) * 1.609344,
        steps: Math.round(((spd * 30) / 60) * 2100),
        inclinePercent: 0,
        terrain: "pavement",
        backpackWeightLbs: 0,
        backpackWeightKg: 0,
        showNetCalories: false,
      });
      row.push(res.grossCalories);
    });
    return row;
  });

  const chart60MinRows = weightsLb.map((wt) => {
    const row: (string | number)[] = [
      `${wt} lbs (${Math.round(wt * 0.4536)} kg)`,
    ];
    speedsMph.forEach((spd) => {
      const res = calculateWalkingCalories({
        unitSystem: "imperial",
        mode: "time-speed",
        weightLbs: wt,
        weightKg: wt * 0.45359237,
        heightFt: 5,
        heightIn: 9,
        heightCm: 175,
        durationHours: 1,
        durationMinutes: 0,
        speedMph: spd,
        speedKmh: spd * 1.609344,
        distanceMiles: spd,
        distanceKm: spd * 1.609344,
        steps: Math.round(spd * 2100),
        inclinePercent: 0,
        terrain: "pavement",
        backpackWeightLbs: 0,
        backpackWeightKg: 0,
        showNetCalories: false,
      });
      row.push(res.grossCalories);
    });
    return row;
  });

  // Precompute Step Calorie Table
  const stepCounts = [1000, 5000, 7500, 10000, 15000, 20000];
  const stepChartRows = stepCounts.map((steps) => {
    const row: (string | number)[] = [`${steps.toLocaleString()} steps`];
    weightsLb.forEach((wt) => {
      const res = calculateWalkingCalories({
        unitSystem: "imperial",
        mode: "steps",
        weightLbs: wt,
        weightKg: wt * 0.45359237,
        heightFt: 5,
        heightIn: 9,
        heightCm: 175,
        durationHours: 0,
        durationMinutes: 0,
        speedMph: 3.5,
        speedKmh: 5.63,
        distanceMiles: 0,
        distanceKm: 0,
        steps,
        inclinePercent: 0,
        terrain: "pavement",
        backpackWeightLbs: 0,
        backpackWeightKg: 0,
        showNetCalories: false,
      });
      row.push(res.grossCalories);
    });
    return row;
  });

  const faqs: FAQItem[] = [
    {
      question: "Can you realistically lose weight by walking?",
      answer:
        "Yes, walking is one of the most sustainable, low-impact, and medically supported exercise modalities for fat reduction and long-term weight management. Creating an energy deficit of 300 to 500 calories per day through a combination of daily brisk walking (45 to 60 minutes) and balanced nutrition leads to safe fat loss of about 0.5 to 1.0 pound per week. Because walking produces minimal central nervous system fatigue and lower cortisol spikes than high-intensity sprints, it rarely triggers the voracious rebound hunger often associated with grueling workouts.",
    },
    {
      question: "How long does it take to walk a mile?",
      answer:
        "Most healthy adults cover one mile in 15 to 24 minutes at common walking speeds â€” about 24 minutes at a casual 2.5 mph, 20 minutes at a moderate 3.0 mph, and roughly 17 minutes at a brisk 3.5 mph. Your time will shift with terrain, breaks, and personal fitness.",
      answerContent: (
        <>
          Most healthy adults cover one mile in 15 to 24 minutes at common
          walking speeds — about 24 minutes at a casual 2.5 mph, 20 minutes at a
          moderate 3.0 mph, and roughly 17 minutes at a brisk 3.5 mph. Your time
          will shift with terrain, breaks, and personal fitness. Want the full
          breakdown across 1 to 10 miles at six different speeds? Check out our{" "}
          <Link
            href="/how-long-to-walk-a-mile"
            className="text-brand-700 dark:text-brand-400 font-semibold underline"
          >
            How Long Does It Take to Walk a Mile guide
          </Link>{" "}
          for a detailed breakdown.
        </>
      ),
    },
    //

    {
      question: "How many steps should I walk per day?",
      answer:
        "There is no single daily step target that everyone needs to reach. While 10,000 steps is a popular goal, research suggests that meaningful health benefits may be associated with lower step counts too. Your ideal target depends on your age, current activity level, health, and fitness goals. If you're just starting, track your usual steps and gradually increase them. Explore our Recommended Steps Per Day guide to learn more about daily step-count ranges, activity levels, age-related research, and practical ways to build a walking routine.",
      answerContent: (
        <>
          There is no single daily step target that everyone needs to reach.
          While 10,000 steps is a popular goal, research suggests that
          meaningful health benefits may be associated with lower step counts
          too. Your ideal target depends on your age, current activity level,
          health, and fitness goals. If you&apos;re just starting, track your
          usual steps and gradually increase them. Explore our{" "}
          <Link
            href="/how-many-steps-a-day"
            className="text-brand-700 dark:text-brand-400 font-semibold underline"
          >
            Recommended Steps Per Day guide
          </Link>{" "}
          to learn more about daily step-count ranges, activity levels,
          age-related research, and practical ways to build a walking routine.
        </>
      ),
    },
    //

    {
      question: "How much does treadmill incline increase calorie burn?",
      answer:
        "Each percentage point of grade adds meaningful energy demand at the same speed. A modest 4% incline raises the estimate noticeably, while the popular 12% grade used in the 12-3-30 workout can more than double the burn of flat walking at 3 mph. Incline also shifts the effort toward your calves, glutes, and hamstrings compared with level walking. Enter your speed, grade, weight, and duration in the calculator above, or use our Treadmill Incline Calculator & Pace Chart to compare specific incline levels side by side.",
      answerContent: (
        <>
          Each percentage point of grade adds meaningful energy demand at the
          same speed. A modest 4% incline raises the estimate noticeably, while
          the popular 12% grade used in the 12-3-30 workout can more than double
          the burn of flat walking at 3 mph. Incline also shifts the effort
          toward your calves, glutes, and hamstrings compared with level
          walking. Enter your details in the calculator above, or use our{" "}
          <Link
            href="/treadmill-incline-calculator"
            className="text-brand-700 dark:text-brand-400 font-semibold underline"
          >
            Treadmill Incline Calculator & Pace Chart
          </Link>{" "}
          to compare specific incline levels side by side.
        </>
      ),
    },
  ];

  return (
    <div className="w-full">
      {/* WebApplication JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateWebApplicationSchema({
              name: "Walking Calorie Calculator",
              url: "/",
              description:
                "Walking calorie calculator using 2024 Adult Compendium MET reference points, interpolation, and ACSM incline formulas.",
            }),
          ),
        }}
      />

      {/* Hero Section & Above-the-Fold Calculator Container */}
      <section
        id="calculator"
        className="pt-6 sm:pt-10 pb-12 bg-gradient-to-b from-brand-50/40 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Title Block */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100/70 dark:bg-brand-950/80 text-brand-800 dark:text-brand-300 text-xs font-bold mb-3 shadow-2xs">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>2024 Adult Compendium Walking MET Engine</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Walking Calorie Calculator
            </h1>

            <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              Calculate calories burned while walking based on your body weight,
              height, walking duration, speed, distance, or steps. Choose your
              preferred calculation method, adjust treadmill incline and other
              activity settings, and get estimates for calories burned,
              distance, steps, and walking pace, along with weight-loss
              projections.
            </p>
          </div>

          {/* Above-The-Fold Interactive Flagship Calculator */}
          <WalkingCalculator />

          {/* Below-Calculator Ad Slot */}
          <AdSlot
            format="horizontal"
            slotId="home-below-calc"
            label="Sponsor Advertisement"
          />
        </div>
      </section>

      {/* Main Authoritative Content Section (2,200+ Words) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-8 lg:gap-12">
          {/* Sticky Table of Contents Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <TableOfContents items={tocItems} variant="sidebar" />
            </div>
          </aside>

          {/* Content Column */}
          <div className="min-w-0">
        {/* Section 1: How the Walking Calorie Calculator Works */}
        <section id="how-it-works" className="my-12 scroll-mt-24 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How the Walking Calorie Calculator Works (The Science &amp; Math)
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Estimating your true energy expenditure during a walking session is
            not guesswork. Human locomotion requires skeletal muscle
            contractions that consume oxygen and metabolize stored glycogen and
            lipids. In exercise physiology, this rate of oxygen consumption is
            quantified using the{" "}
            <strong>Metabolic Equivalent of Task (MET)</strong>.
          </p>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            By international medical convention,{" "}
            <strong>
              1 MET represents the energy cost of sitting quietly at rest
            </strong>
            , which equates to roughly 3.5 milliliters of oxygen per kilogram of
            body weight per minute (or approximately 1.0 kilocalorie per
            kilogram per hour for an average adult). When you transition from
            seated rest to walking, your working quadriceps, glutes, hamstrings,
            and calves demand significantly more oxygen.
          </p>

          <div className="my-6 p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2">
              The Standard Walking Calorie Equation:
            </h3>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-sm sm:text-base text-brand-700 dark:text-brand-300 font-bold overflow-x-auto">
              Calories (kcal) = MET Ã— Weight (kg) Ã— Duration (hours)
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
              Source:{" "}
              <a
                href="https://pacompendium.com/walking/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-brand-700"
              >
                2024 Adult Compendium of Physical Activities, Walking
              </a>
              .
            </p>
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-6 mb-2">
            Worked Step-by-Step Example
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Consider a walker weighing <strong>160 pounds (72.57 kg)</strong>{" "}
            who completes a <strong>45-minute (0.75 hours)</strong> brisk walk
            at a speed of <strong>3.5 mph (5.6 km/h)</strong> on level asphalt:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-slate-700 dark:text-slate-300 text-sm sm:text-base pl-2">
            <li>
              <strong>Determine MET value:</strong> The 2024 Adult Compendium
              (code 17200) lists 3.5â€“3.9 mph brisk walking at{" "}
              <strong>4.8 MET</strong>.
            </li>
            <li>
              <strong>Convert body weight:</strong> 160 lbs Ã· 2.20462 ={" "}
              <strong>72.57 kg</strong>.
            </li>
            <li>
              <strong>Convert duration:</strong> 45 minutes Ã· 60 ={" "}
              <strong>0.75 hours</strong>.
            </li>
            <li>
              <strong>Calculate gross expenditure:</strong> 4.8 Ã— 72.57 kg Ã—
              0.75 hours = <strong>261.25 kcal</strong>.
            </li>
          </ul>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Our calculator executes this exact calculation with real-time linear
            interpolation between speeds so you receive smooth, scientifically
            rigorous numbers whether you walk at 2.8 mph, 3.3 mph, or 4.2 mph.
          </p>
        </section>

        {/* Mid-Content In-Article Ad Slot */}
        <AdSlot
          format="in-article"
          slotId="home-mid-article"
          label="Sponsored Partner"
        />

        {/* Section 3: Calories Burned Effects Steps */}
        <section id="key-factors" className="my-12 scroll-mt-24 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Factors That Influence Calories Burned While Walking
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            The number of calories you burn while walking depends on several
            factors, not just how far you travel. Your body uses energy to move,
            maintain balance, and support your muscles throughout the activity.
            Body weight, walking time, exercise intensity, and individual
            metabolic differences all contribute to total energy expenditure.
            Understanding these factors helps explain why two people can walk
            the same distance but burn different amounts of calories.
          </p>
          <Image
            src="/Walking%20calorie%20calculator.jpg"
            alt="Walking calorie calculator"
            width={480}
            height={320}
            sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1280px) calc(100vw - 4rem), 1216px"
            className="h-auto w-full rounded-xl"
          />

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            How Body Weight and Walking Duration Affect Calorie Burn
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Body weight plays an important role in determining how much energy
            walking requires. A person weighing 200 pounds generally burns more
            calories covering the same distance than someone weighing 100 pounds
            because moving a heavier body requires more physical effort. Walking
            duration also matters. Spending 60 minutes walking typically results
            in more total energy expenditure than walking for 20 minutes at a
            similar pace. For example, walking one mile and five miles will
            create different energy demands depending on your body mass, speed,
            and time spent exercising. To compare calorie estimates across
            different body weights and walking speeds, explore our{" "}
            <a
              href="/walking-calories-burned-chart"
              className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
            >
              walking calories burned chart
            </a>
            .
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Why Walking Intensity Changes Energy Expenditure
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Your walking intensity determines how hard your body works during
            exercise. A relaxed walk requires less energy than maintaining a
            brisk pace because faster movement generally increases muscular
            effort and oxygen requirements. Exercise scientists use Metabolic
            Equivalent of Task (MET) values to describe the energy demands of
            different activities. One MET represents the approximate energy used
            while resting quietly, based on a standard oxygen consumption of 3.5
            mL per kilogram of body weight per minute. Light activities may
            require around 2 METs, while more demanding exercise can reach 8 or
            11 METs. For comparison, slow walking requires less effort than
            brisk walking, while activities such as tennis or jumping rope
            involve substantially greater intensity. MET values provide useful
            reference points for calorie calculations, although actual energy
            expenditure varies between individuals.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            How Age, Body Composition, and Lifestyle Affect Calorie Burn
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Other personal factors can influence metabolic rate and overall
            calorie expenditure. As people age, changes in lean body mass and
            muscle tissue can affect resting energy requirements. Muscle
            generally uses more energy at rest than an equal amount of fat
            tissue, so people with different body compositions may have
            different metabolic rates even at the same weight. Fitness level
            also influences exercise efficiency because regular training helps
            the body adapt to physical activity. Environmental temperature can
            affect energy use through thermoregulation, although normal
            temperature changes usually have a modest effect during everyday
            walking. Your diet and nutritional intake also play a role in energy
            balance and overall calorie requirements. Explore our{" "}
            <a
              href="/blog/category/calories-and-nutrition"
              className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
            >
              calories and nutrition articles
            </a>{" "}
            for more information about how food intake relates to energy and
            metabolism. Adequate sleep also supports recovery, energy levels,
            and exercise performance.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Does Your Step Count Affect Calories Burned?
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Yes, your step count can help estimate walking calories, but steps
            alone do not provide a complete picture. Your height, stride length,
            body weight, and walking pace all influence how much distance you
            cover and how much energy you use. For example, two people taking
            10,000 steps may travel different distances because one has a longer
            stride. Similarly, walking faster can increase energy expenditure
            compared with taking the same number of steps at a slower pace. Our{" "}
            <a
              href="/steps-to-calories-calculator"
              className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
            >
              steps to calories calculator
            </a>{" "}
            provides an estimate based on your step count and relevant body
            measurements rather than assuming every step burns the same amount
            of energy.
          </p>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Walking Conditions That Can Change Your Calorie Burn
          </h2>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Apart from your body measurements and general activity level, the
            conditions in which you walk can change the physical workload.
            Walking speed, elevation, surface resistance, and additional weight
            can all affect how much effort your muscles require. These factors
            are particularly important when estimating calories for outdoor
            walks and treadmill workouts.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Walking Speed and Pace
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Walking speed affects the amount of energy your body uses to cover a
            given distance. A comfortable pace of 2.5 mph generally requires
            less effort than a faster pace of 4.5 mph. As velocity increases,
            your muscles work harder to move and stabilize your body, which can
            raise metabolic demand. However, calorie expenditure does not
            increase at exactly the same rate as speed because walking mechanics
            and biomechanical efficiency change at different velocities. To find
            out how fast you are walking, use our{" "}
            <a
              href="/walking-pace-calculator"
              className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
            >
              walking pace calculator
            </a>{" "}
            to calculate your pace based on distance and time.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Uphill Walking and Treadmill Incline
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Walking uphill requires additional effort because your legs must
            move your body against gravity. The steeper the elevation grade, the
            greater the workload placed on your lower-body muscles. For example,
            a 5% incline generally requires more energy than walking on a flat
            surface, while a 12% grade creates an even greater challenge. The
            American College of Sports Medicine (ACSM) uses walking speed and
            treadmill grade in its exercise equations to estimate oxygen
            consumption and energy requirements. If you want to estimate
            calories burned using different treadmill speeds, incline levels,
            workout durations, and body weights, try our{" "}
            <a
              href="/treadmill-incline-calculator"
              className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
            >
              treadmill incline calculator
            </a>
            . This can help you compare how changing the incline affects your
            treadmill workout.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Walking on Different Terrains and Surfaces
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            The surface you walk on can also influence energy expenditure. Firm
            surfaces such as asphalt and treadmill belts usually provide more
            consistent footing than loose beach sand or uneven dirt trails.
            Walking on sand can increase resistance, while irregular trails
            require additional balance and muscular stabilization to prevent
            slipping or losing footing. These differences affect walking
            efficiency and physical effort, even when your speed and distance
            remain unchanged. As a result, a walk on challenging terrain may
            require more energy than a similar walk on a smooth, level surface.
          </p>

          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            Carrying Extra Weight While Walking
          </h3>
          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Carrying a backpack or other additional load increases the total
            weight your body has to move. This activity, commonly known as
            rucking or weighted walking, adds resistance and can increase
            muscular effort and cardiovascular demand. For example, carrying a
            20-pound backpack during a walk generally requires more energy than
            walking the same route without extra weight. However, heavier loads
            also place additional stress on your joints and muscles. Choosing a
            manageable load and gradually increasing it can help make weighted
            walking more comfortable and sustainable.
          </p>
        </section>

        {/* Section 5: Gross vs Net Calories */}
        <section id="gross-vs-net" className="my-12 scroll-mt-24 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Gross vs. Net Calories: Why the Difference Matters
          </h2>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Fitness calculators and tracking devices may report calories burned
            in two different ways: <strong>Gross Calories</strong> and{" "}
            <strong>Net Calories</strong>. Understanding this distinction helps
            you interpret your walking results and compare estimates across
            different devices.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="p-5 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60">
              <h3 className="font-bold text-teal-900 dark:text-teal-200 text-base mb-1">
                Gross Calories (Total Energy)
              </h3>
              <p className="text-xs sm:text-sm text-teal-800 dark:text-teal-300 leading-relaxed">
                Gross calories include the estimated energy used during walking
                as well as the energy your body would have used at rest during
                the same period. This represents the total energy expenditure
                for your walk.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60">
              <h3 className="font-bold text-amber-900 dark:text-amber-200 text-base mb-1">
                Net Calories (Active Energy)
              </h3>
              <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300 leading-relaxed">
                Net calories subtract the estimated resting energy expenditure
                (1 MET) from gross calories. This represents the additional
                energy used above the resting baseline.
              </p>
              <div className="mt-3 font-mono text-xs font-semibold text-amber-900 dark:text-amber-200">
                Formula: (MET − 1) × Weight (kg) × Duration (hours)
              </div>
            </div>
          </div>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Our calculator lets you switch between gross and net estimates using
            the <strong>Show Net Calories</strong> toggle. When comparing
            results with fitness trackers or using exercise calories in your
            daily calorie budget, check whether the reported value represents
            total or active calories.
          </p>
        </section>

        {/* Section 6: Walking for Weight Loss */}
        <section
          id="walking-for-weight-loss"
          className="my-12 scroll-mt-24 space-y-4"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Walking for Weight Loss: Realistic Caloric Deficits
          </h2>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
            Before setting a calorie deficit for weight loss, it&apos;s
            important to understand how many calories your body needs each day.
            Your Total Daily Energy Expenditure (TDEE) estimates your daily
            calorie needs based on factors such as age, sex, height, weight, and
            activity level. Use our{" "}
            <Link
              href="/maintenance-calorie-calculator"
              className="text-brand-700 dark:text-brand-400 font-semibold underline"
            >
              Maintenance Calorie &amp; TDEE Calculator
            </Link>{" "}
            to estimate your maintenance calories and plan your daily calorie
            intake more effectively.
          </p>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Walking is one of the most clinically validated interventions for
            long-term weight loss and visceral fat reduction. Unlike extreme
            cardio sessions that often lead to exhaustion and subsequent binge
            eating, walking maintains steady blood glucose levels and keeps
            cortisol in check.
          </p>

          <KeyTakeaways
            title="The 3,500 Calorie Rule in Perspective"
            points={[
              "One pound of body fat roughly equates to 3,500 dietary kilocalories (~7,700 kcal per kilogram).",
              "A daily 50-minute brisk walk burning approximately 250 kcal creates a cumulative weekly deficit of about 1,750 kcal (~0.5 lbs per week without dietary starvation).",
              "Pairing 8,000 to 10,000 daily steps with a modest 250-calorie dietary adjustment can add up to roughly 1 lb of weight loss per week. The CDC describes a gradual pace of about 1 to 2 lb per week as more likely to be kept off long term.",
              "Walking protects lean muscle tissue when operating in a modest caloric deficit, keeping resting metabolism higher over time.",
            ]}
          />

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Read our full evidence-based{" "}
            <Link
              href="/walking-for-weight-loss"
              className="text-brand-700 dark:text-brand-400 font-semibold underline"
            >
              Walking for Weight Loss Guide
            </Link>{" "}
            for structured 4-week progression plans and nutrition strategies.
          </p>
        </section>

        {/* Section 8: Smartwatch & Fitness Tracker Accuracy */}
        <h2
          id="accuracy"
          className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight scroll-mt-24"
        >
          Accuracy of Our Walking Calorie Estimates
        </h2>

        <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed mt-4">
          Our walking calorie calculator uses established exercise-science
          references to provide practical estimates, but no formula can
          determine the exact number of calories burned by every individual. The
          2024 Adult Compendium provides standardized MET values for walking
          activities, while speed interpolation helps estimate energy
          expenditure at speeds between its listed reference points. For
          eligible treadmill speeds, incline calculations also use the American
          College of Sports Medicine (ACSM) walking equation.
        </p>

        <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          However, MET values represent standardized estimates rather than
          measurements of your personal metabolism. People with the same body
          weight and walking speed may burn different amounts of energy because
          of differences in body composition, fitness level, walking mechanics,
          and metabolic efficiency. Terrain, carried weight, and stride length
          can also influence the result, depending on the selected calculation
          method and settings.
        </p>

        <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          The accuracy of your result also depends on the information you enter.
          Incorrect body weight, walking speed, duration, incline, or stride
          length can affect the estimate. If your entered duration includes long
          breaks or periods when you are not actually walking, the calculated
          calorie expenditure may be higher than your actual activity burn. For
          a broader comparison of how fitness devices and tracking apps estimate
          activity, explore our{" "}
          <a
            href="/fitness-apps-and-trackers"
            className="text-teal-600 dark:text-teal-400 font-semibold hover:underline"
          >
            fitness apps and trackers guide
          </a>
          .
        </p>

        <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          For an individual measurement, laboratory testing such as indirect
          calorimetry can assess oxygen consumption during exercise. Since this
          type of testing is not practical for everyday walking, our calculator
          provides a science-based estimate to help you understand and compare
          walking activity. Use the results as a helpful fitness reference
          rather than an exact measurement of your personal calorie expenditure.
        </p>

        <section
          id="latest-guides"
          className="my-12 scroll-mt-24 rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-50/70 via-white to-slate-50 p-5 dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-slate-950 sm:p-8"
        >
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-brand-100/70 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-950/80 dark:text-brand-300">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Fresh from the blog</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Latest Walking &amp; Fitness Guides
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Practical, evidence-based reads to support your walking and
                fitness goals.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand-700 transition-colors hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300"
            >
              Explore all blogs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {latestPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post} />
            ))}
          </div>
        </section>

        {/* Section 9: FAQ Accordion */}
        <div id="faq" className="scroll-mt-24 mt-12">
          <FAQSection
            title="Walking & Calorie Burn FAQs"
            description="Clear, science-backed answers to the most common walking, pacing, and weight loss queries."
            faqs={faqs}
          />
        </div>

        {/* Section 11: Sources, Methodology & Disclaimer */}

        <section
          id="references"
          className="my-12 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-5"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Sources, Methodology &amp; Disclaimer
          </h2>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Methodology
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              This calculator uses walking MET reference values from the 2024
              Adult Compendium, with speed interpolation between listed
              reference points. Eligible treadmill incline estimates use the
              ACSM walking equation. Distance and step estimates are based on
              entered activity details and estimated or custom stride length.
              Terrain and carried load are incorporated where supported by the
              selected calculation method.
            </p>
          </div>

          <div className="space-y-2 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4">
            <h3 className="font-bold text-amber-900 dark:text-amber-200 text-base">
              Disclaimer
            </h3>
            <p className="text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
              Results are intended for general fitness information and should
              not be considered exact measurements or medical advice.
              Weight-loss projections are illustrative, not guaranteed outcomes.
              This calculator is not intended to diagnose or treat any health
              condition. Consult a qualified healthcare professional for
              personalized medical or exercise guidance.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">
              Scientific Sources &amp; Literature Cited
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              <li>
                2024 Adult Compendium of Physical Activities, Walking.{" "}
                <a
                  href="https://pacompendium.com/walking/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-brand-700 inline-flex items-center gap-0.5"
                >
                  Official walking MET reference table{" "}
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>

              <li>
                American College of Sports Medicine (ACSM).{" "}
                <em>
                  ACSM&apos;s Guidelines for Exercise Testing and Prescription.
                </em>{" "}
                11th Edition. Wolters Kluwer, 2021. Walking metabolic equation:
                VO₂ = (0.1 × S) + (1.8 × S × G) + 3.5, where S is speed in
                meters per minute and G is grade expressed as a decimal.
              </li>

              <li>
                Centers for Disease Control and Prevention (CDC).{" "}
                <em>Physical Activity for a Healthy Weight.</em> U.S. Department
                of Health and Human Services.{" "}
                <a
                  href="https://www.cdc.gov/healthy-weight-growth/physical-activity/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-brand-700 inline-flex items-center gap-0.5"
                >
                  CDC Physical Activity Guidance{" "}
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>

              <li>
                Harvard Health Publishing.{" "}
                <em>
                  Calories burned in 30 minutes for people of three different
                  weights.
                </em>{" "}
                Harvard Medical School, 2021.
              </li>

              <li>
                Shcherbina A, Mattsson CM, Waggott D, et al.{" "}
                <em>
                  Accuracy in Wrist-Worn, Sensor-Based Measurements of Heart
                  Rate and Energy Expenditure in a Diverse Cohort.
                </em>{" "}
                Journal of Personalized Medicine. 2017;7(2):3.{" "}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/28538708/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-brand-700 inline-flex items-center gap-0.5"
                >
                  View Research Study <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </li>

              <li>
                Hall KD, Sacks G, Chandramohan D, et al.{" "}
                <em>
                  Quantification of the effect of energy imbalance on
                  bodyweight.
                </em>{" "}
                The Lancet. 2011;378(9793):826-837.
              </li>
            </ol>
          </div>
        </section>

        {/* Editorial & Author Box */}
        <AuthorBox updatedAt="November 2026" />

        {/* Section 10: Connected Fitness Suite */}
        <RelatedTools currentPath="/" limit={4} />
          </div>
        </div>
      </div>
    </div>
  );
}
