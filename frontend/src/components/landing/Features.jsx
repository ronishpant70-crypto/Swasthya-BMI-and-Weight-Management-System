import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "BMI Calculator",
    description:
      "Compute your Body Mass Index and healthy weight range in metric or imperial units.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M8 7h8" />
        <path d="M8 11h2M14 11h2M8 15h2M14 15h2" />
      </svg>
    ),
  },
  {
    title: "Calorie Planner",
    description:
      "Estimate your BMR and daily calorie targets to maintain, lose, or gain weight.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2c.5 3-2 5-2 8a4 4 0 0 0 8 0c0-3-2.5-5-2-8" />
        <path d="M8.5 14.5A5.5 5.5 0 0 0 12 22a5.5 5.5 0 0 0 3.5-9.7" />
      </svg>
    ),
  },
  {
    title: "Progress Tracker",
    description:
      "Set a target weight, log regular weigh-ins, and visualize your trend over time.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 17l6-6 4 4 8-8" />
        <path d="M17 7h4v4" />
      </svg>
    ),
  },
  {
    title: "Health Tips",
    description:
      "Get practical, BMI-matched advice on balanced eating, hydration, activity, and sleep.",
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-16 py-12 sm:py-16">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-100 sm:text-3xl">
            Essential Tools for Everyday Wellness
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Focused, evidence-based utilities designed to give you clear answers
            without unnecessary clutter.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
