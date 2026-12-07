
import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BMICalculatorTool } from "@/components/calculator/BMICalculatorTool";
import { FAQSection } from "@/components/content/FAQSection";
import { AdSlot } from "@/components/ads/AdSlot";
import { siteConfig } from "@/site.config";
import { constructSocialMetadata } from "@/lib/seo";
import { ArrowRight, Calculator } from "lucide-react";

const pageTitle = "BMI Calculator – Body Mass Index & FFMI";
const pageDescription =
  "Calculate your BMI and FFMI, understand healthy weight ranges, compare body composition, and explore BMI categories and formulas.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "BMI Calculator",
    "FFMI Calculator",
    "body mass index calculator",
    "BMI calculation",
    "healthy weight calculator",
    "BMI chart for adults",
    "BMI calculator for men",
    "BMI calculator for women",
    "BMI by age",
    "BMI formula",
    "fat-free mass index",
    "body fat percentage calculator",
    "FFMI calculation",
    "BMI vs FFMI",
  ],
  alternates: {
    canonical: `${siteConfig.CANONICAL_URL}/bmi-calculator`,
  },
  ...constructSocialMetadata({
    title: pageTitle,
    description: pageDescription,
    url: `${siteConfig.CANONICAL_URL}/bmi-calculator`,
  }),
};

const bmiCategories = [
  {
    range: "Below 16",
    category: "Severe Thinness",
    interpretation:
      "Considerably below the standard adult BMI reference range.",
  },
  {
    range: "16 to 16.9",
    category: "Moderate Thinness",
    interpretation: "Below the standard healthy adult weight range.",
  },
  {
    range: "17 to 18.4",
    category: "Mild Thinness",
    interpretation: "Below the standard healthy adult weight range.",
  },
  {
    range: "18.5 to 24.9",
    category: "Normal Weight",
    interpretation: "Within the standard adult BMI reference range.",
  },
  {
    range: "25 to 29.9",
    category: "Overweight",
    interpretation: "Above the standard adult BMI reference range.",
  },
  {
    range: "30 to 34.9",
    category: "Obesity Class I",
    interpretation: "Within the first adult obesity classification.",
  },
  {
    range: "35 to 39.9",
    category: "Obesity Class II",
    interpretation: "Within the second adult obesity classification.",
  },
  {
    range: "40 or higher",
    category: "Obesity Class III",
    interpretation: "Within the third adult obesity classification.",
  },
];

const childCategories = [
  { category: "Underweight", range: "Below 5th percentile" },
  { category: "Healthy Weight", range: "5th to below 85th percentile" },
  { category: "Overweight", range: "85th to below 95th percentile" },
  { category: "Obesity", range: "95th percentile or above" },
];

const relatedCalculators = [
  {
    title: "Weight Converter",
    description:
      "Convert body weight between pounds and kilograms using a simple two-way converter.",
    href: "/weight-converter",
    badge: "Unit Converter",
  },
  {
    title: "Maintenance Calorie & TDEE Calculator",
    description:
      "Estimate daily maintenance calories and understand your total daily energy requirements.",
    href: "/maintenance-calorie-calculator",
    badge: "Metabolism",
  },
  {
    title: "Walking Calorie Calculator",
    description:
      "Estimate calories burned using walking time, speed, body weight, and terrain.",
    href: "/",
    badge: "Walking",
  },
  {
    title: "Calories Burned Calculator",
    description:
      "Estimate calorie expenditure across walking, cycling, swimming, and other activities.",
    href: "/calories-burned-calculator",
    badge: "Activity",
  },
];

