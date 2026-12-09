import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";

export default function CallToAction() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-brand-700 px-6 py-8 text-white sm:flex-row sm:items-center sm:px-10 sm:py-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to start your health journey?
            </h2>
            <p className="mt-1.5 text-sm text-brand-100">
              Begin with a quick, private BMI check—no account required.
            </p>
          </div>
          <Button as={Link} to="/register" variant="light" className="shrink-0">
            Get Started <span aria-hidden="true">&rarr;</span>
          </Button>
        </div>
      </Container>
    </section>
  );
}
