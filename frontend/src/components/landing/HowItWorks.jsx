import Container from "../layout/Container";

const steps = [
  {
    title: "Step 1: Check Your BMI",
    text: "Enter your height and weight to establish your baseline and healthy range.",
  },
  {
    title: "Step 2: Set Your Calorie Target",
    text: "Calculate your daily energy needs tailored to your activity level and goal.",
  },
  {
    title: "Step 3: Track Your Progress",
    text: "Log consistent weigh-ins and follow practical tips to stay on course.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 py-8 sm:py-10">
      <Container>
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/90 p-6 sm:p-10">
          <h2 className="text-xl font-extrabold text-slate-100 sm:text-2xl">
            How It Works
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="flex items-start gap-3.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-700 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