const faqs = [
  {
    question: "What is BMI and how is it calculated?",
    answer:
      "Body Mass Index (BMI) measures weight relative to height. For metric measurements, divide weight in kilograms by height in meters squared. For pounds and inches, divide weight by height squared and multiply by 703. BMI is a screening measurement rather than a direct measurement of body fat.",
  },
  {
    question: "What is a healthy BMI for adults?",
    answer:
      "The standard adult BMI reference range is 18.5 to less than 25. BMI categories are general screening guidelines and do not independently determine whether someone is healthy.",
  },
  {
    question: "What is a healthy weight for my height?",
    answer:
      "A standard healthy BMI range of 18.5 to 24.9 can be used to estimate a corresponding weight range for your height. This is a general reference, not a prescribed ideal weight.",
  },
  {
    question: "What is FFMI?",
    answer:
      "Fat-Free Mass Index (FFMI) measures estimated fat-free mass relative to height. It uses body weight and body-fat percentage to estimate fat-free mass, which is then divided by height squared.",
  },
  {
    question: "How is FFMI calculated?",
    answer:
      "First calculate fat-free mass by multiplying body weight by one minus the body-fat percentage expressed as a decimal. Then divide fat-free mass in kilograms by height in meters squared. Some calculators also provide a height-normalized FFMI estimate.",
  },
  {
    question: "What is the difference between BMI and FFMI?",
    answer:
      "BMI uses total body weight relative to height, while FFMI uses estimated fat-free mass relative to height. BMI does not distinguish muscle from fat, whereas FFMI provides additional information about non-fat body mass.",
  },
  {
    question: "Is BMI accurate for muscular people?",
    answer:
      "BMI may classify muscular individuals as overweight because it does not distinguish muscle mass from fat mass. Body-fat percentage, waist measurements, and other health information can provide additional context.",
  },
  {
    question: "Can children use this BMI calculator?",
    answer:
      "Children and teenagers require age- and sex-specific BMI-for-age percentiles. This adult calculator does not calculate pediatric percentiles. Use an appropriate child and teen BMI assessment tool.",
  },
  {
    question: "What are the limitations of BMI?",
    answer:
      "BMI does not distinguish fat from muscle, measure body-fat distribution, or directly assess overall health. Age, sex, ethnicity, physical activity, and body composition can influence its interpretation.",
  },
  {
    question: "What is BMI Prime?",
    answer:
      "BMI Prime is the ratio of a person's measured BMI to the reference upper limit of 25. For example, a BMI of 23 produces a BMI Prime of 0.92.",
  },
  {
    question: "What is the Ponderal Index?",
    answer:
      "The Ponderal Index measures body mass relative to height cubed rather than height squared. It can be useful when comparing individuals with very different heights.",
  },
  {
    question: "How do Asian BMI cutoffs differ?",
    answer:
      "The WHO identified BMI values of 23.0, 27.5, 32.5, and 37.5 as additional public-health action points for Asian populations. These are not replacements for standard international BMI classifications.",
  },
];

