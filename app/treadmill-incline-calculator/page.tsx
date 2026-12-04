import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TreadmillInclineTool } from "@/components/calculator/TreadmillInclineTool";
import { FAQSection } from "@/components/content/FAQSection";
import { AdSlot } from "@/components/ads/AdSlot";
import { siteConfig } from "@/site.config";
import { constructSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Treadmill Incline Calculator – Calories Burned",
  description:
    "Calculate treadmill calories burned by body weight, speed, workout duration, and incline percentage. Compare flat and uphill walking estimates.",
  alternates: {
    canonical: `${siteConfig.CANONICAL_URL}/treadmill-incline-calculator`,
  },
  ...constructSocialMetadata({
    title: "Treadmill Incline Calculator – Calories Burned",
    description:
      "Calculate treadmill calories burned by body weight, speed, workout duration, and incline percentage. Compare flat and uphill walking estimates.",
    url: `${siteConfig.CANONICAL_URL}/treadmill-incline-calculator`,
  }),
};

function estimateInclineCalories(mph: number, inclinePercent: number) {
  const speedMMin = mph * 26.8224;
  const grade = inclinePercent / 100;
  const vo2 = 0.1 * speedMMin + 1.8 * speedMMin * grade + 3.5;
  return Math.round(((vo2 * 70) / 1000) * 5 * 30);
}

const faqs = [
  {
    question: "How does treadmill incline increase calorie burn?",
    answer:
      "Walking uphill requires additional work against gravity, so the ACSM equation estimates a higher energy cost at the same speed. For example, at 3 mph for 30 minutes at 154 lb, the calculator estimates about 121 calories at 0%, 212 at 6%, and 304 at 12%. These are model estimates, not measured personal results; changing speed, body weight, or time changes the comparison.",
  },
  {
    question: "What are the benefits of Zone 2 incline walking?",
    answer:
      "A Zone 2 walk can provide steady aerobic exercise at a manageable effort. An incline is one way to raise effort without necessarily walking faster, but there is no incline or speed that guarantees Zone 2 for everyone. Use the talk test and, if helpful, a heart-rate monitor to adjust the workload.",
  },
  {
    question: "What is the 12-3-30 treadmill incline workout?",
    answer:
      "It is a treadmill routine of walking at a 12% grade, 3 mph, for 30 minutes. That is a demanding workload for many people; use a lower incline, slower speed, or shorter intervals if needed, and do not treat it as a requirement for fitness or weight loss.",
  },
  {
    question: "What is a good incline for walking on a treadmill?",
    answer:
      "There is no single best setting. Choose a grade that lets you walk with a natural stride at a sustainable effort; that may be 0% for an easy session or a modest incline for more challenge. Start low and adjust based on your fitness, comfort, and goals.",
  },
  {
    question: "Is walking on a 12% incline good?",
    answer:
      "A 12% grade can make a short treadmill walk very demanding and may suit some experienced walkers. It is not necessary for a useful workout, and it may be too strenuous for beginners. Lower the grade or stop if you cannot maintain comfortable form.",
  },
  {
    question: "Does incline walking burn more calories than flat walking?",
    answer:
      "At the same speed, incline walking generally requires more energy than level walking. The difference depends on the grade and the person's weight, speed, and workout duration; calculator results are estimates rather than a guarantee of calories burned.",
  },
  {
    question: "How long should beginners walk on an incline?",
    answer:
      "Start with a few minutes of gentle incline within a comfortable 15- to 20-minute session, including warm-up and cooldown. Keep most or all of the walk level if needed, then gradually add time or grade as the effort feels manageable.",
  },
  {
    question: "Does holding treadmill handrails affect calorie estimates?",
    answer:
      "Yes. Supporting part of your body weight on the handrails reduces the work your legs need to do, so the calculator's estimate may be higher than your actual energy expenditure. Use the rails lightly for balance if needed, rather than leaning on them.",
  },
];

