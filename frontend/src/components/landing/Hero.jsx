import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

const bmiSegments = [
  { label: "Underweight", color: "bg-sky-300" },
  { label: "Normal", color: "bg-emerald-400", active: true },
  { label: "Overweight", color: "bg-amber-300" },
  { label: "Obese", color: "bg-rose-300" },
];

export default function Hero() {
  return (
    <section id="top" className="bg-slate-900 py-12 sm:py-16 lg:py-20">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
            Take Control of Your Weight &amp; Wellness
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Calculate your BMI, plan daily calories, track weight progress, and
            get practical health tips, all in one simple place.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register">
              Calculate Your BMI <span aria-hidden="true">&rarr;</span>
            </Button>
            <Button as="a" href="#features" variant="mint">
              Explore Features
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <img
            src="/images/wellness-path.svg"
            alt="A personal wellness path with steady progress markers"
            className="mb-4 h-32 w-full rounded-2xl border border-slate-800 object-cover sm:h-40"
          />
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  Sample Health Snapshot
                </p>
                <h2 className="mt-0.5 text-base font-bold text-slate-100">
                  Body Mass Index
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                <span aria-hidden="true">&#10003;</span> Normal: 21.4
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-baseline gap-2">
              <span className="text-3xl font-extrabold tracking-tight text-slate-100">
                21.4
              </span>
              <span className="text-xs font-medium text-slate-400">
                kg/m&sup2; &bull; Healthy Range (18.5 &ndash; 24.9)
              </span>
            </div>

            <div className="mt-4">
              <div className="grid grid-cols-4 gap-1">
                {bmiSegments.map((segment) => (
                  <div key={segment.label} className="relative">
                    <div className={`h-2 rounded-full ${segment.color}`} />
                    {segment.active && (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-1/2 h-3 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-800 ring-2 ring-slate-950"
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-4 text-[11px] font-medium text-slate-400">
                {bmiSegments.map((segment) => (
                  <span
                    key={segment.label}
                    className={
                      segment.active
                        ? "text-center font-semibold text-brand-700"
                        : "text-center"
                    }
                  >
                    {segment.label}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-950 p-3.5 ring-1 ring-slate-800">
                <p className="text-xs font-medium text-slate-400">
                  Daily Target
                </p>
                <p className="mt-1 text-base font-bold text-slate-100">
                  2,150 kcal
                </p>
              </div>
              <div className="rounded-xl bg-slate-950 p-3.5 ring-1 ring-slate-800">
                <p className="text-xs font-medium text-slate-400">
                  Weekly Trend
                </p>
                <p className="mt-1 text-base font-bold text-slate-100">
                  -0.5 kg
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