export default function BMICalculatorPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <Breadcrumbs
        items={[{ label: "BMI Calculator", href: "/bmi-calculator" }]}
      />

      <header className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          BMI Calculator: Body Mass Index &amp; FFMI Calculator
        </h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
          Calculate your Body Mass Index, explore your healthy weight range, and
          estimate Fat-Free Mass Index using body-fat percentage. Understand
          what these measurements can and cannot tell you about your body
          composition.
        </p>
      </header>

      <div className="mb-8">
        <BMICalculatorTool />
      </div>

      <AdSlot slotId="bmi-top" format="horizontal" />

      <section className="prose prose-slate mt-10 max-w-none dark:prose-invert">
        <h2>How to Use the BMI Calculator</h2>

        <p>
          This calculator helps you estimate adult BMI and optionally calculate
          FFMI using your body-fat percentage. Follow these steps to enter your
          measurements and understand the results.
        </p>

        <ol>
          <li>
            Choose the standard WHO BMI categories or the Asian BMI reference
            option if available.
          </li>
          <li>
            Select metric or imperial units according to your preferred
            measurement system.
          </li>
          <li>Enter your height and current body weight.</li>
          <li>
            Enter your body-fat percentage if you want to estimate fat-free mass
            and FFMI. This measurement is optional for BMI.
          </li>
          <li>
            Review your BMI category, corresponding healthy-weight range, and
            FFMI results where available.
          </li>
        </ol>

        <h2>Understanding Your BMI Results</h2>

        <p>
          Body Mass Index is a numerical measurement that compares weight with
          height. It provides a convenient way to screen for different weight
          categories, including underweight, normal weight, overweight, and
          obesity. The result is expressed in kilograms per square meter
          (kg/m²).
        </p>

        <p>
          A BMI calculator uses the same basic formula for adult men and women.
          However, a similar BMI does not necessarily mean two people have the
          same body-fat percentage, muscle mass, or overall health. Age, sex,
          ethnicity, activity level, and body composition can influence how the
          result should be interpreted.
        </p>

        <p>
          The healthy-weight range displayed by the calculator corresponds to
          the standard adult BMI reference range of 18.5 to 24.9. It is a
          general guide rather than a prescribed or ideal weight for every
          individual.
        </p>

        <p>
          BMI provides a general weight-to-height reference, but it does not
          tell you how many calories your body needs each day. To estimate your
          daily energy requirements and maintenance calories, use our{" "}
          <Link
            href="/maintenance-calorie-calculator"
            className="font-bold text-brand-600 underline"
          >
            Maintenance Calorie &amp; TDEE Calculator
          </Link>
          .
        </p>

        <h2>BMI Formula and Calculation Example</h2>

        <p>
          BMI is calculated by dividing body weight by height squared. The
          formula changes slightly depending on whether you use metric
          measurements or US customary units.
        </p>

        <div className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <p>Metric: BMI = Weight (kg) / Height (m)²</p>
          <p className="mt-2">
            Imperial: BMI = 703 × Weight (lbs) / Height (inches)²
          </p>
        </div>

        <p>
          For example, a person weighing 70 kg with a height of 1.75 meters has
          a BMI of approximately 22.86. The height is squared first, and the
          body weight is divided by that result.
        </p>

        <h2>BMI Table for Adults</h2>

        <p>
          The World Health Organization provides internationally recognized
          adult BMI classifications. These reference categories are generally
          used for adults aged 20 and older.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-[32rem] divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <caption className="sr-only">
              Adult BMI classification ranges
            </caption>
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  BMI Range (kg/m²)
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Classification
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Interpretation
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {bmiCategories.map((item) => (
                <tr key={item.category} className="align-top">
                  <td className="whitespace-nowrap px-4 py-3">{item.range}</td>
                  <td className="whitespace-nowrap px-4 py-3">
                    {item.category}
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-400">
                    {item.interpretation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>BMI Chart for Adults</h2>

        <p>
          An adult BMI chart displays the relationship between height, weight,
          and BMI categories. It allows people to estimate their BMI by locating
          their height and weight on a reference chart.
        </p>

        <p>
          Some charts also include contour lines representing individual BMI
          values across different height and weight combinations. These visual
          references can help explain weight classifications, but they cannot
          distinguish between body fat and muscle mass.
        </p>

        <h2>BMI for Men and Women</h2>

        <p>
          Standard adult BMI formulas and international category thresholds are
          generally the same for men and women. However, women typically have a
          higher body-fat percentage than men at an equivalent BMI. Differences
          in muscle mass, hormones, and body-fat distribution can also affect
          body composition.
        </p>

        <p>
          The adult BMI result should therefore be considered alongside other
          measurements rather than used as a complete assessment of body
          composition.
        </p>

        <h2>BMI Table for Children and Teens, Age 2-20</h2>

        <p>
          Adult BMI categories cannot be directly applied to children and
          teenagers. The Centers for Disease Control and Prevention (CDC)
          recommends using BMI-for-age percentiles to assess weight status in
          children and adolescents.
        </p>

        <p>
          These percentiles compare a child's BMI with reference measurements
          for individuals of the same age and sex. The following categories are
          commonly used for children and teenagers aged 2 through 19.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-[28rem] divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Category
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  BMI-for-age percentile
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {childCategories.map((item) => (
                <tr key={item.category}>
                  <td className="px-4 py-3">{item.category}</td>
                  <td className="px-4 py-3">{item.range}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>BMI Chart for Children and Teens</h2>

        <p>
          CDC BMI-for-age growth charts include separate references for boys and
          girls. They show how BMI changes as children grow and develop. Age,
          sex, height, and sexual maturation can influence the interpretation of
          a child's BMI.
        </p>

        <p>
          A child and teen BMI assessment generally provides a BMI value,
          percentile, and weight category. These results help healthcare
          professionals monitor growth patterns and identify potential concerns.
        </p>

        <h2>Risks Associated with Being Overweight</h2>

        <p>
          Excess body weight can be associated with an increased risk of several
          chronic health conditions. These include high blood pressure, elevated
          LDL cholesterol, reduced HDL cholesterol, high triglycerides, insulin
          resistance, type 2 diabetes, coronary heart disease, and stroke. Other
          associated conditions include gallbladder disease, osteoarthritis,
          sleep apnea, and breathing difficulties.
        </p>

        <p>
          Research also links excess body fat with certain cancers, including
          breast, colorectal, endometrial, kidney, gallbladder, and liver
          cancer. Weight-related concerns may also affect mobility, joint
          function, quality of life, and mental health. Depression and anxiety
          can be among the additional concerns associated with obesity.
        </p>

        <p>
          BMI alone cannot determine whether someone will develop these
          conditions. Waist circumference, blood pressure, cholesterol levels,
          blood glucose, family history, eating habits, and physical activity
          provide additional information when assessing health risks.
        </p>

        <h2>Risks Associated with Being Underweight</h2>

        <p>
          A BMI below the standard healthy range can sometimes indicate
          insufficient nutrition or an underlying health concern. Malnutrition,
          vitamin deficiencies, mineral deficiencies, and anemia can develop
          when the body does not receive enough essential nutrients. Prolonged
          nutritional deficiencies may contribute to osteoporosis, reduced bone
          density, weakened immune function, and increased fracture risk.
        </p>

        <p>
          In children and teenagers, inadequate body weight may interfere with
          normal growth and development. In women, hormonal imbalances can
          contribute to menstrual irregularities and reproductive complications.
          Other concerns include reduced physical strength, surgical
          complications, and conditions such as anorexia nervosa.
        </p>

        <p>
          Being underweight does not automatically indicate a medical condition.
          However, unexplained weight loss or persistent low body weight should
          be discussed with a qualified healthcare professional.
        </p>

        <h2>Limitations of BMI</h2>

        <p>
          BMI is a useful screening measurement, but it cannot provide a
          complete picture of body composition. It estimates weight relative to
          height without distinguishing between fat mass, skeletal muscle, bone
          mass, body water, and organ mass.
        </p>

        <p>
          For example, muscular athletes and bodybuilders may have a higher BMI
          because of their greater muscle mass. On the other hand, some older
          adults may have a normal BMI despite having relatively high body-fat
          levels because of age-related muscle loss.
        </p>

        <p>
          Age, sex, ethnicity, physical activity, muscle distribution, and fat
          distribution can all affect BMI interpretation. People from some Asian
          populations may also experience increased metabolic risks at lower BMI
          values.
        </p>

        <p>
          Additional measurements such as waist circumference, waist-to-height
          ratio, skinfold thickness, and body-fat percentage can provide more
          information. Methods such as bioelectrical impedance analysis (BIA)
          and dual-energy X-ray absorptiometry (DEXA) can also estimate body
          composition.
        </p>

        <p>
          BMI should be interpreted alongside medical history, physical
          examination, health behaviors, and laboratory findings. It is a
          screening tool rather than a medical diagnosis.
        </p>

        <h2>BMI Prime</h2>

        <p>
          BMI Prime is a ratio that compares an individual's measured BMI with
          the commonly used upper limit of the standard healthy adult BMI range,
          which is 25 kg/m².
        </p>

        <div className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <p>BMI Prime = BMI / 25</p>
        </div>

        <p>
          For example, someone with a BMI of 23 has a BMI Prime of 0.92. A value
          below 1 indicates that the measured BMI is below the reference upper
          limit, while a value above 1 indicates that it exceeds that reference.
          BMI Prime is a dimensionless ratio and does not directly measure body
          fat or muscle mass.
        </p>

        <h2>Ponderal Index</h2>

        <p>
          The Ponderal Index (PI) is another measurement that relates body
          weight to height. Unlike BMI, which divides body mass by height
          squared, the Ponderal Index uses height cubed. This difference can be
          useful when comparing people at the extreme ends of the height
          spectrum.
        </p>

        <div className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <p>Metric: PI = Weight (kg) / Height (m)³</p>
          <p className="mt-2">Imperial: PI = Height (in) / ∛Weight (lbs)</p>
        </div>

        <p>
          For example, a person weighing 72.57 kg with a height of 1.778 meters
          has a Ponderal Index of approximately 12.9 kg/m³. Both BMI and the
          Ponderal Index use height and weight, but neither directly identifies
          the amount of muscle or fat in the body.
        </p>

        <h2>What Is FFMI?</h2>

        <p>
          Fat-Free Mass Index (FFMI) measures estimated fat-free mass relative
          to height. Unlike BMI, which uses total body weight, FFMI focuses on
          the portion of body weight that is not fat.
        </p>

        <p>
          Fat-free mass includes skeletal muscle, bones, organs, body water, and
          other non-fat components. It should not be confused with muscle mass
          alone. An FFMI calculator uses body weight and body-fat percentage to
          estimate fat-free mass before calculating the index.
        </p>

        <h2>FFMI Formula and Calculation Example</h2>

        <p>
          The first step is to estimate fat-free mass by subtracting estimated
          fat mass from total body weight. The result is then divided by height
          squared.
        </p>

        <div className="not-prose my-4 rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
          <p>Fat-Free Mass (kg) = Weight (kg) × (1 - Body Fat % / 100)</p>
          <p className="mt-2">FFMI = Fat-Free Mass (kg) / Height (m)²</p>
        </div>

        <p>
          For example, consider someone weighing 80 kg with an estimated
          body-fat percentage of 20%. Their estimated fat-free mass is 64 kg. At
          a height of 1.75 meters, their FFMI is approximately 20.9 kg/m².
        </p>

        <p>
          FFMI can help describe changes in lean body mass during
          muscle-building, weight management, and fitness programs. However, the
          result depends on the accuracy of the body-fat measurement. Different
          measurement methods may produce different estimates.
        </p>

        <p>
          Some FFMI calculators also report a height-normalized value.
          Normalization adjusts the index for differences in height, but it does
          not create a universal health or muscularity classification. FFMI
          should be treated as a body-composition estimate rather than a medical
          diagnosis.
        </p>

        <h2>BMI vs. FFMI: Understanding the Difference</h2>

        <p>
          BMI and FFMI both relate body mass to height, but they measure
          different aspects of body weight. BMI uses total body weight, whereas
          FFMI uses estimated fat-free mass.
        </p>

        <div className="not-prose my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="min-w-[30rem] divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Measurement
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  BMI
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  FFMI
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="px-4 py-3">Weight used</td>
                <td className="px-4 py-3">Total body weight</td>
                <td className="px-4 py-3">Estimated fat-free mass</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Height adjustment</td>
                <td className="px-4 py-3">Height squared</td>
                <td className="px-4 py-3">Height squared</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Body-fat input</td>
                <td className="px-4 py-3">Not required</td>
                <td className="px-4 py-3">Required for estimation</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Main purpose</td>
                <td className="px-4 py-3">Weight screening</td>
                <td className="px-4 py-3">Lean mass assessment</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Using both measurements can provide more context than relying on BMI
          alone. However, neither index independently determines overall health
          or individual fitness.
        </p>

        <h2>Asian BMI Cutoffs and Public-Health Action Points</h2>

        <p>
          The World Health Organization expert consultation identified
          additional BMI action points for Asian populations at 23.0, 27.5,
          32.5, and 37.5 kg/m². These values reflect evidence that some
          populations may experience increased metabolic risks at lower BMI
          levels.
        </p>

        <p>
          These action points are not replacements for the standard
          international adult BMI categories. Asian populations are diverse, and
          individual health risks depend on several factors beyond BMI.
        </p>

        <h2>Adult BMI vs. Children's BMI</h2>

        <p>
          Adults and children require different BMI interpretations. Standard
          adult categories are generally used from age 20 onward, while children
          and teenagers are assessed using age- and sex-specific BMI-for-age
          percentiles.
        </p>

        <p>
          The growth patterns, height development, and body composition of
          children change throughout adolescence. This calculator is designed
          for adult BMI assessment and does not calculate pediatric BMI
          percentiles.
        </p>
      </section>

      <div className="my-8">
        <AdSlot slotId="bmi-middle" format="rectangle" />
      </div>

      <div className="mt-12">
        <FAQSection faqs={faqs} />
      </div>

      <section
        className="not-prose my-12"
        aria-labelledby="related-calculators"
      >
        <div className="mb-6">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-400">
            Connected Fitness Suite
          </span>

          <h2
            id="related-calculators"
            className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl"
          >
            Explore More Free Walking &amp; Health Calculators
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Explore related tools for weight conversion, daily energy needs, and
            activity calorie estimates.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {relatedCalculators.map((calculator) => (
            <Link
              key={calculator.href}
              href={calculator.href}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-500/60 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-500/60"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-xl bg-brand-50 p-2 text-brand-700 transition-transform group-hover:scale-105 dark:bg-brand-950/60 dark:text-brand-400">
                    <Calculator className="h-4 w-4" aria-hidden="true" />
                  </span>

                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                    {calculator.badge}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 transition-colors group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-400">
                  {calculator.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {calculator.description}
                </p>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-700 transition-transform group-hover:translate-x-0.5 dark:text-brand-400">
                <span>Open Calculator</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="scientific-references" className="mt-12">
        <h2
          id="scientific-references"
          className="text-2xl font-bold text-slate-900 dark:text-white"
        >
          Scientific References
        </h2>

        <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <li>
            <a
              className="text-emerald-700 underline dark:text-emerald-400"
              href="https://www.cdc.gov/bmi/about/index.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              CDC: About Body Mass Index
            </a>{" "}
            — BMI screening, interpretation, and limitations.
          </li>

          <li>
            <a
              className="text-emerald-700 underline dark:text-emerald-400"
              href="https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              CDC: Adult BMI Categories
            </a>{" "}
            — Adult BMI classifications.
          </li>

          <li>
            <a
              className="text-emerald-700 underline dark:text-emerald-400"
              href="https://www.cdc.gov/bmi/child-teen-calculator/index.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              CDC: Child and Teen BMI Calculator
            </a>{" "}
            — Pediatric BMI-for-age percentiles.
          </li>

          <li>
            <a
              className="text-emerald-700 underline dark:text-emerald-400"
              href="https://doi.org/10.1016/S0140-6736(03)15268-3"
              target="_blank"
              rel="noopener noreferrer"
            >
              WHO Expert Consultation: Appropriate body-mass index for Asian
              populations
            </a>{" "}
            — Additional BMI action points.
          </li>

          <li>
            <a
              className="text-emerald-700 underline dark:text-emerald-400"
              href="https://doi.org/10.1097/00042752-199510000-00003"
              target="_blank"
              rel="noopener noreferrer"
            >
              Kouri et al.: Fat-Free Mass Index
            </a>{" "}
            — FFMI research and height normalization.
          </li>
        </ul>
      </section>
    </div>
  );
}