export default function TreadmillInclinePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: "Treadmill Incline Calculator",
            href: "/treadmill-incline-calculator",
          },
        ]}
      />

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Treadmill Incline Calculator
        </h1>

        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
          Estimate calories burned during treadmill workouts based on your body
          weight, walking speed, workout duration, and incline percentage.
          Compare calorie estimates for flat and uphill walking.
        </p>
      </header>

      <div className="mb-8">
        <TreadmillInclineTool />
      </div>

      <section className="prose prose-slate mb-10 max-w-none dark:prose-invert">
        <h2>How to Use the Treadmill Incline Calculator</h2>

        <p>
          Enter your workout details or choose an incline preset to estimate
          calories burned during your treadmill session. Change any input to see
          how different workout settings affect your estimated calorie
          expenditure.
        </p>

        <ul>
          <li>
            <strong>Imperial and Metric:</strong> Choose mph and pounds or km/h
            and kilograms. Switching units changes the display; it does not
            reset your workout.
          </li>

          <li>
            <strong>Treadmill Speed:</strong> Enter your treadmill belt speed to
            estimate the energy required for your workout.
          </li>

          <li>
            <strong>Incline:</strong> Enter the grade as a percentage, from
            level walking to the incline available on your treadmill.
          </li>

          <li>
            <strong>Duration:</strong> Enter your workout time in minutes.
          </li>

          <li>
            <strong>Body Weight:</strong> Enter your weight in the selected
            unit. The calculator converts it for the calorie estimate.
          </li>

          <li>
            <strong>Incline Presets:</strong> Flat (0%), Zone 2 Hill (4%), Power
            Hike (8%), and Viral 12-3-30 (12%) provide convenient starting
            settings. Preset labels are starting points, not intensity
            guarantees.
          </li>
        </ul>

        <p>
          <strong>Total Incline Burn</strong> is the estimated gross energy
          expenditure for your entered workout.{" "}
          <strong>Incline Advantage</strong> compares that estimate with the
          same speed, duration, and body weight at 0% grade. It represents the
          estimated difference associated with the incline, not an additional
          measured calorie burn.
        </p>

        <p>
          The calculator uses an exercise estimation model, so results should be
          treated as estimates rather than exact measurements of individual
          energy expenditure.
        </p>
      </section>

      <AdSlot slotId="treadmill-top" format="horizontal" />

      <section className="prose prose-slate mt-10 max-w-none dark:prose-invert">
        <h2>What Is a Good Treadmill Incline?</h2>

        <p>
          A useful treadmill incline is one that fits your current fitness level
          and allows you to walk with a comfortable, controlled stride. A higher
          grade generally makes the same speed feel harder, but no single
          percentage is best for everyone.
        </p>

        <ul>
          <li>
            <strong>0%:</strong> Level walking; a practical choice for warm-ups,
            cooldowns, recovery, or building a walking habit.
          </li>

          <li>
            <strong>3%:</strong> A gentle grade that adds some uphill effort for
            many walkers.
          </li>

          <li>
            <strong>6%:</strong> A moderate hill that can noticeably raise
            effort at the same speed.
          </li>

          <li>
            <strong>8%:</strong> A steeper grade that challenges the legs and
            breathing; many people will need to slow down.
          </li>

          <li>
            <strong>10%:</strong> A demanding climb. Use a speed that allows
            steady steps and good posture.
          </li>

          <li>
            <strong>12%:</strong> A steep setting used in workouts such as
            12-3-30; it can be strenuous and is not a necessary target.
          </li>
        </ul>

        <p>
          Beginners can start at 0–2% and raise the grade gradually, adjusting
          speed or duration if the effort becomes uncomfortable.
        </p>

        <h2>12-3-30 Treadmill Workout Explained</h2>

        <p>
          The 12-3-30 workout means walking at a 12% incline, 3 mph, for 30
          minutes. Set a workload that feels safe, increase the belt speed and
          grade gradually, and use a lower setting for your warm-up and
          cooldown.
        </p>

        <p>
          You can enter the same settings in the calculator or select its Viral
          12-3-30 preset, which sets 12% incline and 3 mph.
        </p>

        <p>
          The steep grade can increase cardiovascular and lower-body demands
          compared with level walking, offering a structured workout. However,
          it can also be too difficult for beginners or anyone for whom that
          workload is unsuitable. Try a lower incline, slower speed, or shorter
          intervals, and build up only if it feels comfortable.
        </p>

        <p>
          This routine is optional and is not required for weight loss or
          improving fitness.
        </p>

        <h2>Incline Walking vs. Flat Walking</h2>

        <p>
          At the same treadmill speed, adding incline typically raises the
          effort and estimated energy cost. It also changes the muscular and
          cardiovascular demands of the workout. The size of any calorie
          difference depends on speed, incline, body weight, and duration.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Factor
                </th>

                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Flat Walking
                </th>

                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Incline Walking
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950">
              <tr>
                <th scope="row" className="px-4 py-3 font-semibold">
                  Calorie Expenditure
                </th>
                <td className="px-4 py-3">Usually lower at the same speed.</td>
                <td className="px-4 py-3">
                  Usually higher at the same speed; the difference varies with
                  the workout and person.
                </td>
              </tr>

              <tr>
                <th scope="row" className="px-4 py-3 font-semibold">
                  Workout Intensity
                </th>
                <td className="px-4 py-3">
                  Easy to adjust with speed and time.
                </td>
                <td className="px-4 py-3">
                  Often feels harder without increasing belt speed.
                </td>
              </tr>

              <tr>
                <th scope="row" className="px-4 py-3 font-semibold">
                  Muscle Involvement
                </th>
                <td className="px-4 py-3">
                  Uses the muscles that support ordinary walking.
                </td>
                <td className="px-4 py-3">
                  Requires more uphill work from the calves, thighs, and hip
                  muscles.
                </td>
              </tr>

              <tr>
                <th scope="row" className="px-4 py-3 font-semibold">
                  Cardiovascular Demand
                </th>
                <td className="px-4 py-3">Depends on speed and fitness.</td>
                <td className="px-4 py-3">
                  Often increases at the same speed; individual response varies.
                </td>
              </tr>

              <tr>
                <th scope="row" className="px-4 py-3 font-semibold">
                  Workout Difficulty
                </th>
                <td className="px-4 py-3">
                  Can be a comfortable starting point or a brisk workout.
                </td>
                <td className="px-4 py-3">
                  Can become strenuous quickly as grade rises.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Beginner Treadmill Incline Walking Workout Plan</h2>

        <p>
          Use this gentle example as a starting point, not a prescribed target.
          Choose a workload that allows you to walk naturally, and keep the
          treadmill at 0% if an incline does not feel comfortable.
        </p>

        <ol>
          <li>
            <strong>Warm Up for 5 Minutes:</strong> Walk easily on a flat or
            very gentle grade.
          </li>

          <li>
            <strong>Start Modestly:</strong> Try 1–3% incline at an easy,
            conversational speed for 5–10 minutes. A speed around 2.0–2.5 mph is
            only an example; use the speed that suits you.
          </li>

          <li>
            <strong>Progress Gradually:</strong> Once this feels manageable, add
            a few minutes or a small amount of incline in a later session, not
            both at once.
          </li>

          <li>
            <strong>Cool Down for 5 Minutes:</strong> Reduce the incline and
            speed before stepping off.
          </li>
        </ol>

        <p>
          This example totals about 15–20 minutes. Shorten it, take breaks, or
          stay on level ground to match your fitness and comfort.
        </p>

        <h2>Zone 2 Incline Walking</h2>

        <p>
          Zone 2 is a commonly used term for steady, moderate aerobic exercise
          that can be sustained for a while. Training-zone definitions vary, so
          use your perceived effort as well as any numbers from a device.
        </p>

        <ul>
          <li>
            <strong>Talk Test:</strong> At a manageable moderate effort, you
            should generally be able to speak in sentences, though singing may
            feel difficult. If you can only say a few words at a time, ease off.
          </li>

          <li>
            <strong>Heart Rate Estimates:</strong> A monitor can help you
            observe your response. Some guides use roughly 60–70% of estimated
            maximum heart rate as a broad starting range, but age-based
            estimates and zone boundaries are imprecise and vary by person.
          </li>

          <li>
            <strong>Adjust to Your Response:</strong> Incline walking is not
            automatically Zone 2. A steep grade or fast speed may push effort
            above a sustainable level. Lower the speed or incline until your
            breathing is manageable.
          </li>
        </ul>

        <p>
          People taking heart-rate-affecting medication or managing a health
          condition should not rely on generic heart-rate zones alone; ask a
          qualified clinician for individualized guidance.
        </p>

        <h2>How Incline Affects Calorie Burn</h2>

        <p>
          Calorie estimates change with the workout inputs. Greater body weight,
          faster speed, a steeper incline, or more workout time generally
          increases the equation's estimate. These factors interact, so changing
          one input does not produce the same result for every workout.
        </p>

        <p>
          This calculator uses the ACSM metabolic walking equation to estimate
          oxygen use from speed and grade, then converts that estimate to
          calories using body weight and duration. It is a population-based
          model, not a direct measurement. Fitness, walking mechanics, treadmill
          calibration, and other individual factors affect actual energy use.
        </p>

        <p>
          For level-walking calorie comparisons, explore our{" "}
          <Link href="/walking-calories-burned-chart">
            Walking Calories Burned Chart
          </Link>{" "}
          or use our <Link href="/">Walking Calorie Calculator</Link> for other
          walking workout inputs.
        </p>

        <h2>Treadmill Incline Walking Safety and Common Mistakes</h2>

        <ul>
          <li>
            <strong>Starting Too Steep:</strong> Begin at a low grade and build
            gradually instead of jumping straight to a challenging setting.
          </li>

          <li>
            <strong>Changing Too Much at Once:</strong> Increase speed, incline,
            or duration in small steps so you can judge how your body responds.
          </li>

          <li>
            <strong>Supporting Your Weight on the Handrails:</strong> Lightly
            touching a rail for balance is different from leaning on it. Holding
            your body up changes the exercise and may make the displayed
            estimate less representative. Lower the workload if you need to hold
            on.
          </li>

          <li>
            <strong>Letting Posture Collapse:</strong> Keep a comfortable
            upright position and a natural stride. Avoid excessive forward
            leaning or reaching for the console.
          </li>

          <li>
            <strong>Skipping Warm-Up and Cooldown:</strong> Start easily and
            gradually reduce effort at the end rather than beginning or stopping
            abruptly.
          </li>

          <li>
            <strong>Ignoring Warning Signs:</strong> Stop if you develop pain,
            dizziness, unusual shortness of breath, chest discomfort, or other
            concerning symptoms. Seek medical advice when appropriate.
          </li>
        </ul>
      </section>

      <div className="my-8">
        <AdSlot slotId="treadmill-middle" format="rectangle" />
      </div>

      <div className="mt-12">
        <FAQSection faqs={faqs} />
      </div>

      <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 p-8 text-white shadow-lg">
        <h3 className="text-2xl font-bold">
          Calculate Outdoor or Treadmill Walking Calories
        </h3>

        <p className="mt-2 text-white">
          Explore our flagship walking calculator for fine-grained terrain
          adjustments, backpack loads, gross vs. net calories, and step
          tracking.
        </p>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-white px-6 py-3 font-bold text-emerald-800 shadow transition hover:bg-emerald-50"
          >
            Launch Walking Calorie Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
