import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ActivityCalorieTool } from "@/components/calculator/ActivityCalorieTool";
import { AuthorBox } from "@/components/content/AuthorBox";
import { FAQSection } from "@/components/content/FAQSection";
import { AdSlot } from "@/components/ads/AdSlot";
import { siteConfig } from "@/site.config";
import { constructSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Calories Burned by Activity Calculator: Exercise & Sports",
  description:
    "Calculate calories burned during cycling, swimming, running, hiking, jumping rope, and more. Compare exercise calorie estimates based on your weight and workout time.",
  keywords: [
    "calories burned by activity",
    "calories burned by exercise",
    "calories burned cycling",
    "swimming calories burned",
    "jumping rope calories burned",
    "running calories burned",
    "hiking calories burned",
    "weight lifting calories burned",
    "MET calorie calculator",
    "calories burned per hour by activity",
  ],
  alternates: {
    canonical: `${siteConfig.CANONICAL_URL}/calories-burned-calculator`,
  },
  ...constructSocialMetadata({
    title: "Calories Burned Calculator: Calories by Activity & Exercise",
    description:
      "Estimate calories burned during cycling, swimming, running, hiking, jumping rope, rowing, and strength training. Compare exercise MET values and activity levels.",
    url: `${siteConfig.CANONICAL_URL}/calories-burned-calculator`,
  }),
};

const activityTable = [
  {
    activity: "Jumping Rope / Skipping Rope (Moderate)",
    met: 11.0,
    note: "Vigorous rhythmic cardio",
  },
  {
    activity: "Running (5.0 mph / 12 min/mile)",
    met: 8.3,
    note: "Steady running pace",
  },
  {
    activity: "Swimming (Freestyle, Moderate)",
    met: 7.0,
    note: "Lap swimming at a moderate effort",
  },
  {
    activity: "Rowing Machine (Ergometer)",
    met: 7.0,
    note: "Moderate rowing effort",
  },
  {
    activity: "Cycling / Biking (Moderate 12-14 mph)",
    met: 6.8,
    note: "Moderate cycling effort",
  },
  {
    activity: "Hiking (Cross-country / Hills)",
    met: 6.0,
    note: "Cross-country or hilly hiking",
  },
  {
    activity: "Push-ups, Sit-ups & Calisthenics",
    met: 5.0,
    note: "Vigorous calisthenics",
  },
  {
    activity: "Walking (Brisk, 3.5 mph)",
    met: 4.8,
    note: "2024 Compendium brisk level walking",
  },
  {
    activity: "Weight Lifting (Strength Training)",
    met: 3.5,
    note: "General strength training",
  },
];

function estimateCalories(
  met: number,
  weightKg: number,
  durationMinutes: number,
) {
  return Math.round(met * weightKg * (durationMinutes / 60));
}

function poundsToKg(pounds: number) {
  return pounds / 2.20462;
}

const faqs = [
  {
    question: "How do you calculate bike calories (cycling)?",
    answer:
      "The calculator estimates moderate cycling at 6.8 MET. Multiply 6.8 by body weight in kilograms and workout time in hours. For example, 70 kg for 45 minutes gives 6.8 × 70 × 0.75 = 357 estimated kcal.",
  },
  {
    question: "How many calories does swimming burn?",
    answer:
      "The calculator uses 7.0 MET for moderate freestyle swimming. At 154 lb (about 70 kg), that estimates about 245 kcal in 30 minutes using its gross-calorie formula. Stroke, pace, technique, and rest breaks can change actual energy use.",
  },
  {
    question: "How many calories does jumping rope burn?",
    answer:
      "The calculator assigns moderate jumping rope 11.0 MET. At 154 lb (about 70 kg), its estimate is about 128 kcal for 10 minutes or 385 kcal for 30 minutes. Your pace and breaks affect the real total.",
  },
  {
    question: "How many calories do I burn doing push-ups and sit-ups?",
    answer:
      "There is no single value for a set of repetitions because pace and rest vary. This calculator uses 5.0 MET for vigorous calisthenics; for a 154 lb (about 70 kg) person, 15 minutes estimates about 88 kcal. Intermittent sets may average less intensity than continuous vigorous exercise.",
  },
  {
    question:
      "What is the relationship between weight lifting and calories burned?",
    answer:
      "The calculator uses 3.5 MET for general strength training, but calories during a session vary with load, exercise selection, rest periods, and pace. Its estimate covers the activity period and does not add a separate afterburn or future increase in resting metabolism.",
  },
  {
    question: "How many calories do you burn running vs. walking?",
    answer:
      "It depends on speed, distance, body weight, and time. In this calculator, brisk walking is 4.8 MET and running at 5 mph is 8.3 MET, so running at those selected intensities has a higher estimated burn per minute. This is not a universal per-mile comparison.",
  },
  {
    question: "What exercise burns the most calories in 30 minutes?",
    answer:
      "There is no universal winner. In this calculator, jumping rope has the highest listed MET, but the activity you can perform safely and consistently—and at what effort—matters more than the ranking.",
  },
  {
    question: "Does body weight affect calories burned?",
    answer:
      "Yes. In the calculator's MET formula, estimated calories increase in direct proportion to body weight when activity and duration stay the same. Individual physiology and movement still make real-world expenditure vary.",
  },
  {
    question: "How accurate are MET-based calorie calculators?",
    answer:
      "They provide estimates based on a standard activity intensity and body weight, not a direct measurement of your metabolism. Personal fitness, technique, and actual effort can make your energy use higher or lower.",
  },
  {
    question: "What does MET mean in exercise?",
    answer:
      "MET stands for metabolic equivalent of task. It expresses an activity's energy cost relative to resting; a higher MET represents greater energy demand per unit of time for the same body weight.",
  },
  {
    question:
      "Are calories burned during exercise the same as active calories?",
    answer:
      "Not always. Devices may define active calories as energy above resting, while this calculator reports gross activity energy from MET × weight × time, which includes the resting component represented by the MET value.",
  },
];

export default function CaloriesBurnedCalculatorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: "Calories Burned Calculator",
            href: "/calories-burned-calculator",
          },
        ]}
      />

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Multi-Exercise & Activity Calories Burned Calculator
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
          Estimate calories burned across cycling, swimming, jumping rope,
          hiking, running, and other activities. Walking uses the 2024 Adult
          Compendium; other listed exercise MET values use the 2011 Compendium.
        </p>
      </header>

      <div className="mb-8">
        <ActivityCalorieTool />
      </div>

      <AuthorBox updatedAt="November 2026" />

      <section className="prose prose-slate mb-10 max-w-none dark:prose-invert">
        <h2>How to Use the Multi-Exercise Calories Calculator</h2>
        <p>
          Choose an activity, enter your weight and workout time, and the
          estimates update as you change the inputs. The control in the
          upper-right switches the weight field between pounds and kilograms.
        </p>
        <ul>
          <li>
            <strong>Select an activity or sport:</strong> Choose from the
            available walking, hiking, cycling, swimming, running, jump-rope,
            calisthenics, weight-lifting, and rowing options. Each option uses
            its displayed MET value.
          </li>
          <li>
            <strong>Choose lbs or kg:</strong> Switch units to match how you
            know your body weight. The calculator converts between pounds and
            kilograms for its calculation.
          </li>
          <li>
            <strong>Enter body weight and workout duration:</strong> Type your
            weight and the number of minutes. The duration field accepts custom
            values.
          </li>
          <li>
            <strong>Use the quick-duration buttons:</strong> Select 15m, 30m,
            45m, or 60m to set the workout time.
          </li>
          <li>
            <strong>Total Calories Burned:</strong> This is the estimated gross
            energy for the selected activity, weight, and duration.
          </li>
          <li>
            <strong>Burn Rate &amp; MET:</strong> The rate is the estimated kcal
            per minute for your entered weight, and the MET is the activity
            intensity value used by the calculator.
          </li>
          <li>
            <strong>Walking Equivalent:</strong> This estimates how many minutes
            of brisk walking at 3.5 mph (4.8 MET) have the same MET-based energy
            estimate at the same weight.
          </li>
        </ul>
      </section>

      <AdSlot slotId="activity-top" format="horizontal" />

      <section className="prose prose-slate mt-10 max-w-none dark:prose-invert">
        <h2>Calories Burned by Exercise and Activity</h2>
        <p>
          Compare estimated gross calories for nine common activities over 30
          minutes at three body weights. The estimates use each activity's MET
          value and the calculator's formula. Pounds are converted to kilograms
          before calculating, and results are rounded to the nearest kcal. MET
          values describe standardized activity categories; actual effort can
          differ.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Exercise / Sport
                </th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  MET
                </th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  130 lbs (30m)
                </th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  154 lbs (30m)
                </th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  180 lbs (30m)
                </th>
                <th className="px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white dark:divide-slate-800 dark:bg-slate-950">
              {activityTable.map((row) => (
                <tr
                  key={row.activity}
                  className="hover:bg-slate-50/70 dark:hover:bg-slate-900/50"
                >
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-slate-100">
                    {row.activity}
                  </td>
                  <td className="px-4 py-3 font-mono text-emerald-700 dark:text-emerald-400">
                    {row.met}
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {estimateCalories(row.met, poundsToKg(130), 30)} kcal
                  </td>
                  <td className="px-4 py-3 font-bold text-emerald-700 dark:text-emerald-300">
                    {estimateCalories(row.met, poundsToKg(154), 30)} kcal
                  </td>
                  <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                    {estimateCalories(row.met, poundsToKg(180), 30)} kcal
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600 dark:text-slate-400">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>How This Activity Calories Calculator Estimates Calories</h2>
        <p>
          MET means metabolic equivalent of task. It is a standardized way to
          describe the energy demand of an activity relative to resting; higher
          MET values represent more energy used per minute at the same body
          weight. Listed non-walking activities use 2011 Compendium MET values;
          the walking comparison uses the 2024 Adult Compendium.
        </p>

        <div className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          Estimated gross kcal = MET × weight (kg) × duration (hours)
        </div>

        <p>
          For the calculator's cycling example, 45 minutes is 0.75 hours. At 6.8
          MET and 70 kg:{" "}
          <strong>6.8 MET × 70 kg × 0.75 hours = 357 estimated kcal.</strong> In
          this simplified formula, more body weight or more time increases the
          estimate in direct proportion when MET stays constant.
        </p>
        <p>
          The result is a gross estimate: the standard MET value includes energy
          expenditure associated with resting during that time. A rough
          net-above-rest estimate would use{" "}
          <strong>(MET − 1) × weight (kg) × duration (hours)</strong>, but this
          calculator does not report net calories or add a separate
          after-workout estimate. MET values describe averages and do not
          capture every person's physiology or exact effort.
        </p>

        <h2>Which Activities Have Higher Estimated Calorie Burn?</h2>
        <p>
          The calculator's MET values provide one way to compare activity
          intensity, not a ranking of what every person will burn. Its selected
          values range from 4.8 MET for brisk walking to 11.0 MET for moderate
          jump rope. Running is 8.3 MET; swimming and rowing are 7.0; cycling is
          6.8; hiking is 6.0; and general weight lifting is 3.5. A higher MET
          can mean a higher estimate per minute at a given weight, but actual
          expenditure also depends on duration and personal effort.
        </p>
        <ul>
          <li>
            <strong>Jumping rope and running</strong> can provide vigorous
            cardio, but involve repetitive impact and may not feel accessible to
            everyone.
          </li>
          <li>
            <strong>Swimming and cycling</strong> can be lower-impact options
            for many people, though access to a pool or bike and the chosen
            effort matter.
          </li>
          <li>
            <strong>Rowing</strong> uses both upper and lower body and depends
            on technique and resistance.
          </li>
          <li>
            <strong>Hiking and brisk walking</strong> can be adapted by changing
            pace or route; hills and terrain change the effort.
          </li>
          <li>
            <strong>Weight lifting</strong> supports strength and muscular
            endurance; rest periods mean session-average intensity can differ
            from continuous cardio.
          </li>
        </ul>
        <p>
          The activity with the highest estimate for you is not necessarily the
          most useful choice. Comfort, ability, actual pace, and consistency all
          matter. For a more detailed walking estimate, use the{" "}
          <Link href="/">Walking Calorie Calculator</Link> or compare walking
          reference values in the{" "}
          <Link href="/walking-calories-burned-chart">
            Walking Calories Burned Chart
          </Link>
          .
        </p>

        <h2>Factors That Affect Calories Burned Across Activities</h2>
        <ul>
          <li>
            <strong>Body weight:</strong> The MET estimate increases with body
            mass when other inputs stay the same.
          </li>
          <li>
            <strong>Exercise intensity:</strong> Faster pace, greater
            resistance, or more vigorous effort generally raises energy demand.
          </li>
          <li>
            <strong>Workout duration:</strong> More time at the same intensity
            generally increases total expenditure.
          </li>
          <li>
            <strong>Fitness level:</strong> People can have different
            physiological responses to the same external workload.
          </li>
          <li>
            <strong>Terrain and elevation:</strong> Hills, uneven surfaces, and
            elevation gain can increase the work of outdoor activities. For
            treadmill-specific incline estimates, see the{" "}
            <Link href="/treadmill-incline-calculator">
              Treadmill Incline Calculator
            </Link>
            .
          </li>
          <li>
            <strong>Technique:</strong> Movement efficiency and form can change
            the energy cost of performing an activity.
          </li>
          <li>
            <strong>Rest and workout structure:</strong> Intervals, breaks, and
            recovery periods change average effort over the full session.
          </li>
        </ul>
        <p>
          Two people can therefore perform the same named activity for the same
          time and still use different amounts of energy. A calculator using a
          standard MET is a useful comparison tool, not a personalized lab
          measurement.
        </p>

        <h2>Active Calories vs. Total Calories During Exercise</h2>
        <p>
          Active calories usually refer to energy used above what your body
          would have used at rest. Total calories during a period include both
          activity and resting energy expenditure. Because this calculator uses{" "}
          <strong>MET × weight × time</strong>, its total is a gross activity
          estimate that includes the resting component represented by the MET
          value; it does not display net active calories.
        </p>
        <p>
          Watches and calculators may use different activity categories,
          equations, personal data, and definitions of "active" or "total."
          Their numbers can differ without either being a direct measurement of
          your exact energy use.
        </p>

        <h2>Choosing an Exercise That Fits Your Goals</h2>
        <p>
          Choose an activity that fits your ability, access, and preferences. A
          mix of cardiovascular exercise and strength work can support different
          aspects of fitness. Start at a manageable level and increase duration
          or intensity gradually.
        </p>
        <ul>
          <li>
            <strong>Cardiovascular fitness:</strong> Walking, running, cycling,
            swimming, rowing, and jump rope can raise heart and breathing rate
            at an appropriate effort.
          </li>
          <li>
            <strong>Strength and endurance:</strong> Resistance training and
            calisthenics emphasize muscular work; cardio can complement, rather
            than replace, strength work.
          </li>
          <li>
            <strong>Joint comfort and impact:</strong> Consider how an activity
            feels for you. Swimming and cycling are lower-impact for many
            participants, but no activity is automatically right for every joint
            or condition.
          </li>
          <li>
            <strong>Equipment and access:</strong> Consider what is available,
            from outdoor routes to a treadmill, bike, pool, weights, or rowing
            machine.
          </li>
          <li>
            <strong>Fitness and consistency:</strong> A sustainable routine is
            more useful than choosing an activity only because its MET value is
            high.
          </li>
        </ul>

        <h2>Hiking Calories: How Terrain and Elevation Affect Energy Use</h2>
        <p>
          This calculator uses 6.0 MET as a reference for cross-country or hilly
          hiking, but trail energy needs vary. Uneven or soft ground, steepness
          and total elevation gain, hiking speed, and the weight of a backpack
          can all increase effort. The selected hiking MET is a general
          category, not a trail-specific measurement; use the estimate as a
          rough comparison rather than an exact hiking calorie count.
        </p>
      </section>

      <div className="my-8">
        <AdSlot slotId="activity-middle" format="rectangle" />
      </div>

      {/* Related detailed guides */}
      <section className="prose prose-slate mt-12 max-w-none dark:prose-invert">
        <h2>Cycling vs. Swimming for Weight Loss</h2>
        <p>
          Cycling and swimming can both support weight loss by increasing
          physical activity and calorie expenditure. Cycling lets you adjust
          speed and resistance, while swimming provides a low-impact workout
          that engages multiple muscle groups. The better option depends on your
          fitness level, workout intensity, and personal preference.
        </p>
        <p>
          For a detailed comparison of calorie burn, benefits, joint impact, and
          weight-loss considerations, read our guide{" "}
          <Link href="/blog/is-cycling-or-swimming-good-for-weight-loss">
            Is Cycling or Swimming Good for Weight Loss?
          </Link>
          .
        </p>

        <h2>Walking vs. Running for Weight Loss</h2>
        <p>
          Walking and running both increase calorie expenditure, but running
          generally burns more calories per minute. Walking offers a
          lower-impact alternative that many people find easier to maintain as
          part of their daily routine. Your choice depends on your fitness
          level, available time, and ability to exercise consistently.
        </p>
        <p>
          Explore the detailed comparison of calorie burn, exercise intensity,
          injury risk, and weight-loss benefits in our guide{" "}
          <Link href="/blog/walking-vs-running-for-weight-loss">
            Walking vs. Running for Weight Loss
          </Link>
          .
        </p>
      </section>

      <div className="mt-12">
        <FAQSection faqs={faqs} />
      </div>

      <div className="mt-12 rounded-2xl bg-gradient-to-r from-emerald-700 to-teal-800 p-8 text-white shadow-lg">
        <h2 className="text-2xl font-bold">
          Need a Walking-Specific Calorie Estimate?
        </h2>
        <p className="mt-2 text-white">
          This page covers multiple exercises and activities. For estimates
          focused on walking speed, incline, stride length, and step count, use
          our dedicated Walking Calorie Calculator.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-xl bg-white px-6 py-3 font-bold text-emerald-800 shadow transition hover:bg-emerald-50"
          >
            Go to Walking Calorie Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
